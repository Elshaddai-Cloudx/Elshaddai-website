import React from 'react';
import {
  ArrowDownRight, ArrowRight, BadgeCheck, Bot, CloudCog, Database, Eye, FileCheck2,
  Fingerprint, Gauge, LockKeyhole, Network, Radar, RefreshCw, Search,
  Shield, ShieldCheck, Sparkles, Workflow, ChartNoAxesCombined, UserRound, Globe,
} from 'lucide-react';
import './cloud-security.css';
import { useTripledBodyText } from './useTripledBodyText';

const securityFeatures = [
  { icon: <Radar />, title: 'Threat protection', text: 'Detect vulnerabilities and suspicious activity with real-time threat intelligence.' },
  { icon: <Shield />, title: 'Unified security posture', text: 'See risks across cloud resources, workloads, containers and databases.' },
  { icon: <Workflow />, title: 'DevSecOps integration', text: 'Build security checks into CI/CD so teams can address issues earlier.' },
  { icon: <Network />, title: 'Multi-cloud & hybrid', text: 'Extend a consistent security approach across Azure, AWS, GCP and on-premises.' },
  { icon: <Fingerprint />, title: 'Identity & access', text: 'Use strong identity controls, least privilege and clear access boundaries.' },
  { icon: <RefreshCw />, title: 'Monitoring & response', text: 'Keep watch on security signals and coordinate timely response.' },
];

const enterpriseSecurity = [
  { icon: <ShieldCheck />, title: 'Unified Security Operations', text: 'One intelligent platform for complete enterprise security visibility.' },
  { icon: <ChartNoAxesCombined />, title: 'Next-Gen SIEM', text: 'Analyze 1,550 GB of daily security logs with intelligent threat detection.' },
  { icon: <Workflow />, title: 'Smart SOAR Automation', text: 'Automate incident workflows, escalation and security response.' },
  { icon: <Gauge />, title: 'Behaviour Analytics', text: 'Identify insider threats and suspicious user behaviour.' },
  { icon: <Network />, title: 'Extended Detection (XDR)', text: 'Connect endpoint, network, identity and cloud protection.' },
  { icon: <Bot />, title: 'Autonomous AI Agents', text: 'Investigate alerts, hunt threats and prioritize security incidents.' },
  { icon: <UserRound />, title: 'Human-Guided AI', text: 'Combine autonomous responses with human approval and oversight.' },
  { icon: <Fingerprint />, title: 'Identity Threat Protection', text: 'Protect 2,000 identities against compromise and privilege abuse.' },
  { icon: <Search />, title: 'Agentic Endpoint Security', text: 'Deliver intelligent endpoint defence across 2,000 licenses.' },
  { icon: <Database />, title: 'Database Activity Monitoring', text: 'Monitor 50 databases and detect suspicious data activities.' },
  { icon: <Eye />, title: 'Dark Web Intelligence', text: 'Discover exposed credentials, hidden threats and leaked data.' },
  { icon: <Globe />, title: 'Attack Surface Protection', text: 'Monitor 500 assets, protect your brand and enable takedowns.' },
];

