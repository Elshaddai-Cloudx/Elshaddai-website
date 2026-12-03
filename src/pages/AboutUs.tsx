import React, { useRef, useState } from 'react';
import { TEAM_MEMBERS } from '../../constants';
import { ArrowRight, CheckCircle2, Linkedin, Loader2, Mail, MapPin, Network, Phone } from 'lucide-react';
import ContactDetailsFields from '../../components/ContactDetailsFields';
import './about-us.css';
import { useTripledBodyText } from './useTripledBodyText';

const AboutUs: React.FC = () => {
  const copyRef = useTripledBodyText<HTMLElement>();
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatus({ type: null, message: '' });
    try {
      const values = Object.fromEntries(new FormData(formRef.current).entries());
      const response = await fetch('https://formsubmit.co/ajax/elshaddai.cloud@hotmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: `${values.title} ${values.name}`,
          email: values.email,
          country: values.country_name,
          phone: `${values.country_code} ${values.phone}`,
          designation: values.designation,
          subject: values.subject,
          message: values.message,
          _replyto: values.email,
          _subject: `Website inquiry: ${values.subject || 'General'}`,
        }),
      });
      const result = await response.json();
      const accepted = result.success === true || result.success === 'true' || result.ok === true;
      if (!response.ok || !accepted) throw new Error('The email service could not accept this message.');
      setStatus({ type: 'success', message: 'Message sent successfully! We will get back to you soon.' });
      formRef.current.reset();
    } catch {
      setStatus({ type: 'error', message: 'Failed to send your message. Please try again or contact us directly.' });
    } finally {
      setLoading(false);
    }
  };

  return (
  <main className="about-page" ref={copyRef}>
    <section className="about-stats"><div className="about-stat-intro"><span>OUR COMPANY</span><b>Built by operators,<br />not spectators.</b></div><div className="about-stat-note">A hands-on team translating product design, engineering and business priorities into measurable transformation.</div><div className="about-stat"><strong>50<span>+</span></strong><small>Enterprise clients</small></div><div className="about-stat"><strong>15<span>+</span></strong><small>Years of experience</small></div><div className="about-stat"><strong>12</strong><small>Industries served</small></div></section>

    <section className="about-team" id="our-team"><div className="about-section-head"><div><span className="about-kicker about-kicker-dark">OUR TEAM</span><h2>Built by operators,<br />not spectators.</h2></div><div className="about-team-side"><p>Meet the people bringing cloud, AI and security programs from strategy into everyday operations.</p><a href="mailto:elshaddai.cloud@hotmail.com?subject=Work%20with%20Elshaddai" className="about-text-link">Work with us <ArrowRight size={14} /></a></div></div>
      <div className="about-team-grid">{TEAM_MEMBERS.map((member, index) => <article className={`about-person about-person-${member.id}`} key={member.id}><div className="about-person-image"><img src={member.imageUrl} alt={member.name} /><span className="about-person-number">0{index + 1}</span>{member.linkedinUrl && <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}><Linkedin size={15} /></a>}</div><div className="about-person-meta"><span>{member.role}</span><i /></div><h3>{member.name}</h3><p>{member.bio}</p></article>)}</div>
    </section>

    <section className="about-approach" id="our-approach">
      <div className="about-approach-heading">
        <div>
          <span className="about-kicker about-kicker-dark">OUR SERVICES</span>
          <h2>Let&apos;s build something extraordinary.</h2>
        </div>
        <p>Ready to transform your legacy systems or migrate to the cloud? Our architects are ready to design your roadmap.</p>
      </div>
      <div className="about-contact-layout">
        <div className="about-contact-details" aria-label="Contact details">
          <article className="about-value-card about-contact-card">
            <div className="about-value-top"><span>01 / EMAIL</span><Mail /></div>
            <h3>Email us</h3>
            <a href="mailto:elshaddai.cloud@hotmail.com">elshaddai.cloud@hotmail.com</a>
          </article>
          <article className="about-value-card about-value-dark about-contact-card">
            <div className="about-value-top"><span>02 / PHONE</span><Phone /></div>
            <h3>Call us</h3>
            <a href="tel:+917358718587">+91-7358718587</a>
          </article>
          <article className="about-value-card about-value-orange about-contact-card about-contact-address">
            <div className="about-value-top"><span>03 / GLOBAL HQ</span><MapPin /></div>
            <h3>EL-shaddai Cloud Solutions Pvt Ltd</h3>
            <p>Vencode, near Karungal Town, Kanyakumari District.<br />Tamil Nadu, South India.<br />Pin 629171</p>
          </article>
        </div>
        <div className="about-contact-form-panel">
          <form ref={formRef} onSubmit={handleContactSubmit} className="about-contact-form">
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="about-contact-honeypot" />
            <ContactDetailsFields variant="about" />
            <div className="about-contact-form-field">
              <label className="about-contact-label" htmlFor="about-contact-subject">Subject</label>
              <select id="about-contact-subject" name="subject" className="about-contact-field" defaultValue="Cloud Migration">
                <option value="Cloud Migration">Cloud Migration</option>
                <option value="Agentic AI Consulting">Agentic AI Consulting</option>
                <option value="Full Stack Development">Full Stack Development</option>
                <option value="Legacy Modernization">Legacy Modernization</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="about-contact-form-field">
              <label className="about-contact-label" htmlFor="about-contact-message">Message</label>
              <textarea id="about-contact-message" name="message" required className="about-contact-field about-contact-message" placeholder="Tell us about your project..." />
            </div>
            {status.message && <div className={`about-contact-status ${status.type === 'success' ? 'is-success' : 'is-error'}`} role="status">{status.type === 'success' && <CheckCircle2 size={16} />}{status.message}</div>}
            <button type="submit" disabled={loading} className="about-contact-submit">
              {loading ? <Loader2 size={20} className="about-contact-spinner" /> : 'Send Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </section>

    <section className="about-cta"><div className="about-cta-copy"><span className="about-kicker">LET’S MOVE TOGETHER</span><h2>Turn one process into<br />your first AI advantage.</h2><p>Start with a focused workflow assessment and leave with a practical implementation roadmap.</p><div className="about-cta-links"><a href="mailto:elshaddai.cloud@hotmail.com?subject=Map%20my%20first%20AI%20use%20case" className="about-button about-button-dark">Map my first use case <ArrowRight size={15} /></a><a href="/services-industries" className="about-text-link">Explore our work <ArrowRight size={14} /></a></div></div><div className="about-cta-orb" aria-hidden="true"><div className="about-cta-mesh" /><div className="about-cta-cube"><Network size={48} /></div><span>ELSHADDAI<br />INTELLIGENCE</span></div></section>

  </main>
  );
};

export default AboutUs;
