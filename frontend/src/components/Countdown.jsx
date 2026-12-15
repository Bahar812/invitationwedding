import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';
import { Deco, IMG } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

function useCountdown(target) {
  const calc = () => {
    const diff = Math.max(0, new Date(target) - Date.now());
    return [
      ['Hari', Math.floor(diff / 86400000)],
      ['Jam', Math.floor(diff / 3600000) % 24],
      ['Menit', Math.floor(diff / 60000) % 60],
      ['Detik', Math.floor(diff / 1000) % 60],
    ];
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [target]);
  return t;
}

const saveDateUrl = () => {
  const s = new Date(d.date);
  const f = (x) => x.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const e = new Date(s.getTime() + 4 * 3600000);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `Pernikahan ${d.groom.nick} & ${d.bride.nick}`
  )}&dates=${f(s)}/${f(e)}`;
};

export default function Countdown() {
  const t = useCountdown(d.date);
  return (
    <section className="section bg-blue countdown">
      <div className="content">
        <Reveal type="down"><p className="eyebrow sand bold wide">Menuju Hari Bahagia</p></Reveal>
        <Reveal delay={0.1}><h2 className="script cream">Hitung mundur menuju cinta kami</h2></Reveal>
        <div className="cd-row">
          {t.map(([label, v], i) => (
            <Reveal key={label} type={i < 2 ? 'left' : 'right'} delay={0.1 * i} className="cd-unit">
              <img src={IMG.cdBox} alt="" />
              <b>{String(v).padStart(2, '0')}</b>
              <span>{label}</span>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3}>
          <a className="pill cream-pill" href={saveDateUrl()} target="_blank" rel="noreferrer">Save The Date</a>
        </Reveal>
      </div>
      <Deco src={IMG.hills} from="zoom" enter={2.4} delay={0.5} className="bottom-bleed hills" />
    </section>
  );
}
