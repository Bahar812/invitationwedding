import Reveal from './Reveal.jsx';
import { Deco, IMG, OvalPhoto } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

export default function Closing() {
  return (
    <section className="section bg-paper closing">
      <Deco src={IMG.willow} from="right" swing={5} style={{ left: -20, top: -10, width: 160 }} />
      <Deco src={IMG.willowB} from="left" swing={5} dur={5.6} delay={0.3} style={{ right: -20, top: -10, width: 160 }} />
      <div className="content">
        <Reveal><h2 className="script paper-c">Terima Kasih</h2></Reveal>
        <Reveal delay={0.1}><p className="closing-text">{d.closing}</p></Reveal>
        <OvalPhoto src={d.closingPhoto} alt="Mempelai" fit={d.closingFit} className="closing-photo" />
        <Reveal delay={0.2}>
          <p className="wass">Wassalamu’alaikum Wr. Wb.</p>
          <p className="happy">Kami yang berbahagia,</p>
          <p className="closing-names">{d.groom.nick} &amp; {d.bride.nick}</p>
        </Reveal>
      </div>
      <Deco src={IMG.hills} from="zoom" enter={2.4} delay={0.55} className="bottom-bleed hills" />
      <Deco src={IMG.meadow} from="zoom" enter={2.4} delay={0.5} style={{ left: -20, width: '110%', bottom: 0 }} />
    </section>
  );
}
