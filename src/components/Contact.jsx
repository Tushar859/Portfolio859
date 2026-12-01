import { useState } from 'react';
import { FiSend, FiCheckCircle, FiAlertCircle, FiLoader, FiCopy, FiCheck } from 'react-icons/fi';
import { socials } from './Hero';

const EMAIL = 'mishrat859@gmail.com';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', message: '' });
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `New message from portfolio (${form.name})`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const result = await res.json();
      if (res.ok && (result.success === 'true' || result.success === true)) {
        setStatus({ state: 'ok', message: "Message sent. I'll get back to you soon." });
        setForm({ name: '', email: '', message: '' });
      } else {
        throw new Error(result.message || 'Unable to send');
      }
    } catch {
      setStatus({ state: 'err', message: `Couldn't send that. Email me directly at ${EMAIL}.` });
    }
  };

  const sending = status.state === 'sending';

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="card contact-card reveal">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="contact-title">Let's build something <span className="serif grad-text">together.</span></h2>
            <p className="contact-copy">
              Hiring for a Software Development Engineer role, or have a GenAI idea you want built?
              My inbox is open. I usually reply within a day.
            </p>
            <div className="email-row">
              <button className="btn btn-ghost email-btn" onClick={copyEmail} aria-live="polite">
                {copied ? <><FiCheck /> Copied!</> : <><FiCopy /> {EMAIL}</>}
              </button>
            </div>
            <div className="contact-socials">
              {socials.map(({ icon: Icon, label, href }) => (
                <a key={label} className="icon-btn" href={href} aria-label={label}
                   target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <form className="form" onSubmit={onSubmit}>
            {status.state === 'ok' && <div className="alert ok" role="status"><FiCheckCircle /> {status.message}</div>}
            {status.state === 'err' && <div className="alert err" role="alert"><FiAlertCircle /> {status.message}</div>}
            <div className="field">
              <input id="name" name="name" placeholder=" " value={form.name} onChange={onChange} required disabled={sending} autoComplete="name" />
              <label htmlFor="name">Your name</label>
            </div>
            <div className="field">
              <input id="email" name="email" type="email" placeholder=" " value={form.email} onChange={onChange} required disabled={sending} autoComplete="email" />
              <label htmlFor="email">Your email</label>
            </div>
            <div className="field">
              <textarea id="message" name="message" placeholder=" " rows="5" value={form.message} onChange={onChange} required disabled={sending} />
              <label htmlFor="message">What would you like to build?</label>
            </div>
            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? <><FiLoader className="spin" /> Sending…</> : <>Send message <FiSend /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
