import InlineText from './InlineText'
import { useI18n } from '@/features/i18n'
import type { VideoRef } from '@/content/types'

/**
 * STUB — replaced by the course-UI branch with a click-to-load,
 * privacy-enhanced player. Must stay SSR-safe (`check:render`).
 */
export default function VideoEmbed({ video }: { video: VideoRef; caption?: string }) {
  const { L } = useI18n()
  return (
    <figure className="card p-4">
      <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">
        {video.title}
      </a>
      <figcaption className="mt-2 text-sm">
        {video.channel} · <InlineText text={L(video.summary)} />
      </figcaption>
    </figure>
  )
}
