import { useEffect, useRef, useState } from 'react';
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

// Posisi foto di dalam bingkai: fit = { zoom (>=1), x, y } dengan x/y = titik foto (dalam %) yang berada di tengah bingkai.
// Dipakai bersama oleh undangan dan editor di admin, jadi preview = hasil akhir.
export function layout(fit, r, fa) {
  const z = Math.min(6, Math.max(1, Number(fit?.zoom) || 1));
  let W = 1;
  let H = 1;
  if (r > fa) W = r / fa; else H = fa / r; // 'cover': sisi pendek memenuhi bingkai
  W *= z;
  H *= z;
  const clamp = (v, w) => Math.min(Math.max(v, 0.5 / w), 1 - 0.5 / w); // foto tidak boleh meninggalkan celah kosong
  const x = clamp((fit?.x ?? 50) / 100, W);
  const y = clamp((fit?.y ?? 50) / 100, H);
  return { x, y, W, H, left: 0.5 - x * W, top: 0.5 - y * H };
}

export function FitImg({ src, alt = '', fit, aspect, style, onRatio, ...rest }) {
  const ref = useRef(null);
  const [m, setM] = useState(null); // { r, fa }
  const measure = () => {
    const el = ref.current;
    if (!el || !el.naturalWidth) return;
    const p = el.parentElement;
    const fa = aspect || (p && p.clientHeight ? p.clientWidth / p.clientHeight : 0);
    if (!fa) return;
    const r = el.naturalWidth / el.naturalHeight;
    setM({ r, fa });
    onRatio?.(r);
  };
  useEffect(() => { measure(); }, [src, aspect]); // eslint-disable-line react-hooks/exhaustive-deps
  const L = m ? layout(fit, m.r, m.fa) : null;
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      draggable={false}
      onLoad={measure}
      style={
        L
          ? { position: 'absolute', maxWidth: 'none', objectFit: 'fill', left: `${L.left * 100}%`, top: `${L.top * 100}%`, width: `${L.W * 100}%`, height: `${L.H * 100}%`, ...style }
          : { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style }
      }
      {...rest}
    />
  );
}

// Foto lonjong dengan bingkai tipis; fit mengatur posisi/zoom foto di dalam bingkai
export function OvalPhoto({ src, alt = '', fit, className = '', children }) {
  return (
    <motion.div
      className={`oval ${className}`}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease }}
    >
      <div className="oval-img">
        <FitImg src={src} alt={alt} fit={fit} loading="lazy" />
      </div>
      {children}
    </motion.div>
  );
}
