import React from 'react';
import ServiceCard from '../../components/ServiceCard';
import IndustriesShowcase from '../../components/IndustriesShowcase';
import { SERVICES } from '../../constants';
import './services-industries.css';

const ServicesIndustries: React.FC = () => (
  <div className="services-industries-page min-h-screen bg-[#24252A] text-slate-100">
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#24252A] via-slate-900 to-[#3b172a] py-28">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-bold uppercase tracking-[.24em] text-[#BE123C]">Capabilities across every sector</p>
        <h1 className="text-4xl font-extrabold text-white md:text-6xl">Services &amp; Industries</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">Explore the cloud, security, engineering, and automation services we bring to the industries we serve.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a href="#service-offerings" className="rounded-full bg-[#BE123C] px-7 py-3 font-bold text-white transition hover:bg-rose-700">Explore Services</a>
          <a href="#industries" className="rounded-full border border-white/25 px-7 py-3 font-bold text-white transition hover:border-white/60">Browse Industries</a>
        </div>
      </div>
    </section>

    <section id="service-offerings" className="scroll-mt-24 bg-[#24252A] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#BE123C]">What we do</p>
          <h2 className="text-4xl font-extrabold text-white lg:text-5xl">Full-Spectrum Cloud Engineering</h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-400">From migration and modernization to security and intelligent automation, build on services designed to work together.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(service => <ServiceCard key={service.id} service={service} />)}
        </div>
      </div>
    </section>

    <IndustriesShowcase />
  </div>
);

export default ServicesIndustries;
