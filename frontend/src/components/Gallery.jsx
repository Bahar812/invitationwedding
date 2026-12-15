import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { Deco, IMG } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

export default function Gallery() {
  const [sel, setSel] = useState(null);
  const [featured, ...rest] = d.gallery; // foto pertama tampil besar di atas
  return (
    <section className="section bg-cream gallery">
      <div className="content">
        <Reveal type="down"><p className="eyebrow wide">Kenangan Manis</p></Reveal>
        <Reveal delay={0.1}><h2 className="script">Galeri Cinta</h2></Reveal>
        <div className="g-grid">
          {featured && (
            <Reveal type="zoom" className="g-item g-featured">
              <motion.img src={featured} alt="Galeri" loading="lazy" whileTap={{ scale: 0.98 }} onClick={() => setSel(featured)} />
            </Reveal>
          )}
          {rest.map((src, i) => (
            <Reveal key={src} type="up" delay={0.06 * (i % 2)} className="g-item">
              <motion.img src={src} alt="Galeri" loading="lazy" whileTap={{ scale: 0.97 }} onClick={() => setSel(src)} />
            </Reveal>
          ))}
        </div>
      </div>
      <Deco src={IMG.hills} from="zoom" enter={2.4} delay={0.65} className="bottom-bleed hills" />
      <Deco src={IMG.meadow} from="zoom" enter={2.4} delay={0.75} style={{ left: '15%', width: '70%', bottom: 18 }} />
      <AnimatePresence>
        {sel && (
          <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <motion.img className="lightbox" src={sel} initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
