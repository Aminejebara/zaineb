import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useSlide, EASE, EASE_IO } from '../components/ctx'
import { Box, Reveal, Title, WordReveal, Kicker, TiltCard, Marker, SplitText } from '../components/fx'
import { Icon } from '../components/icons'

/* =================================================================
   15 — RECOMMANDATIONS
   ================================================================= */
const RECOS = [
  { t: 'Objectifs clairs', d: 'Fixer des objectifs précis, mesurables et réalistes.', i: 'target' },
  { t: 'Suivi régulier', d: 'Comparer les résultats réels aux prévisions.', i: 'chart' },
  { t: 'Communication', d: 'Améliorer la circulation des informations entre les services.', i: 'chat' },
  { t: 'Responsabilités', d: 'Définir les tâches et les délais de chacun.', i: 'user' },
  { t: 'Formation', d: 'Développer les compétences du personnel.', i: 'cap' },
  { t: 'Outils numériques', d: 'Utiliser des logiciels et des tableaux de suivi adaptés.', i: 'monitor' },
  { t: 'Actions correctives', d: 'Agir sur les causes, et pas seulement sur les conséquences.', i: 'wrench' },
  { t: 'Évaluation', d: 'Vérifier l’efficacité des solutions mises en place.', i: 'check' },
]

export function Recommendations() {
  const { base } = useSlide()
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>04 — Recommandations et bonnes pratiques</Kicker>
      </Box>
      <Box x={140} y={210} w={1640}>
        <Title lines={[{ t: '8 bonnes pratiques', className: 'accent-text' }, 'pour réduire les écarts']} className="h1 sm" style={{ lineHeight: 0.98 }} />
      </Box>
      {RECOS.map((r, k) => {
        const col = k % 4
        const row = Math.floor(k / 4)
        const delay = 0.5 + (row * 4 + col) * 0.07
        return (
          <motion.div
            key={r.t}
            style={{ position: 'absolute', left: 140 + col * 416, top: 400 + row * 284, width: 392, height: 262, transformPerspective: 1000 }}
            initial={{ opacity: 0, y: 90, rotateY: col < 2 ? -40 : 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
            transition={{ delay: base + delay, duration: 1, ease: EASE }}
          >
            <TiltCard className="reco-card" max={10} style={{ height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ color: '#ffd60a' }}>
                  <Icon name={r.i} size={54} delay={delay + 0.4} />
                </span>
                <span className="mono faint" style={{ fontSize: 15 }}>
                  0{k + 1}
                </span>
              </div>
              <div style={{ marginTop: 'auto' }}>
                <div className="h3" style={{ fontSize: 30 }}>
                  {r.t}
                </div>
                <p className="small muted" style={{ marginTop: 10, fontSize: 19.5 }}>
                  {r.d}
                </p>
              </div>
            </TiltCard>
          </motion.div>
        )
      })}
    </>
  )
}

/* =================================================================
   16 — FACTEURS DE RÉUSSITE
   ================================================================= */
const FACTORS = [
  'L’engagement de la direction et le soutien des responsables.',
  'La participation du personnel concerné.',
  'La fiabilité des informations utilisées pour l’analyse.',
  'Un suivi régulier des actions correctives.',
  'La volonté d’améliorer continuellement les méthodes de travail.',
]

function Orbit({ active }) {
  const { base } = useSlide()
  const C = 310
  const R = 236
  const pos = (i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180
    return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) }
  }
  const p = pos(active)
  return (
    <div style={{ position: 'relative', width: 620, height: 620 }}>
      <svg width="620" height="620" style={{ position: 'absolute', inset: 0, overflow: 'visible' }} fill="none">
        <motion.circle
          cx={C}
          cy={C}
          r={R}
          stroke="#0a0a0a"
          strokeWidth="2"
          strokeDasharray="3 12"
          strokeLinecap="round"
          initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 360 }}
          transition={{ opacity: { delay: base + 0.3, duration: 1 }, scale: { delay: base + 0.3, duration: 1.4, ease: EASE }, rotate: { duration: 60, repeat: Infinity, ease: 'linear' } }}
          style={{ originX: '50%', originY: '50%' }}
        />
        <circle cx={C} cy={C} r={R - 70} stroke="rgba(10,10,10,.08)" strokeWidth="1.5" />
        <motion.line
          x1={C}
          y1={C}
          stroke="#0a0a0a"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ x2: C, y2: C, opacity: 0 }}
          animate={{ x2: p.x, y2: p.y, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 16, opacity: { delay: base + 1.4 } }}
        />
      </svg>
      {[0, 1, 2].map((k) => (
        <motion.div
          key={k}
          style={{ position: 'absolute', left: C - 110, top: C - 110, width: 220, height: 220, borderRadius: '50%', border: '2px solid #ffd60a' }}
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: [1, 2.3], opacity: [0.9, 0] }}
          transition={{ delay: base + 1.2 + k * 0.9, duration: 2.7, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
      <motion.div
        style={{
          position: 'absolute',
          left: C - 110,
          top: C - 110,
          width: 220,
          height: 220,
          borderRadius: '50%',
          background: '#ffd60a',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
          boxShadow: '0 30px 70px -20px rgba(255,190,0,.7)',
        }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: base + 0.5, type: 'spring', stiffness: 200, damping: 13 }}
      >
        <div>
          <div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
            Facteurs de
          </div>
          <div className="h3" style={{ fontSize: 40 }}>
            Réussite
          </div>
        </div>
      </motion.div>
      {FACTORS.map((_, i) => {
        const q = pos(i)
        const on = i === active
        return (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              left: q.x - 38,
              top: q.y - 38,
              width: 76,
              height: 76,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--f-display)',
              fontWeight: 800,
              fontSize: 30,
              boxShadow: '0 0 0 8px var(--paper)',
            }}
            initial={{ scale: 0 }}
            animate={{ scale: on ? 1.25 : 1, backgroundColor: on ? '#ffd60a' : '#0a0a0a', color: on ? '#0a0a0a' : '#ffd60a' }}
            transition={{ scale: { type: 'spring', stiffness: 300, damping: 15, delay: on ? 0 : base + 0.8 + i * 0.1 }, backgroundColor: { duration: 0.3 }, color: { duration: 0.3 } }}
          >
            {i + 1}
          </motion.div>
        )
      })}
    </div>
  )
}

