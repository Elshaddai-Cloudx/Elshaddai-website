import React from 'react';
import DataArchitectureGallery from '../../components/DataArchitectureGallery';
import IndustriesShowcase from '../../components/IndustriesShowcase';
import './services-industries.css';

const ServicesIndustries: React.FC = () => (
  <div className="services-industries-page min-h-screen bg-[#24252A] text-slate-100">
    <DataArchitectureGallery />
    <IndustriesShowcase />
  </div>
);

export default ServicesIndustries;
