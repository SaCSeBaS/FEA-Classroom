import { useMemo, useState } from 'react'
import Icon, { type IconName } from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import PageHeader from '@/components/ui/PageHeader'
import { useI18n } from '@/features/i18n'
import { modules, resources } from '@/content'
import type { Resource, ResourceAccess, ResourceKind } from '@/content/types'

const kindIcon: Record<ResourceKind, IconName> = {
  book: 'book',
  paper: 'list',
  course: 'play',
  standard: 'validation',
  software: 'grid',
  video: 'play',
}

const kindKey = {
  book: 'lib.kind.book',
  paper: 'lib.kind.paper',
  course: 'lib.kind.course',
  standard: 'lib.kind.standard',
  software: 'lib.kind.software',
  video: 'lib.kind.video',
} as const

const accessKey = {
  open: 'lib.access.open',
  'free-account': 'lib.access.free-account',
  reference: 'lib.access.reference',
  local: 'lib.access.local',
} as const

const accessChip: Record<ResourceAccess, string> = {
  open: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  'free-account': 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  reference: 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-400',
  local: 'bg-accent-100 text-accent-800 dark:bg-accent-900/40 dark:text-accent-300',
}

export default function LibraryPage() {
  const { t, L } = useI18n()
  const [moduleId, setModuleId] = useState('')
  const [kind, setKind] = useState('')
  const [access, setAccess] = useState('')

  const filtered = useMemo(
    () =>
      resources.filter(
        (r) =>
          (!moduleId || r.modules.includes(moduleId)) &&
          (!kind || r.kind === kind) &&
          (!access || r.access === access),
      ),
    [moduleId, kind, access],
  )

  const featured = filtered.filter((r) => r.featured)
  const rest = filtered.filter((r) => !r.featured)

  return (
    <>
      <PageHeader title={t('lib.title')} subtitle={t('lib.subtitle')} />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-3">
          <select
            value={moduleId}
            onChange={(e) => setModuleId(e.target.value)}
            className="select"
            aria-label={t('ex.allModules')}
          >
            <option value="">{t('ex.allModules')}</option>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}. {L(m.title)}
              </option>
            ))}
          </select>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value)}
            className="select"
            aria-label={t('lib.allKinds')}
          >
            <option value="">{t('lib.allKinds')}</option>
            {(Object.keys(kindKey) as ResourceKind[]).map((k) => (
              <option key={k} value={k}>
                {t(kindKey[k])}
              </option>
            ))}
          </select>
          <select
            value={access}
            onChange={(e) => setAccess(e.target.value)}
            className="select"
            aria-label={t('lib.allAccess')}
          >
            <option value="">{t('lib.allAccess')}</option>
            {(Object.keys(accessKey) as ResourceAccess[]).map((a) => (
              <option key={a} value={a}>
                {t(accessKey[a])}
              </option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-500 dark:text-ink-400">{t('lib.none')}</p>
        ) : (
          <>
            {featured.length > 0 && (
              <section className="mt-8">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t('lib.featured')}
                </h2>
                <ul className="mt-3 space-y-3">
                  {featured.map((r) => (
                    <li key={r.id}>
                      <ResourceCard resource={r} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <ul className="mt-8 space-y-3">
              {rest.map((r) => (
                <li key={r.id}>
                  <ResourceCard resource={r} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  )
}

function ResourceCard({ resource: r }: { resource: Resource }) {
  const { t, L } = useI18n()
  const href = r.file ?? r.url

  return (
    <article id={r.id} className="card scroll-mt-24 p-4">
      <div className="flex gap-3">
        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-400">
          <Icon name={kindIcon[r.kind]} size={18} />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="text-pretty font-medium leading-snug text-ink-900 dark:text-ink-50">
            {r.title}
          </h3>
          <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">
            {r.authors.join(', ')}
            {r.year ? ` · ${r.year}` : ''}
            {r.edition ? ` · ${r.edition}` : ''}
            {r.publisher ? ` · ${r.publisher}` : ''}
          </p>
          <p className="mt-2 text-pretty text-sm text-ink-700 dark:text-ink-300">
            <InlineText text={L(r.description)} />
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className={`chip ${accessChip[r.access]}`}>{t(accessKey[r.access])}</span>
            <span className="chip bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-400">
              {t(kindKey[r.kind])}
            </span>
            <span className="chip bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-400">
              {r.language === 'both' ? 'ES · EN' : r.language.toUpperCase()}
            </span>

            {href ? (
              <a
                href={href}
                target={r.file ? undefined : '_blank'}
                rel={r.file ? undefined : 'noopener noreferrer'}
                className="ml-auto inline-flex items-center gap-1.5 text-sm text-accent-700 transition-colors hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
              >
                {r.file ? t('action.download') : t('action.open')}
                <Icon name={r.file ? 'download' : 'external'} size={14} />
              </a>
            ) : (
              <span className="ml-auto text-xs italic text-ink-400 dark:text-ink-500">
                {t('lib.referenceNote')}
              </span>
            )}
          </div>

          {r.isbn && (
            <p className="mt-2 font-mono text-[11px] text-ink-400 dark:text-ink-600">
              ISBN {r.isbn}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
