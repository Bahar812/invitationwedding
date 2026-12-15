import { Branch, ArchPhoto, Float } from './Decor.jsx';
import Reveal from './Reveal.jsx';
import { invitation as d } from '../data/invitation.js';

function Person({ p, flip }) {
  return (
    <div className="person">
      <ArchPhoto src={p.photo} alt={p.name} flora={false} zoom={p.zoom} focus={p.focus} />
      <Reveal type={flip ? 'right' : 'left'}><h2 className="person-name">{p.name}</h2></Reveal>
      <Reveal delay={0.15}><p className="small">{p.parents}</p></Reveal>
    </div>
  );
}

export default function Couple() {
  return (
    <section className="section paper couple">
      <Float className="side-deco sd-r" amp={10} dur={6} rotate={3}><Branch tone="dark" /></Float>
      <Float className="side-deco sd-l" amp={10} dur={7} rotate={3}><Branch tone="mid" flip /></Float>
      <Reveal type="down"><p className="arabic">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p></Reveal>
      <Reveal><h3 className="script sm navy">Assalamu’alaikum Wr. Wb.</h3></Reveal>
      <Reveal delay={0.1}><p className="body">{d.intro}</p></Reveal>
      <Person p={d.groom} />
      <Reveal type="zoom"><div className="amp script">&amp;</div></Reveal>
      <Person p={d.bride} flip />
    </section>
  );
}
