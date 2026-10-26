import React, { useState } from 'react';
import './data-architecture-gallery.css';

const platforms = [
  {
    name: 'ZETTALOG',
    category: 'Server Analytics & Compliance Intelligence',
    description: 'A centralized analytics platform for monitoring server health, infrastructure performance, application activity, and compliance-related metrics.',
    features: [
      'Server health and resource utilization analytics.',
      'Application and database activity visibility.',
      'PCI DSS and other standards-oriented compliance dashboards.',
      'Historical audit reporting and security insights.',
      'Cloud infrastructure monitoring.',
    ],
  },
  {
    name: 'SHADROCH',
    category: 'Server Firewall & Threat Protection',
    description: 'A server security platform designed to strengthen infrastructure through layered protection, malware defense, network controls, and threat detection.',
    features: [
      'Server firewall and network access controls.',
      'Antivirus and malware protection.',
      'Microsoft Defender integration or comparable security capabilities.',
      'Threat detection and alerts.',
      'Security logging and incident investigation.',
    ],
  },
  {
    name: 'SEADION',
    category: 'Global Payments & Cross-Border Transactions',
    description: 'A digital payment gateway designed to help businesses accept online payments and process transactions across currencies and countries.',
    features: [
      'Online payment processing.',
      'Multi-currency payment support.',
      'Cross-border transaction workflows.',
      'Payment tracking and reconciliation.',
      'Integration with supported payment providers.',
    ],
  },
  {
    name: 'UBERDICE',
    category: 'Marketing, Sales & Funnel Automation',
    description: 'A business growth platform that helps organizations capture leads, manage sales funnels, automate marketing, and improve conversions.',
    features: [
      'Lead management.',
      'Sales funnel creation.',
      'Marketing campaign automation.',
      'Customer journey analytics.',
      'Sales pipeline management.',
    ],
  },
  {
    name: 'MATEFRONT',
    category: 'Single-Vendor Learning Management System',
    description: 'An online learning platform for institutions, businesses, and individual course providers to publish educational content and manage learners.',
    features: [
      'Course creation and publishing.',
      'Learner enrollment and progress tracking.',
      'Video lessons and assessments.',
      'Instructor and administrator dashboards.',
      'Course completion reporting.',
    ],
  },
  {
    name: 'BARNBERCH',
    category: 'Real Estate, Rentals & Mortgage Solutions',
    description: 'A digital property marketplace connecting buyers, sellers, landlords, tenants, and prospective property financiers.',
    features: [
      'Property listings for sale and rent.',
      'Property search and discovery.',
      'Buyer and seller inquiries.',
      'Mortgage information and repayment calculators.',
      'Property lead management.',
    ],
  },
  {
    name: 'KAMELEON',
    category: 'Multi-Vendor Learning Marketplace',
    description: 'A learning marketplace where independent instructors and educational organizations can publish courses and reach learners through a unified platform.',
    features: [
      'Multi-instructor course marketplace.',
      'Instructor registration and course publishing.',
      'Learner enrollment and assessments.',
      'Course reviews and certificates.',
      'Instructor revenue and marketplace management.',
    ],
  },
  {
    name: 'NEERKOLA',
    category: 'AI-Powered Language Translation',
    description: 'A language technology platform designed to help individuals and organizations translate content and communicate across language barriers.',
    features: [
      'Multilingual text translation.',
      'Document translation workflows.',
      'Language detection.',
      'Content localization.',
      'Translation integrations for business applications.',
    ],
  },
  {
    name: 'STEEWICK',
    category: 'AI Video Generation & Voice Creation',
    description: 'An AI-powered creative platform that transforms scripts and written ideas into videos with generated or integrated voice narration.',
    features: [
      'Text-to-video generation.',
      'AI voiceovers and narration.',
      'Script-assisted content creation.',
      'Scene and visual customization.',
      'Video creation for marketing and education.',
    ],
  },
  {
    name: 'MIDIYANITE',
    category: 'Digital Matchmaking Platform',
    description: 'A matchmaking platform designed to help people discover compatible matches using personal profiles, preferences, and compatibility-based recommendations.',
    features: [
      'Profile creation and management.',
      'Match discovery and recommendations.',
      'Preference-based search.',
      'Messaging and connection workflows.',
      'Privacy and profile controls.',
    ],
  },
];

const DataArchitectureGallery: React.FC = () => {
  const [expandedCards, setExpandedCards] = useState<number[]>([]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const toggleCard = (index: number) => {
    setExpandedCards((current) =>
      current.includes(index) ? current.filter((card) => card !== index) : [...current, index],
    );
  };

  return (
    <section className="data-architecture-section" aria-labelledby="data-architecture-title">
      <div className="data-architecture-inner">
        <header className="data-architecture-intro">
          <p className="data-architecture-kicker">The foundation behind every intelligent system</p>
          <h2 id="data-architecture-title">Data Architecture for Intelligent Growth</h2>
          <p>
            Building custom intelligence, modernizing cloud infrastructure, and scaling personalized customer engagement all depend on a single operational constant:{' '}
            <strong>disciplined data architecture</strong>.
          </p>
          <p>
            Without high-integrity data pipelines, custom model training lacks foundational precision, cloud migration merely relocates technical debt, and automated marketing campaigns yield generic output.
          </p>
        </header>

        <div className="data-architecture-grid" aria-label="Elshaddai product platforms">
          {platforms.map((platform, index) => {
            const isExpanded = expandedCards.includes(index);
            const imageNumber = String(index + 1).padStart(2, '0');

            return (
              <article
                className={`infosys-product-card${isExpanded ? ' is-expanded' : ''}`}
                data-platform={platform.name.toLowerCase()}
                key={platform.name}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onFocusCapture={() => setHoveredCard(index)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHoveredCard(null);
                }}
              >
                <div className="infosys-product-image-wrap">
                  <img
                    className="infosys-product-image"
                    src={`/images/data-architecture/${imageNumber}.png`}
                    alt={`${platform.name} platform preview`}
                    loading="lazy"
                  />
                  <span className="infosys-product-index">{imageNumber}</span>
                </div>
                <div className="infosys-product-copy">
                  <p className="infosys-product-eyebrow">Elshaddai Platform</p>
                  <h3>Elshaddai: <span className="infosys-platform-name">{platform.name}</span></h3>
                  <p className="infosys-product-category">{platform.category}</p>
                  <p className="infosys-product-description">{platform.description}</p>
                  <div className="infosys-product-details" aria-hidden={!isExpanded && hoveredCard !== index}>
                    <ul>
                      {platform.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </div>
                  <button
                    className="infosys-know-more"
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleCard(index)}
                  >
                    {isExpanded ? 'Show Less' : 'Know More'} <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DataArchitectureGallery;
