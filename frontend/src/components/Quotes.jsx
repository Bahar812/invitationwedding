import Reveal from './Reveal.jsx';
import { IMG } from './Flora.jsx';
import { Deco } from './Flora.jsx';
import { invitation as d } from '../data/invitation.js';

export default function Quotes() {
  return (
    <section className="section bg-paper2 quotes">
      <div className="content">
        {[d.quote, d.quote2].filter(Boolean).map((q, i) => (
          <Reveal key={q.source} delay={0.1 * i} className="quote-block">
            <p className="eyebrow">{q.source}</p>
            <p className="quote-text">{q.text}</p>
          </Reveal>
        ))}
      </div>
      <Deco src={IMG.ornament} from="rise" delay={0.35} className="quote-orn" />
    </section>
  );
}
