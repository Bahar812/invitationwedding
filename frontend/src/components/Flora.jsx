import { motion } from 'framer-motion';

const SAGE = ['#7e957f', '#9bb09c', '#5f7a66', '#a9bba9'];
const BLUE = ['#4a7ba3', '#8fb4cf', '#2f5f8a'];
const rnd = (i) => (Math.sin(i * 12.9898) * 43758.5453) % 1; // acak tetap (deterministik)
const r = (i) => Math.abs(rnd(i));

// Goyangan seperti ranting yang menggantung: berporos di ujung (atas/bawah)
export function Swing({ children, deg = 4, dur = 5, delay = 0, origin = 'top center', className, style }) {
  return (
    <motion.div
      className={className}
      style={{ ...style, transformOrigin: origin }}
      animate={{ rotate: [-deg, deg, -deg] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  );
}

// Ranting willow menjuntai
export function Willow({ flip = false, className, style }) {
  const leaves = Array.from({ length: 16 }, (_, i) => {
    const y = 8 + i * 14.5;
    const side = i % 2 ? 1 : -1;
    const sway = Math.sin(i / 3) * 6;
    return { x: 85 + sway, y, a: side * (28 + r(i + 1) * 22), len: 16 + r(i + 5) * 12 - i * 0.2, c: SAGE[i % SAGE.length] };
  });
  return (
    <svg viewBox="0 0 170 258" className={className} style={{ ...style, transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden>
      <path d="M85 0 C78 60 96 130 84 245" stroke="#5f7a66" strokeWidth="1.8" fill="none" />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a})`}>
          <ellipse cx="0" cy={l.len} rx="3.6" ry={l.len} fill={l.c} opacity=".92" />
        </g>
      ))}
    </svg>
  );
}

function Bloom({ cx, cy, s = 1, tone = 0 }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {petals.map((p) => (
        <ellipse key={p} cx="0" cy="-17" rx="13" ry="19" fill={BLUE[(p / 72 + tone) % 3 | 0]} opacity=".95" transform={`rotate(${p})`} />
      ))}
      <circle r="9" fill="#17345f" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={5 * Math.cos(i * 1.256)} cy={5 * Math.sin(i * 1.256)} r="1.6" fill="#f5d99b" />
      ))}
    </g>
  );
}

// Rangkaian bunga + daun
export function Roses({ flip = false, className, style }) {
  return (
    <svg viewBox="0 0 160 240" className={className} style={{ ...style, transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden>
      {[...Array(7)].map((_, i) => (
        <ellipse key={i} cx={30 + i * 14} cy={150 - i * 9} rx="8" ry="30" fill={SAGE[i % 4]} transform={`rotate(${-40 + i * 14} ${30 + i * 14} ${150 - i * 9})`} opacity=".9" />
      ))}
      <Bloom cx="62" cy="150" s={1.1} />
      <Bloom cx="108" cy="104" s={0.9} tone={1} />
      <Bloom cx="48" cy="86" s={0.7} tone={2} />
    </svg>
  );
}

// Padang rumput + bunga kecil di dasar
export function Meadow({ className, style }) {
  const blades = Array.from({ length: 46 }, (_, i) => {
    const x = (i / 45) * 470;
    const h = 60 + r(i + 3) * 70;
    const dx = (r(i + 9) - 0.5) * 36;
    return { x, h, dx, c: SAGE[i % SAGE.length] };
  });
  return (
    <svg viewBox="0 0 470 150" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      {blades.map((b, i) => (
        <path key={i} d={`M${b.x - 5} 150 Q${b.x + b.dx * 0.4} ${150 - b.h * 0.6} ${b.x + b.dx} ${150 - b.h} Q${b.x + b.dx * 0.5 + 4} ${150 - b.h * 0.5} ${b.x + 5} 150Z`} fill={b.c} opacity=".9" />
      ))}
      {[40, 120, 205, 290, 370, 440].map((x, i) => (
        <Bloom key={x} cx={x} cy={150 - 52 - (i % 3) * 16} s={0.34 + (i % 2) * 0.1} tone={i} />
      ))}
    </svg>
  );
}

const ease = [0.22, 1, 0.36, 1];

// Hiasan bagian: willow menjuntai dari atas + mawar meluncur dari samping + padang rumput
export function CornerFlora({ position = 'top' }) {
  const top = position === 'top';
  const view = { once: true, amount: 0.2 };
  return (
    <div className={`flora ${top ? 'flora-top' : 'flora-bottom'}`} aria-hidden>
      {top ? (
        <>
          <motion.div className="fl-willow fl-wl" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 2.2, ease }}>
            <Swing deg={5} dur={5}><Willow flip /></Swing>
          </motion.div>
          <motion.div className="fl-willow fl-wr" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 2.2, ease }}>
            <Swing deg={5} dur={5.6} delay={0.4}><Willow /></Swing>
          </motion.div>
        </>
      ) : (
        <>
          <motion.div className="fl-roses fl-rl" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 2.2, ease, delay: 0.3 }}>
            <Swing deg={3} dur={6} origin="bottom center"><Roses /></Swing>
          </motion.div>
          <motion.div className="fl-roses fl-rr" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 2.2, ease, delay: 0.3 }}>
            <Swing deg={3} dur={6.5} delay={0.5} origin="bottom center"><Roses flip /></Swing>
          </motion.div>
          <motion.div className="fl-meadow" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ duration: 2.4, ease, delay: 0.5 }}>
            <Meadow />
          </motion.div>
        </>
      )}
    </div>
  );
}
