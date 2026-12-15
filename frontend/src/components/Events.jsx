import Reveal from './Reveal.jsx';
import { Deco, IMG } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

const ymd = (s) => s.replace(/-/g, '');
const stamp = (dt) => dt.toISOString().replace(/[-:]|\.\d{3}/g, '');

// Waktu kalender dari field `start` (ISO, atau tanggal saja = sepanjang hari); `end` opsional (default +2 jam)
function calendar(e) {
  if (!e.start) return null;
  const loc = [e.place, ...String(e.address || '').split('\n')].map((l) => l.replace(/,\s*$/, '')).filter(Boolean).join(', ');
  let a, b;
  if (/^\d{4}-\d{2}-\d{2}$/.test(e.start)) {
    const next = new Date(`${e.start}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    a = ymd(e.start);
    b = ymd(next.toISOString().slice(0, 10));
  } else {
    const s = new Date(e.start);
    if (isNaN(s)) return null;
    a = stamp(s);
    b = stamp(e.end ? new Date(e.end) : new Date(s.getTime() + 2 * 3600000));
  }
  const title = `${e.title} ${d.groom.nick} & ${d.bride.nick}`;
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${a}/${b}&location=${encodeURIComponent(loc)}`;
  const esc = (x) => x.replace(/([,;\\])/g, '\\$1');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', `DTSTART:${a}`, `DTEND:${b}`, `SUMMARY:${esc(title)}`, `LOCATION:${esc(loc)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  return { google, ics: `data:text/calendar;charset=utf8,${encodeURIComponent(ics)}` };
}

function EventCard({ e, i }) {
  const cal = calendar(e);
  return (
    <Reveal type="up" delay={0.05 * i} className="ev-card">
      <img className="ev-orn" src={IMG.ornament2} alt="" />
      <div className="ev-inner">
        <h3 className="ev-title">{e.title}</h3>
        <p className="ev-date">{e.date}{e.time ? ` · ${e.time.replace(/^Pukul\s*:\s*/, '')}` : ''}</p>
        <p className="ev-place"><b>{e.place}</b><br />{String(e.address || '').split('\n').map((l) => l.replace(/,\s*$/, '')).join(', ')}</p>
        <div className="ev-actions">
          <a className="pill" href={e.map} target="_blank" rel="noreferrer">Buka Peta</a>
          {cal && (
            <details className="cal">
              <summary className="pill">+ Kalender</summary>
              <div className="cal-menu">
                <a href={cal.ics} download="acara.ics">Download .ics</a>
                <a href={cal.google} target="_blank" rel="noreferrer">Tambah ke Google Calendar</a>
              </div>
            </details>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Events() {
  return (
    <section className="section bg-paper2 events">
      <Deco src={IMG.willow} from="left" swing={5} style={{ right: 0, top: -4, width: 130 }} />
      <div className="content">
        <Reveal type="down"><p className="eyebrow wide">Dengan Penuh Sukacita</p></Reveal>
        <Reveal delay={0.1}><h2 className="script">Rangkaian Acara</h2></Reveal>
        <div className="ev-list">
          {d.events.map((e, i) => <EventCard key={e.title} e={e} i={i} />)}
        </div>
      </div>
    </section>
  );
}
