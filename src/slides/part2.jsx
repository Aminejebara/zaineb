import { motion } from 'motion/react'
import { useSlide, EASE, EASE_IO } from '../components/ctx'
import { Box, Reveal, SplitText, Title, WordReveal, Kicker, Counter, TiltCard, Draw, Marker } from '../components/fx'
import { Icon } from '../components/icons'

/* =================================================================
   06 — CONCEPTS CLÉS
   ================================================================= */
function DayBlock({ i, extra, delay }) {
  const { base } = useSlide()
  return (
    <motion.div
      className={extra ? 'caution' : undefined}
      style={{
        width: 96,
        height: 62,
        borderRadius: 14,
        background: extra ? undefined : 'var(--fg)',
        display: 'grid',
        placeItems: 'center',
        color: '#0a0a0a',
        fontFamily: 'var(--f-mono)',
        fontWeight: 700,
        fontSize: 16,
        boxShadow: extra ? '0 0 0 2px #ffd60a, 0 0 32px rgba(255,214,10,.35)' : 'none',
      }}
      initial={{ scale: 0, opacity: 0, rotate: extra ? -20 : 0 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ delay: base + delay, type: 'spring', stiffness: 340, damping: extra ? 12 : 20 }}
    >
      {!extra && <span style={{ opacity: 0.35 }}>J{i + 1}</span>}
    </motion.div>
  )
}

export function Concepts() {
  const { base } = useSlide()
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>02 — Définition des concepts clés</Kicker>
      </Box>
      <Box x={140} y={222} w={1640}>
        <Title lines={['Deux notions à maîtriser']} />
      </Box>

      {[
        {
          n: 'Définition 01',
          t: 'La planification',
          d: 'Processus qui consiste à définir des objectifs, prévoir les activités, organiser les ressources et fixer les délais.',
        },
        {
          n: 'Définition 02',
          t: 'L’écart de planification',
          d: 'Différence entre ce qui était prévu initialement et ce qui a été réellement réalisé.',
        },
      ].map((c, i) => (
        <Reveal key={c.n} delay={0.35 + i * 0.15} y={60} style={{ position: 'absolute', left: 140 + i * 840, top: 350, width: 800, height: 250 }}>
          <TiltCard className="card" max={5} style={{ height: '100%' }}>
            <div className="mono" style={{ color: 'var(--accent-text)', fontSize: 14 }}>
              {c.n}
            </div>
            <div className="h2" style={{ marginTop: 14 }}>
              {c.t}
            </div>
            <p className="body muted" style={{ marginTop: 14 }}>
              {c.d}
            </p>
          </TiltCard>
        </Reveal>
      ))}

      <Reveal delay={0.7} y={80} style={{ position: 'absolute', left: 140, top: 630, width: 1640, height: 330 }}>
        <div className="card" style={{ height: '100%', padding: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <span className="pill yellow" style={{ height: 36, fontSize: 13 }}>
              Exemple
            </span>
            <span className="body">
              Une tâche prévue en <b>cinq jours</b> est terminée en <b>huit jours</b>.
            </span>
          </div>

          <div style={{ position: 'absolute', left: 40, top: 120 }}>
            {[
              { label: 'Prévu', n: 5, d0: 1.0 },
              { label: 'Réalisé', n: 8, d0: 1.5 },
            ].map((row, r) => (
              <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                <span className="mono muted" style={{ width: 160, fontSize: 15 }}>
                  {row.label}
                </span>
                {Array.from({ length: row.n }, (_, i) => (
                  <DayBlock key={i} i={i} extra={r === 1 && i >= 5} delay={row.d0 + i * 0.08 + (i >= 5 ? 0.35 : 0)} />
                ))}
              </div>
            ))}
            <svg width="1100" height="40" style={{ position: 'absolute', left: 0, top: 160 }} fill="none">
              <Draw d="M716 6 L716 20 L1032 20 L1032 6" stroke="#ffd60a" strokeWidth="2.5" delay={2.5} duration={0.7} />
            </svg>
          </div>

          <div style={{ position: 'absolute', right: 60, top: 70, textAlign: 'right' }}>
            <div className="display" style={{ fontSize: 210, color: '#ffd60a', lineHeight: 0.9, letterSpacing: '0.01em' }}>
              <Counter to={3} prefix="+\u2009" delay={2.4} duration={1} />
            </div>
            <Reveal delay={2.7} y={10} className="h3">
              jours d’écart
            </Reveal>
          </div>
        </div>
      </Reveal>
      {/* glitch d’alerte quand l’écart apparaît */}
      <motion.div
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, background: '#ffd60a', mixBlendMode: 'overlay', pointerEvents: 'none' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.25, 0, 0.15, 0] }}
        transition={{ delay: base + 2.1, duration: 0.5, times: [0, 0.2, 0.4, 0.6, 1] }}
      />
    </>
  )
}

