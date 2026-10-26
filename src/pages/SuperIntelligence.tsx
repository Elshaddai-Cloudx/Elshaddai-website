import React, { useState } from 'react';
import './super-intelligence.css';
import { useTripledBodyText } from './useTripledBodyText';

const concepts = [
  ['01', 'EXECUTION', '↗', 'Autonomous Agentic Workflows', 'Systems set goals, use external tools, plan multi-step processes and execute tasks with minimal human supervision.'],
  ['02', 'EVOLUTION', '⟳', 'Recursive Self-Improvement', 'Architectures assess performance and generate better iterations, accelerating learning and optimization loops.'],
  ['03', 'TRANSFER', '⌘', 'Cross-Domain Generalization', 'Knowledge travels across logistics, biology, finance, engineering and scientific research.'],
  ['04', 'SCALE', '◉', 'Foundation Models & Massive Scale', 'Deep neural networks, transformers and multimodal models interpret vast real-time sensory and digital information.'],
  ['05', 'TRUST', '⬡', 'Alignment & Governance Frameworks', 'Evaluation, validation, monitoring, access controls and governance reduce misalignment and operational risk.'],
  ['06', 'DISCOVERY', '✳', 'Autonomous R&D & Experimentation', 'AI designs materials, generates hypotheses, orchestrates experiments, simulates systems and optimizes infrastructure.'],
];

const stages = [
  ['Sense', 'Gather signals', 'Multimodal foundation models gather signals from industrial equipment, operations and real-time data streams.'],
  ['Reason', 'Find the pattern', 'Cross-domain models connect context, detect patterns and evaluate what matters across the system.'],
  ['Plan', 'Choose a path', 'Agentic workflows establish goals and compose a safe, actionable sequence of steps.'],
  ['Act', 'Put plans to work', 'Connected tools and governed agents carry the plan into operations, with people in the loop where needed.'],
  ['Learn', 'Measure outcomes', 'Outcomes are measured against expectations so performance, safety and quality remain visible.'],
  ['Improve', 'Evolve with evidence', 'Validated feedback updates workflows and models, beginning the next cycle of responsible optimization.'],
];

const SuperIntelligence: React.FC = () => {
  const [active, setActive] = useState(0);
  const copyRef = useTripledBodyText<HTMLElement>();

  return (
    <main className="super-intelligence" id="si-top" ref={copyRef}>
      <section className="si-hero">
        <div className="si-hero-shade" />
        <div className="si-hero-content">
          <p className="si-eyebrow"><span /> ELSHADDAI CLOUD SOLUTIONS &nbsp; / &nbsp; THE NEXT LAYER</p>
          <h1>Super<br /><em>Intelligence</em></h1>
          <p className="si-hero-sub">Beyond Automation. Beyond Agents.<br />Toward Autonomous Intelligence.</p>
          <a className="si-button si-button-light" href="#si-concepts">Explore the capabilities <b>↘</b></a>
          <div className="si-hero-caption">A more thoughtful kind of progress.<br /><span>CLOUD COMPUTING → AI → AGENTIC AI → SUPER INTELLIGENCE</span></div>
        </div>
        <div className="si-hero-mark"><span>01</span><i /></div>
      </section>

      <section className="si-highlights" aria-label="Super intelligence at a glance">
        <div className="si-highlight"><span className="si-symbol">◎</span><div><b>Autonomous systems</b><small>From goal to execution</small></div></div>
        <div className="si-highlight"><span className="si-symbol">⌁</span><div><b>Continuous learning</b><small>Every cycle adds insight</small></div></div>
        <div className="si-highlight"><span className="si-symbol">✳</span><div><b>Cross-domain thinking</b><small>Knowledge travels further</small></div></div>
        <div className="si-highlight"><span className="si-symbol">◇</span><div><b>Governed by design</b><small>Capability with oversight</small></div></div>
      </section>

      <section className="si-concepts" id="si-concepts">
        <div className="si-section-heading"><p className="si-eyebrow si-eyebrow-dark">01 &nbsp; / &nbsp; A NEW INDUSTRIAL LANDSCAPE</p><h2>Six ideas taking<br />root across industry.</h2><p className="si-heading-note">A connected set of capabilities for systems that sense, adapt and create new possibilities.</p></div>
        <div className="si-concept-grid">{concepts.map(([number, tag, icon, title, text], index) => <article className={`si-concept-card si-tone-${index + 1}`} key={number}><div className="si-card-meta"><span>{number} &nbsp; / &nbsp; {tag}</span><i>{icon}</i></div><h3>{title}</h3><p>{text}</p><span className="si-card-corner" /></article>)}</div>
      </section>

      <section className="si-loop" id="si-loop"><div className="si-loop-inner"><div className="si-loop-heading"><p className="si-eyebrow">02 &nbsp; / &nbsp; THE INTELLIGENCE CYCLE</p><h2>Sense → Reason → Plan<br />→ Act → Learn → Improve</h2><p>One living loop: signals become understanding, and understanding becomes better action.</p></div>
        <div className="si-stage-grid" role="tablist" aria-label="Intelligence cycle stages">{stages.map(([name, short], index) => <button type="button" role="tab" aria-selected={active === index} className={`si-stage ${active === index ? 'is-active' : ''}`} key={name} onClick={() => setActive(index)}><span className="si-stage-index">0{index + 1}</span><span className="si-stage-dot">{['⌁', '◉', '↗', '✳', '⟳', '✦'][index]}</span><b>{name}</b><small>{short}</small><span className="si-stage-arrow">{index === stages.length - 1 ? '↻' : '→'}</span></button>)}</div>
        <div className="si-stage-detail" aria-live="polite"><span>NOW IN FOCUS &nbsp; / &nbsp; 0{active + 1}</span><p><b>{stages[active][0]}</b>{stages[active][2]}</p></div>
      </div></section>

      <section className="si-governance" id="si-principles"><div className="si-governance-heading"><p className="si-eyebrow si-eyebrow-dark">03 &nbsp; / &nbsp; GROW WITH CARE</p><h2>Intelligence<br />with intention.</h2></div><div className="si-governance-copy"><p>As systems become more capable, their operation must stay observable, bounded and aligned with the people and organizations they serve. Governance belongs in the architecture from the start.</p><div className="si-guardrails">{['Alignment evaluation', 'Instrumental-goal controls', 'Validation testing', 'Continuous monitoring', 'Role-based access', 'Clear governance'].map(item => <span key={item}><i>＋</i>{item}</span>)}</div><a className="si-button si-button-dark" href="/contact">Talk with our team <b>↗</b></a></div></section>

      <footer className="si-footer"><a href="#si-top">ELSHADDAI CLOUD SOLUTIONS <span>↑</span></a><span>ENGINEERED FOR WHAT’S NEXT</span></footer>
    </main>
  );
};

export default SuperIntelligence;
