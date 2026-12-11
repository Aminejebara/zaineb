import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, MotionConfig, animate } from 'motion/react'
import { SLIDES, SECTIONS } from './slides'
import { SlideCtx, EASE_IO, EASE_IN } from './components/ctx'
import { Background, Cursor, Curtain, Hud, Overview } from './components/chrome'

const LAST = SLIDES.length - 1
const CURTAIN_BASE = 0.75 // délai d’entrée du contenu quand le rideau passe
const BOOT_BASE = 0.35 // délai d’entrée pendant que l’écran de chargement s’efface

const parseHash = () => {
  const m = window.location.hash.match(/(\d+)/)
  const n = m ? parseInt(m[1], 10) - 1 : 0
  return Math.min(Math.max(n, 0), LAST)
}

const slideVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.3, ease: 'easeOut' } },
  exit: (dir) => ({
    opacity: 0,
    x: dir * -90,
    scale: 0.98,
    filter: 'blur(8px)',
    transition: { duration: 0.36, ease: EASE_IN },
  }),
}

const SECTION_TICKS = SLIDES.map((s, i) => (i > 0 && s.section !== SLIDES[i - 1].section ? i : null)).filter((v) => v !== null)

/* Écran de chargement : compteur 000 → 100 puis volet vers le haut */
function Loader({ onDone }) {
  const ref = useRef(null)
  useEffect(() => {
    const ctrl = animate(0, 100, {
      duration: 1.3,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v)).padStart(3, '0')
      },
      onComplete: () => {
        const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
        fonts.then(() => setTimeout(onDone, 120))
      },
    })
    return () => ctrl.stop()
  }, [onDone])
  return (
    <motion.div className="loader" exit={{ y: '-100%', transition: { duration: 0.85, ease: EASE_IO } }}>
      <div className="loader-top mono">
        <span>Détecter & analyser les écarts de planification</span>
        <span>BTS Comptabilité</span>
      </div>
      <div className="loader-num" ref={ref}>
        000
      </div>
      <motion.div className="loader-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }} />
    </motion.div>
  )
}