/* =================================================================
   07 — LA MÉTHODE DES 5 POURQUOI
   ================================================================= */
const BANDS = ['#e6e4db', '#cfccbf', '#aaa697', '#6d6a60', '#33312d']

function Strata() {
  const { base } = useSlide()
  const top = 130
  const bandH = 104
  const total = top + bandH * 5
  const drillStart = base + 1.0
  const drillDur = 3
  return (
    <div style={{ position: 'relative', width: 720, height: 790, borderRadius: 34, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px -40px rgba(0,0,0,.35)' }}>
      {/* surface */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: top, display: 'flex', alignItems: 'center', paddingLeft: 140, gap: 18 }}>
        <Icon name="alert" size={40} delay={0.6} />
        <div>
          <div className="mono" style={{ fontSize: 14, color: 'rgba(10,10,10,.55)' }}>
            Surface
          </div>
          <div className="h3" style={{ fontSize: 30 }}>
            Problème visible
          </div>
        </div>
      </div>
      {/* strates */}
      {BANDS.map((c, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: top + i * bandH,
            height: bandH,
            background: c,
            color: i < 3 ? '#0a0a0a' : '#fafaf8',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 140,
            paddingRight: 40,
            justifyContent: 'space-between',
          }}
          initial={{ x: '100%' }}
          animate={{ x: '0%' }}
          transition={{ delay: base + 0.2 + i * 0.08, duration: 0.9, ease: EASE }}
        >
          <motion.span
            className="h3"
            style={{ fontSize: 30 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: drillStart + ((top + i * bandH + bandH / 2) / total) * drillDur, duration: 0.5, ease: EASE }}
          >
            Pourquoi ?
          </motion.span>
          <span className="mono" style={{ fontSize: 14, opacity: 0.55 }}>
            Niveau {i + 1}
          </span>
        </motion.div>
      ))}
      {/* cause profonde */}
      <motion.div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: total,
          bottom: 0,
          background: '#0a0a0a',
          color: '#ffd60a',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 140,
        }}
        initial={{ x: '100%' }}
        animate={{ x: '0%' }}
        transition={{ delay: base + 0.65, duration: 0.9, ease: EASE }}
      >
        <motion.div
          className="h2"
          style={{ fontSize: 44 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: drillStart + drillDur + 0.1, type: 'spring', stiffness: 260, damping: 14 }}
        >
          Cause profonde
        </motion.div>
      </motion.div>
      {/* foret */}
      <motion.div
        style={{ position: 'absolute', left: 78, top: 64, width: 4, background: '#0a0a0a', transformOrigin: '50% 0', borderRadius: 4, height: total + 75 - 64 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: drillStart, duration: drillDur, ease: 'linear' }}
      />
      <motion.div
        style={{ position: 'absolute', left: 80, top: 64, width: 0, height: 0 }}
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: total + 75 - 64, opacity: 1 }}
        transition={{ delay: drillStart, duration: drillDur, ease: 'linear', opacity: { delay: drillStart, duration: 0.2 } }}
      >
        <motion.div
          style={{
            position: 'absolute',
            left: -22,
            top: -10,
            width: 44,
            height: 44,
            background: '#ffd60a',
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            filter: 'drop-shadow(0 0 0 #000)',
          }}
          animate={{ rotateY: 360 }}
          transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
      <motion.div
        style={{ position: 'absolute', left: 80 - 40, top: total + 75 - 40, width: 80, height: 80, borderRadius: '50%', border: '3px solid #ffd60a' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1, 2.2], opacity: [0, 1, 0] }}
        transition={{ delay: drillStart + drillDur, duration: 1.6, repeat: Infinity, repeatDelay: 0.4 }}
      />
    </div>
  )
}