const CloudSecurity: React.FC = () => {
  const copyRef = useTripledBodyText<HTMLElement>();
  return (
  <main className="cloud-security" ref={copyRef}>
    <section className="cs-hero">
      <div className="cs-hero-art" aria-hidden="true"><div className="cs-art-grid" /><div className="cs-art-glow" /><div className="cs-device"><div className="cs-device-top"><span>ELSHADDAI / SECURE CLOUD</span><i /></div><div className="cs-device-status"><span className="cs-device-shield"><ShieldCheck size={36} /></span><div><small>SECURITY POSTURE</small><b>Protected</b></div></div><div className="cs-device-meter"><span>ACTIVE WORKLOADS</span><b>99.98%</b><i><em /></i></div><div className="cs-device-base" /></div><div className="cs-art-tile"><CloudCog size={21} /><span>CLOUD<br />READY</span></div><div className="cs-art-tag">LIVE MONITORING <i>●</i></div><div className="cs-art-platform" /></div>
      <div className="cs-container cs-hero-content">
        <span className="cs-pill"><i /> CLOUD &amp; SECURITY</span>
        <h1>A stronger cloud.<br /><em>A safer future.</em></h1>
        <p>Modern cloud foundations and intelligent protection, designed to work together as your business grows.</p>
        <div className="cs-hero-actions"><a className="cs-btn cs-btn-light" href="#cs-cloud">Explore the platform <ArrowDownRight size={17} /></a><span>Modernize confidently. Operate securely.</span></div>
      </div>
      <div className="cs-hero-index"><span>01</span><i /> CLOUD, PROTECTED</div>
    </section>

    <section className="cs-shadrach" id="cs-shadrach"><div className="cs-container cs-shadrach-layout"><div className="cs-shadrach-image"><img src="/images/dataanalysis.jpg" alt="Security specialist monitoring infrastructure" /><span className="cs-image-caption">SHADRACH &nbsp; / &nbsp; THREAT INTELLIGENCE</span></div><div className="cs-shadrach-copy"><span className="cs-eyebrow">02 / INTELLIGENCE IN ACTION</span><div className="cs-shadrach-title"><span className="cs-shadrach-icon"><Sparkles size={22} /></span><h2>Shadrach</h2></div><h3>Blockchain-powered cyber threat intelligence</h3><p>Shadrach brings together AI-driven threat analytics and tamper-evident logging to help protect critical infrastructure and make security events easier to investigate.</p><ul><li><Radar size={16} /> Real-time threat signals and anomaly detection</li><li><Database size={16} /> Tamper-evident event history</li><li><LockKeyhole size={16} /> Security workflows built for critical systems</li></ul><a className="cs-btn cs-btn-dark" href="/Blockchain_ThreatIntelligense.pdf" download>Download the threat intelligence report <ArrowRight size={16} /></a></div></div></section>

    <div className="cs-quickbar" aria-label="Explore the page">
      <a href="#cs-shadrach"><span>02</span> Shadrach intelligence</a><i />
      <a href="#cs-cloud"><span>03</span> Cloud foundations</a><i />
      <a href="#cs-security"><span>04</span> Security operations</a><i />
      <a href="#cs-compliance"><span>05</span> Compliance</a>
      <a className="cs-quick-cta" href="mailto:elshaddai.cloud@hotmail.com?subject=Talk%20to%20a%20cloud%20security%20expert">Talk to an expert <ArrowRight size={15} /></a>
    </div>

    <section className="cs-enterprise" aria-labelledby="cs-enterprise-title">
      <div className="cs-container">
        <div className="cs-enterprise-heading">
          <span className="cs-eyebrow">INTELLIGENT PROTECTION / ENTERPRISE SECURITY</span>
          <h2 id="cs-enterprise-title">Powering Enterprise Security Through Autonomous AI, Intelligent Threat Detection, Unified Protection, and Next-Generation Cybersecurity Operations.</h2>
        </div>
        <div className="cs-enterprise-grid">
          {enterpriseSecurity.map((item, i) => (
            <article className={`cs-enterprise-card${i % 3 === 1 ? ' is-accent' : ''}`} key={item.title}>
              <span className="cs-enterprise-icon" aria-hidden="true">{item.icon}</span>
              <h3><span>{String(i + 1).padStart(2, '0')}.</span> {item.title}</h3>
              <p>{item.text}</p>
              <a href="#cs-security">Explore More <ArrowRight size={13} aria-hidden="true" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="cs-intro cs-container" id="cs-cloud">
      <div className="cs-intro-copy"><span className="cs-eyebrow">CLOUD, BUILT FOR WHAT’S NEXT</span><h2>A connected foundation<br />for changing needs.</h2><p>Bring infrastructure, applications and data onto a cloud platform that can adapt with your organization. We pair migration expertise with modern architecture and practical automation.</p><a href="/Cloud_Transformation.pdf" download className="cs-text-link">Get the cloud transformation guide <ArrowRight size={16} /></a></div>
      <div className="cs-featured-image"><img src="/images/connected-foundation-tomorrow.png" alt="Connected cloud infrastructure with AI assistants and secure digital services" /><div className="cs-image-label"><span>BUILT TO ADAPT</span><b>Cloud transformation</b></div><div className="cs-image-mark"><CloudCog size={23} /></div></div>
    </section>

    <section className="cs-security" id="cs-security"><div className="cs-container"><div className="cs-section-heading cs-security-heading"><div><span className="cs-eyebrow">02 / SECURITY OPERATIONS</span><h2>Protection that<br />sees the whole picture.</h2></div><div className="cs-security-intro"><p>Bring cloud security posture, workload protection and response into a unified practice. Microsoft Defender for Cloud can help teams discover risks and strengthen their Azure, multi-cloud and hybrid environments.</p><div className="cs-trust-chips"><span><ShieldCheck size={15} /> Microsoft Defender for Cloud</span><span><BadgeCheck size={15} /> Azure ecosystem</span></div></div></div>
        <div className="cs-security-grid">{securityFeatures.map((feature, i) => <article className="cs-security-card" key={feature.title}><div className="cs-security-card-top"><span>{feature.icon}</span><small>0{i + 1}</small></div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
      </div></section>

    <section className="cs-compliance" id="cs-compliance"><div className="cs-container"><div className="cs-section-heading"><div><span className="cs-eyebrow">04 / COMPLIANCE &amp; ASSURANCE</span><h2>Clear evidence.<br />More confident audits.</h2></div><p>Build an audit-ready evidence repository aligned with PCI DSS controls, with a practical structure for assessment, documentation and ongoing monitoring.</p></div><div className="cs-compliance-layout"><div className="cs-evidence-card"><div className="cs-evidence-heading"><FileCheck2 size={22} /><div><span>PCI DSS / EVIDENCE LIBRARY</span><b>Organized for review</b></div></div><div className="cs-evidence-list"><span><i>01</i> Audit management</span><span><i>02</i> Scope definition</span><span><i>03</i> Risk assessment</span><span><i>04</i> Network security</span><span><i>05</i> Data protection</span><span><i>06</i> Access control</span><span><i>07</i> Logging &amp; monitoring</span><span><i>08</i> Testing &amp; governance</span></div></div><div className="cs-compliance-aside"><div className="cs-compliance-number">12<span>PCI DSS<br />requirement areas</span></div><p>Keep evidence structured, controls mapped and audit preparation moving with less friction.</p><ul><li><BadgeCheck size={16} /> Faster evidence reviews</li><li><BadgeCheck size={16} /> Clearer control mapping</li><li><BadgeCheck size={16} /> Ongoing readiness</li></ul></div></div></div></section>

    <section className="cs-cta"><div className="cs-container cs-cta-inner"><div><span className="cs-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Build with confidence.</h2><p>Talk with our team about cloud transformation, security posture or compliance readiness.</p></div><a className="cs-btn cs-btn-light" href="mailto:elshaddai.cloud@hotmail.com?subject=Cloud%20security%20conversation">Start a conversation <ArrowRight size={17} /></a></div></section>
  </main>
  );
};

export default CloudSecurity;
