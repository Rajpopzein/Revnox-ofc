import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { collabOffers, collabSteps } from '../data/content';

export default function Collab() {
  return (
    <main className="wrap" data-screen-label="Collab" style={{ paddingTop: 52, paddingBottom: 60 }}>
      <span className="eyebrow">PARTNERSHIPS</span>
      <h1
        style={{
          margin: '18px 0 8px',
          fontFamily: "'Sora',sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(32px,5vw,48px)',
          color: 'var(--txs)',
          letterSpacing: '-.01em',
        }}
      >
        Work With Revnox
      </h1>
      <p style={{ margin: '0 0 36px', maxWidth: '62ch' }}>
        Revnox connects brands with a growing, engaged Tamil riding community that trusts hands-on, no-hype advice.
        Here&rsquo;s how we can work together.
      </p>

      <div className="offers">
        {collabOffers.map((o) => (
          <div className="offer" key={o.title}>
            <div className="o-ico">
              <Icon name={o.icon} />
            </div>
            <div>
              <h4>{o.title}</h4>
              <p>{o.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="sec-head sub">
        <h2>How It Works</h2>
        <div className="rule" />
      </div>
      <div className="step-cards">
        {collabSteps.map((s) => (
          <div className="step-card" key={s.num}>
            <span className="badge-num">{s.num}</span>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="cta-panel">
        <h2>Have a product riders should know about?</h2>
        <p>Send a brief — you&rsquo;ll hear back within 48 hours.</p>
        <Link to="/contact" className="btn btn-primary">
          Start a Collab
        </Link>
      </div>
    </main>
  );
}
