import { useEffect, useRef, useState } from 'react';
import { FitImg, layout } from '../components/Flora.jsx';

// Ukuran bingkai (px, sama dengan di undangan) tiap foto yang punya bingkai lonjong
export const FRAMES = {
  groom: { w: 202, h: 270, label: 'Mempelai pria' },
  bride: { w: 202, h: 270, label: 'Mempelai wanita' },
  coverPhoto: { w: 212, h: 330, label: 'Foto utama (atas)' },
  story: { w: 160, h: 240, label: 'Foto Love Story' },
  closingPhoto: { w: 126, h: 205, label: 'Foto penutup' },
};

const STAGE_W = 230; // lebar bingkai di layar editor
const PAD = 70; // ruang di sekeliling bingkai agar sisa foto terlihat samar
const round = (v) => Math.round(v * 100) / 100;

// Normalisasi: titik tengah dijaga agar foto selalu memenuhi bingkai
const norm = (fit, r, fa) => {
  const L = layout(fit, r, fa);
  return { zoom: round(Math.min(6, Math.max(1, Number(fit.zoom) || 1))), x: round(L.x * 100), y: round(L.y * 100) };
};

export default function CropEditor({ src, frame, fit, onApply, onClose }) {
  const fa = frame.w / frame.h;
  const sw = STAGE_W;
  const sh = Math.round(STAGE_W / fa);
  const [cur, setCur] = useState({ zoom: Number(fit?.zoom) || 1, x: fit?.x ?? 50, y: fit?.y ?? 50 });
  const [r, setR] = useState(0);
  const stage = useRef(null);
  const pts = useRef(new Map());
  const pinch = useRef(0);
  const live = useRef(cur);
  live.current = cur;
  const ratio = useRef(0);
  ratio.current = r;

  const set = (next) => {
    const v = ratio.current ? norm(next, ratio.current, fa) : next;
    live.current = v;
    setCur(v);
  };
  const setZoom = (z) => set({ ...live.current, zoom: Math.min(6, Math.max(1, z)) });

  // setelah ukuran asli foto diketahui, rapikan posisi awal
  useEffect(() => {
    if (r) set(live.current);
  }, [r]); // eslint-disable-line react-hooks/exhaustive-deps

  // scroll mouse = zoom (harus non-passive agar halaman tidak ikut bergulir)
  useEffect(() => {
    const el = stage.current;
    const wheel = (e) => {
      e.preventDefault();
      setZoom(live.current.zoom * Math.exp(-e.deltaY * 0.0015));
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      pinch.current = Math.hypot(a.x - b.x, a.y - b.y);
    }
  };
  const move = (e) => {
    const p = pts.current.get(e.pointerId);
    if (!p || !ratio.current) return;
    if (pts.current.size === 2) {
      pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.current) setZoom(live.current.zoom * (d / pinch.current));
      pinch.current = d;
      return;
    }
    const L = layout(live.current, ratio.current, fa);
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    // foto ikut jari: titik fokus bergerak berlawanan arah
    set({ ...live.current, x: (L.x - dx / (L.W * sw)) * 100, y: (L.y - dy / (L.H * sh)) * 100 });
  };
  const up = (e) => {
    pts.current.delete(e.pointerId);
    pinch.current = 0;
  };

  const imgProps = { src, fit: cur, aspect: fa, onRatio: setR };

  return (
    <div className="ad-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ad-modal-card crop">
        <h3>Atur Posisi Foto</h3>
        <p className="ad-hint">{frame.label}: <b>geser foto</b> dengan mouse atau jari, lalu atur zoom. Bagian terang = yang tampil di undangan.</p>

        <div className="crop-area" style={{ width: sw + PAD * 2, height: sh + PAD * 2 }}>
          <div className="crop-stage" ref={stage} style={{ width: sw, height: sh }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <div className="crop-ghost"><FitImg {...imgProps} style={{ opacity: 0.32 }} /></div>
            <div className="crop-clip" style={{ borderRadius: sw / 2 }}>
              <FitImg {...imgProps} onRatio={undefined} />
            </div>
            <div className="crop-ring" style={{ borderRadius: sw / 2 }} />
          </div>
        </div>

        <div className="crop-zoom">
          <button type="button" className="ad-btn ghost sm" onClick={() => setZoom(cur.zoom - 0.2)} aria-label="Perkecil">−</button>
          <input type="range" min="1" max="4" step="0.01" value={Math.min(cur.zoom, 4)} onChange={(e) => setZoom(Number(e.target.value))} aria-label="Zoom" />
          <button type="button" className="ad-btn ghost sm" onClick={() => setZoom(cur.zoom + 0.2)} aria-label="Perbesar">+</button>
        </div>

        <div className="ad-row between">
          <button type="button" className="ad-btn ghost" onClick={() => set({ zoom: 1, x: 50, y: 50 })}>Reset</button>
          <div className="ad-row">
            <button type="button" className="ad-btn ghost" onClick={onClose}>Batal</button>
            <button type="button" className="ad-btn" onClick={() => onApply(cur)}>Terapkan</button>
          </div>
        </div>
      </div>
    </div>
  );
}
