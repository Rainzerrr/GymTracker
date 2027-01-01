import type { ReactNode } from 'react'

// Tracés 24 × 24, au trait. Les formes pleines portent leur propre `fill`.
export const ICON_PATHS = {
  back: <path d="M15 5l-7 7 7 7" />,
  barbell: <path d="M3 9v6M6.5 6.5v11M17.5 6.5v11M21 9v6M6.5 12h11" />,
  bodyweight: (
    <>
      <circle cx="12" cy="4.5" r="2" />
      <path d="M5 9.5c4 1 10 1 14 0M12 10v5M9 21l3-6 3 6" />
    </>
  ),
  cable: (
    <>
      <circle cx="12" cy="5.5" r="2.5" />
      <path d="M12 8v7M8.5 20.5L12 15l3.5 5.5z" />
    </>
  ),
  calendar: <path d="M5 6h14v13H5zM5 10.5h14M8.5 3.5V7M15.5 3.5V7" />,
  chart: <path d="M4 19l5-6 4 3 7-9M20 12V7h-5" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  copy: <path d="M9 9h10v10H9zM15 9V5H5v10h4" />,
  down: <path d="M5 9l7 7 7-7" />,
  download: <path d="M12 4v11M8 11.5l4 4 4-4M5 16v4h14v-4" />,
  dumbbell: <path d="M7.5 7v10M4.5 9v6M16.5 7v10M19.5 9v6M7.5 12h9" />,
  flame: (
    <path
      d="M12 3c1 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2 1-3.5 2-4.5.3 1.5 1 2.3 2 2.5C10.5 8.5 10.5 5.5 12 3z"
      fill="currentColor"
    />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17" />
    </>
  ),
  grip: <path d="M5 9h14M5 15h14" />,
  home: <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />,
  kettlebell: <path d="M8.5 10L7.5 5.5h9l-1 4.5M8 10.5a6 6 0 1 0 8 0z" />,
  link: (
    <path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  ),
  list: <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />,
  machine: <path d="M5 20V4h8v3M5 20h14M13 7v5M10 12h6M16 20v-5h-5" />,
  medal: (
    <>
      <circle cx="12" cy="15" r="5.5" />
      <path d="M8.5 10.5L5 3h5l2 4 2-4h5l-3.5 7.5" />
    </>
  ),
  minus: <path d="M5 12h14" />,
  moon: <path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z" />,
  more: <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth={3.5} />,
  pencil: <path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z" />,
  play: <path d="M7 4.5v15l12-7.5z" fill="currentColor" />,
  'play-outline': <path d="M7 4.5v15l12-7.5z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  right: <path d="M5 12h14M13 6l6 6-6 6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4 4" />
    </>
  ),
  shrink: <path d="M19 5l-6 6M13 6v5h5M5 19l6-6M6 13h5v5" />,
  skip: <path d="M6 5l9 7-9 7zM18 5v14" />,
  sliders: (
    <>
      <path d="M4 7h9M18 7h2M4 17h2M11 17h9" />
      <circle cx="15.5" cy="7" r="2.5" />
      <circle cx="8.5" cy="17" r="2.5" />
    </>
  ),
  swap: <path d="M4 8.5h14M14.5 5l3.5 3.5-3.5 3.5M20 15.5H6M9.5 12L6 15.5 9.5 19" />,
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4l2.5 1.5M9.5 2.5h5" />
    </>
  ),
  trash: <path d="M5 7h14M9.5 7V4h5v3M7 7l1 13h8l1-13" />,
  undo: <path d="M8 5L4 9l4 4M4 9h10a5.5 5.5 0 0 1 0 11H9" />,
  upload: <path d="M12 15.5v-11M8 8l4-4 4 4M5 16v4h14v-4" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof ICON_PATHS
