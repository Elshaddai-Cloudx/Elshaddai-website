
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const cloudSecurityTheme = pathname === '/cloud-security';
  const aboutTheme = pathname === '/about-us';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${cloudSecurityTheme ? 'cs-site-nav' : ''} ${aboutTheme ? 'about-site-nav' : ''} ${scrolled ? 'glass py-2 border-b border-white/5' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section matching the uploaded image style */}
          <a href="/" className="flex items-center space-x-3 group cursor-pointer py-2">
                 <img 
              src="/images/logo3.png" 
              alt="Elshaddai Cloud Solutions" 
              className="w-30 h-20 "
            />
            <div className="flex flex-col leading-[0.5] ">
             
              {/* <span className="text-xl font-black tracking-tight text-[#BE123C] uppercase">
                ELSHADDAI
              </span> */}
              {/* <span className="text-xl font-black tracking-tight text-[#BE123C] uppercase">
                CLOUD
              </span> */}
              <div className="flex items-baseline space-x-2 -mt-2">
                {/* <img 
              src="/images/logo.png" 
              alt="Elshaddai Cloud Solutions" 
              className="w-10 h-10 object-contain"
            /> */}
                <span className="text-2xl font-black tracking-tight text-[#BE123C] uppercase">
                   {/* ELSHADDAI CLOUD SOLUTIONS */}
                </span>
              </div>
              <span className="text-[10px] font-medium text-slate-400 tracking-[0.2em] mt-1 ml-0.5">
             {/* TRANSFORMACIÓN DIGITAL */}
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 xl:space-x-8 items-center">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-lg font-semibold text-[#35164f] hover:text-[#4b2470] transition-colors"
                style={{ WebkitTextStroke: '0.7px white' }}
              >
                {item.label}
              </a>
            ))}
            <button className="bg-[#BE123C] hover:bg-rose-700 text-white px-6 py-2.5 rounded-full text-base font-bold transition-all shadow-lg shadow-rose-900/25">
              Sign Up / Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 hover:text-white p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass absolute top-full left-0 w-full border-b border-white/10 p-6 space-y-4 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block text-xl font-bold text-[#35164f] hover:text-[#4b2470]"
              style={{ WebkitTextStroke: '0.7px white' }}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button className="w-full bg-[#BE123C] text-white py-4 rounded-xl font-bold text-lg">
            Sign Up / Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
