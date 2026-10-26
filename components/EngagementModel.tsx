import React from 'react';
import './engagement-model.css';

const steps = [
  {
    title: 'Discover',
    description: 'First, I learn about your business, your audience and what you want the website to achieve. We also decide what content is needed and what action visitors should take, so every page has a clear purpose.',
  },
  {
    title: 'Design',
    description: 'Next, I turn the plan into a clean visual direction. I choose the layout, colours, typography and mobile behaviour, then refine the experience until everything feels simple, consistent and easy to use.',
  },
  {
    title: 'Build',
    description: 'Once the design is approved, I build it into a fast and fully responsive website. I add smooth animations, real interactions and clean code, while checking that every section works well on desktop, tablet and mobile.',
  },
  {
    title: 'Launch',
    description: 'Before launch, I test the website across screen sizes and fix the final details. Then I help with deployment and provide a clean handover, so the website is ready for real visitors and easy to manage.',
  },
];

const EngagementModel: React.FC = () => (
  <section className="home-process-section" aria-labelledby="home-process-title">
    <div className="home-process-inner">
      <header className="home-process-heading-row">
        <div className="home-process-label-wrap">
          <span className="home-process-label">Process</span>
          <span className="home-process-pointer" aria-hidden="true" />
        </div>
        <h2 className="home-process-title" id="home-process-title">
          A clear process.<br />
          <span>No confusion.</span>
        </h2>
      </header>

      <div className="home-process-grid">
        {steps.map((step, index) => (
          <article className="home-process-card" key={step.title}>
            <div className="home-process-card-top">
              <span className="home-process-marker">{String(index + 1).padStart(2, '0')}</span>
              <span className="home-process-card-rule" aria-hidden="true" />
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default EngagementModel;
