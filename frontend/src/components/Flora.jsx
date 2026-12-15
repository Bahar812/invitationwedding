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

// Hiasan bagian: willow menjuntai bergoyang (atas); mawar meluncur dari samping + rumput zoom-in (bawah)
export function CornerFlora({ position = 'top' }) {
  const top = position === 'top';
  const view = { once: true, amount: 0.15 };
  return (
    <div className={`flora ${top ? 'flora-top' : 'flora-bottom'}`} aria-hidden>
      {top ? (
        <>
          <motion.div className="fl-willow fl-wl" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 2.2, ease }}>
            <Swing deg={5} dur={5}><img src={IMG.willow} alt="" /></Swing>
          </motion.div>
          <motion.div className="fl-willow fl-wr" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 2.2, ease }}>
            <Swing deg={5} dur={5.6} delay={0.4}><img src={IMG.willow} alt="" /></Swing>
          </motion.div>
        </>
      ) : (
        <>
          <motion.div className="fl-meadow" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ duration: 2.4, ease, delay: 0.5 }}>
            <img src={IMG.meadow} alt="" />
          </motion.div>
          <motion.div className="fl-roses fl-rl" initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 2.2, ease, delay: 0.3 }}>
            <img src={IMG.roses} alt="" />
          </motion.div>
          <motion.div className="fl-roses fl-rr" initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 2.2, ease, delay: 0.3 }}>
            <img src={IMG.roses} alt="" />
          </motion.div>
        </>
      )}
    </div>
  );
}
