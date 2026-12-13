import type { ReactElement, SVGProps } from 'react'
import type { ModuleIcon } from '@/content/types'

/**
 * A small hand-rolled icon set. Everything is a 24×24 stroked path inheriting
 * `currentColor`, so icons theme themselves and we avoid an icon dependency.
 */
export type IconName =
  | 'menu'
  | 'close'
  | 'search'
  | 'sun'
  | 'moon'
  | 'monitor'
  | 'languages'
  | 'sparkles'
  | 'check'
  | 'check-circle'
  | 'circle'
  | 'chevron-right'
  | 'chevron-left'
  | 'chevron-down'
  | 'arrow-right'
  | 'arrow-left'
  | 'home'
  | 'book'
  | 'library'
  | 'pencil-ruler'
  | 'sigma'
  | 'grid'
  | 'settings'
  | 'download'
  | 'external'
  | 'copy'
  | 'send'
  | 'stop'
  | 'refresh'
  | 'lightbulb'
  | 'alert'
  | 'info'
  | 'key'
  | 'clock'
  | 'trash'
  | 'wifi-off'
  | 'play'
  | 'list'
  | 'target'
  | 'flask'
  | 'clipboard-check'
  | 'shield-check'
  | 'video'
  | 'history'
  | 'plus'
  | ModuleIcon

