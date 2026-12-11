import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react'
import { EASE, EASE_IO } from './ctx'
import { SplitText, Magnetic } from './fx'

export const THEME_BG = { dark: '#0a0a0a', light: '#f3f2ec', yellow: '#ffd60a' }

/* ---------------------------------------------------------------
   Fond : couleur animée + grille parallaxe + halo qui suit la souris + grain
---------------------------------------------------------------- */
export function Background({ theme }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.4)
  const sx = useSpring(mx, { stiffness: 35, damping: 18 })
  const sy = useSpring(my, { stiffness: 35, damping: 18 })
  const gx = useTransform(sx, (v) => `${v * 100}%`)
  const gy = useTransform(sy, (v) => `${v * 100}%`)
  const glow = useMotionTemplate`radial-gradient(48vw circle at ${gx} ${gy}, var(--glow), transparent 70%)`
  const gridX = useTransform(sx, (v) => (v - 0.5) * -40)
  const gridY = useTransform(sy, (v) => (v - 0.5) * -40)

  useEffect(() => {
    const f = (e) => {
      mx.set(e.clientX / window.innerWidth)
      my.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('pointermove', f)
    return () => window.removeEventListener('pointermove', f)
  }, [mx, my])

  return (
    <div className="bg" aria-hidden="true">
      <motion.div
        className="bg-color"
        initial={false}
        animate={{ backgroundColor: THEME_BG[theme] }}
        transition={{ duration: 0.9, ease: EASE }}
      />
      <motion.div className="bg-grid" style={{ x: gridX, y: gridY }} />
      <motion.div className="bg-glow" style={{ background: glow }} />
      <div className="bg-grain" />
    </div>
  )
}

/* ---------------------------------------------------------------
   Curseur personnalisé (point + anneau élastique)
---------------------------------------------------------------- */
export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 420, damping: 32, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 420, damping: 32, mass: 0.6 })
  const [hover, setHover] = useState(false)
  const [down, setDown] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = (e) => {
      if (e.pointerType === 'touch') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHover(!!e.target.closest?.('button, a, [data-hover]'))
    }
    const dn = () => setDown(true)
    const up = () => setDown(false)
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', dn)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', dn)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: hover ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: rx, y: ry }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: down ? 0.7 : hover ? 1.9 : 1,
          backgroundColor: hover ? 'rgba(255,214,10,0.25)' : 'rgba(255,214,10,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
    </>
  )
}

