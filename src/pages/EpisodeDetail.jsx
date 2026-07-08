import { Link, Navigate, useParams } from 'react-router-dom';
import { episodes } from '../data/content';
import MediaSlot from '../components/MediaSlot';

export default function EpisodeDetail() {
  const { slug } = useParams();
  const cur = episodes.find((e) => e.slug === slug);

  if (!cur) return <Navigate to="/episodes" replace />;

  const related = episodes.filter((e) => e.cat === cur.cat && e.slug !== cur.slug).slice(0, 3);

  return (
    <main className="wrap-narrow" data-screen-label="Episode detail" style={{ paddingTop: 44, paddingBottom: 60 }}>
      <Link to="/episodes" className="back-btn">
        ← All episodes
      </Link>

      <div className="ep-detail-card">
        <MediaSlot shape="rect" icon="camera" label={`Video still — ${cur.title}`} />

        <div className="meta-row">
          <span className="ep-tag">
            EP {cur.num} · {cur.cat}
          </span>
          <span style={{ fontSize: 13, color: 'var(--txm)' }}>
            {cur.dur} · {cur.views} views · {cur.date}
          </span>
        </div>
        <h1>{cur.title}</h1>
        <p>{cur.desc}</p>

        <div className="steps-panel">
          <div className="steps-title">In this episode</div>
          <div className="steps-list">
            {cur.steps.map((text, i) => (
              <div className="step-row" key={i}>
                <span className="n">{i + 1}</span>
                <span className="text">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-ctas">
          <button className="btn btn-primary">▶ Watch on YouTube</button>
          <button className="btn btn-soft">Watch on Instagram</button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="related-wrap">
          <div className="sec-head detail">
            <h2>More {cur.cat}</h2>
            <div className="rule" />
          </div>
          <div className="related-grid">
            {related.map((e) => (
              <Link to={`/episodes/${e.slug}`} className="related-card" key={e.num}>
                <span className="num sm">{e.num}</span>
                <span className="ep-row-body">
                  <span className="title sm">{e.title}</span>
                  <span className="meta sm">
                    {e.dur} · {e.views} views
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
