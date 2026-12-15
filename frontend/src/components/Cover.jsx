import { motion } from 'framer-motion';
import { Swing, Willow, Roses, Meadow } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

const fade = (delay, extra = {}) => ({
  initial: { opacity: 0, ...extra.from },
  animate: { opacity: 1, ...extra.to },
  transition: { duration: 1.4, delay, ease: 'easeOut' },
});

export default function Cover({ guest, onOpen }) {
  return (
    <motion.section
      className="gate"
      onClick={onOpen}
      exit={{ opacity: 0, transition: { duration: 1.1, ease: 'easeInOut' } }}
    >
      {/* bingkai ganda */}
      <motion.i className="gate-frame f1" {...fade(0.6)} />
      <motion.i className="gate-frame f2" {...fade(0.7)} />

      {/* willow menjuntai dari atas, bergoyang */}
      <motion.div className="g-willow gw1" {...fade(0.1)}><Swing deg={3} dur={5}><Willow /></Swing></motion.div>
      <motion.div className="g-willow gw2" {...fade(0.1)}><Swing deg={3} dur={5.5} delay={0.3}><Willow flip /></Swing></motion.div>
      <motion.div className="g-willow gw3" {...fade(0.2)}><Swing deg={3} dur={6} delay={0.6}><Willow /></Swing></motion.div>
      <motion.div className="g-willow gw4" {...fade(0.2)}><Swing deg={3} dur={5.2} delay={0.9}><Willow flip /></Swing></motion.div>

      <div className="gate-content">
        <motion.p className="gate-eyebrow" {...fade(0.45)}>The Wedding Of</motion.p>

        <motion.div className="gate-arch" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}>
          <img src={d.coverPhoto} alt="Mempelai" />
        </motion.div>

        <motion.div className="gate-names" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}>
          <span className="gn">{d.groom.nick}</span>
          <span className="amp">&amp;</span>
          <span className="gn">{d.bride.nick}</span>
        </motion.div>
        <motion.p className="gate-with" {...fade(0.9)}>together with their families</motion.p>

        <motion.p className="gate-to" {...fade(1.0)}>Kepada Bapak/Ibu/Saudara/i</motion.p>
        <motion.p className="gate-guest" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 1.1 }}>
          {guest || 'Tamu Undangan'}
        </motion.p>

        <motion.div className="gate-btn-wrap" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.3 }}>
          <span className="gate-btn-ring" />
          <motion.button className="gate-btn" whileTap={{ scale: 0.96 }} type="button">Buka Undangan</motion.button>
        </motion.div>
      </div>

      {/* mawar di sudut bawah (bergoyang) + padang rumput */}
      <motion.div className="g-roses gr-l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 0.3 }}>
        <Swing deg={3} dur={5} origin="bottom center"><Roses /></Swing>
      </motion.div>
      <motion.div className="g-roses gr-r" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 0.3 }}>
        <Swing deg={3} dur={5.4} delay={0.5} origin="bottom center"><Roses flip /></Swing>
      </motion.div>
      <motion.div className="g-meadow" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, delay: 0.4 }}>
        <Meadow />
      </motion.div>
    </motion.section>
  );
}
