import { useState } from 'react';
import Icon from '../components/Icon';

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const COLLAB_TYPES = ['Sponsored Tips', 'Honest Review', 'Feature Integration', 'Series Partnership', 'Something else'];

const initialForm = { name: '', email: '', type: 'Sponsored Tips', msg: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState('');

  const setField = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: null }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Please enter your name';
    if (!EMAIL_RE.test(form.email)) er.email = 'Enter a valid email address';
    if (form.msg.trim().length < 10) er.msg = 'Tell us a little more about the brief (10+ characters)';
    if (Object.keys(er).length) {
      setErrors(er);
      return;
    }
    setSent(true);
    setSentName(form.name.trim().split(' ')[0]);
    setErrors({});
  };

  const resetForm = () => {
    setSent(false);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <main className="wrap" data-screen-label="Contact" style={{ paddingTop: 52, paddingBottom: 60 }}>
      <span className="eyebrow">GET IN TOUCH</span>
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
        Let&rsquo;s Ride Together
      </h1>
      <p style={{ margin: '0 0 36px', maxWidth: '56ch' }}>
        Collabs, reviews, and brand partnerships. Fill in the brief — replies within 48 hours.
      </p>

      <div className="contact-grid">
        <div className="form-card">
          {!sent ? (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="f-name">Your name</label>
                <input
                  id="f-name"
                  value={form.name}
                  onChange={setField('name')}
                  placeholder="e.g. Priya from Rynox Gear"
                />
                {errors.name && <div className="field-error">{errors.name}</div>}
              </div>
              <div className="field">
                <label htmlFor="f-email">Email</label>
                <input id="f-email" value={form.email} onChange={setField('email')} placeholder="you@brand.com" />
                {errors.email && <div className="field-error">{errors.email}</div>}
              </div>
              <div className="field">
                <label htmlFor="f-type">What kind of collab?</label>
                <select id="f-type" value={form.type} onChange={setField('type')}>
                  {COLLAB_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-msg">The brief</label>
                <textarea
                  id="f-msg"
                  rows="5"
                  value={form.msg}
                  onChange={setField('msg')}
                  placeholder="Product, timeline, what success looks like…"
                />
                {errors.msg && <div className="field-error">{errors.msg}</div>}
              </div>
              <button type="submit" className="btn btn-primary">
                Send the Brief
              </button>
            </form>
          ) : (
            <div className="success-state">
              <div className="success-icon">
                <Icon name="check" size={34} strokeWidth={2.4} />
              </div>
              <h3>Brief received</h3>
              <p>Thanks {sentName} — you&rsquo;ll hear back within 48 hours.</p>
              <button className="btn btn-soft" onClick={resetForm}>
                Send another
              </button>
            </div>
          )}
        </div>

        <div className="channels-col">
          <div className="channel-card">
            <h3>Prefer email?</h3>
            <a href="mailto:hello@revnox.example" className="email-chip">
              hello@revnox.example
            </a>
          </div>
          <div className="channel-card">
            <h3>Find Revnox</h3>
            <div className="social-row">
              <a href="#" aria-label="YouTube" className="social">
                <Icon name="youtube" />
              </a>
              <a href="#" aria-label="Instagram" className="social">
                <Icon name="instagram" />
              </a>
              <a href="mailto:hello@revnox.example" aria-label="Email" className="social">
                <Icon name="email" />
              </a>
            </div>
          </div>
          <div className="status-card">
            <div className="status-row">
              <span className="live-dot" />
              Currently open for Q3 2026 collabs
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
