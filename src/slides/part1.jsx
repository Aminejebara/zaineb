import { useState } from 'react'
import { motion } from 'motion/react'
import { useSlide, EASE, EASE_IO } from '../components/ctx'
import { Box, Reveal, SplitText, Title, WordReveal, Kicker, Marquee, Counter, TiltCard, Draw } from '../components/fx'

/* =================================================================
   01 — COUVERTURE
   ================================================================= */
export function Cover() {
  const { base } = useSlide()
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>BTS Comptabilité · Exposé</Kicker>
      </Box>

      <Box x={140} y={226} w={1320}>
        <h1 className="display">
          <span style={{ display: 'block' }}>
            <SplitText text="Détecter &" delay={0.15} />
          </span>
          <span style={{ display: 'block' }}>
            <SplitText text="analyser les" delay={0.35} />
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
            <SplitText text="écarts" delay={0.6} className="accent-text" />
            <motion.span
              className="caution"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 92,
                width: 440,
                borderRadius: 20,
                transformOrigin: '0 50%',
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: base + 1.1, duration: 1, ease: EASE_IO }}
            >
              <motion.span
                className="mono"
                style={{
                  background: 'var(--black)',
                  color: 'var(--white)',
                  padding: '14px 22px',
                  borderRadius: 12,
                  fontSize: 22,
                  letterSpacing: '0.12em',
                }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: base + 1.7, type: 'spring', stiffness: 260, damping: 16 }}
              >
                Prévu ≠ Réalisé
              </motion.span>
            </motion.span>
          </span>
          <span style={{ display: 'block' }}>
            <SplitText text="de planification" delay={0.8} />
          </span>
        </h1>
      </Box>

      <Box x={140} y={762} w={1200}>
        <Reveal delay={1.4}>
          <p style={{ fontSize: 40, fontWeight: 450, letterSpacing: '-0.02em', margin: 0 }}>
            Les méthodes des <span className="strong accent-text">5 Pourquoi</span> et d’
            <span className="strong accent-text">Ishikawa</span>
          </p>
        </Reveal>
      </Box>

      {/* Badge rotatif */}
      <Reveal
        delay={1.0}
        scale={0.3}
        rotate={-120}
        blur={0}
        duration={1.4}
        style={{ position: 'absolute', left: 1480, top: 226, width: 300, height: 300 }}
      >
        <motion.svg
          viewBox="0 0 300 300"
          width="300"
          height="300"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        >
          <defs>
            <path id="badge-circle" d="M150,150 m-122,0 a122,122 0 1,1 244,0 a122,122 0 1,1 -244,0" />
          </defs>
          <text fill="var(--fg)" style={{ fontFamily: 'var(--f-mono)', fontSize: 19, fontWeight: 600, letterSpacing: 3 }}>
            <textPath href="#badge-circle" textLength="764" lengthAdjust="spacing">
              5 POURQUOI ✦ ISHIKAWA ✦ ANALYSE DES ÉCARTS ✦ 5M ✦
            </textPath>
          </text>
        </motion.svg>
        <motion.div
          style={{
            position: 'absolute',
            inset: 70,
            borderRadius: '50%',
            background: 'var(--yellow)',
            color: 'var(--black)',
            display: 'grid',
            placeItems: 'center',
            fontFamily: 'var(--f-display)',
            fontWeight: 800,
            fontSize: 110,
            lineHeight: 1,
          }}
          animate={{ y: [0, -8, 0], rotate: [0, -6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          ?
        </motion.div>
      </Reveal>

      <Box x={1480} y={590} w={300}>
        <Reveal delay={1.6}>
          <div className="mono" style={{ color: 'var(--muted)', fontSize: 14 }}>
            Réalisé par
          </div>
          <div className="h2" style={{ fontSize: 56, marginTop: 6 }}>
            Zayneb
          </div>
          <div className="small muted" style={{ marginTop: 8 }}>
            Année universitaire
            <br />
            2026 – 2027
          </div>
        </Reveal>
      </Box>

      {/* Bandeaux croisés */}
      <motion.div
        style={{ position: 'absolute', left: -120, top: 862, width: 2160, rotate: 2.2 }}
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: base + 1.2, duration: 1.4, ease: EASE }}
      >
        <Marquee
          reverse
          speed={60}
          items={['Suivre', 'Comparer', 'Analyser', 'Corriger', 'Améliorer']}
          style={{
            height: 76,
            border: '1.5px solid var(--line)',
            fontFamily: 'var(--f-display)',
            fontWeight: 800,
            fontSize: 44,
            textTransform: 'uppercase',
            color: 'transparent',
            WebkitTextStroke: '1.4px var(--fg)',
            letterSpacing: '-0.01em',
          }}
        />
      </motion.div>
      <motion.div
        style={{ position: 'absolute', left: -120, top: 858, width: 2160, rotate: -2.2 }}
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: base + 1.0, duration: 1.4, ease: EASE }}
      >
        <Marquee
          speed={45}
          items={['Planifier', 'Détecter', 'Analyser', '5 Pourquoi', 'Ishikawa', '5M']}
          style={{
            height: 80,
            background: 'var(--yellow)',
            color: 'var(--black)',
            fontFamily: 'var(--f-display)',
            fontWeight: 800,
            fontSize: 44,
            textTransform: 'uppercase',
            letterSpacing: '-0.01em',
          }}
        />
      </motion.div>
    </>
  )
}

