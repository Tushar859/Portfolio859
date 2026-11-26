import { useState } from 'react';
import { FiSend, FiCheckCircle, FiAlertCircle, FiLoader, FiArrowUpRight } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, success: false, error: false, message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: false, message: '' });

    try {
      const response = await fetch('https://formsubmit.co/ajax/mishrat859@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Message from Portfolio (${formData.name})`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const result = await response.json();

      if (response.ok && (result.success === 'true' || result.success === true || result.message)) {
        setStatus({
          submitting: false, success: true, error: false,
          message: 'Message delivered! Thank you for reaching out.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(result.message || 'Unable to submit form');
      }
    } catch {
      setStatus({
        submitting: false, success: false, error: true,
        message: 'Could not send directly. Please email me at mishrat859@gmail.com!',
      });
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container animate-on-scroll">
        <div className="section-header">
          <p className="section-num">06</p>
          <div>
            <h2 className="section-display">
              GET IN <span className="teal">TOUCH</span>
            </h2>
          </div>
          <p className="section-side-text" aria-hidden="true">IDEAS<br />COLLAB<br />CREATE</p>
        </div>

        <div className="contact-grid">
          <div className="contact-left">
            <p>
              Have a project, opportunity or just want to say hi?
              I'd love to hear from you.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {status.success && (
              <div className="form-alert success">
                <FiCheckCircle /> <span>{status.message}</span>
              </div>
            )}
            {status.error && (
              <div className="form-alert error">
                <FiAlertCircle /> <span>{status.message}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required disabled={status.submitting} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required disabled={status.submitting} />
            </div>
            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." required disabled={status.submitting} />
            </div>

            <button type="submit" className="btn-teal btn-submit" disabled={status.submitting}>
              {status.submitting ? (
                <><FiLoader className="spin" /> Sending...</>
              ) : (
                <>Send Message <FiArrowUpRight /></>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
