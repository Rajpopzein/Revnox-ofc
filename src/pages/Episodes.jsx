import { useState } from 'react';
import { Link } from 'react-router-dom';
import { episodes } from '../data/content';
import Icon from '../components/Icon';
import { useSiteSettings } from '../context/SiteSettingsContext';

const FILTERS = ['All', 'Maintenance', 'Reviews', 'Features'];

export default function Episodes() {
  const [filter, setFilter] = useState('All');
  const { episodesLayout } = useSiteSettings();
  const filtered = episodes.filter((e) => filter === 'All' || e.cat === filter);

  return (
    <main className="wrap" data-screen-label="Episodes" style={{ paddingTop: 52, paddingBottom: 60 }}>
      <span className="eyebrow">THE LIBRARY</span>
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
        Every Episode
      </h1>
      <p style={{ margin: '0 0 30px', maxWidth: '56ch' }}>
        Shorts and Reels, all under a minute. Pick a lane or browse everything.
      </p>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`chip${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {episodesLayout === 'list' ? (
        <div className="ep-list-col">
          {filtered.map((e) => (
            <Link to={`/episodes/${e.slug}`} className="ep-row" key={e.num}>
              <span className="num">{e.num}</span>
              <span className="ep-row-body">
                <span className="title">{e.title}</span>
                <span className="meta">
                  {e.cat} · {e.views} views · {e.date}
                </span>
              </span>
              <span className="dur-chip">{e.dur}</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="ep-card-grid">
          {filtered.map((e) => (
            <Link to={`/episodes/${e.slug}`} className="ep-card" key={e.num}>
              <span className="ep-thumb">
                <span className="play">
                  <Icon name="play" size={20} />
                </span>
                <span className="dur-badge">{e.dur}</span>
              </span>
              <span className="ep-card-body">
                <span className="cat">
                  EP {e.num} · {e.cat}
                </span>
                <span className="title">{e.title}</span>
                <span className="meta">
                  {e.views} views · {e.date}
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