/* =================================================================
   02 — PLAN
   ================================================================= */
const PLAN = [
  { n: '01', t: 'Introduction', d: 'Présentation du sujet ; intérêt et importance du thème ; problématique.' },
  { n: '02', t: 'Cadre théorique et conceptuel', d: 'Concepts clés ; principales notions et méthodes ; outils et techniques.' },
  { n: '03', t: 'Analyse pratique et application', d: 'Présentation d’une situation concrète : un cas d’entreprise.' },
  { n: '04', t: 'Recommandations et bonnes pratiques', d: 'Solutions concrètes ; bonnes pratiques ; facteurs de réussite.' },
  { n: '05', t: 'Conclusion', d: 'Synthèse ; réponse à la problématique ; ouverture.' },
]

function PlanRow({ n, t, d, i, onClick }) {
  const { base } = useSlide()
  const [hover, setHover] = useState(false)
  const delay = base + 0.35 + i * 0.11
  return (
    <motion.button
      className="plan-row"
      onClick={onClick}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.9, ease: EASE }}
      data-hover
    >
      <motion.span className="sweep" initial={false} animate={{ scaleX: hover ? 1 : 0 }} transition={{ duration: 0.55, ease: EASE }} />
      <motion.span
        className="plan-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1, opacity: hover ? 0 : 1 }}
        transition={{ delay: hover ? 0 : delay + 0.2, duration: 1.1, ease: EASE_IO }}
      />
      <motion.span
        className="mono"
        style={{ fontSize: 22, fontWeight: 700 }}
        animate={{ color: hover ? '#0a0a0a' : 'rgba(10,10,10,0.4)' }}
      >
        {n}
      </motion.span>
      <span>
        <motion.span className="h2" style={{ display: 'block', fontSize: 42 }} animate={{ x: hover ? 14 : 0 }} transition={{ duration: 0.5, ease: EASE }}>
          {t}
        </motion.span>
        <motion.span
          className="small muted"
          style={{ display: 'block', marginTop: 8 }}
          animate={{ x: hover ? 14 : 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.03 }}
        >
          {d}
        </motion.span>
      </span>
      <motion.svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ x: hover ? 0 : -16, opacity: hover ? 1 : 0.15, rotate: hover ? 0 : -45 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </motion.svg>
    </motion.button>
  )
}

export function Plan() {
  const { goSection } = useSlide()
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>Sommaire</Kicker>
      </Box>
      <Box x={140} y={224} w={580}>
        <Title lines={['Plan de', 'l’exposé']} style={{ fontSize: 118 }} />
      </Box>
      <Box x={140} y={540} w={560}>
        <Reveal delay={0.6}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18 }}>
            <span
              className="display"
              style={{ fontSize: 260, lineHeight: 0.8, color: 'transparent', WebkitTextStroke: '2.5px var(--fg)' }}
            >
              <Counter to={5} pad={2} delay={0.7} duration={1.3} />
            </span>
            <span className="h3" style={{ paddingBottom: 12 }}>
              parties
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.9}>
          <p className="body muted" style={{ marginTop: 34, maxWidth: 420 }}>
            Cliquez sur une partie pour y accéder directement.
          </p>
        </Reveal>
      </Box>
      <Box x={760} y={170} w={1020}>
        {PLAN.map((p, i) => (
          <PlanRow key={p.n} {...p} i={i} onClick={() => goSection(i + 1)} />
        ))}
      </Box>
    </>
  )
}

