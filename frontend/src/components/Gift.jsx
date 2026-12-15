import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { Deco, IMG } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

export default function Gift() {
  const [copied, setCopied] = useState(null);
  const copy = (n) => {
    navigator.clipboard?.writeText(n.replace(/\s/g, ''));
    setCopied(n);
    setTimeout(() => setCopied(null), 1500);
  };
  return (
    <section className="section bg-blue gift">
      <Deco src={IMG.ornament} from="zoom" flip delay={0.1} style={{ left: -150, top: 330, width: 261 }} />
      <Deco src={IMG.ornament} from="zoom" delay={0} style={{ right: -150, top: -60, width: 240 }} />
      <div className="content">
        <Reveal><h2 className="script cream">Tanda Kasih</h2></Reveal>
        <Reveal delay={0.1}><p className="gift-text">{d.gift.text}</p></Reveal>
        <div className="gift-list">
          {d.gift.accounts.map((a, i) => (
            <Reveal key={a.bank + a.number} delay={0.08 * i} className="acc-card">
              <b className="bank">{a.bank}</b>
              <span className="num">{a.number}</span>
              <small>a.n. {a.name}</small>
              <button className="pill" onClick={() => copy(a.number)}>{copied === a.number ? 'Tersalin ✓' : 'Salin'}</button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