const paths: Record<IconName, ReactElement> = {
  flask: (
    <>
      <path d="M9 3h6" />
      <path d="M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
      <path d="M7 15h10" />
    </>
  ),
  'clipboard-check': (
    <>
      <path d="M9 4H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" />
      <rect x="9" y="2.5" width="6" height="3.5" rx="1" />
      <path d="m9 14 2 2 4-4.5" />
    </>
  ),
  'shield-check': (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6Z" />
      <path d="m9 12 2 2 4-4.5" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m16 10 5-3v10l-5-3" />
    </>
  ),
  cad: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" />
      <path d="m4 7.5 8 4.5 8-4.5" />
      <path d="M12 12v9" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  load: (
    <>
      <path d="M12 3v9" />
      <path d="m8.5 8.5 3.5 3.5 3.5-3.5" />
      <path d="M3 15h18" />
      <path d="M5 15v3M9 15v3M13 15v3M17 15v3" />
      <path d="M3 21h18" />
    </>
  ),
  // --- chrome ------------------------------------------------------------
  menu: (
    <>
      <path d="M3 6h18" />
      <path d="M3 12h18" />
      <path d="M3 18h18" />
    </>
  ),
  close: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  monitor: (
    <>
      <rect x="2" y="4" width="20" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  languages: (
    <>
      <path d="M3 5h10M8 3v2c0 4-2.5 7-5 8" />
      <path d="M6 10c0 2 2.5 4.5 6 5.5" />
      <path d="m12 21 4.5-10L21 21M14.5 17h5" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="M12 7c0 2.8 2.2 5 5 5-2.8 0-5 2.2-5 5 0-2.8-2.2-5-5-5 2.8 0 5-2.2 5-5Z" />
    </>
  ),
  check: <path d="m4 12 5 5L20 6" />,
  'check-circle': (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  circle: <circle cx="12" cy="12" r="9" />,
  'chevron-right': <path d="m9 5 7 7-7 7" />,
  'chevron-left': <path d="m15 5-7 7 7 7" />,
  'chevron-down': <path d="m5 9 7 7 7-7" />,
  'arrow-right': (
    <>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </>
  ),
  'arrow-left': (
    <>
      <path d="M20 12H4" />
      <path d="m10 6-6 6 6 6" />
    </>
  ),
  home: (
    <>
      <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
      <path d="M9 21v-7h6v7" />
    </>
  ),
  book: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z" />
      <path d="M4 19a2 2 0 0 1 2-2h13" />
    </>
  ),
  library: (
    <>
      <path d="M4 4v16M8.5 4v16" />
      <path d="m13 5.5 4.5-1 3 15-4.5 1Z" />
    </>
  ),
  'pencil-ruler': (
    <>
      <path d="M14 4l6 6-9.5 9.5-6 1.5 1.5-6Z" />
      <path d="m12.5 5.5 6 6" />
      <path d="m8 12 1.5 1.5M10.5 9.5 12 11" />
    </>
  ),
  sigma: <path d="M18 4H6l7 8-7 8h12" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5l1.2 2.3 2.5-.6.5 2.5 2.3 1.2-1.4 2.1 1.4 2.1-2.3 1.2-.5 2.5-2.5-.6L12 21.5l-1.2-2.3-2.5.6-.5-2.5-2.3-1.2L6.9 14l-1.4-2.1 2.3-1.2.5-2.5 2.5.6Z" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 20h16" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </>
  ),
  send: (
    <>
      <path d="M21 3 10.5 13.5" />
      <path d="M21 3 14.5 21l-4-7.5L3 9.5Z" />
    </>
  ),
  stop: <rect x="6" y="6" width="12" height="12" rx="2" />,
  refresh: (
    <>
      <path d="M20 11A8 8 0 0 0 6.3 6.3L3 9.5" />
      <path d="M3 4v5.5h5.5" />
      <path d="M4 13a8 8 0 0 0 13.7 4.7L21 14.5" />
      <path d="M21 20v-5.5h-5.5" />
    </>
  ),
  lightbulb: (
    <>
      <path d="M9.5 18h5" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 1 3.5 10.9c-.6.5-1 1.2-1 2H9.5c0-.8-.4-1.5-1-2A6 6 0 0 1 12 3Z" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4 2.5 20h19Z" />
      <path d="M12 10v4" />
      <path d="M12 17.5v.01" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8v.01" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="15.5" r="3.5" />
      <path d="m10 13 9-9" />
      <path d="m16 7 2 2" />
      <path d="m13 10 2.5 2.5" />
    </>
  ),
  history: (
    <>
      <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8.2" />
      <path d="M3 3.5v4.7h4.7" />
      <path d="M12 7.5v4.8l3.2 2" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.5l3.5 2" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
    </>
  ),
  'wifi-off': (
    <>
      <path d="M3 3l18 18" />
      <path d="M12 18.5v.01" />
      <path d="M8.2 14.6a5.5 5.5 0 0 1 3-1.5M15.8 14.6a5.5 5.5 0 0 0-1.6-1.1" />
      <path d="M4.5 10.9A12 12 0 0 1 8 8.7M19.5 10.9a12 12 0 0 0-7.9-3.3" />
    </>
  ),
  play: <path d="M7 4.5v15l13-7.5Z" />,
  list: (
    <>
      <path d="M8 6h13M8 12h13M8 18h13" />
      <path d="M3.5 6v.01M3.5 12v.01M3.5 18v.01" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),

  // --- module icons ------------------------------------------------------
  foundations: (
    <>
      <path d="M3 20h18" />
      <path d="M5 20V9l7-5 7 5v11" />
      <path d="M9.5 20v-5h5v5" />
    </>
  ),
  mechanics: (
    <>
      <rect x="5" y="8" width="14" height="8" rx="1" />
      <path d="M2 12h3M19 12h3" />
      <path d="m2.5 9.5 1 2.5-1 2.5M21.5 9.5l-1 2.5 1 2.5" />
    </>
  ),
  math: (
    <>
      <path d="M4 5h8L7 12l5 7H4" />
      <path d="M15 8h5M17.5 5.5v5" />
      <path d="M15 16h5" />
    </>
  ),
  element: (
    <>
      <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5Z" />
      <path d="M12 3v18M4 7.5l16 9M20 7.5l-16 9" />
    </>
  ),
  mesh: (
    <>
      <path d="M3 3h18v18H3Z" />
      <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
      <path d="m3 9 6 6M15 3l6 6" />
    </>
  ),
  static: (
    <>
      <path d="M3 18h18" />
      <path d="M6 18V8h12v10" />
      <path d="M12 3v5" />
      <path d="m9.5 5.5 2.5 2.5 2.5-2.5" />
    </>
  ),
  dynamics: (
    <>
      <path d="M2 12c2.5-6 4.5-6 7 0s4.5 6 7 0 4.5-6 6-3" />
      <path d="M2 19h20" />
    </>
  ),
  nonlinear: (
    <>
      <path d="M3 20V4M3 20h18" />
      <path d="M4 18c4 0 5-3 7-7s3-6 8-6" />
    </>
  ),
  buckling: (
    <>
      <path d="M8 3h8" />
      <path d="M12 3v2" />
      <path d="M11 21V5c4 3-4 10 1 16" />
      <path d="M8 21h8" />
    </>
  ),
  thermal: (
    <>
      <path d="M11 4a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0Z" />
      <path d="M13 8v6" />
      <path d="M4 7h4M4 11h3M4 15h4" />
    </>
  ),
  fatigue: (
    <>
      <path d="M3 20V4M3 20h18" />
      <path d="M5 7c3 0 3 8 6 8s3-6 6-6 2 4 4 4" />
      <path d="m16 4 2 2-2 2" />
    </>
  ),
  fluid: (
    <>
      <path d="M3 8c3-2 5 2 8 0s5-2 8 0" />
      <path d="M3 13c3-2 5 2 8 0s5-2 8 0" />
      <path d="M3 18c3-2 5 2 8 0s5-2 8 0" />
    </>
  ),
  validation: (
    <>
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z" />
      <path d="m9 12 2.5 2.5L16 10" />
    </>
  ),
}

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  /** Pixel size for both dimensions. */
  size?: number
}

export default function Icon({ name, size = 20, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