/* =================================================================
   03 — INTRODUCTION
   ================================================================= */
const REAL = 'M70 520 C 260 500, 420 430, 740 300'
const PLANNED = 'M70 520 L740 110'

function GapChart() {
  const { base } = useSlide()
  return (
    <div style={{ position: 'relative', width: 800, height: 600 }}>
      <svg width="800" height="600" viewBox="0 0 800 600" fill="none" style={{ overflow: 'visible' }}>
        <defs>
          <pattern id="hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="7" height="16" fill="#ffd60a" />
          </pattern>
          <clipPath id="plan-clip">
            <motion.rect
              x="0"
              y="0"
              height="600"
              initial={{ width: 0 }}
              animate={{ width: 800 }}
              transition={{ delay: base + 0.7, duration: 1.3, ease: EASE_IO }}
            />
          </clipPath>
          <clipPath id="gap-clip">
            <motion.rect
              x="0"
              y="0"
              height="600"
              initial={{ width: 0 }}
              animate={{ width: 800 }}
              transition={{ delay: base + 1.6, duration: 1.4, ease: EASE_IO }}
            />
          </clipPath>
        </defs>

        {/* grille */}
        {[120, 220, 320, 420].map((y, i) => (
          <motion.line
            key={y}
            x1="70"
            x2="760"
            y1={y}
            y2={y}
            stroke="var(--line)"
            strokeDasharray="4 8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: base + 0.3 + i * 0.05 }}
          />
        ))}
        {/* axes */}
        <Draw d="M70 40 L70 520 L770 520" stroke="var(--fg)" strokeWidth="2" delay={0.3} duration={1} />
        <Draw d="M62 52 L70 40 L78 52" stroke="var(--fg)" strokeWidth="2" delay={1.1} duration={0.3} />
        <Draw d="M758 512 L770 520 L758 528" stroke="var(--fg)" strokeWidth="2" delay={1.1} duration={0.3} />

        {/* zone d’écart */}
        <g clipPath="url(#gap-clip)">
          <path d={`${PLANNED} L740 300 C 420 430, 260 500, 70 520 Z`} fill="rgba(255,214,10,0.1)" />
          <path d={`${PLANNED} L740 300 C 420 430, 260 500, 70 520 Z`} fill="url(#hatch)" opacity="0.4" />
        </g>

        {/* courbes */}
        <path d={PLANNED} stroke="var(--fg)" strokeWidth="3" strokeDasharray="10 10" clipPath="url(#plan-clip)" />
        <Draw d={REAL} stroke="#ffd60a" strokeWidth="6" strokeLinecap="round" delay={0.9} duration={1.5} />

        {/* flèche d’écart */}
        <Draw d="M631 188 L631 332" stroke="var(--fg)" strokeWidth="2.5" delay={2.4} duration={0.6} />
        <Draw d="M622 198 L631 186 L640 198 M622 322 L631 334 L640 322" stroke="var(--fg)" strokeWidth="2.5" delay={2.8} duration={0.4} />
      </svg>

      {/* points voyageurs (CSS motion path) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: base + 2.2 }}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 22,
          height: 22,
          borderRadius: '50%',
          background: '#ffd60a',
          boxShadow: '0 0 0 8px rgba(255,214,10,.2), 0 0 30px rgba(255,214,10,.8)',
          offsetPath: `path('${REAL}')`,
          offsetRotate: '0deg',
          animation: 'travel 4.5s cubic-bezier(.65,0,.35,1) infinite',
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: base + 2.2 }}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 14,
          height: 14,
          borderRadius: '50%',
          background: 'var(--fg)',
          offsetPath: `path('${PLANNED}')`,
          offsetRotate: '0deg',
          animation: 'travel 4.5s cubic-bezier(.65,0,.35,1) infinite',
        }}
      />
      <style>{`@keyframes travel { 0% { offset-distance: 0%; } 80%, 100% { offset-distance: 100%; } }`}</style>

      {/* étiquettes */}
      <motion.div
        className="pill black"
        style={{ position: 'absolute', left: 440, top: 236, boxShadow: '0 10px 40px rgba(0,0,0,.5)' }}
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: -4 }}
        transition={{ delay: base + 2.9, type: 'spring', stiffness: 260, damping: 14 }}
      >
        Écart
      </motion.div>
      <Reveal delay={1.2} y={10} style={{ position: 'absolute', left: 92, top: 30, display: 'flex', gap: 28 }}>
        <span className="mono" style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 30, borderTop: '3px dashed var(--fg)' }} /> Prévu
        </span>
        <span className="mono" style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 30, height: 5, background: '#ffd60a', borderRadius: 4 }} /> Réalisé
        </span>
      </Reveal>
      <Reveal delay={1.2} y={10} className="mono faint" style={{ position: 'absolute', right: 30, top: 540, fontSize: 13 }}>
        Temps →
      </Reveal>
    </div>
  )
}

