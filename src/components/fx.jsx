import { useEffect, useRef, useState } from 'react'
import { motion, animate, useMotionValue, useSpring, useMotionTemplate } from 'motion/react'
import { useSlide, EASE, EASE_IO } from './ctx'

/** Positionnement absolu dans le canevas 1920×1080. */
export function Box({ x, y, w, h, style, children, ...rest }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }} {...rest}>
      {children}
    </div>
  )
}

/** Apparition : montée + flou → net. */
export function Reveal({ as = 'div', delay = 0, y = 36, x = 0, blur = 8, scale = 1, rotate = 0, duration = 0.9, children, ...rest }) {
  const { base } = useSlide()
  const Comp = motion[as]
  return (
    <Comp
      initial={{ opacity: 0, y, x, scale, rotate, filter: `blur(${blur}px)` }}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, filter: 'blur(0px)' }}
      transition={{ duration, delay: base + delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/** Texte découpé lettre par lettre (ou mot par mot) qui surgit d'un masque. */
export function SplitText({ text, delay = 0, stagger = 0.022, mode = 'chars', duration = 1, className, style }) {
  const { base } = useSlide()
  const words = fr(text).split(' ')
  let n = 0
  return (
    <span className={className} style={style} aria-label={text} role="text">
      {words.map((w, wi) => (
        <span key={wi}>
          <span className="st-word" aria-hidden="true">
            {(mode === 'chars' ? Array.from(w) : [w]).map((c, ci) => (
              <motion.span
                key={ci}
                className="st-char"
                initial={{ y: '118%', rotate: mode === 'chars' ? 7 : 3 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration, ease: EASE, delay: base + delay + n++ * stagger }}
              >
                {c}
              </motion.span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  )
}

/** Titre multi-lignes. lines: string | { t, className } */
export function Title({ lines, className = 'h1', delay = 0, stagger = 0.022, mode = 'chars', lineGap = 0.12, style }) {
  let acc = delay
  return (
    <h1 className={className} style={{ margin: 0, ...style }}>
      {lines.map((l, i) => {
        const t = typeof l === 'string' ? l : l.t
        const cls = typeof l === 'string' ? undefined : l.className
        const d = acc
        acc += (mode === 'chars' ? t.length * stagger * 0.55 : t.split(' ').length * stagger) + lineGap
        return (
          <span key={i} style={{ display: 'block' }}>
            <SplitText text={t} delay={d} stagger={stagger} mode={mode} className={cls} />
          </span>
        )
      })}
    </h1>
  )
}

/** Paragraphe révélé mot par mot (flou → net). */
export function WordReveal({ text, delay = 0, stagger = 0.03, className, style, as = 'p' }) {
  const { base } = useSlide()
  const Tag = as
  const words = fr(text).split(' ')
  return (
    <Tag className={className} style={style}>
      {words.map((w, i) => (
        <span key={i}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: EASE, delay: base + delay + i * stagger }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}

/** Espaces insécables à la française (avant ? ! : ; » et après «). */
export const fr = (t) => t.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+/<>'

/** Texte « décodé » façon terminal. */
export function Scramble({ text, delay = 0, duration = 900, className, style }) {
  const { base } = useSlide()
  const [out, setOut] = useState(' ')
  useEffect(() => {
    let raf
    let start
    const timer = setTimeout(() => {
      const tick = (now) => {
        if (!start) start = now
        const p = Math.min(1, (now - start) / duration)
        const revealed = Math.floor(p * text.length)
        let s = ''
        for (let i = 0; i < text.length; i++) {
          const c = text[i]
          if (c === ' ' || i < revealed) s += c
          else if (i < revealed + 8) s += GLYPHS[(Math.random() * GLYPHS.length) | 0]
        }
        setOut(s || ' ')
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, (base + delay) * 1000)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [text, base, delay, duration])
  return (
    <span className={className} style={style} aria-label={text}>
      {out}
    </span>
  )
}

/** Compteur animé. */
export function Counter({ to, from = 0, delay = 0, duration = 1.6, prefix = '', suffix = '', pad = 0, decimals = 0 }) {
  const ref = useRef(null)
  const { base } = useSlide()
  const fmt = (v) => prefix + (decimals ? v.toFixed(decimals) : String(Math.round(v)).padStart(pad, '0')) + suffix
  useEffect(() => {
    const ctrl = animate(from, to, {
      duration,
      delay: base + delay,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = fmt(v)
      },
    })
    return () => ctrl.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, from, base, delay, duration])
  return <span ref={ref}>{fmt(from)}</span>
}

/** Bandeau défilant infini. */
export function Marquee({ items, speed = 40, reverse = false, className, style, sep = '✦' }) {
  const chunk = items.map((t) => `${t}  ${sep}  `).join('')
  const half = chunk.repeat(3)
  return (
    <div className={`marquee ${className || ''}`} style={style}>
      <motion.div
        className="marquee-track"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
      >
        <span style={{ whiteSpace: 'pre' }}>{half}</span>
        <span style={{ whiteSpace: 'pre' }}>{half}</span>
      </motion.div>
    </div>
  )
}

/** Carte inclinable en 3D avec reflet qui suit la souris. */
export function TiltCard({ children, max = 9, className = '', style, glare = true, ...rest }) {
  const ref = useRef(null)
  const rx = useSpring(0, { stiffness: 180, damping: 18 })
  const ry = useSpring(0, { stiffness: 180, damping: 18 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const go = useSpring(0, { stiffness: 200, damping: 30 })
  const bg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.45), transparent 55%)`
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    gx.set(px * 100)
    gy.set(py * 100)
    go.set(1)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
    go.set(0)
  }
  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ ...style, rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-hover
      {...rest}
    >
      {children}
      {glare && <motion.div className="glare" style={{ background: bg, opacity: go }} />}
    </motion.div>
  )
}

/** Effet magnétique sur un bouton. */
export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 })
  return (
    <motion.div
      ref={ref}
      style={{ x, y, display: 'inline-block' }}
      onPointerMove={(e) => {
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Tracé SVG qui se dessine. */
export function Draw({ d, delay = 0, duration = 1.2, ease = EASE_IO, ...rest }) {
  const { base } = useSlide()
  return (
    <motion.path
      d={d}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ pathLength: { duration, delay: base + delay, ease }, opacity: { duration: 0.01, delay: base + delay } }}
      {...rest}
    />
  )
}

/** Petit sur-titre (carré + texte décodé). */
export function Kicker({ children, delay = 0, style }) {
  const { base } = useSlide()
  return (
    <div className="kicker mono" style={style}>
      <motion.span
        className="kicker-sq"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: base + delay, type: 'spring', stiffness: 260, damping: 16 }}
      />
      <Scramble text={children} delay={delay + 0.1} />
    </div>
  )
}

/** Ligne horizontale qui se trace. */
export function Rule({ delay = 0, style, origin = 'left' }) {
  const { base } = useSlide()
  return (
    <motion.div
      style={{ height: 1.5, background: 'var(--line)', transformOrigin: origin === 'left' ? '0 50%' : '100% 50%', ...style }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.2, delay: base + delay, ease: EASE_IO }}
    />
  )
}

/** Petit cercle numéroté. */
export function Num({ n, size = 52, fill = 'var(--fill)', ink = 'var(--on-fill)', style }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: fill,
        color: ink,
        display: 'inline-grid',
        placeItems: 'center',
        fontFamily: 'var(--f-mono)',
        fontWeight: 700,
        fontSize: size * 0.36,
        flex: 'none',
        ...style,
      }}
    >
      {n}
    </span>
  )
}

/** Surligneur jaune qui balaie le texte. */
export function Marker({ children, delay = 0, color = '#ffd60a', ink, style }) {
  const { base } = useSlide()
  return (
    <motion.span
      style={{
        backgroundImage: `linear-gradient(${color}, ${color})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '0 88%',
        boxDecorationBreak: 'clone',
        WebkitBoxDecorationBreak: 'clone',
        padding: '0 0.1em',
        margin: '0 -0.1em',
        ...style,
      }}
      initial={{ backgroundSize: '0% 42%', color: ink || 'inherit' }}
      animate={{ backgroundSize: '100% 42%' }}
      transition={{ delay: base + delay, duration: 0.9, ease: EASE_IO }}
    >
      {children}
    </motion.span>
  )
}
