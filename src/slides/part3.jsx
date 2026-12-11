import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useSlide, EASE, EASE_IO } from '../components/ctx'
import { Box, Reveal, Title, WordReveal, Kicker, Counter, TiltCard, Draw } from '../components/fx'
import { Icon } from '../components/icons'

/* =================================================================
   11 — LE CAS
   ================================================================= */
const CONSEQ = [
  'Un retard dans la transmission des informations financières.',
  'Des difficultés pour la direction dans la prise de décision.',
  'Une perturbation de l’organisation interne.',
]

export function Case() {
  const { base } = useSlide()
  const W = 900
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>03 — Présentation d’une situation concrète</Kicker>
      </Box>
      <Box x={140} y={222} w={960}>
        <Title lines={['Les états financiers', { t: 'du mois', className: 'accent-text' }]} />
      </Box>
      <Box x={140} y={420} w={900}>
        <WordReveal
          className="lead muted"
          style={{ fontSize: 28 }}
          delay={0.5}
          stagger={0.014}
          text="Une entreprise prévoit de préparer ses états financiers mensuels en cinq jours. En réalité, le service comptable termine le travail en huit jours."
        />
      </Box>

      {[
        { k: 'Prévu', v: 5, cls: '' },
        { k: 'Réalisé', v: 8, cls: '' },
        { k: 'Écart', v: 3, cls: 'gap', prefix: '+\u2009' },
      ].map((s, i) => (
        <Reveal key={s.k} delay={0.9 + i * 0.15} y={60} style={{ position: 'absolute', left: 140 + i * 305, top: 590, width: 285, height: 220 }}>
          <div
            className="card"
            style={{
              height: '100%',
              padding: '26px 30px',
              background: s.cls ? '#ffd60a' : undefined,
              color: s.cls ? '#0a0a0a' : undefined,
              border: s.cls ? 'none' : undefined,
            }}
          >
            <div className="mono" style={{ fontSize: 14, opacity: 0.65 }}>
              {s.k}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 6 }}>
              <span className="display" style={{ fontSize: 150, lineHeight: 0.9, letterSpacing: '0.01em' }}>
                <Counter to={s.v} prefix={s.prefix || ''} delay={1.1 + i * 0.2} duration={1.2} />
              </span>
              <span className="h3" style={{ fontSize: 30 }}>
                jours
              </span>
            </div>
          </div>
        </Reveal>
      ))}

      <Box x={140} y={846} w={W}>
        {[
          { k: 'Prévu', w: 5 / 8 },
          { k: 'Réalisé', w: 1 },
        ].map((b, i) => (
          <div key={b.k} style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 14 }}>
            <span className="mono muted" style={{ width: 110, fontSize: 13 }}>
              {b.k}
            </span>
            <div style={{ position: 'relative', flex: 1, height: 30, borderRadius: 8, background: 'var(--line)', overflow: 'hidden' }}>
              <motion.div
                style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(i === 1 ? 5 / 8 : b.w) * 100}%`, background: 'var(--fg)', transformOrigin: '0 50%' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: base + 1.4 + i * 0.2, duration: 1.1, ease: EASE_IO }}
              />
              {i === 1 && (
                <motion.div
                  className="caution"
                  style={{ position: 'absolute', left: '62.5%', top: 0, bottom: 0, width: '37.5%', transformOrigin: '0 50%' }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: base + 2.6, duration: 0.8, ease: EASE_IO }}
                />
              )}
            </div>
          </div>
        ))}
      </Box>

      <Box x={1160} y={222}>
        <Reveal delay={1.2} className="mono" style={{ color: 'var(--accent-text)', fontSize: 15 }}>
          Conséquences possibles du retard
        </Reveal>
      </Box>
      {CONSEQ.map((c, i) => (
        <motion.div
          key={c}
          style={{ position: 'absolute', left: 1160, top: 280 + i * 225, width: 620, height: 200 }}
          initial={{ opacity: 0, x: 160, rotate: 4 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: base + 1.5 + i * 0.18, duration: 1, ease: EASE }}
        >
          <TiltCard className="card" max={6} style={{ height: '100%', display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px' }}>
            <span
              style={{
                width: 76,
                height: 76,
                borderRadius: 22,
                background: '#ffd60a',
                color: '#0a0a0a',
                display: 'grid',
                placeItems: 'center',
                flex: 'none',
              }}
            >
              <Icon name="alert" size={42} delay={1.7 + i * 0.18} width={3.2} />
            </span>
            <div>
              <div className="mono faint" style={{ fontSize: 13 }}>
                Conséquence 0{i + 1}
              </div>
              <div className="h3" style={{ fontSize: 30, marginTop: 6 }}>
                {c}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </>
  )
}

/* =================================================================
   12 — APPLICATION DES 5 POURQUOI (6 étapes)
   ================================================================= */
const WHYS = [
  'Les factures n’ont pas été enregistrées à temps.',
  'Les factures ont été transmises tardivement.',
  'Les services n’ont pas respecté les délais de transmission.',
  'Il n’existe pas de procédure claire de transmission.',
  'Aucun système de suivi des documents n’a été mis en place.',
]
const ROW = { x0: 140, y0: 300, dx: 66, dy: 108, w: 860, h: 88 }
const rowPos = (i) => ({ left: ROW.x0 + i * ROW.dx, top: ROW.y0 + i * ROW.dy })

export function WhysApplied() {
  const { base, step } = useSlide()
  const level = Math.min(step, 5)
  const done = step >= 6
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>03 — Application · Méthode des 5 Pourquoi</Kicker>
      </Box>
      <Box x={140} y={210} w={1640}>
        <Title lines={['Remonter à la cause fondamentale']} className="h1 sm" />
      </Box>

      {/* connecteurs */}
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} fill="none">
        {WHYS.map((_, k) => {
          const i = k + 1
          const a = rowPos(i - 1)
          const b = rowPos(i)
          const x = a.left + 34
          const d = `M${x} ${a.top + ROW.h} L${x} ${b.top + ROW.h / 2 - 14} Q${x} ${b.top + ROW.h / 2} ${x + 14} ${b.top + ROW.h / 2} L${b.left} ${b.top + ROW.h / 2}`
          return (
            <g key={i}>
              <path d={d} stroke="var(--line)" strokeWidth="2" strokeDasharray="4 6" />
              <motion.path
                d={d}
                stroke="#0a0a0a"
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step >= i ? 1 : 0 }}
                transition={{ duration: 0.5, ease: EASE_IO }}
              />
            </g>
          )
        })}
      </svg>

      {/* problème */}
      <Reveal delay={0.4} x={-60} y={0} className="why-row" style={{ ...rowPos(0), width: ROW.w, background: '#0a0a0a', color: '#fafaf8' }}>
        <span className="pill yellow" style={{ height: 40, fontSize: 14 }}>
          Problème
        </span>
        <span style={{ fontSize: 25, fontWeight: 600 }}>États financiers prêts en 8 jours au lieu de 5.</span>
      </Reveal>

      {WHYS.map((t, k) => {
        const i = k + 1
        const on = step >= i
        return (
          <motion.div
            key={i}
            className="why-row"
            style={{ ...rowPos(i), width: ROW.w }}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: base + 0.5 + i * 0.06, duration: 0.6, ease: EASE }}
          >
            {/* placeholder */}
            <motion.div
              style={{ position: 'absolute', inset: 0, borderRadius: 20, border: '2px dashed rgba(10,10,10,.18)', display: 'flex', alignItems: 'center', paddingLeft: 22 }}
              animate={{ opacity: on ? 0 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="mono faint" style={{ fontSize: 15 }}>
                Pourquoi {i} ? &nbsp;· · ·
              </span>
            </motion.div>
            {/* contenu */}
            <motion.div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 20,
                background: i === 5 ? '#0a0a0a' : '#ffffff',
                color: i === 5 ? '#fafaf8' : '#0a0a0a',
                boxShadow: '0 18px 40px -24px rgba(0,0,0,.35)',
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                padding: '0 24px 0 18px',
              }}
              initial={false}
              animate={{ clipPath: on ? 'inset(0 0% 0 0 round 20px)' : 'inset(0 100% 0 0 round 20px)' }}
              transition={{ duration: 0.7, ease: EASE_IO }}
            >
              <motion.span
                className="pill"
                style={{ height: 40, fontSize: 14, background: '#ffd60a', color: '#0a0a0a' }}
                animate={{ scale: on ? 1 : 0.6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 14, delay: on ? 0.2 : 0 }}
              >
                Pourquoi {i} ?
              </motion.span>
              <motion.span
                style={{ fontSize: 24, fontWeight: 550, letterSpacing: '-0.01em', lineHeight: 1.2 }}
                animate={{ opacity: on ? 1 : 0, x: on ? 0 : 20 }}
                transition={{ duration: 0.5, delay: on ? 0.25 : 0, ease: EASE }}
              >
                {t}
              </motion.span>
            </motion.div>
          </motion.div>
        )
      })}

      {/* cause fondamentale */}
      <Box x={1340} y={300} w={440} h={400}>
        <motion.div
          style={{ position: 'absolute', inset: 0, borderRadius: 30, border: '2px dashed rgba(10,10,10,.2)', display: 'grid', placeItems: 'center', textAlign: 'center' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: done ? 0 : 1 }}
          transition={{ delay: done ? 0 : base + 0.9, duration: 0.4 }}
        >
          <div>
            <div className="display" style={{ fontSize: 120, color: 'rgba(10,10,10,.12)' }}>
              ?
            </div>
            <div className="mono faint" style={{ fontSize: 14 }}>
              Cause fondamentale
            </div>
          </div>
        </motion.div>
        <AnimatePresence>
          {done && (
            <>
              <motion.div
                key="ring"
                style={{ position: 'absolute', inset: 0, borderRadius: 30, border: '4px solid #ffd60a' }}
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 1.35, opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
              />
              <motion.div
                key="card"
                className="card"
                style={{ position: 'absolute', inset: 0, background: '#ffd60a', color: '#0a0a0a', border: 'none', borderRadius: 30, padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 40px 80px -30px rgba(255,180,0,.7)' }}
                initial={{ scale: 1.3, opacity: 0, rotate: -6 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: 15, fontWeight: 700 }}>
                    Cause fondamentale
                  </span>
                  <Icon name="target" size={46} width={3} />
                </div>
                <div className="h2" style={{ fontSize: 40, lineHeight: 1.1 }}>
                  Absence d’une procédure organisée pour la transmission et le suivi des factures.
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </Box>

      {/* jauge de profondeur */}
      <Reveal delay={0.8} y={40} style={{ position: 'absolute', left: 1340, top: 740, width: 440, height: 190 }}>
        <div className="card" style={{ height: '100%', padding: 30 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="mono muted" style={{ fontSize: 13 }}>
              Profondeur de l’analyse
            </span>
            <span className="mono" style={{ fontSize: 15, fontWeight: 700 }}>
              {level}/5
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 22 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} style={{ flex: 1, height: 34, borderRadius: 8, background: 'rgba(10,10,10,.07)', overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', background: n === 5 ? '#0a0a0a' : '#ffd60a', transformOrigin: '0 50%' }}
                  initial={false}
                  animate={{ scaleX: level >= n ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: EASE_IO }}
                />
              </div>
            ))}
          </div>
          <div className="small muted" style={{ marginTop: 20, fontSize: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
            {done ? (
              <>Cause racine identifiée ✓</>
            ) : (
              <>
                <span className="kbd" style={{ margin: 0 }}>
                  →
                </span>
                {step < 5 ? 'poser le pourquoi suivant' : 'révéler la cause fondamentale'}
              </>
            )}
          </div>
        </div>
      </Reveal>
    </>
  )
}

/* =================================================================
   13 — APPLICATION DU DIAGRAMME D’ISHIKAWA (5 étapes de focus)
   ================================================================= */
const BRANCHES = [
  { k: 'Main-d’œuvre', top: true, xe: 330, causes: ['Manque de formation', 'Mauvaise répartition des tâches'] },
  { k: 'Méthodes', top: false, xe: 540, causes: ['Absence de procédure claire', 'Transmission tardive des factures'] },
  { k: 'Matériel', top: true, xe: 750, causes: ['Logiciel comptable lent', 'Problèmes informatiques'] },
  { k: 'Matières', top: false, xe: 960, causes: ['Factures manquantes', 'Documents incomplets'] },
  { k: 'Milieu', top: true, xe: 1170, causes: ['Mauvaise communication', 'Surcharge en fin de mois'] },
]
const SPINE_Y = 300
const RIB_T = [0.28, 0.56]

function geom(b) {
  const sx = b.xe - 180
  const sy = b.top ? 50 : 550
  const pts = RIB_T.map((t) => ({ x: sx + t * (b.xe - sx), y: sy + t * (SPINE_Y - sy) }))
  return { sx, sy, pts }
}

export function Fishbone() {
  const { base, step } = useSlide()
  const [hover, setHover] = useState(null)
  const focus = hover ?? (step > 0 ? step - 1 : null)
  const t0 = base + 0.3
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>03 — Application · Diagramme d’Ishikawa</Kicker>
      </Box>
      <Box x={140} y={210} w={1640}>
        <Title lines={['Les 5M d’un retard de 3 jours']} className="h1 sm" />
      </Box>

      <Box x={140} y={310} w={1640} h={600}>
        <svg width="1640" height="600" viewBox="0 0 1640 600" fill="none" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <Draw d={`M70 ${SPINE_Y} L1400 ${SPINE_Y}`} stroke="#fafaf8" strokeWidth="7" strokeLinecap="round" delay={0.3} duration={1.1} />
          <Draw d={`M28 ${SPINE_Y - 46} L74 ${SPINE_Y} L28 ${SPINE_Y + 46}`} stroke="#fafaf8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" delay={0.3} duration={0.5} />
          {BRANCHES.map((b, i) => {
            const g = geom(b)
            const on = focus === null || focus === i
            const hot = focus === i
            const d0 = 1.1 + i * 0.14
            return (
              <motion.g key={b.k} animate={{ opacity: on ? 1 : 0.16 }} transition={{ duration: 0.4 }}>
                <motion.path
                  d={`M${g.sx} ${g.sy} L${b.xe} ${SPINE_Y}`}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, stroke: '#fafaf8', strokeWidth: 4 }}
                  animate={{ pathLength: 1, stroke: hot ? '#ffd60a' : '#fafaf8', strokeWidth: hot ? 7 : 4 }}
                  transition={{ pathLength: { delay: base + d0, duration: 0.7, ease: EASE_IO }, stroke: { duration: 0.35 }, strokeWidth: { duration: 0.35 } }}
                />
                {g.pts.map((p, j) => (
                  <Draw
                    key={j}
                    d={`M${p.x} ${p.y} L${p.x + 40} ${p.y}`}
                    stroke={hot ? '#ffd60a' : 'rgba(250,250,248,.55)'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    delay={d0 + 0.5 + j * 0.1}
                    duration={0.3}
                  />
                ))}
              </motion.g>
            )
          })}
        </svg>

        {BRANCHES.map((b, i) => {
          const g = geom(b)
          const on = focus === null || focus === i
          const hot = focus === i
          const d0 = 1.1 + i * 0.14
          return (
            <motion.div
              key={b.k}
              animate={{ opacity: on ? 1 : 0.16 }}
              transition={{ duration: 0.4 }}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
            >
              <motion.div
                className="fish-pill"
                style={{ left: g.sx, top: b.top ? 22 : 578, x: '-50%', y: '-50%' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: hot ? 1.12 : 1, opacity: 1, backgroundColor: hot ? '#ffd60a' : '#fafaf8' }}
                transition={{ scale: { type: 'spring', stiffness: 320, damping: 16, delay: hot || focus !== null ? 0 : base + d0 + 0.2 }, opacity: { delay: base + d0 + 0.2 }, backgroundColor: { duration: 0.3 } }}
                data-hover
              >
                {b.k}
              </motion.div>
              {g.pts.map((p, j) => (
                <motion.div
                  key={j}
                  className="fish-cause"
                  style={{ left: p.x + 52, top: p.y, y: '-50%' }}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: hot ? 6 : 0, color: hot ? '#ffd60a' : '#fafaf8' }}
                  transition={{ opacity: { delay: base + d0 + 0.7 + j * 0.1, duration: 0.5 }, x: { duration: 0.4, ease: EASE }, color: { duration: 0.3 } }}
                  data-hover
                >
                  {b.causes[j]}
                </motion.div>
              ))}
            </motion.div>
          )
        })}

        {/* tête : l’effet */}
        <motion.div
          style={{
            position: 'absolute',
            left: 1400,
            top: 210,
            width: 240,
            height: 180,
            borderRadius: 26,
            background: '#ffd60a',
            color: '#0a0a0a',
            padding: '22px 24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
          initial={{ scale: 0, rotate: -12, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ delay: t0 + 0.9, type: 'spring', stiffness: 220, damping: 14 }}
        >
          <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>
            Effet
          </span>
          <span className="h3" style={{ fontSize: 28, lineHeight: 1.08 }}>
            Retard de 3 jours dans le travail
          </span>
        </motion.div>
        <motion.div
          style={{ position: 'absolute', left: 1400, top: 210, width: 240, height: 180, borderRadius: 26, border: '3px solid #ffd60a', pointerEvents: 'none' }}
          initial={{ opacity: 0 }}
          animate={{ scale: [1, 1.18], opacity: [0.7, 0] }}
          transition={{ delay: t0 + 1.6, duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        />
      </Box>

      <Reveal delay={2.2} y={20} style={{ position: 'absolute', left: 140, top: 930, width: 1640, display: 'flex', alignItems: 'center', gap: 16 }}>
        <Icon name="info" size={30} delay={2.3} stroke="#ffd60a" />
        <span className="small muted">
          Ces causes sont des <b style={{ color: 'var(--fg)' }}>hypothèses à vérifier</b> à partir d’informations fiables : le diagramme classe les causes
          possibles, il ne confirme pas seul leur réalité.
        </span>
      </Reveal>
    </>
  )
}

/* =================================================================
   14 — RÉSULTATS DE L’ANALYSE
   ================================================================= */
const FACTORS = ['Le personnel', 'Les méthodes', 'Le matériel', 'Les documents', 'L’environnement']

export function Results() {
  const { base } = useSlide()
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>03 — Résultats de l’analyse</Kicker>
      </Box>
      <Box x={140} y={222} w={1640}>
        <Title lines={['Ce que révèle l’analyse']} />
      </Box>

      <Reveal delay={0.4} y={70} style={{ position: 'absolute', left: 140, top: 350, width: 800, height: 290 }}>
        <TiltCard className="card solid" max={5} style={{ height: '100%', padding: 40 }}>
          <span className="pill yellow" style={{ height: 38, fontSize: 13 }}>
            5 Pourquoi
          </span>
          <p className="lead" style={{ fontSize: 30, marginTop: 24, color: '#fafaf8', maxWidth: 560 }}>
            Approfondit une chaîne de causes et met en évidence <span style={{ color: '#ffd60a', fontWeight: 650 }}>l’absence de procédure de transmission.</span>
          </p>
          <svg width="150" height="230" viewBox="0 0 150 230" style={{ position: 'absolute', right: 40, top: 30 }} fill="none">
            <Draw d="M75 20 L75 200" stroke="rgba(250,250,248,.35)" strokeWidth="3" delay={0.9} duration={1} />
            {[20, 65, 110, 155, 200].map((y, i) => (
              <motion.circle
                key={y}
                cx="75"
                cy={y}
                r={i === 4 ? 16 : 9}
                fill={i === 4 ? '#ffd60a' : '#fafaf8'}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: base + 0.9 + i * 0.2, type: 'spring', stiffness: 400, damping: 14 }}
              />
            ))}
          </svg>
        </TiltCard>
      </Reveal>

      <Reveal delay={0.55} y={70} style={{ position: 'absolute', left: 980, top: 350, width: 800, height: 290 }}>
        <TiltCard className="card solid" max={5} style={{ height: '100%', padding: 40 }}>
          <span className="pill yellow" style={{ height: 38, fontSize: 13 }}>
            Ishikawa
          </span>
          <p className="lead" style={{ fontSize: 30, marginTop: 24, color: '#fafaf8' }}>
            Présente plusieurs facteurs possibles :
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 20 }}>
            {FACTORS.map((f, i) => (
              <motion.span
                key={f}
                className="chip"
                style={{ borderColor: 'rgba(255,214,10,.5)', color: '#ffd60a', height: 46, fontSize: 20 }}
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ backgroundColor: '#ffd60a', color: '#0a0a0a', y: -4 }}
                transition={{ delay: base + 1.0 + i * 0.08, type: 'spring', stiffness: 320, damping: 18 }}
                data-hover
              >
                {f}
              </motion.span>
            ))}
          </div>
        </TiltCard>
      </Reveal>

      <Box x={140} y={700} w={1160}>
        <Title
          lines={['Le retard ne provient pas nécessairement', 'd’une seule erreur individuelle.']}
          className="h2"
          style={{ fontSize: 50 }}
          delay={1.3}
          mode="words"
          stagger={0.05}
        />
        <WordReveal
          className="body muted"
          style={{ marginTop: 22, fontSize: 26, color: 'rgba(10,10,10,.72)' }}
          delay={2.0}
          stagger={0.02}
          text="Il peut aussi être lié à l’organisation du travail et à la circulation des informations entre les services."
        />
      </Box>

      <motion.div
        style={{ position: 'absolute', left: 1400, top: 690, width: 380 }}
        initial={{ scale: 2.6, opacity: 0, rotate: -24 }}
        animate={{ scale: 1, opacity: 1, rotate: -7 }}
        transition={{ delay: base + 2.6, type: 'spring', stiffness: 420, damping: 22, mass: 1.2 }}
      >
        <div className="stamp">
          <div className="mono" style={{ fontSize: 14, fontWeight: 700 }}>
            Avant d’agir
          </div>
          <div className="display" style={{ fontSize: 64, lineHeight: 1, margin: '10px 0' }}>
            Confirmer
          </div>
          <div className="small" style={{ fontSize: 18, fontWeight: 600 }}>
            les causes avant de décider des actions correctives
          </div>
        </div>
      </motion.div>
      <motion.div
        aria-hidden="true"
        style={{ position: 'absolute', left: 1590 - 160, top: 820 - 160, width: 320, height: 320, borderRadius: '50%', border: '2px solid rgba(10,10,10,.4)' }}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 1.6], opacity: [0.8, 0] }}
        transition={{ delay: base + 2.75, duration: 0.8, ease: EASE }}
      />
    </>
  )
}