export function Introduction() {
  const { base } = useSlide()
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>01 — Introduction</Kicker>
      </Box>
      <Box x={140} y={222} w={820}>
        <Title lines={['La planification', { t: 'et ses écarts', className: 'accent-text' }]} />
      </Box>
      <Box x={140} y={430} w={780}>
        <WordReveal
          className="body muted"
          delay={0.5}
          stagger={0.012}
          text="La planification consiste à prévoir les activités, fixer des objectifs, organiser les ressources et déterminer les délais nécessaires. Elle permet à l’entreprise de préparer son travail et de mieux utiliser ses moyens."
        />
      </Box>
      <Box x={140} y={620} w={780}>
        <WordReveal
          className="body"
          delay={0.9}
          stagger={0.012}
          text="Les écarts apparaissent lorsque les résultats réellement obtenus sont différents des résultats initialement prévus. Ils peuvent concerner :"
        />
        <div style={{ display: 'flex', gap: 14, marginTop: 22 }}>
          {['Délais', 'Coûts', 'Ressources', 'Résultats'].map((c, i) => (
            <motion.span
              key={c}
              className="chip"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -6, backgroundColor: '#ffd60a', color: '#0a0a0a', borderColor: '#ffd60a' }}
              transition={{ delay: base + 1.4 + i * 0.08, type: 'spring', stiffness: 300, damping: 18 }}
              data-hover
            >
              {c}
            </motion.span>
          ))}
        </div>
      </Box>
      <Box x={140} y={880} w={800}>
        <Reveal delay={1.8} y={16} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span className="mono muted" style={{ fontSize: 14 }}>
            Nos outils
          </span>
          <span className="pill yellow">5 Pourquoi</span>
          <span className="mono faint">+</span>
          <span className="pill ghost">Ishikawa</span>
        </Reveal>
      </Box>

      <Reveal delay={0.2} x={60} blur={14} style={{ position: 'absolute', left: 980, top: 230 }}>
        <div className="card" style={{ width: 800, height: 700, padding: '50px 0 0 0' }}>
          <div className="mono faint" style={{ position: 'absolute', left: 40, top: 30, fontSize: 13 }}>
            Résultats ↑
          </div>
          <div style={{ position: 'absolute', left: 0, top: 70 }}>
            <GapChart />
          </div>
        </div>
      </Reveal>
    </>
  )
}

/* =================================================================
   04 — INTÉRÊT DU THÈME
   ================================================================= */
