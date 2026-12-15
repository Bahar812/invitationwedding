import { motion } from 'framer-motion';

const D = '/decor';
export const IMG = {
  willow: `${D}/willow.webp`,
  roses: `${D}/roses.webp`,
  meadow: `${D}/meadow.webp`,
  hills: `${D}/hills.webp`,
  fountain: `${D}/fountain.webp`,
  cornerTr: `${D}/corner-tr.webp`,
  bgPaper: `${D}/bg-paper.webp`,
  bgPaper2: `${D}/bg-paper2.webp`,
  bgBlue: `${D}/bg-blue.webp`,
  ornament: `${D}/ornament.webp`,
  ornament2: `${D}/ornament2.webp`,
  willowB: `${D}/willow-b.webp`,
  cdBox: `${D}/cd-box.webp`,
  gateBadge: `${D}/gate-badge.webp`,
  gateCorner: `${D}/gate-corner.webp`,
  gateFlower: `${D}/gate-flower.webp`,
  gateBottom: `${D}/gate-bottom.webp`,
  ovalBadge: `${D}/oval-badge.webp`,
};

const ease = [0.22, 1, 0.36, 1];

// Goyangan ranting: berporos di ujung (atas = menjuntai, bawah = tumbuh)
export function Swing({ children, deg = 3, dur = 5, delay = 0, origin = 'top center', className, style }) {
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

const ENTER = { left: { x: -24 }, right: { x: 24 }, zoom: { scale: 0.9 }, rise: { y: 16 }, fade: {} };

// Hiasan absolut: muncul (geser/zoom/naik) saat terlihat, opsional bergoyang
export function Deco({ src, style, from = 'fade', swing = 0, dur = 5, delay = 0, flip = false, enter = 2.2, origin = 'top center', className = '' }) {
  const img = <img src={src} alt="" draggable={false} style={flip ? { transform: 'scaleX(-1)' } : undefined} />;
  return (
    <motion.div
      className={`dc ${className}`}
      style={style}
      initial={{ opacity: 0, ...ENTER[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: enter, ease, delay }}
    >
      {swing ? <Swing deg={swing} dur={dur} delay={delay} origin={origin}>{img}</Swing> : img}
    </motion.div>
  );
}

// Foto lonjong dengan bingkai tipis; zoom/focus untuk memotong dari foto berdua
export function OvalPhoto({ src, alt = '', zoom = 1, focus = '50% 50%', className = '', children }) {
  return (
    <motion.div
      className={`oval ${className}`}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease }}
    >
      <div className="oval-img">
        <img src={src} alt={alt} loading="lazy" style={{ transform: `scale(${zoom})`, transformOrigin: focus }} />
      </div>
      {children}
    </motion.div>
  );
}
