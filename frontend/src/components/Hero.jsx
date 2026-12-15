import { Deco, IMG, OvalPhoto } from './Flora.jsx';
import Reveal from './Reveal.jsx';
import { invitation as d } from '../data/invitation.js';

export default function Hero() {
  return (
    <section className="section bg-paper hero">
      <Deco src={IMG.willow} from="right" swing={5} flip style={{ left: -25, top: -15, width: 150 }} />
      <Deco src={IMG.willow} from="left" swing={5} dur={5.6} delay={0.3} style={{ right: -10, top: -10, width: 140 }} />

      <div className="content">
        <Reveal type="down"><p className="eyebrow cream wide">The Wedding Of</p></Reveal>
        <OvalPhoto src={d.coverPhoto} alt="Mempelai" zoom={1.35} focus="50% 62%" className="hero-photo">
          <Deco src={IMG.roses} from="right" delay={0.3} style={{ left: -62, bottom: -10, width: 116 }} />
          <Deco src={IMG.roses} from="left" delay={0.3} flip style={{ right: -62, bottom: -10, width: 116 }} />
        </OvalPhoto>
        <Reveal delay={0.3} className="names">
          <span>{d.groom.nick}</span>
          <i>&amp;</i>
          <span>{d.bride.nick}</span>
        </Reveal>
        <Reveal delay={0.5}><p className="date-line">{d.dateText}</p></Reveal>
      </div>

      <Deco src={IMG.meadow} from="zoom" enter={2.4} delay={0.5} className="bottom-bleed" />
      <Deco src={IMG.roses} from="right" delay={0.4} style={{ left: -45, bottom: 0, width: 150 }} />
      <Deco src={IMG.roses} from="left" delay={0.4} flip style={{ right: -45, bottom: 0, width: 150 }} />
    </section>
  );
}