/* ---------------------------------------------------------------
   Rideau de transition entre les grandes parties
---------------------------------------------------------------- */
export const CURTAIN_T = 1.7
export function Curtain({ section, onDone }) {
  const frames = { y: ['100%', '0%', '0%', '-100%'] }
  const times = [0, 0.28, 0.7, 1]
  return (
    <div className="curtain" aria-hidden="true">
      <motion.div
        className="curtain-panel y"
        initial={{ y: '100%' }}
        animate={frames}
        transition={{ duration: CURTAIN_T, times, ease: [EASE_IO, 'linear', EASE_IO] }}
      />
      <motion.div
        className="curtain-panel k"
        initial={{ y: '100%' }}
        animate={frames}
        transition={{ duration: CURTAIN_T - 0.18, delay: 0.09, times, ease: [EASE_IO, 'linear', EASE_IO] }}
        onAnimationComplete={onDone}
      >
        <div className="curtain-inner">
          <motion.div
            className="curtain-num"
            initial={{ y: '40%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8, ease: EASE }}
          >
            {section.n}
          </motion.div>
          <div>
            <motion.div
              className="curtain-kick"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
            >
              Partie {section.n} / 05
            </motion.div>
            <div className="curtain-title">
              <SplitText text={section.title} delay={0.42} stagger={0.014} />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ---------------------------------------------------------------
   HUD : marque, section, compteur, étapes, boutons, progression
---------------------------------------------------------------- */
function Roll({ value }) {
  return (
    <span className="roll">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const Arrow = ({ dir = 1 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    {dir > 0 ? <path d="M5 12h14M13 6l6 6-6 6" /> : <path d="M19 12H5M11 6l-6 6 6 6" />}
  </svg>
)
const GridIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="4" width="6" height="6" rx="1.5" />
    <rect x="14" y="4" width="6" height="6" rx="1.5" />
    <rect x="4" y="14" width="6" height="6" rx="1.5" />
    <rect x="14" y="14" width="6" height="6" rx="1.5" />
  </svg>
)
const FsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
)

function useElapsed() {
  const [start, setStart] = useState(() => Date.now())
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = Math.max(0, Math.floor((now - start) / 1000))
  const txt = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
  return [txt, () => setStart(Date.now())]
}

export function Hud({ index, total, section, step, steps, ticks, onPrev, onNext, onOverview, onFullscreen, timerResetRef }) {
  const [elapsed, reset] = useElapsed()
  useEffect(() => {
    if (timerResetRef) timerResetRef.current = reset
  })
  const progress = (index + (steps ? step / (steps + 1) : 0) + 1) / total

  return (
    <div className="hud">
      <motion.div
        className="hud-top"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
      >
        <div className="hud-brand">
          <span className="hud-logo">
            <i />
          </span>
          Zayneb
          <span className="mono" style={{ color: 'var(--muted)', fontSize: 14, marginLeft: 6 }}>
            BTS Comptabilité
          </span>
        </div>
        <div className="hud-meta">
          <div className="hud-section mono" style={{ fontSize: 15 }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={section ? section.n : 'none'}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {section ? `${section.n} — ${section.title}` : 'Exposé · 2026 — 2027'}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="hud-count">
            <Roll value={String(index + 1).padStart(2, '0')} />
            <span style={{ color: 'var(--faint)' }}>/ {String(total).padStart(2, '0')}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hud-bottom"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
      >
        <div className="hud-hints">
          <span className="hud-timer" title="T pour réinitialiser">
            <span className="dot-live" style={{ color: 'var(--accent-text)' }} />
            {elapsed}
          </span>
          <span className="mono" style={{ fontSize: 13, display: 'flex', alignItems: 'center' }}>
            <span className="kbd">←</span>
            <span className="kbd">→</span>
            naviguer
          </span>
          <span className="mono" style={{ fontSize: 13, display: 'flex', alignItems: 'center' }}>
            <span className="kbd">G</span>
            vue d'ensemble
          </span>
          <span className="mono" style={{ fontSize: 13, display: 'flex', alignItems: 'center' }}>
            <span className="kbd">F</span>
            plein écran
          </span>
        </div>

        <AnimatePresence>
          {steps > 0 && (
            <motion.div
              className="hud-steps"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {Array.from({ length: steps + 1 }, (_, i) => (
                <motion.span
                  key={i}
                  className="hud-step"
                  animate={{ width: i === step ? 36 : 8, backgroundColor: i <= step ? 'var(--fg)' : 'var(--line)' }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="hud-btns">
          <Magnetic>
            <button className="hud-btn" onClick={onFullscreen} aria-label="Plein écran">
              <FsIcon />
            </button>
          </Magnetic>
          <Magnetic>
            <button className="hud-btn" onClick={onOverview} aria-label="Vue d'ensemble">
              <GridIcon />
            </button>
          </Magnetic>
          <Magnetic>
            <button className="hud-btn" onClick={onPrev} aria-label="Précédent">
              <Arrow dir={-1} />
            </button>
          </Magnetic>
          <Magnetic>
            <button className="hud-btn primary" onClick={onNext} aria-label="Suivant">
              <Arrow dir={1} />
            </button>
          </Magnetic>
        </div>
      </motion.div>

      <div className="hud-progress">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress }}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        />
      </div>
      <div className="hud-ticks">
        {ticks.map((t) => (
          <i key={t} style={{ left: `${(t / total) * 100}%` }} />
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------
   Vue d'ensemble (grille de toutes les slides)
---------------------------------------------------------------- */
export function Overview({ slides, sections, current, onPick, onClose }) {
  return (
    <motion.div
      className="overview"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      onClick={onClose}
    >
      <div className="overview-head">
        <motion.h2 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: EASE }}>
          Vue d'ensemble
        </motion.h2>
        <span className="mono" style={{ color: 'rgba(255,255,255,.5)', fontSize: 13 }}>
          Échap pour fermer · cliquez sur une slide
        </span>
      </div>
      <div className="overview-grid">
        {slides.map((s, i) => (
          <motion.button
            key={s.id}
            className={`ov-tile ${i === current ? 'current' : ''}`}
            data-theme={s.theme}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.04 * i, duration: 0.6, ease: EASE }}
            whileHover={{ y: -8, scale: 1.03 }}
            onClick={(e) => {
              e.stopPropagation()
              onPick(i)
            }}
          >
            <span className="ov-num">
              {String(i + 1).padStart(2, '0')} {s.section ? `· ${sections[s.section].n}` : ''}
            </span>
            <span className="ov-title">{s.title}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
