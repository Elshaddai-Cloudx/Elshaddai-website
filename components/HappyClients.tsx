import React, { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import './happy-clients.css';

const clients = [
  { name: 'GraceSoft', logo: 'gracesoft.webp', focus: 'Security · Microsoft Defender and patching', location: 'Tuticorin, Tamil Nadu' },
  { name: 'Fragments Digital', logo: 'fragments-digital.webp', focus: 'AI chatbot · Medical customer interactions', location: 'Marthandam, Tamil Nadu' },
  { name: 'Sparsh Infotech', logo: 'sparsh-infotech.webp', focus: 'AI chatbot · Credit card collections', location: 'Ambattur, Chennai' },
  { name: 'PyCon Solutions', logo: 'pycon-solutions.webp', focus: 'AI chatbot · CCTV cameras and radios', location: 'Thiruvananthapuram, Kerala' },
  { name: 'Integer Software Solutions', logo: 'integer-software-solutions.webp', focus: 'AI product development · Project management', location: 'Indiranagar, Bangalore' },
  { name: 'Dyvik CAD Centre', logo: 'david-cad-center.webp', focus: 'AI product development · HR and attendance', location: 'Indiranagar, Bangalore' },
  { name: 'Be Cloud Solutions', logo: 'b-cloud-solutions.webp', focus: 'Data and AI · XML insights and web scraping', location: 'Kochi, Kerala' },
  { name: 'JiTech Product Development & Automation', logo: 'jtech-automation.webp', focus: 'Cloud and data modernization · PostgreSQL', location: 'Vivek Nagar, Bangalore' },
  { name: 'Mar Ephraim Engineering College', logo: 'mar-ephraim-engineering-college.webp', focus: 'AI chatbot · Research RAG', location: 'Marthandam, Tamil Nadu' },
  { name: 'Trimala Video Vision', logo: 'trimala-video-vision.webp', focus: 'Web application · Payments and balances', location: 'Parassala, Kerala' },
  { name: 'Amistad Solutions', logo: 'amistad-solutions.webp', focus: 'AI product development · Inventory and RAG chatbot', location: 'Monday Market, Kanyakumari District, Tamil Nadu' },
];

const HappyClients: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const loopWidth = () => group.getBoundingClientRect().width;
    track.scrollLeft = loopWidth();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let previousTime = 0;
    const pixelsPerMillisecond = 0.055;

    const animate = (time: number) => {
      const width = loopWidth();
      if (previousTime && !pausedRef.current && width > 0) {
        track.scrollLeft -= (time - previousTime) * pixelsPerMillisecond;
        if (track.scrollLeft <= 0) track.scrollLeft += width;
        else if (track.scrollLeft >= width * 2) track.scrollLeft -= width;
      }
      previousTime = time;
      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    const handleResize = () => {
      track.scrollLeft = loopWidth();
      previousTime = 0;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', handleResize);
      if (resumeTimerRef.current !== undefined) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const scrollClients = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    pausedRef.current = true;
    if (resumeTimerRef.current !== undefined) window.clearTimeout(resumeTimerRef.current);
    trackRef.current.scrollBy({
      left: direction * trackRef.current.clientWidth * 0.82,
      behavior: 'smooth',
    });
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, 1800);
  };

  const renderClientGroup = (groupIndex: number) => (
    <div
      className="happy-clients-group"
      key={`group-${groupIndex}`}
      ref={groupIndex === 0 ? groupRef : undefined}
      aria-hidden={groupIndex > 0}
    >
      {clients.map((client) => (
        <article className="happy-client-card" key={`${groupIndex}-${client.name}`}>
          <div className="happy-client-logo">
            <img src={`/images/client-logos/${client.logo}`} alt={groupIndex === 0 ? `${client.name} logo` : ''} loading="lazy" />
          </div>
          <div className="happy-client-copy">
            <h3>{client.name}</h3>
            <p className="happy-client-focus">{client.focus}</p>
            <p className="happy-client-location">{client.location}</p>
            <span className="happy-client-link">Client partnership <ArrowUpRight aria-hidden="true" /></span>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <section id="happy-clients" className="happy-clients-section" aria-labelledby="happy-clients-title">
      <div className="happy-clients-inner">
        <header className="happy-clients-heading">
          <div>
            <p className="happy-clients-kicker">Partnerships that move ideas forward</p>
            <h2 id="happy-clients-title">Our happy clients</h2>
            <p className="happy-clients-intro">Meet the teams and organizations we work alongside across AI, cloud, security, and digital products.</p>
          </div>
          <div className="happy-clients-controls" aria-label="Client carousel controls">
            <button type="button" onClick={() => scrollClients(-1)} aria-label="Show previous clients">
              <ArrowLeft aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scrollClients(1)} aria-label="Show more clients">
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </header>

        <div
          className="happy-clients-track"
          ref={trackRef}
          aria-label="Client companies"
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
        >
          {[0, 1, 2].map(renderClientGroup)}
        </div>
      </div>
    </section>
  );
};

export default HappyClients;
