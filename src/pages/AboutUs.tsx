import React from 'react';
import { TEAM_MEMBERS } from '../../constants';
import { ArrowRight, Award, Boxes, Cpu, Globe2, Linkedin, Network, Sparkles, Users } from 'lucide-react';
import './about-us.css';
import { useTripledBodyText } from './useTripledBodyText';

const values = [
  { number: '01', icon: <Network />, title: 'AI opportunity mapping', text: 'We find the highest-value use cases across your processes, data and teams.', action: 'Discover' },
  { number: '02', icon: <Boxes />, title: 'Workflow automation', text: 'We design and implement intelligent automation that integrates with your existing tools.', action: 'Design' },
  { number: '03', icon: <Cpu />, title: 'Custom AI systems', text: 'We build tailored AI solutions for your unique business priorities and goals.', action: 'Deploy' },
];

const AboutUs: React.FC = () => {
  const copyRef = useTripledBodyText<HTMLElement>();
  return (
  <main className="about-page" ref={copyRef}>
    <section className="about-hero">
      <div className="about-hero-copy">
        <span className="about-kicker"><i /> ELSHADDAI CLOUD SOLUTIONS</span>
        <h1>Technology with purpose.<br /><em>Business with momentum.</em></h1>
        <p>We redesign processes, connect data and deploy intelligent systems that help ambitious teams move forward.</p>
        <div className="about-hero-actions"><a href="/contact" className="about-button about-button-orange">Explore opportunities <ArrowRight size={15} /></a><a href="#our-approach" className="about-text-link">See our approach <ArrowRight size={14} /></a></div>
        <div className="about-hero-meta"><span>01 &nbsp; / &nbsp; ABOUT ELSHADDAI</span><span>SCALABLE &nbsp; / &nbsp; PRACTICAL &nbsp; / &nbsp; HUMAN-CENTERED</span></div>
      </div>
      <div className="about-hero-art" aria-hidden="true"><div className="about-grid-plane" /><div className="about-orbit orbit-a" /><div className="about-orbit orbit-b" /><div className="about-core"><Network size={42} strokeWidth={1.1} /></div><div className="about-art-node node-one"><Cpu size={19} /></div><div className="about-art-node node-two"><Boxes size={19} /></div><div className="about-art-node node-three"><Sparkles size={18} /></div><span className="about-art-caption">INTELLIGENCE<br />IN MOTION</span></div>
    </section>

    <section className="about-stats"><div className="about-stat-intro"><span>OUR COMPANY</span><b>Built by operators,<br />not spectators.</b></div><div className="about-stat-note">A hands-on team translating product design, engineering and business priorities into measurable transformation.</div><div className="about-stat"><strong>50<span>+</span></strong><small>Enterprise clients</small></div><div className="about-stat"><strong>15<span>+</span></strong><small>Years of experience</small></div><div className="about-stat"><strong>12</strong><small>Industries served</small></div></section>

    <section className="about-team" id="our-team"><div className="about-section-head"><div><span className="about-kicker about-kicker-dark">OUR TEAM</span><h2>Built by operators,<br />not spectators.</h2></div><div className="about-team-side"><p>Meet the people bringing cloud, AI and security programs from strategy into everyday operations.</p><a href="/contact" className="about-text-link">Work with us <ArrowRight size={14} /></a></div></div>
      <div className="about-team-grid">{TEAM_MEMBERS.map((member, index) => <article className={`about-person about-person-${member.id}`} key={member.id}><div className="about-person-image"><img src={member.imageUrl} alt={member.name} /><span className="about-person-number">0{index + 1}</span>{member.linkedinUrl && <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}><Linkedin size={15} /></a>}</div><div className="about-person-meta"><span>{member.role}</span><i /></div><h3>{member.name}</h3><p>{member.bio}</p></article>)}</div>
    </section>

    <section className="about-approach" id="our-approach"><div className="about-approach-heading"><div><span className="about-kicker about-kicker-dark">OUR SERVICES</span><h2>From AI potential<br />to operating reality.</h2></div><p>We help you identify high-value opportunities, reshape workflows, and deliver AI systems that drive measurable results.</p></div><div className="about-value-grid">{values.map((value, index) => <article className={`about-value-card ${index === 1 ? 'about-value-dark' : ''} ${index === 2 ? 'about-value-orange' : ''}`} key={value.number}><div className="about-value-top"><span>{value.number}</span>{value.icon}</div><h3>{value.title}</h3><p>{value.text}</p><a href="/services-industries" className="about-value-action">{value.action} <ArrowRight size={14} /></a></article>)}</div></section>

    <section className="about-cta"><div className="about-cta-copy"><span className="about-kicker">LET’S MOVE TOGETHER</span><h2>Turn one process into<br />your first AI advantage.</h2><p>Start with a focused workflow assessment and leave with a practical implementation roadmap.</p><div className="about-cta-links"><a href="/contact" className="about-button about-button-dark">Map my first use case <ArrowRight size={15} /></a><a href="/services-industries" className="about-text-link">Explore our work <ArrowRight size={14} /></a></div></div><div className="about-cta-orb" aria-hidden="true"><div className="about-cta-mesh" /><div className="about-cta-cube"><Network size={48} /></div><span>ELSHADDAI<br />INTELLIGENCE</span></div></section>

  </main>
  );
};

export default AboutUs;
