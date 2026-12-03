import React from 'react';

const Hero: React.FC = () => (
  <section
    className="relative box-border flex h-screen h-[100dvh] w-full items-center justify-center overflow-hidden bg-white p-0"
    aria-label="Real-time cloud security visualization"
  >
    <img
      className="h-full w-full object-contain"
      src="/images/real-time-cloud-security-visualization.png"
      alt="Real-time cloud security visualization showing browser requests passing through a protected NGINX reverse proxy to a private Node.js backend"
    />
  </section>
);

export default Hero;