export function Success() {
  const { base } = useSlide()
  const [active, setActive] = useState(0)
  const [hovering, setHovering] = useState(false)
  useEffect(() => {
    if (hovering) return
    const id = setInterval(() => setActive((a) => (a + 1) % 5), 2400)
    return () => clearInterval(id)
  }, [hovering])

  return (
    <>
      <Box x={140} y={160}>
        <Kicker>04 — Facteurs de réussite</Kicker>
      </Box>
      <Box x={140} y={222} w={760}>
        <Title lines={['Les clés', 'du succès']} style={{ fontSize: 96 }} />
      </Box>
      <Reveal delay={0.2} scale={0.85} blur={10} style={{ position: 'absolute', left: 170, top: 420 }}>
        <div style={{ transform: 'scale(0.86)', transformOrigin: '0 0' }}>
          <Orbit active={active} />
        </div>
      </Reveal>

      <Box x={860} y={180} w={920}>
        {FACTORS.map((f, i) => {
          const on = i === active
          return (
            <motion.div
              key={f}
              onHoverStart={() => {
                setHovering(true)
                setActive(i)
              }}
              onHoverEnd={() => setHovering(false)}
              style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 26, height: 112, padding: '0 30px', borderRadius: 24, marginBottom: 12 }}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: base + 0.5 + i * 0.1, duration: 0.9, ease: EASE }}
              data-hover
            >
              <motion.div
                style={{ position: 'absolute', inset: 0, borderRadius: 24, background: '#ffffff', boxShadow: '0 20px 50px -30px rgba(0,0,0,.35)' }}
                initial={false}
                animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.96 }}
                transition={{ duration: 0.4, ease: EASE }}
              />
              <motion.div
                style={{ position: 'absolute', left: 0, top: 22, bottom: 22, width: 6, borderRadius: 6, background: '#ffd60a', transformOrigin: '50% 50%' }}
                initial={false}
                animate={{ scaleY: on ? 1 : 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              />
              <span className="mono" style={{ position: 'relative', fontSize: 18, fontWeight: 700, width: 40, opacity: on ? 1 : 0.4 }}>
                0{i + 1}
              </span>
              <motion.span
                className="h3"
                style={{ position: 'relative', fontSize: 30, fontWeight: 650 }}
                animate={{ opacity: on ? 1 : 0.55, x: on ? 6 : 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {f}
              </motion.span>
            </motion.div>
          )
        })}
      </Box>

      <Reveal delay={1.4} y={50} style={{ position: 'absolute', left: 860, top: 820, width: 920, height: 130 }}>
        <div className="card solid" style={{ height: '100%', display: 'flex', alignItems: 'center', gap: 26, padding: '0 40px' }}>
          <span style={{ color: '#ffd60a', flex: 'none' }}>
            <Icon name="check" size={52} delay={1.6} />
          </span>
          <span className="h3" style={{ fontSize: 30, color: '#fafaf8' }}>
            Une solution est efficace si elle <span style={{ color: '#ffd60a' }}>réduit réellement l’écart</span> et évite sa répétition.
          </span>
        </div>
      </Reveal>
    </>
  )
}