export function FiveWhys() {
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>02 — Méthode A</Kicker>
      </Box>
      <Box x={140} y={222} w={860}>
        <h1 className="h1" style={{ fontSize: 96 }}>
          <span style={{ display: 'block' }}>
            <SplitText text="La méthode des" delay={0} />
          </span>
          <span style={{ display: 'block' }}>
            <Marker delay={0.9}>
              <SplitText text="5 Pourquoi" delay={0.3} />
            </Marker>
          </span>
        </h1>
      </Box>
      <Box x={140} y={445} w={820}>
        <WordReveal
          className="lead"
          delay={0.6}
          stagger={0.02}
          text="Elle consiste à poser plusieurs fois la question « Pourquoi ? » afin de remonter progressivement du problème visible vers sa cause profonde."
        />
      </Box>
      <Box x={140} y={630} w={820}>
        <Reveal delay={1.1} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <Icon name="info" size={34} delay={1.2} />
          <p className="small muted" style={{ fontSize: 21 }}>
            Le nombre cinq est <b style={{ color: 'var(--fg)' }}>indicatif</b> : on poursuit le questionnement jusqu’à obtenir une explication
            suffisamment fondée.
          </p>
        </Reveal>
      </Box>
      {[
        { sign: '+', t: 'Avantages', items: ['Simple, rapide et peu coûteuse', 'Favorise la réflexion collective'], cls: 'fill' },
        { sign: '−', t: 'Limites', items: ['Réponses parfois subjectives', 'Problèmes complexes : d’autres outils sont parfois nécessaires'], cls: 'solid' },
      ].map((c, i) => (
        <Reveal key={c.t} delay={1.3 + i * 0.15} y={60} style={{ position: 'absolute', left: 140 + i * 420, top: 730, width: 400, height: 230 }}>
          <TiltCard className={`card ${c.cls}`} max={6} style={{ height: '100%', padding: 30 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 800,
                  fontSize: 26,
                  background: c.cls === 'fill' ? '#0a0a0a' : '#ffd60a',
                  color: c.cls === 'fill' ? '#ffd60a' : '#0a0a0a',
                }}
              >
                {c.sign}
              </span>
              <span className="h3" style={{ fontSize: 28 }}>
                {c.t}
              </span>
            </div>
            <ul style={{ margin: '18px 0 0', padding: 0, listStyle: 'none' }}>
              {c.items.map((it) => (
                <li key={it} className="small" style={{ fontSize: 20, padding: '6px 0', display: 'flex', gap: 10 }}>
                  <span style={{ opacity: 0.5 }}>—</span>
                  {it}
                </li>
              ))}
            </ul>
          </TiltCard>
        </Reveal>
      ))}

      <Reveal delay={0.1} x={80} blur={10} style={{ position: 'absolute', left: 1060, top: 170 }}>
        <Strata />
      </Reveal>
    </>
  )
}

/* =================================================================
   08 — DIAGRAMME D’ISHIKAWA : LES 5M
   ================================================================= */
const FIVE_M = [
  { w: 'Main-d’œuvre', d: 'Le personnel et ses compétences.' },
  { w: 'Méthodes', d: 'Les procédures et les façons de travailler.' },
  { w: 'Matériel', d: 'Les équipements et les outils utilisés.' },
  { w: 'Matières', d: 'Les documents ou les éléments nécessaires au travail.' },
  { w: 'Milieu', d: 'L’environnement et les conditions de travail.' },
]

function MiniFish() {
  return (
    <svg width="380" height="170" viewBox="0 0 380 170" fill="none">
      <Draw d="M10 85 L300 85" stroke="#ffd60a" strokeWidth="4" strokeLinecap="round" delay={0.4} duration={0.9} />
      <Draw d="M300 55 L370 85 L300 115 Z" stroke="#ffd60a" strokeWidth="4" strokeLinejoin="round" delay={1.1} duration={0.6} />
      {[100, 180, 260].map((x, i) => (
        <Draw key={'t' + x} d={`M${x - 40} 18 L${x} 85`} stroke="#fafaf8" strokeWidth="3" strokeLinecap="round" delay={1.2 + i * 0.1} duration={0.5} />
      ))}
      {[140, 220].map((x, i) => (
        <Draw key={'b' + x} d={`M${x - 40} 152 L${x} 85`} stroke="#fafaf8" strokeWidth="3" strokeLinecap="round" delay={1.3 + i * 0.1} duration={0.5} />
      ))}
      <Draw d="M10 70 L26 85 L10 100" stroke="#ffd60a" strokeWidth="4" strokeLinecap="round" delay={0.4} duration={0.4} />
    </svg>
  )
}

