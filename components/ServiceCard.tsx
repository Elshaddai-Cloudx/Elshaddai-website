
import React, { useState } from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <div 
      onClick={() => setIsSelected(!isSelected)}
      className={`group relative glass p-8 rounded-3xl transition-all duration-500 cursor-pointer overflow-hidden border ${
        isSelected 
          ? 'border-yellow-400/60 shadow-[0_20px_50px_rgba(245,158,11,0.25)] scale-[1.02]' 
          : 'border-white/5 hover:border-yellow-400/50 hover:shadow-[0_20px_50px_rgba(132,204,22,0.25)] hover:scale-[1.02]'
      }`}
    >
      {/* Yellow-Green Gradient Background Overlay from reference image on Mouse Hover or Select */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, rgba(234, 179, 8, 0.18) 25%, rgba(132, 204, 22, 0.22) 60%, rgba(21, 128, 61, 0.28) 100%)'
        }}
      />
      
      {/* Top Gradient Accent Bar */}
      <div 
        className={`absolute top-0 left-0 right-0 h-1 transition-opacity duration-500 pointer-events-none ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        style={{
          background: 'linear-gradient(90deg, #F59E0B 0%, #EAB308 25%, #84CC16 65%, #15803D 100%)'
        }}
      />

      {/* Radiant glow orb in top right */}
      <div 
        className={`absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl transition-opacity duration-500 pointer-events-none ${
          isSelected ? 'opacity-40' : 'opacity-0 group-hover:opacity-40'
        }`}
        style={{
          background: 'radial-gradient(circle, #F59E0B 0%, #84CC16 100%)'
        }}
      />

      <div className="relative z-10">
        <div className={`mb-6 inline-block p-4 rounded-2xl transition-all duration-500 ${
          isSelected 
            ? 'bg-gradient-to-br from-[#F59E0B] to-[#84CC16] text-slate-950 scale-110 shadow-lg shadow-yellow-500/30' 
            : 'bg-slate-900 group-hover:bg-gradient-to-br group-hover:from-[#F59E0B] group-hover:to-[#84CC16] group-hover:text-slate-950 group-hover:scale-110'
        }`}>
          {service.icon}
        </div>
        <h3 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
          isSelected ? 'text-yellow-300' : 'text-white group-hover:text-yellow-200'
        }`}>
          {service.title}
        </h3>
        <p className="text-slate-300 mb-6 leading-relaxed">
          {service.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {service.tags.map(tag => (
            <span 
              key={tag} 
              className={`text-xs font-semibold px-3 py-1 rounded-full border transition-all duration-300 ${
                isSelected 
                  ? 'bg-yellow-500/20 text-yellow-200 border-yellow-400/40' 
                  : 'bg-slate-900 text-slate-300 border-white/5 group-hover:border-yellow-400/30 group-hover:text-yellow-100 group-hover:bg-yellow-950/40'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