/* =================================================================
   17 — CONCLUSION
   ================================================================= */
const CYCLE = ['Suivre les activités', 'Analyser les écarts', 'Identifier les causes', 'Appliquer des actions correctives']

function Cycle() {
  const { base } = useSlide()
  const [active, setActive] = useState(0)
  const C = 360
  const R = 250
  const circ = 2 * Math.PI * R
  const dash = 200
  const period = 8
  useEffect(() => {
    let id
    const t = setTimeout(() => {
      id = setInterval(() => setActive((a) => (a + 1) % 4), (period / 4) * 1000)
    }, (base + 1.4) * 1000)
    return () => {
      clearTimeout(t)
      clearInterval(id)
    }
  }, [base])
  const pos = (i) => {
    const a = ((-90 + i * 90) * Math.PI) / 180
    return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) }
  }
  const headOffset = (dash / circ) * 360
  return (
    <div style={{ position: 'relative', width: 720, height: 720 }}>
      <svg width="720" height="720" style={{ position: 'absolute', inset: 0, overflow: 'visible' }} fill="none">
        <motion.circle
          cx={C}
          cy={C}
          r={R}
          stroke="rgba(10,10,10,.14)"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: base + 0.3, duration: 1.4, ease: EASE_IO }}
          style={{ rotate: -90, originX: '50%', originY: '50%' }}
        />
        <motion.g
          initial={{ rotate: -90 - headOffset, opacity: 0 }}
          animate={{ rotate: 270 - headOffset, opacity: 1 }}
          transition={{ rotate: { duration: period, repeat: Infinity, ease: 'linear', delay: base + 1.4 }, opacity: { delay: base + 1.4, duration: 0.3 } }}
          style={{ originX: '360px', originY: '360px' }}
        >
          <circle cx={C} cy={C} r={R} stroke="#ffd60a" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${dash} ${circ}`} />
          <circle cx={C} cy={C} r={R + 30} stroke="transparent" />
        </motion.g>
        {[45, 135, 225, 315].map((deg, i) => {
          const a = (deg * Math.PI) / 180
          const x = C + R * Math.cos(a)
          const y = C + R * Math.sin(a)
          return (
            <motion.path
              key={deg}
              d="M-10 -12 L10 0 L-10 12"
              stroke="#0a0a0a"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform={`translate(${x} ${y}) rotate(${deg + 90})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: base + 1.2 + i * 0.1 }}
            />
          )
        })}
      </svg>

      <Reveal delay={1.0} scale={0.6} blur={6} style={{ position: 'absolute', left: C - 120, top: C - 100, width: 240, textAlign: 'center' }}>
        <motion.div
          style={{ width: 70, height: 70, margin: '0 auto 16px', borderRadius: 20, background: '#0a0a0a', color: '#ffd60a', display: 'grid', placeItems: 'center' }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20V4M5 11l7-7 7 7" />
          </svg>
        </motion.div>
        <div className="h3" style={{ fontSize: 28 }}>
          Organisation
          <br />& performance
        </div>
      </Reveal>

      {CYCLE.map((c, i) => {
        const p = pos(i)
        const on = active === i
        return (
          <motion.div
            key={c}
            style={{ position: 'absolute', left: p.x - 118, top: p.y - 50, width: 236, height: 100 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: on ? 1.08 : 1, opacity: 1 }}
            transition={{ scale: { type: 'spring', stiffness: 260, damping: 16, delay: on ? 0 : base + 0.6 + i * 0.15 }, opacity: { delay: base + 0.6 + i * 0.15 } }}
          >
            <motion.div
              style={{
                height: '100%',
                borderRadius: 22,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '0 20px',
                boxShadow: '0 20px 50px -25px rgba(0,0,0,.4)',
              }}
              animate={{ backgroundColor: on ? '#0a0a0a' : '#ffffff', color: on ? '#fafaf8' : '#0a0a0a' }}
              transition={{ duration: 0.35 }}
            >
              <motion.span
                className="mono"
                style={{ width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 15, fontWeight: 700, flex: 'none' }}
                animate={{ backgroundColor: on ? '#ffd60a' : '#0a0a0a', color: on ? '#0a0a0a' : '#ffd60a' }}
              >
                {i + 1}
              </motion.span>
              <span style={{ fontSize: 21, fontWeight: 650, lineHeight: 1.15 }}>{c}</span>
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}

export function Conclusion() {
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>05 — Conclusion</Kicker>
      </Box>
      <Box x={140} y={222} w={860}>
        <Title lines={['Une démarche', 'continue']} style={{ fontSize: 100 }} />
      </Box>
      <Box x={140} y={450} w={820}>
        <WordReveal
          className="lead"
          style={{ fontSize: 28 }}
          delay={0.5}
          stagger={0.016}
          text="La détection et l’analyse des écarts de planification sont essentielles pour assurer une bonne gestion des activités de l’entreprise."
        />
      </Box>
      {[
        { k: '5 Pourquoi', t: 'approfondissent les causes' },
        { k: 'Ishikawa', t: 'classe et visualise les causes' },
      ].map((c, i) => (
        <Reveal key={c.k} delay={1.0 + i * 0.15} y={40} style={{ position: 'absolute', left: 140 + i * 420, top: 630, width: 400, height: 150 }}>
          <TiltCard className="card" max={6} style={{ height: '100%', padding: 30 }}>
            <span className="pill solid" style={{ height: 34, fontSize: 12 }}>
              {c.k}
            </span>
            <div className="h3" style={{ marginTop: 16, fontSize: 28 }}>
              {c.t}
            </div>
          </TiltCard>
        </Reveal>
      ))}
      <Box x={140} y={830} w={830}>
        <Reveal delay={1.5} y={20}>
          <p className="h3" style={{ fontSize: 34, lineHeight: 1.25 }}>
            La maîtrise des écarts : <Marker delay={2.1}>une démarche continue d’apprentissage et d’amélioration.</Marker>
          </p>
        </Reveal>
      </Box>
      <Reveal delay={0.2} blur={10} scale={0.9} style={{ position: 'absolute', left: 1060, top: 220 }}>
        <Cycle />
      </Reveal>
    </>
  )
}

/* =================================================================
   18 — OUVERTURE
   ================================================================= */
function DotField() {
  const ref = useRef(null)
  const { base } = useSlide()
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const mouse = { x: -9999, y: -9999 }
    const onMove = (e) => {
      const r = c.getBoundingClientRect()
      mouse.x = ((e.clientX - r.left) / r.width) * 1920
      mouse.y = ((e.clientY - r.top) / r.height) * 1080
    }
    window.addEventListener('pointermove', onMove)
    let raf
    const t0 = performance.now() + base * 1000
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = (now) => {
      const t = Math.max(0, (now - t0) / 1000)
      ctx.clearRect(0, 0, 1920, 1080)
      const appear = Math.min(1, t / 1.6)
      for (let y = 18; y < 1080; y += 36) {
        for (let x = 18; x < 1920; x += 36) {
          const d = Math.hypot(x - 1750, y - 1000)
          if (d > appear * 2600) continue
          const w = Math.sin(d * 0.011 - (reduce ? 0 : t) * 1.8) * 0.5 + 0.5
          const md = Math.hypot(x - mouse.x, y - mouse.y)
          const m = Math.max(0, 1 - md / 230)
          const r = 0.9 + w * 1.7 + m * 4.5
          ctx.fillStyle = m > 0.02 ? `rgba(255,214,10,${0.25 + m * 0.75})` : `rgba(250,250,248,${0.05 + w * 0.13})`
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [base])
  return <canvas ref={ref} width="1920" height="1080" style={{ position: 'absolute', inset: 0, width: 1920, height: 1080 }} aria-hidden="true" />
}

export function Opening() {
  const { base } = useSlide()
  return (
    <>
      <DotField />
      <Box x={140} y={160}>
        <Kicker>05 — Ouverture</Kicker>
      </Box>
      <Box x={140} y={260} w={1250}>
        <WordReveal
          className="lead muted"
          style={{ fontSize: 38, lineHeight: 1.35 }}
          delay={0.4}
          stagger={0.03}
          text="Avec la transformation numérique, les entreprises disposent aujourd’hui de nouveaux outils de suivi et de contrôle."
        />
      </Box>
      <Box x={140} y={480} w={1640}>
        <h2 className="h1" style={{ fontSize: 104, lineHeight: 1.02 }}>
          <SplitText text="Comment ces outils peuvent-ils renforcer encore davantage l’analyse des écarts" delay={1.2} mode="words" stagger={0.07} />{' '}
          <motion.span
            style={{ display: 'inline-block', color: '#ffd60a' }}
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: base + 2.2, type: 'spring', stiffness: 260, damping: 10 }}
          >
            ?
          </motion.span>
          <motion.span
            style={{ display: 'inline-block', width: 8, height: 92, background: '#ffd60a', marginLeft: 18, verticalAlign: '-8px' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0, 0] }}
            transition={{ delay: base + 2.5, duration: 1.1, repeat: Infinity, times: [0, 0.01, 0.5, 0.51, 1] }}
          />
        </h2>
      </Box>
    </>
  )
}

/* =================================================================
   19 — MERCI
   ================================================================= */
function Burst({ delay }) {
  const { base } = useSlide()
  const parts = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => {
        const a = (i / 42) * Math.PI * 2 + Math.random() * 0.3
        const d = 380 + Math.random() * 520
        return {
          x: Math.cos(a) * d,
          y: Math.sin(a) * d * 0.6,
          r: Math.random() * 720 - 360,
          s: 10 + Math.random() * 22,
          c: i % 3 === 0 ? '#fafaf8' : '#0a0a0a',
          round: i % 4 === 0,
        }
      }),
    [],
  )
  return (
    <div style={{ position: 'absolute', left: 960, top: 420, width: 0, height: 0 }} aria-hidden="true">
      {parts.map((p, i) => (
        <motion.span
          key={i}
          style={{ position: 'absolute', width: p.s, height: p.s, marginLeft: -p.s / 2, marginTop: -p.s / 2, background: p.c, borderRadius: p.round ? '50%' : 3 }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 260], opacity: [0, 1, 0], rotate: p.r, scale: [0, 1, 0.6] }}
          transition={{ delay: base + delay, duration: 2.2, ease: [0.1, 0.8, 0.3, 1], times: [0, 0.4, 1] }}
        />
      ))}
    </div>
  )
}

