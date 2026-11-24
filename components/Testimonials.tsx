import React from 'react';

const testimonials = [
  {
    company: 'GraceSoft',
    location: 'Tuticorin, Tamil Nadu',
    category: 'Security · Microsoft Defender and patching',
    quote: 'The phased approach to Microsoft Defender setup and security patching helped us organize the rollout across replica and production environments.',
    reviewer: 'Aravind Menon',
    role: 'IT Infrastructure Manager',
  },
  {
    company: 'Fragments Digital',
    location: 'Marthandam, Tamil Nadu',
    category: 'AI chatbot · Medical customer interactions',
    quote: 'The customer-facing chatbot gives our medical team a dedicated digital channel for handling customer interactions.',
    reviewer: 'Karthik Nair',
    role: 'Digital Operations Lead',
  },
  {
    company: 'Sparsh Infotech',
    location: 'Ambattur, Chennai',
    category: 'AI chatbot · Credit card collections',
    quote: 'The chatbot provides a dedicated support channel for customer interactions within our credit card collections department.',
    reviewer: 'Suresh Kumar',
    role: 'Collections Operations Manager',
  },
  {
    company: 'PyCon Solutions',
    location: 'Thiruvananthapuram, Kerala',
    category: 'AI chatbot · CCTV cameras and radios',
    quote: 'The chatbot brings our CCTV camera and radio product lines into a conversational support experience.',
    reviewer: 'Praveen Menon',
    role: 'Product Manager',
  },
  {
    company: 'Integer Software Solutions',
    location: 'Indiranagar, Bangalore',
    category: 'AI product development · Project management',
    quote: 'The application combines project management workflows with built-in AI features in one software solution.',
    reviewer: 'Naveen Raj',
    role: 'Project Director',
  },
  {
    company: 'Dyvik CAD Centre',
    location: 'Indiranagar, Bangalore',
    category: 'AI product development · HR and attendance',
    quote: 'The attendance and HR management systems bring AI-enabled capabilities to our workforce management tools.',
    reviewer: 'Ajith Kumar',
    role: 'HR Systems Manager',
  },
  {
    company: 'Be Cloud Solutions',
    location: 'Kochi, Kerala',
    category: 'Data and AI · XML insights and web scraping',
    quote: 'The XML insights bot and web scraping interface address two distinct data needs, including information extraction for cellular operators.',
    reviewer: 'Balaji Krishnan',
    role: 'Data Engineering Lead',
  },
  {
    company: 'JiTech Product Development & Automation',
    location: 'Vivek Nagar, Bangalore',
    category: 'Cloud and data modernization · PostgreSQL',
    quote: 'The modernization work brought together our cloud infrastructure and PostgreSQL database deployment behind a load balancer.',
    reviewer: 'Santhosh Babu',
    role: 'Cloud Solutions Architect',
  },
  {
    company: 'Mar Ephraim Engineering College',
    location: 'Marthandam, Tamil Nadu',
    category: 'AI chatbot · Research RAG',
    quote: 'The RAG-based chatbot connects technical literature, including IEEE publications, with a conversational interface for research questions.',
    reviewer: 'Dr. Arun Thomas',
    role: 'Research Coordinator',
  },
  {
    company: 'Trimala Video Vision',
    location: 'Parassala, Kerala',
    category: 'Web application · Payments and balances',
    quote: 'The web application brings customer payments and running balances into a familiar receipts-and-expenses ledger workflow.',
    reviewer: 'Sreejith Kumar',
    role: 'Business Operations Manager',
  },
  {
    company: 'Amistad Solutions',
    location: 'Monday Market, Kanyakumari District, Tamil Nadu',
    category: 'AI product development · Inventory and RAG chatbot',
    quote: 'The inventory management system integrates a RAG-powered chatbot, combining inventory workflows with conversational access to information.',
    reviewer: 'Mohan Chandran',
    role: 'Operations Lead',
  },
];

const Testimonials: React.FC = () => (
  <section className="testimonials-section" aria-labelledby="testimonials-title">
    <div className="testimonials-inner">
      <header className="testimonials-header">
        <p className="testimonials-eyebrow">Trusted by teams building with AI and cloud</p>
        <h2 id="testimonials-title">
          <span className="testimonials-title-gradient">Trusted partnerships.</span><br />
          <em>Practical technology.</em>
        </h2>
        <p className="testimonials-intro">
          Elshaddai Cloud Solutions delivers AI-powered applications, cloud modernization, security solutions, and intelligent automation tailored to business needs.
        </p>
        <p className="testimonials-disclaimer">
          <span className="testimonials-disclaimer-gradient">Draft examples for client review. The quotes, reviewer names, and roles below are unverified and are not genuine endorsements unless confirmed and approved by each client.</span>
        </p>
      </header>

      <div className="testimonials-grid" aria-label="Draft testimonial examples">
        {testimonials.map((item) => {
          const initials = item.reviewer
            .replace(/^Dr\.\s*/, '')
            .split(' ')
            .map((part) => part[0])
            .join('');

          return (
            <article className="testimonial-card" key={item.company}>
              <div className="testimonial-card-top">
                <span className="testimonial-mark" aria-hidden="true">“</span>
                <span className="testimonial-draft-tag">Draft</span>
              </div>
              <h3>{item.company}</h3>
              <p className="testimonial-category">{item.category}</p>
              <blockquote>“{item.quote}”</blockquote>
              <div className="testimonial-reviewer">
                <span className="testimonial-avatar" aria-hidden="true">{initials}</span>
                <span>
                  <strong>{item.reviewer}</strong>
                  <small className="testimonial-location">{item.location}</small>
                  <small>{item.role}</small>
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Testimonials;
