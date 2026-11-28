import express from 'express'
import cors from 'cors'
import { rateLimit } from './rateLimit.js'
import { validateTutorBody, PROMPT_MARKER } from './validate.js'

const PORT = Number(process.env.PORT ?? 8787)
const API_KEY = process.env.GEMINI_API_KEY ?? ''
const MODEL = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash'

/** Give up on the provider rather than hold the browser open forever. */
const UPSTREAM_TIMEOUT_MS = Number(process.env.UPSTREAM_TIMEOUT_MS ?? 90_000)

/**
 * Comma-separated list of origins allowed to call the tutor, e.g.
 * `https://aula-fea.onrender.com,http://localhost:5173`.
 * Unset means allow any origin — convenient locally, but set it in production
 * so the shared key can't be driven from someone else's page.
 */
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`

const app = express()
app.disable('x-powered-by')
// Render terminates TLS upstream; trust it so req.ip is the real client.
app.set('trust proxy', 1)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || ALLOWED_ORIGINS.length === 0) return callback(null, true)
      callback(null, ALLOWED_ORIGINS.includes(origin))
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  }),
)

// Retrieved course context makes these bodies large, but not unbounded.
app.use(express.json({ limit: '256kb' }))

// ---------------------------------------------------------------------------

/**
 * Health check. The classroom pings this on load to wake the free-tier service
 * while the student reads, so the first tutor message doesn't pay the ~50 s
 * cold start.
 */
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    model: MODEL,
    keyConfigured: Boolean(API_KEY),
    uptime: Math.round(process.uptime()),
  })
})

app.post('/api/tutor', async (req, res) => {
  // Cheapest guard first, then shape, then server configuration — so a
  // malformed request is told it's malformed regardless of how the server
  // happens to be configured.
  const limit = rateLimit(req.ip ?? 'unknown')
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSeconds))
    res.status(429).json({ error: 'Too many requests. Please wait a moment.' })
    return
  }

  const validation = validateTutorBody(req.body)
  if (!validation.ok) {
    res.status(400).json({ error: validation.error })
    return
  }

  if (!API_KEY) {
    res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' })
    return
  }

  // Abort the upstream call if the student navigates away or hits Stop.
  //
  // This must listen on the *response*, not the request: `req`'s 'close' fires
  // as soon as body-parser has drained the request stream, which is before we
  // even call the provider. Watching `req` here silently aborted every call and
  // left the browser hanging. `res` closes only when the response finishes or
  // the connection actually drops, so guard on `writableEnded` to tell those
  // two apart.
  const clientGone = new AbortController()
  res.on('close', () => {
    if (!res.writableEnded) clientGone.abort()
  })

  // ...and independently if the provider never answers, so a hung upstream
  // can't hold the browser (and a free-tier worker slot) open indefinitely.
  const timeout = AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
  const upstreamAbort = AbortSignal.any([clientGone.signal, timeout])

  let upstream: Response
  try {
    upstream = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY,
      },
      body: JSON.stringify(validation.body),
      signal: upstreamAbort,
    })
  } catch (err) {
    if (clientGone.signal.aborted) return
    if (timeout.aborted) {
      console.error('[tutor] upstream timed out')
      res.status(504).json({ error: 'The model provider did not respond in time.' })
      return
    }
    console.error('[tutor] upstream fetch failed:', err)
    res.status(502).json({ error: 'Could not reach the model provider.' })
    return
  }

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => '')
    console.error(`[tutor] upstream ${upstream.status}: ${detail.slice(0, 500)}`)

    // A rejected key is an operator problem, not a student one — report it as
    // a server fault so the classroom doesn't blame the student's question.
    if (detail.includes('API_KEY_INVALID') || upstream.status === 401 || upstream.status === 403) {
      res.status(500).json({ error: 'The classroom tutor key is missing or invalid.' })
      return
    }
    // Quota exhaustion is passed through so the client can suggest the
    // student's own key; everything else collapses to a generic 502.
    res.status(upstream.status === 429 ? 429 : 502).json({
      error: `Model provider returned ${upstream.status}.`,
    })
    return
  }

  // Stream the SSE frames straight through. The browser parses the same
  // Gemini frame format whether it came via this proxy or direct with an
  // own key, so there's exactly one parser on the client.
  res.status(200)
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache, no-transform')
  res.setHeader('Connection', 'keep-alive')
  // Defeats proxy buffering, which would otherwise defeat the point of streaming.
  res.setHeader('X-Accel-Buffering', 'no')
  res.flushHeaders()

  try {
    const reader = upstream.body.getReader()
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      res.write(value)
    }
  } catch (err) {
    if (!upstreamAbort.aborted) {
      console.error('[tutor] stream interrupted:', err)
    }
  } finally {
    res.end()
  }
})

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

app.listen(PORT, () => {
  console.log(`[tutor] listening on :${PORT}`)
  console.log(`[tutor] model: ${MODEL}`)
  console.log(`[tutor] key configured: ${API_KEY ? 'yes' : 'NO — set GEMINI_API_KEY'}`)
  console.log(
    `[tutor] allowed origins: ${ALLOWED_ORIGINS.length ? ALLOWED_ORIGINS.join(', ') : 'any (set ALLOWED_ORIGINS to restrict)'}`,
  )
  console.log(`[tutor] required prompt marker: ${PROMPT_MARKER}`)
})