function RadarIcon() {
  return (
    <svg viewBox="0 0 160 160" width="150" height="150">
      <defs>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd60a" stopOpacity="0" />
          <stop offset="1" stopColor="#ffd60a" stopOpacity=".7" />
        </linearGradient>
      </defs>
      {[70, 48, 26].map((r) => (
        <circle key={r} cx="80" cy="80" r={r} stroke="currentColor" strokeOpacity=".25" strokeWidth="2" fill="none" />
      ))}
      <line x1="10" y1="80" x2="150" y2="80" stroke="currentColor" strokeOpacity=".15" />
      <line x1="80" y1="10" x2="80" y2="150" stroke="currentColor" strokeOpacity=".15" />
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
        <circle cx="80" cy="80" r="70" fill="transparent" />
        <path d="M80 80 L80 10 A70 70 0 0 1 140.6 45 Z" fill="url(#sweep)" />
        <line x1="80" y1="80" x2="140.6" y2="45" stroke="#ffd60a" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      <motion.circle
        cx="114"
        cy="58"
        r="7"
        fill="#ffd60a"
        animate={{ scale: [0, 1.5, 1, 1], opacity: [0, 1, 0.8, 0] }}
        transition={{ duration: 3, repeat: Infinity, times: [0, 0.1, 0.6, 1] }}
      />
    </svg>
  )
}

function IcebergIcon() {
  return (
    <svg viewBox="0 0 160 160" width="150" height="150">
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M58 64 L72 36 L82 46 L94 26 L108 64 Z" fill="#fafaf8" />
        <path d="M44 64 L118 64 L138 102 L112 146 L60 150 L30 110 Z" fill="rgba(255,214,10,.22)" stroke="#ffd60a" strokeWidth="2" strokeDasharray="5 6" />
        <text x="84" y="116" textAnchor="middle" fill="#ffd60a" style={{ fontFamily: 'var(--f-mono)', fontSize: 15, fontWeight: 700, letterSpacing: 1 }}>
          CAUSES
        </text>
      </motion.g>
      <motion.path
        d="M-40 64 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"
        stroke="#fafaf8"
        strokeWidth="2.5"
        fill="none"
        animate={{ x: [0, 40] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      />
    </svg>
  )
}

function BarsIcon() {
  const { base } = useSlide()
  const hs = [36, 58, 80, 108]
  return (
    <svg viewBox="0 0 160 160" width="150" height="150">
      <line x1="10" y1="146" x2="150" y2="146" stroke="currentColor" strokeWidth="2.5" />
      {hs.map((h, i) => (
        <motion.rect
          key={i}
          x={22 + i * 34}
          width="22"
          rx="4"
          fill={i === 3 ? '#ffd60a' : 'currentColor'}
          fillOpacity={i === 3 ? 1 : 0.16}
          initial={{ y: 146, height: 0 }}
          animate={{ y: 146 - h, height: h }}
          transition={{ delay: base + 1.1 + i * 0.12, duration: 0.9, ease: EASE }}
        />
      ))}
      <Draw d="M20 104 L56 84 L90 66 L136 26" stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round" fill="none" delay={1.6} duration={0.9} />
      <Draw d="M120 24 L138 24 L138 42" stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" delay={2.4} duration={0.3} />
    </svg>
  )
}

const INTERETS = [
  { n: '01', t: 'Détecter', d: 'Repérer rapidement les retards et les dysfonctionnements.', Icon: RadarIcon, solid: false },
  { n: '02', t: 'Comprendre', d: 'Comprendre les causes au lieu de traiter uniquement les conséquences.', Icon: IcebergIcon, solid: true },
  { n: '03', t: 'Améliorer', d: 'Améliorer l’organisation et la performance de l’entreprise.', Icon: BarsIcon, solid: false },
]

export function Interet() {
  const { base } = useSlide()
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>01 — Intérêt et importance du thème</Kicker>
      </Box>
      <Box x={140} y={222} w={1640}>
        <Title lines={['Pourquoi ce thème est important ?']} />
      </Box>
      {INTERETS.map(({ n, t, d, Icon, solid }, i) => (
        <motion.div
          key={n}
          style={{ position: 'absolute', left: 140 + i * 560, top: 380, width: 520, height: 560 }}
          initial={{ opacity: 0, y: 120, rotate: (i - 1) * 6 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: base + 0.4 + i * 0.14, duration: 1.1, ease: EASE }}
        >
          <TiltCard className={`card ${solid ? 'solid' : ''}`} style={{ height: '100%', padding: 44, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ color: solid ? '#fafaf8' : '#0a0a0a' }}>
                <Icon />
              </div>
              <span className="mono" style={{ fontSize: 20, opacity: 0.5 }}>
                {n}
              </span>
            </div>
            <div style={{ marginTop: 'auto' }}>
              <div className="h1" style={{ fontSize: 68 }}>
                {t}
              </div>
              <p className="body muted" style={{ marginTop: 16, fontSize: 25 }}>
                {d}
              </p>
            </div>
            {solid && (
              <motion.div
                style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 8, background: '#ffd60a', transformOrigin: '0 50%' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: base + 1.2, duration: 1, ease: EASE_IO }}
              />
            )}
          </TiltCard>
        </motion.div>
      ))}
    </>
  )
}