export default function App() {
  const [nav, setNavState] = useState(() => ({ index: parseHash(), step: 0, dir: 1, base: BOOT_BASE }))
  const navRef = useRef(nav)
  const setNav = useCallback((n) => {
    navRef.current = n
    setNavState(n)
  }, [])

  const [booted, setBooted] = useState(false)
  const [curtain, setCurtain] = useState(null)
  const [overview, setOverview] = useState(false)
  const [scale, setScale] = useState(1)
  const [idle, setIdle] = useState(false)
  const timerReset = useRef(null)
  const hasCursor = useMemo(() => window.matchMedia('(pointer: fine)').matches, [])

  const slide = SLIDES[nav.index]

  /* ---------- navigation ---------- */
  const goTo = useCallback(
    (index, step = 0) => {
      const cur = navRef.current
      if (index < 0 || index > LAST) return
      if (index === cur.index) {
        setNav({ ...cur, step })
        return
      }
      const dir = index > cur.index ? 1 : -1
      const toSec = SLIDES[index].section
      const withCurtain = dir > 0 && toSec > 0 && toSec !== SLIDES[cur.index].section
      if (withCurtain) setCurtain({ id: Date.now(), section: toSec })
      setNav({ index, step, dir, base: withCurtain ? CURTAIN_BASE : 0 })
    },
    [setNav],
  )

  const next = useCallback(() => {
    const cur = navRef.current
    const steps = SLIDES[cur.index].steps || 0
    if (cur.step < steps) setNav({ ...cur, step: cur.step + 1 })
    else goTo(cur.index + 1)
  }, [goTo, setNav])

  const prev = useCallback(() => {
    const cur = navRef.current
    if (cur.step > 0) setNav({ ...cur, step: cur.step - 1 })
    else if (cur.index > 0) goTo(cur.index - 1, SLIDES[cur.index - 1].steps || 0)
  }, [goTo, setNav])

  const goSection = useCallback((n) => goTo(SLIDES.findIndex((s) => s.section === n)), [goTo])

  const toggleFs = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }, [])

  /* ---------- clavier ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key
      if (overview) {
        if (k === 'Escape' || k === 'g' || k === 'G' || k === 'o' || k === 'O') {
          e.preventDefault()
          setOverview(false)
        }
        return
      }
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) {
        e.preventDefault()
        next()
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) {
        e.preventDefault()
        prev()
      } else if (k === 'Home') goTo(0)
      else if (k === 'End') goTo(LAST)
      else if (k === 'f' || k === 'F') toggleFs()
      else if (k === 'g' || k === 'G' || k === 'o' || k === 'O') setOverview(true)
      else if (k === 't' || k === 'T') timerReset.current?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [overview, next, prev, goTo, toggleFs])

  /* ---------- mise à l’échelle 1920×1080 ---------- */
  useLayoutEffect(() => {
    const f = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080))
    f()
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])

  /* ---------- URL #n ---------- */
  useEffect(() => {
    window.history.replaceState(null, '', `#${nav.index + 1}`)
  }, [nav.index])
  useEffect(() => {
    const f = () => {
      const i = parseHash()
      if (i !== navRef.current.index) goTo(i)
    }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [goTo])

  /* ---------- curseur inactif + focus ---------- */
  useEffect(() => {
    let t
    const wake = () => {
      setIdle(false)
      clearTimeout(t)
      t = setTimeout(() => setIdle(true), 2600)
    }
    const blur = () => {
      const a = document.activeElement
      if (a && a !== document.body && a.blur) a.blur()
    }
    window.addEventListener('pointermove', wake)
    window.addEventListener('pointerup', blur)
    wake()
    return () => {
      clearTimeout(t)
      window.removeEventListener('pointermove', wake)
      window.removeEventListener('pointerup', blur)
    }
  }, [])

  /* ---------- swipe tactile ---------- */
  const touch = useRef(null)
  const onPointerDown = (e) => {
    if (e.pointerType === 'touch') touch.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e) => {
    if (!touch.current || e.pointerType !== 'touch') return
    const dx = e.clientX - touch.current.x
    const dy = e.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)()
  }

  const ctx = useMemo(() => ({ base: nav.base, step: nav.step, goSection }), [nav.base, nav.step, goSection])
  const onBoot = useCallback(() => setBooted(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className={`app ${hasCursor ? 'has-cursor' : ''} ${idle ? 'idle' : ''}`} data-theme={slide.theme}>
        <Background theme={slide.theme} />

        <div className="viewport" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div className="stage" style={{ '--s': scale }}>
            {booted && (
              <>
            <AnimatePresence mode="wait" custom={nav.dir}>
              <motion.section
                key={nav.index}
                className="slide"
                data-theme={slide.theme}
                custom={nav.dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                aria-roledescription="slide"
                aria-label={`${nav.index + 1} / ${SLIDES.length} — ${slide.title}`}
              >
                <SlideCtx.Provider value={ctx}>
                  <slide.Component />
                </SlideCtx.Provider>
              </motion.section>
            </AnimatePresence>

            <Hud
              index={nav.index}
              total={SLIDES.length}
              section={SECTIONS[slide.section]}
              step={nav.step}
              steps={slide.steps || 0}
              ticks={SECTION_TICKS}
              onPrev={prev}
              onNext={next}
              onOverview={() => setOverview(true)}
              onFullscreen={toggleFs}
              timerResetRef={timerReset}
            />
              </>
            )}
          </div>
        </div>

        <AnimatePresence>
          {curtain && (
            <Curtain
              key={curtain.id}
              section={SECTIONS[curtain.section]}
              onDone={() => setCurtain((c) => (c && c.id === curtain.id ? null : c))}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {overview && (
            <Overview
              slides={SLIDES}
              sections={SECTIONS}
              current={nav.index}
              onPick={(i) => {
                setOverview(false)
                goTo(i)
              }}
              onClose={() => setOverview(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>{!booted && <Loader key="loader" onDone={onBoot} />}</AnimatePresence>

        {hasCursor && <Cursor />}
      </div>
    </MotionConfig>
  )
}
