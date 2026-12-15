import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { IMG, Swing } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

// Kanvas gate 430 x 932, semua elemen memakai koordinat absolut lalu diskalakan agar pas layar
const W = 430;
const H = 932;

const fade = (delay, dur = 1.5, opacity = 1) => ({
  initial: { opacity: 0 },
  animate: { opacity },
  transition: { duration: dur, delay, ease: 'easeOut' },
});
const rise = (delay, dur = 1.1) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: dur, delay, ease: 'easeOut' },
});

const abs = (l, t, w, h, extra) => ({ position: 'absolute', left: l, top: t, width: w, height: h, pointerEvents: 'none', ...extra });
const text = (family, size, color, extra) => ({
  fontFamily: family, fontSize: size, color, lineHeight: 1.2, textAlign: 'center', whiteSpace: 'pre-wrap', ...extra,
});

function useFit(ref) {
  const [box, setBox] = useState({ s: 1, left: 0, top: 0 });
  useEffect(() => {
    const fit = () => {
      const el = ref.current;
      if (!el) return;
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      const sw = vw / W;
      const sh = vh / H;
      // sama seperti gate asli: isi layar bila selisih rasio kecil, selain itu muat utuh
      const s = Math.min(sw, sh) >= 0.6 * Math.max(sw, sh) ? Math.max(sw, sh) : Math.min(1, sw, sh);
      setBox({ s, left: (vw - W * s) / 2, top: (vh - H * s) / 2 });
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [ref]);
  return box;
}

export default function Cover({ guest, onOpen }) {
  const root = useRef(null);
  const { s, left, top } = useFit(root);

  return (
    <motion.section
      ref={root}
      className="gate"
      onClick={onOpen}
      exit={{ opacity: 0, transition: { duration: 1.1, ease: 'easeInOut' } }}
    >
      <div style={{ position: 'absolute', left, top, width: W, height: H, transform: `scale(${s})`, transformOrigin: 'left top', overflow: 'hidden' }}>
        {/* latar */}
        <img src={IMG.bgBlue} alt="" style={abs(0, 0, W, H, { objectFit: 'cover' })} />
        <div style={abs(0, 0, W, H, { background: 'linear-gradient(180deg, rgba(18,26,40,.10), rgba(18,26,40,.55))' })} />
        <div style={abs(0, 0, W, 300, { background: 'linear-gradient(180deg, rgba(18,26,40,.45), rgba(18,26,40,0))' })} />

        {/* bingkai ganda */}
        <motion.div {...fade(0.6, 1.8)} style={abs(14, 14, 402, 904, { border: '1px solid rgba(241,235,221,.35)', borderRadius: 4, boxSizing: 'border-box' })} />
        <motion.div {...fade(0.7, 1.8)} style={abs(20, 20, 390, 892, { border: '1px solid rgba(241,235,221,.18)', borderRadius: 2, boxSizing: 'border-box' })} />

        {/* bayangan lonjong */}
        <motion.div {...fade(0.15, 1.6, 0.35)} style={abs(-8, 272, 461, 637, { background: '#0E1522', borderRadius: '50%' })} />

        {/* lencana biru + isi */}
        <motion.img src={IMG.gateBadge} alt="" {...fade(0.2)} style={abs(65, 148, 300, 395)} />
        <motion.div {...fade(0.5, 1.6)} style={abs(84, 172, 262, 347, { border: '1px solid rgba(241,235,221,.45)', borderRadius: '50%', boxSizing: 'border-box' })} />
        <motion.img src={IMG.ornament} alt="" {...fade(0.4, 1.4)} style={abs(187, 196, 56, 76, { objectFit: 'contain' })} />
        <motion.p {...fade(0.45, 1.2)} style={abs(100, 293, 240, 14, text('Cinzel, serif', 9, '#f1ebdd', { fontWeight: 500, letterSpacing: 4, textTransform: 'uppercase' }))}>
          The Wedding Of
        </motion.p>

        <motion.div {...rise(0.5)} style={abs(85, 300, 260, 150)}>
          <div style={{ ...abs(-2, 16, 260, 52), ...text('Italiana, serif', 40, '#f1ebdd', { textTransform: 'uppercase' }) }}>{d.groom.nick}</div>
          <div style={{ ...abs(0, 54, 260, 32), ...text('"Cormorant Garamond", serif', 24, '#c9d3de', { fontStyle: 'italic' }) }}>&amp;</div>
          <div style={{ ...abs(1, 70, 260, 56), ...text('Italiana, serif', 40, '#f1ebdd', { textTransform: 'uppercase' }) }}>{d.bride.nick}</div>
        </motion.div>
        <motion.p {...fade(0.9, 1.2, 0.85)} style={abs(110, 420, 210, 16, text('"Cormorant Garamond", serif', 13, '#c9d3de', { fontStyle: 'italic', letterSpacing: 0.5 }))}>
          together with their families
        </motion.p>

        {/* dedaunan */}
        <motion.img src={IMG.cornerTr} alt="" {...fade(0.2, 1.6)} style={abs(230, -20, 220, 146, { objectFit: 'contain' })} />
        {[[150, -130, 170, 258, 0.1, 5], [288, -40, 170, 258, 0.1, 5.5], [-24, -40, 170, 258, 0.1, 6], [72, -70, 150, 228, 0.1, 5.2]].map(([l, t, w, h, dl, du], i) => (
          <motion.div key={i} {...fade(dl, 1.4)} style={abs(l, t, w, h)}>
            <Swing deg={3} dur={du} delay={i * 0.3}><img src={IMG.willow} alt="" style={{ width: w, height: h, objectFit: 'contain', display: 'block' }} /></Swing>
          </motion.div>
        ))}

        <motion.div {...fade(0.3, 1.6)} style={abs(-39, 662, 124, 186)}>
          <Swing deg={3} dur={5} origin="bottom center"><img src={IMG.gateCorner} alt="" style={{ width: 124, height: 186, objectFit: 'contain', display: 'block' }} /></Swing>
        </motion.div>
        <motion.div {...fade(0.3, 1.6)} style={abs(349, 651, 123, 186, { transform: 'scaleX(-1)' })}>
          <Swing deg={3} dur={5.4} delay={0.5} origin="bottom center"><img src={IMG.gateCorner} alt="" style={{ width: 123, height: 186, objectFit: 'contain', display: 'block' }} /></Swing>
        </motion.div>
        <motion.img src={IMG.gateFlower} alt="" {...fade(0.5, 1.6)} style={abs(0, 735, 122, 174, { objectFit: 'contain' })} />
        <motion.img src={IMG.gateFlower} alt="" {...fade(0.5, 1.6)} style={abs(320, 726, 122, 174, { objectFit: 'contain' })} />
        <motion.img src={IMG.meadow} alt="" {...fade(0.4, 1.4)} style={abs(-41, 793, 510, 150, { objectFit: 'contain' })} />
        <motion.img src={IMG.gateBottom} alt="" {...fade(0.6, 1.6, 0.95)} style={abs(130, 868, 190, 64, { objectFit: 'contain' })} />

        {/* tamu + tombol */}
        <motion.p {...fade(1.0, 1.2)} style={abs(40, 567, 350, 18, text('"EB Garamond", Georgia, serif', 12, '#c9d3de', { fontStyle: 'italic' }))}>
          Kepada Bapak/Ibu/Saudara/i
        </motion.p>
        <motion.p {...rise(1.1)} style={abs(30, 591, 370, 40, text('"Cormorant Garamond", Georgia, serif', 16, '#f1ebdd', { lineHeight: 1.2 }))}>
          {guest || 'Tamu Undangan'}
        </motion.p>
        <motion.div {...fade(1.5, 1.2)} style={abs(118, 645, 192, 56, { border: '1px solid rgba(241,235,221,.4)', borderRadius: 28, boxSizing: 'border-box' })} />
        <motion.div {...rise(1.3, 1)} style={abs(124, 651, 180, 44, { background: '#F1EBDD', borderRadius: 22 })}>
          <div style={{ ...text('Cinzel, serif', 11, '#3c5674', { fontWeight: 500, letterSpacing: 3, textTransform: 'uppercase' }), position: 'absolute', left: 0, top: 14, width: 180 }}>
            Buka Undangan
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