export function Thanks() {
  const { base } = useSlide()
  const letters = Array.from('MERCI')
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>Fin de l’exposé</Kicker>
      </Box>
      <Burst delay={1.25} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center' }}>
        <h1 className="display" style={{ fontSize: 380, lineHeight: 0.85, letterSpacing: '-0.01em', fontStretch: '100%' }} aria-label="Merci">
          {letters.map((l, i) => (
            <motion.span
              key={i}
              className="merci-letter"
              initial={{ y: -900, rotate: (i - 2) * 25, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              whileHover={{ y: -50, rotate: (i % 2 ? 1 : -1) * 10, transition: { type: 'spring', stiffness: 400, damping: 10 } }}
              transition={{ delay: base + 0.2 + i * 0.12, type: 'spring', stiffness: 170, damping: 13, mass: 1.1 }}
              data-hover
            >
              {l}
            </motion.span>
          ))}
        </h1>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center' }}>
        <Title lines={['pour votre attention.']} className="h1" style={{ fontSize: 88 }} delay={1.2} />
      </div>
      <Reveal delay={1.9} y={30} style={{ position: 'absolute', left: 0, right: 0, top: 770, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22 }}>
        <span className="pill black" style={{ height: 56, fontSize: 18, padding: '0 28px' }}>
          <span className="dot-live" /> Des questions ?
        </span>
        <span className="mono" style={{ fontSize: 16, opacity: 0.7 }}>
          Zayneb · BTS Comptabilité · 2026 – 2027
        </span>
      </Reveal>
    </>
  )
}