export function Ishikawa5M() {
  const { base } = useSlide()
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>02 — Méthode B</Kicker>
      </Box>
      <Box x={140} y={222} w={1200}>
        <Title lines={['Le diagramme d’Ishikawa']} />
      </Box>
      <Box x={140} y={332} w={1150}>
        <WordReveal
          className="body muted"
          delay={0.5}
          stagger={0.012}
          text="Aussi appelé diagramme causes-effets ou « arêtes de poisson », il permet d’identifier et de classer les causes possibles d’un problème selon plusieurs catégories, notamment les 5M."
        />
      </Box>
      <Box x={1400} y={170}>
        <MiniFish />
      </Box>

      {FIVE_M.map((m, i) => (
        <motion.div
          key={m.w}
          style={{ position: 'absolute', left: 140 + i * 334, top: 480, width: 304, height: 470, transformPerspective: 1200, transformOrigin: '50% 100%' }}
          initial={{ opacity: 0, rotateX: -75, y: 60 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ delay: base + 0.7 + i * 0.1, duration: 1.1, ease: EASE }}
        >
          <TiltCard className="m-card" max={8} style={{ height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="big-m">M</span>
              <span className="mono" style={{ fontSize: 16, opacity: 0.6 }}>
                0{i + 1}
              </span>
            </div>
            <div>
              <div className="h3" style={{ fontSize: 34 }}>
                {m.w}
              </div>
              <p className="small muted" style={{ marginTop: 10, fontSize: 21 }}>
                {m.d}
              </p>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </>
  )
}

/* =================================================================
   09 — UTILISER LE DIAGRAMME
   ================================================================= */
const STEPS = [
  { t: 'Définir', d: 'Définir clairement le problème' },
  { t: 'Choisir', d: 'Choisir les catégories (les 5M)' },
  { t: 'Rechercher', d: 'Rechercher les causes possibles' },
  { t: 'Classer', d: 'Classer les causes par catégorie' },
  { t: 'Vérifier', d: 'Vérifier celles qui sont réellement déterminantes' },
]

export function Method() {
  const { base } = useSlide()
  const x0 = 230
  const gap = 365
  const lineStart = 0.5
  const lineDur = 2.2
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>02 — Ishikawa · Mode d’emploi</Kicker>
      </Box>
      <Box x={140} y={222} w={1640}>
        <Title lines={['Construire le diagramme en 5 étapes']} />
      </Box>

      {/* ligne de process */}
      <motion.div
        style={{ position: 'absolute', left: x0, top: 468, width: gap * 4, height: 4, background: '#0a0a0a', transformOrigin: '0 50%', borderRadius: 4 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: base + lineStart, duration: lineDur, ease: EASE_IO }}
      />
      <motion.div
        style={{
          position: 'absolute',
          top: 470 - 9,
          left: x0 - 9,
          width: 18,
          height: 18,
          borderRadius: '50%',
          background: '#ffd60a',
          boxShadow: '0 0 0 6px rgba(255,214,10,.35), 0 0 30px 6px rgba(255,214,10,.8)',
        }}
        initial={{ x: 0, opacity: 0 }}
        animate={{ x: [0, gap * 4], opacity: [0, 1, 1, 0] }}
        transition={{ delay: base + lineStart + lineDur + 0.3, duration: 2.6, ease: EASE_IO, repeat: Infinity, repeatDelay: 0.6, opacity: { times: [0, 0.1, 0.9, 1], duration: 2.6, repeat: Infinity, repeatDelay: 0.6, delay: base + lineStart + lineDur + 0.3 } }}
      />

      {STEPS.map((s, i) => {
        const at = base + lineStart + lineDur * (i / 4) * 0.85
        const last = i === 4
        return (
          <div key={s.t} style={{ position: 'absolute', left: x0 + i * gap - 160, top: 410, width: 320, textAlign: 'center' }}>
            <motion.div
              style={{
                width: 118,
                height: 118,
                margin: '0 auto',
                borderRadius: '50%',
                background: last ? '#ffd60a' : '#0a0a0a',
                color: last ? '#0a0a0a' : '#ffd60a',
                display: 'grid',
                placeItems: 'center',
                fontFamily: 'var(--f-display)',
                fontWeight: 800,
                fontSize: 50,
                boxShadow: '0 0 0 10px var(--paper)',
              }}
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              whileHover={{ scale: 1.12, rotate: 8 }}
              transition={{ delay: at, type: 'spring', stiffness: 260, damping: 15 }}
              data-hover
            >
              {last ? <Icon name="check" size={58} delay={at - base + 0.2} width={3.4} /> : i + 1}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: at + 0.15, duration: 0.7, ease: EASE }}
            >
              <div className="h3" style={{ marginTop: 34, fontSize: 36 }}>
                {s.t}
              </div>
              <p className="small muted" style={{ marginTop: 10, fontSize: 21, padding: '0 10px' }}>
                {s.d}
              </p>
            </motion.div>
          </div>
        )
      })}

      {[
        { k: 'Avantage', t: 'Il donne une vision globale des causes possibles.', cls: 'fill', icon: 'check' },
        { k: 'Limite', t: 'Il ne confirme pas, à lui seul, la cause réelle.', cls: 'solid', icon: 'alert' },
      ].map((c, i) => (
        <Reveal key={c.k} delay={2.6 + i * 0.15} y={60} style={{ position: 'absolute', left: 140 + i * 840, top: 730, width: 800, height: 220 }}>
          <TiltCard className={`card ${c.cls}`} max={4} style={{ height: '100%', display: 'flex', gap: 30, alignItems: 'center', padding: '0 44px' }}>
            <Icon name={c.icon} size={70} delay={2.8 + i * 0.15} stroke={c.cls === 'fill' ? '#0a0a0a' : '#ffd60a'} />
            <div>
              <div className="mono" style={{ fontSize: 14, opacity: 0.65 }}>
                {c.k}
              </div>
              <div className="h2" style={{ fontSize: 38, marginTop: 10 }}>
                {c.t}
              </div>
            </div>
          </TiltCard>
        </Reveal>
      ))}
    </>
  )
}

/* =================================================================
   10 — COMPLÉMENTARITÉ
   ================================================================= */
const T_NODES = ['Main-d’œuvre', 'Matériel', 'Méthodes', 'Matières', 'Milieu']

export function Complementarity() {
  const { base } = useSlide()
  const cx = 520
  const nx = [80, 300, 520, 740, 960]
  const ticks = [140, 210, 280, 350, 420]
  return (
    <>
      <Box x={140} y={160}>
        <Kicker>02 — Complémentarité des deux méthodes</Kicker>
      </Box>
      <Box x={140} y={222} w={1640}>
        <Title lines={['Explorer en largeur,', 'creuser en profondeur.']} />
      </Box>

      <Box x={140} y={440} w={1040} h={540}>
        <svg width="1040" height="540" viewBox="0 0 1040 540" fill="none" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <Draw d={`M${cx} 80 L40 80`} stroke="#0a0a0a" strokeWidth="6" strokeLinecap="round" delay={0.5} duration={0.9} />
          <Draw d={`M${cx} 80 L1000 80`} stroke="#0a0a0a" strokeWidth="6" strokeLinecap="round" delay={0.5} duration={0.9} />
          <Draw d="M60 62 L40 80 L60 98 M980 62 L1000 80 L980 98" stroke="#0a0a0a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" delay={1.3} duration={0.4} />
          <Draw d={`M${cx} 80 L${cx} 470`} stroke="#0a0a0a" strokeWidth="6" strokeLinecap="round" delay={2.0} duration={1.4} ease={[0.65, 0, 0.35, 1]} />
          {ticks.map((y, i) => (
            <Draw key={y} d={`M${cx - 18} ${y} L${cx + 18} ${y}`} stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round" delay={2.0 + ((y - 80) / 390) * 1.4} duration={0.25} />
          ))}
        </svg>

        {nx.map((x, i) => (
          <motion.div
            key={x}
            style={{ position: 'absolute', left: x - 17, top: 80 - 17, width: 34, height: 34, borderRadius: '50%', background: '#0a0a0a' }}
            initial={{ scale: 0 }}
            animate={{ scale: 1, boxShadow: i === 2 ? '0 0 0 10px rgba(10,10,10,.15)' : '0 0 0 0 rgba(0,0,0,0)' }}
            transition={{ delay: base + 0.9 + Math.abs(i - 2) * 0.15, type: 'spring', stiffness: 400, damping: 16 }}
          />
        ))}
        {nx.map((x, i) => (
          <motion.div
            key={'l' + x}
            className="mono"
            style={{ position: 'absolute', left: x - 90, top: 22, width: 180, textAlign: 'center', fontSize: 14, fontWeight: i === 2 ? 800 : 500 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: i === 2 ? 1 : 0.6, y: 0 }}
            transition={{ delay: base + 1.1 + Math.abs(i - 2) * 0.12, duration: 0.6 }}
          >
            {T_NODES[i]}
          </motion.div>
        ))}
        {ticks.map((y, i) => (
          <motion.div
            key={'w' + y}
            className="small"
            style={{ position: 'absolute', left: cx + 36, top: y - 15, fontWeight: 600, fontSize: 20 }}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: base + 2.0 + ((y - 80) / 390) * 1.4 + 0.1, duration: 0.5, ease: EASE }}
          >
            Pourquoi ? <span className="mono" style={{ fontSize: 13, opacity: 0.5, marginLeft: 6 }}>{i + 1}</span>
          </motion.div>
        ))}
        <motion.div
          style={{ position: 'absolute', left: cx - 42, top: 490 - 42, width: 84, height: 84, borderRadius: '50%', background: '#0a0a0a', display: 'grid', placeItems: 'center' }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: base + 3.4, type: 'spring', stiffness: 300, damping: 12 }}
        >
          <motion.span
            style={{ width: 30, height: 30, borderRadius: '50%', background: '#ffd60a' }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        </motion.div>
        <motion.div
          style={{ position: 'absolute', left: cx - 42, top: 490 - 42, width: 84, height: 84, borderRadius: '50%', border: '3px solid #0a0a0a' }}
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: [1, 2.4], opacity: [0.8, 0] }}
          transition={{ delay: base + 3.6, duration: 1.6, repeat: Infinity }}
        />
        <Reveal delay={3.6} x={-20} y={0} style={{ position: 'absolute', left: cx + 70, top: 470 }}>
          <span className="h3" style={{ fontSize: 30 }}>
            Origine du problème
          </span>
        </Reveal>

        <Reveal delay={1.4} y={10} style={{ position: 'absolute', left: 40, top: 130 }}>
          <span className="pill black">Ishikawa · largeur ↔</span>
        </Reveal>
        <Reveal delay={2.4} y={10} style={{ position: 'absolute', left: 150, top: 300 }}>
          <span className="pill black">5 Pourquoi · profondeur ↓</span>
        </Reveal>
      </Box>

      <Box x={1250} y={450} w={530}>
        <Reveal delay={1.2}>
          <div className="mono" style={{ fontSize: 14, opacity: 0.6 }}>
            Ishikawa
          </div>
          <p className="lead" style={{ fontSize: 28, marginTop: 8 }}>
            <b>organise les pistes possibles</b> et donne une vision globale des causes.
          </p>
        </Reveal>
        <Reveal delay={2.2} style={{ marginTop: 40 }}>
          <div className="mono" style={{ fontSize: 14, opacity: 0.6 }}>
            5 Pourquoi
          </div>
          <p className="lead" style={{ fontSize: 28, marginTop: 8 }}>
            permet ensuite <b>d’approfondir certaines pistes</b> pour rechercher leur origine.
          </p>
        </Reveal>
      </Box>
      <Reveal delay={3.8} y={60} scale={0.95} style={{ position: 'absolute', left: 1250, top: 800, width: 530, height: 150 }}>
        <div className="card solid" style={{ height: '100%', display: 'flex', alignItems: 'center', padding: '0 36px' }}>
          <span className="h2" style={{ fontSize: 36, color: '#fafaf8' }}>
            Les deux méthodes sont donc <span style={{ color: '#ffd60a' }}>complémentaires.</span>
          </span>
        </div>
      </Reveal>
    </>
  )
}