/* =================================================================
   05 — PROBLÉMATIQUE
   ================================================================= */
const QUESTION = [
  { w: 'Comment une entreprise peut-elle' },
  { w: 'détecter et analyser les écarts de planification', hl: true },
  { w: 'afin d’' },
  { w: 'identifier leurs causes', hl: true, glue: true },
  { w: 'et d’' },
  { w: 'améliorer sa performance', hl: true, glue: true },
  { w: 'grâce aux méthodes des' },
  { w: '5 Pourquoi', u: true },
  { w: 'et d’' },
  { w: 'Ishikawa', u: true, glue: true },
  { w: '\u00a0?', glue: true },
]

export function Problematique() {
  const { base } = useSlide()
  let wi = 0
  let hi = 0
  const totalWords = QUESTION.reduce((a, s) => a + s.w.split(' ').length, 0)
  const hlStart = 0.5 + totalWords * 0.045 + 0.3
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>01 — Problématique</Kicker>
      </Box>

      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: 60,
          bottom: -170,
          fontFamily: 'var(--f-display)',
          fontWeight: 800,
          fontSize: 980,
          lineHeight: 1,
          color: 'transparent',
          WebkitTextStroke: '3px rgba(10,10,10,.14)',
        }}
        initial={{ opacity: 0, rotate: 25, scale: 0.7 }}
        animate={{ opacity: 1, rotate: 8, scale: 1 }}
        transition={{ delay: base + 0.1, duration: 1.8, ease: EASE }}
      >
        ?
      </motion.div>

      <Box x={140} y={290} w={1560}>
        <p style={{ fontFamily: 'var(--f-display)', fontWeight: 700, fontSize: 76, lineHeight: 1.16, letterSpacing: '-0.035em', margin: 0 }}>
          {QUESTION.map((seg, si) => {
            const words = seg.w.split(' ')
            const inner = words.map((w, k) => {
              const d = base + 0.5 + wi++ * 0.045
              return (
                <span key={k}>
                  <motion.span
                    style={{ display: 'inline-block' }}
                    initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: d, duration: 0.8, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                  {k < words.length - 1 ? ' ' : null}
                </span>
              )
            })
            const space = si > 0 && !seg.glue ? ' ' : null
            if (seg.hl) {
              const d = base + hlStart + hi++ * 0.4
              return (
                <span key={si}>
                  {space}
                  <motion.span
                    style={{
                      backgroundImage: 'linear-gradient(#0a0a0a, #0a0a0a)',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: '0 60%',
                      boxDecorationBreak: 'clone',
                      WebkitBoxDecorationBreak: 'clone',
                      padding: '0 0.12em',
                      margin: '0 -0.04em',
                      borderRadius: 10,
                    }}
                    initial={{ backgroundSize: '0% 92%', color: '#0a0a0a' }}
                    animate={{ backgroundSize: '100% 92%', color: '#ffd60a' }}
                    transition={{ delay: d, duration: 0.8, ease: EASE_IO }}
                  >
                    {inner}
                  </motion.span>
                </span>
              )
            }
            if (seg.u) {
              const d = base + hlStart + 1.3
              return (
                <span key={si}>
                  {space}
                  <motion.span
                    style={{ backgroundImage: 'linear-gradient(#0a0a0a, #0a0a0a)', backgroundRepeat: 'no-repeat', backgroundPosition: '0 96%' }}
                    initial={{ backgroundSize: '0% 7px' }}
                    animate={{ backgroundSize: '100% 7px' }}
                    transition={{ delay: d, duration: 0.7, ease: EASE_IO }}
                  >
                    {inner}
                  </motion.span>
                </span>
              )
            }
            return (
              <span key={si}>
                {space}
                {inner}
              </span>
            )
          })}
        </p>
      </Box>
    </>
  )
}
