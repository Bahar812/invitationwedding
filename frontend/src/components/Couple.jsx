import Reveal from './Reveal.jsx';
import { Deco, IMG, OvalPhoto } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

function Person({ p }) {
  return (
    <div className="person">
      <OvalPhoto src={p.photo} alt={p.name} zoom={p.zoom} focus={p.focus} className="couple-photo">
        <img className="badge" src={IMG.ovalBadge} alt="" />
        <img className="rose-l" src={IMG.roses} alt="" />
        <img className="rose-r" src={IMG.roses} alt="" />
      </OvalPhoto>
      <Reveal><h2 className="person-name">{p.name}</h2></Reveal>
      <Reveal delay={0.1}><p className="parents">{p.parents}</p></Reveal>
    </div>
  );
}

export default function Couple() {
  return (
    <section className="section bg-cream couple">
      <Deco src={IMG.willow} from="right" swing={5} flip style={{ left: -35, top: -10, width: 150 }} />
      <Deco src={IMG.willow} from="left" swing={5} dur={5.6} delay={0.3} style={{ right: -34, top: -10, width: 150 }} />
      <div className="content">
        <Reveal type="down"><p className="eyebrow wide">Mempelai</p></Reveal>
        <Reveal delay={0.1}><h2 className="script">Sepasang Kekasih</h2></Reveal>
        <Reveal delay={0.15}><p className="arabic">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p></Reveal>
        <Reveal delay={0.2}><p className="intro">{d.intro}</p></Reveal>
        <Person p={d.groom} />
        <Person p={d.bride} />
      </div>
      <Deco src={IMG.fountain} from="zoom" enter={2.4} delay={0.55} className="fountain" />
      <Deco src={IMG.meadow} from="zoom" enter={2.4} delay={0.7} className="bottom-bleed" />
    </section>
  );
}
