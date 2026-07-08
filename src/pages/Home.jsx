import { Link } from 'react-router-dom';
import { useSiteSettings } from '../context/SiteSettingsContext';
import Gauge from '../components/Gauge';
import Icon from '../components/Icon';
import { readouts, pillars, episodes } from '../data/content';

function SplitHero() {
  return (
    <section className="hero wrap">
      <div className="hero-grid">
        <div>
          <span className="eyebrow">VEHICLE CONTENT</span>
          <div className="nameplate">
            <div className="wordmark">
              REV<span className="rx">NOX</span>
            </div>
            <div className="tagline">Know Your vehicle</div>
          </div>
          <div className="handle-chip">
            <span className="live-dot" />
            @revnox-c3n
          </div>
          <p className="intro-copy">
            Tamil-first bike content — maintenance you can actually do in your garage, honest reviews, and clear
            feature breakdowns. Hook, hack, and CTA in under a minute.
          </p>
          <div className="hero-ctas">
            <Link to="/episodes" className="btn btn-primary">
              Watch Latest
            </Link>
            <Link to="/collab" className="btn btn-soft">
              Collab With Me
            </Link>
          </div>
        </div>
        <div className="gauge-wrap">
          <Gauge target={500} goal={1000} unit="Followers" label="of 1K goal" />
          <div className="gauge-cap">LIVE ACROSS YOUTUBE + INSTAGRAM</div>
        </div>
      </div>
    </section>
  );
}

function CenteredHero() {
  return (
    <section className="hero centered">
      <span className="eyebrow">TAMIL BIKE CONTENT</span>
      <div className="nameplate">
        <div className="wordmark">
          REV<span className="rx">NOX</span>
        </div>
        <div className="tagline">Know Your Bike</div>
        <div className="handle-chip">
          <span className="live-dot" />
          @revnox-c3n · 500 followers
        </div>
      </div>
      <p className="intro-copy">
        Tamil-first bike content — maintenance you can actually do in your garage, honest reviews, and clear feature
        breakdowns. Hook, hack, and CTA in under a minute.
      </p>
      <div className="hero-ctas">
        <Link to="/episodes" className="btn btn-primary">
          Watch Latest
        </Link>
        <Link to="/collab" className="btn btn-soft">
          Collab With Me
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const { homeHero } = useSiteSettings();
  const latest = episodes.slice(0, 4);

  return (
    <main data-screen-label="Home">
      {homeHero === 'centered' ? <CenteredHero /> : <SplitHero />}

      <section className="section">
        <div className="sec-head">
          <h2>By the Numbers</h2>
          <div className="rule" />
          <Link to="/stats" className="link-pill">
            Full stats →
          </Link>
        </div>
        <div className="readout-grid">
          {readouts.map((r) => (
            <div className="readout" key={r.label}>
              <div className="lcd">{r.value}</div>
              <div className="r-label">{r.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sec-head">
          <h2>What Revnox Makes</h2>
          <div className="rule" />
        </div>
        <div className="pillars">
          {pillars.map((p) => (
            <div className="pillar" key={p.tag}>
              <span className="tick">{p.tag}</span>
              <div className="badge">
                <Icon name={p.icon} />
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sec-head">
          <h2>On the Channel</h2>
          <div className="rule" />
          <Link to="/episodes" className="link-pill">
            All episodes →
          </Link>
        </div>
        <div className="ep-row-grid">
          {latest.map((e) => (
            <Link to={`/episodes/${e.slug}`} className="ep-row" key={e.num}>
              <span className="num">{e.num}</span>
              <span className="ep-row-body">
                <span className="title">{e.title}</span>
                <span className="meta">{e.cat} · Shorts + Reel</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 24 }}>
        <div className="cta-panel tight">
          <h2>Let&rsquo;s Ride Together</h2>
          <p>Collabs, reviews, and brand partnerships — Revnox is open for business.</p>
          <Link to="/contact" className="btn btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
