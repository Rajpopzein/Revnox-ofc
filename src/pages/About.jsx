import MediaSlot from '../components/MediaSlot';
import { values, timeline } from '../data/content';

export default function About() {
  return (
    <main className="wrap" data-screen-label="About" style={{ paddingTop: 52, paddingBottom: 60 }}>
      <div className="about-grid">
        <div className="about-copy">
          <span className="eyebrow">THE STORY</span>
          <h1>One garage. One camera. Every rider.</h1>
          <p>
            Revnox started in early 2026 with a simple frustration: every bike maintenance video was either in
            Hindi, in English, or twenty minutes long. Tamil riders deserved better.
          </p>
          <p>
            So the format was set — one job, one minute, in Thanglish. Hook in the first three seconds, the hack in
            the middle, and a CTA you can act on before the video ends. Shot in a real garage, on a real commuter
            bike, with real grease.
          </p>
          <p>Eight episodes in, the community is growing fast — and every comment gets a reply.</p>
        </div>
        <div className="about-photo-col">
          <div className="about-photo-ring">
            <MediaSlot shape="circle" icon="portrait" label="Creator photo" />
          </div>
          <div className="about-photo-cap">THE RIDER BEHIND REVNOX</div>
        </div>
      </div>

      <div className="sec-head sub">
        <h2>Built in the Garage</h2>
        <div className="rule" />
      </div>
      <div className="value-grid">
        {values.map((v) => (
          <div className="value-card" key={v.title}>
            <div className="v-title">{v.title}</div>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>

      <div className="sec-head sub">
        <h2>The Road So Far</h2>
        <div className="rule" />
      </div>
      <div className="timeline">
        {timeline.map((t) => (
          <div className="t-item" key={t.date}>
            <div className="t-rail">
              <span className="t-dot" />
              <span className="t-line" />
            </div>
            <div>
              <div className="t-date">{t.date}</div>
              <div className="t-title">{t.title}</div>
              <p>{t.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
