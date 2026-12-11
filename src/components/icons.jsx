import { motion } from 'motion/react'
import { useSlide, EASE_IO } from './ctx'

const circle = (cx, cy, r) => `M ${cx} ${cy - r} a ${r} ${r} 0 1 1 -0.01 0`

export const ICONS = {
  target: [circle(24, 24, 18), circle(24, 24, 10), circle(24, 24, 2.5), 'M24 24 L40 8', 'M33 8h7v7'],
  chart: ['M6 41h36', 'M12 35V25', 'M20 35V17', 'M28 35V21', 'M36 35V10'],
  chat: ['M5 9h26v17H16l-7 6v-6H5z', 'M35 17h8v17h-4v6l-7-6H19v-4'],
  user: [circle(19, 15, 7), 'M5 41c0-8 6-13 14-13 5 0 8 2 10 4', 'M30 32l5 5 9-10'],
  cap: ['M3 18l21-10 21 10-21 10z', 'M12 23v10c0 3 6 6 12 6s12-3 12-6V23', 'M45 18v12'],
  monitor: ['M5 7h38v26H5z', 'M17 42h14', 'M24 33v9', 'M11 26l8-8 6 6 10-10'],
  wrench: ['M31 5a10 10 0 0 0-10 13L5 34l8 8 16-16a10 10 0 0 0 13-10l-6 6-7-2-2-7z'],
  check: [circle(24, 24, 19), 'M15 24l6 6 12-12'],
  alert: ['M24 5L44 41H4z', 'M24 18v11', 'M24 35v.5'],
  info: [circle(24, 24, 19), 'M24 22v12', 'M24 15v.5'],
}

/** Icône dont les traits se dessinent. */
export function Icon({ name, size = 56, delay = 0, stroke = 'currentColor', width = 2.6, style }) {
  const { base } = useSlide()
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={style} aria-hidden="true">
      {ICONS[name].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={stroke}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 1, delay: base + delay + i * 0.12, ease: EASE_IO },
            opacity: { duration: 0.01, delay: base + delay + i * 0.12 },
          }}
        />
      ))}
    </svg>
  )
}
