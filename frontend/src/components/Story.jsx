import Reveal from './Reveal.jsx';
import { Deco, IMG, OvalPhoto } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

export default function Story() {
  return (
    <section className="section bg-paper story">
      <div className="content">
        <Reveal type="down"><p className="eyebrow cream wide">Perjalanan Cinta</p></Reveal>
        <Reveal delay={0.1}><h2 className="script paper-c">{d.story.title}</h2></Reveal>
        <Reveal delay={0.15}><p className="story-sub">{d.story.subtitle}</p></Reveal>
        <OvalPhoto src={d.story.photo} alt="Love story" fit={d.story.fit} className="story-photo">
          <Deco src={IMG.roses} from="right" delay={0.3} style={{ left: -52, bottom: -6, width: 84 }} />
          <Deco src={IMG.roses} from="left" delay={0.3} flip style={{ right: -52, bottom: -6, width: 84 }} />
        </OvalPhoto>
        <div className="st-list">
          {d.story.items.map((it, i) => (
            <Reveal key={it.title} delay={0.05 * (i % 2)} className="st-card">
              <div className="st-inner">
                <h3 className="st-title">{it.title}</h3>
                <hr />
                <p>{it.text}</p>
              </div>
              <span className="diamond" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
