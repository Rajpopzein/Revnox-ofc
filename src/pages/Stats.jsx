import { Link } from 'react-router-dom';
import { statReadouts, growthData, platforms, audience, topEpisodeSlug, episodes } from '../data/content';

const MAX_GROWTH = 500;
const CHART_MAX_H = 118;

export default function Stats() {
  const topEp = episodes.find((e) => e.slug === topEpisodeSlug);

  return (
    <main className="wrap" data-screen-label="Stats" style={{ paddingTop: 52, paddingBottom: 60 }}>
      <span className="eyebrow">CHANNEL ANALYTICS</span>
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
        The Dashboard
      </h1>
      <p style={{ margin: '0 0 34px', maxWidth: '56ch' }}>
        Real numbers, updated monthly. No vanity metrics — this is what brands get.
      </p>

      <div className="readout-grid" style={{ marginBottom: 34 }}>
        {statReadouts.map((r) => (
          <div className="readout" key={r.label}>
            <div className="lcd">{r.value}</div>
            <div className="r-label">{r.label}</div>
          </div>
        ))}
      </div>

      <div className="stats-grid">
        <div className="panel">
          <div className="panel-head">
            <h3>Follower Growth</h3>
            <span className="trend-up">▲ +317% SINCE JAN</span>
          </div>
          <div className="chart">
            {growthData.map(([month, val]) => (
              <div className="chart-col" key={month}>
                <span className="val">{val}</span>
                <div
                  className="chart-bar"
                  style={{ height: Math.round((val / MAX_GROWTH) * CHART_MAX_H) + 'px' }}
                />
                <span className="month">{month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="stack-panels">
          <div className="panel">
            <h3>Platform Split</h3>
            {platforms.map((p) => (
              <div className="platform-row" key={p.name}>
                <div className="platform-head">
                  <span className="platform-name">{p.name}</span>
                  <span className="platform-pct">{p.pct}%</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: p.pct + '%' }} />
                </div>
              </div>
            ))}
          </div>

          {topEp && (
            <div className="panel top-ep-panel">
              <div className="top-ep-label">Top Episode</div>
              <Link to={`/episodes/${topEp.slug}`} className="top-ep-btn">
                <span className="num sm">{topEp.num}</span>
                <span className="ep-row-body">
                  <span className="title sm">{topEp.title}</span>
                  <span className="meta sm">{topEp.views} views · most saved</span>
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="sec-head sub">
        <h2>Who&rsquo;s Watching</h2>
        <div className="rule" />
      </div>
      <div className="aud-grid">
        {audience.map((a) => (
          <div className="aud" key={a.big}>
            <div className="big">{a.big}</div>
            <div className="sub">{a.sub}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
