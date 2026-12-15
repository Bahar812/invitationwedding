import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { Float, Branch } from './Decor.jsx';
import { invitation as d } from '../data/invitation.js';

export default function Gift() {
  const [copied, setCopied] = useState(null);
  const copy = (n) => {
    navigator.clipboard?.writeText(n.replace(/\s/g, ''));
    setCopied(n);
    setTimeout(() => setCopied(null), 1500);
  };
  return (
    <section className="section navy gift">
      <Float className="leaf-bg lb-1" amp={12} dur={9} rotate={4}><Branch tone="light" /></Float>
      <Float className="leaf-bg lb-2" amp={12} dur={8} rotate={4} delay={1}><Branch tone="light" flip /></Float>

      <Reveal type="zoom"><h2 className="script big white">Amplop Digital</h2></Reveal>
      <Reveal delay={0.1}><p className="quote">{d.gift.text}</p></Reveal>

      <div className="gift-list">
        {d.gift.accounts.map((a, i) => (
          <Reveal key={a.bank + a.number} type={i % 2 ? 'right' : 'left'} delay={i * 0.08} className="acc-card">
            <b className="bank">{a.bank}</b>
            <span className="num">{a.number}</span>
            <small>a.n. {a.name}</small>
            <button className="btn light sm" onClick={() => copy(a.number)}>
              {copied === a.number ? 'Tersalin ✓' : 'Salin Nomor'}
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
