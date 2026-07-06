import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import Reveal from '../components/Reveal';
import './Contact.css';

const CONTACT_INFO = [
  { icon: MapPin, label: 'Location', value: 'Nuzvid, Andhra Pradesh' },
  { icon: Mail, label: 'Email', value: 'nehamadupalli@gmail.com', href: 'mailto:nehamadupalli@gmail.com' },
  { icon: Phone, label: 'Phone', value: 'Available upon request — please reach out via email' },
];

const SOCIALS = [
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/nehamadupalli4-prog' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/neha-madupalli-b54851354/' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    // No backend is wired up yet — this opens the visitor's email client pre-filled.
    const mailto = `mailto:nehamadupalli@gmail.com?subject=${encodeURIComponent(
      form.subject || `Portfolio message from ${form.name}`
    )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;
    window.location.href = mailto;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Let&apos;s connect</span>
          <h2 className="section-title">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-sub">
            Have an opportunity, project, or just want to say hi? My inbox is always open.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal delay={1} className="contact__info">
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className="contact__info-card glass">
                <span className="contact__info-icon">
                  <item.icon size={18} />
                </span>
                <div>
                  <p className="contact__info-label">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="contact__info-value contact__info-link cursor-hover">
                      {item.value}
                    </a>
                  ) : (
                    <p className="contact__info-value">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="contact__socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social cursor-hover"
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={2} className="contact__form-wrap glass">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="name">Name</label>
                  <input id="name" type="text" required value={form.name} onChange={handleChange('name')} placeholder="Your name" />
                </div>
                <div className="contact__field">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" required value={form.email} onChange={handleChange('email')} placeholder="you@example.com" />
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" type="text" value={form.subject} onChange={handleChange('subject')} placeholder="What's this about?" />
              </div>

              <div className="contact__field">
                <label htmlFor="message">Message</label>
                <textarea id="message" required rows={5} value={form.message} onChange={handleChange('message')} placeholder="Tell me a bit about it..." />
              </div>

              <button type="submit" className="btn btn-primary contact__submit cursor-hover">
                {sent ? (
                  <>
                    <CheckCircle2 size={17} /> Opening your email app…
                  </>
                ) : (
                  <>
                    <Send size={17} /> Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
