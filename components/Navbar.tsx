
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`site-header-nav sticky top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section matching the uploaded image style */}
          <a href="/" aria-label="Elshaddai Cloud Solutions home" className="flex items-center group cursor-pointer py-2">
            <img
              src="/images/logo3.png"
              alt="Elshaddai Cloud Solutions"
              className="site-logo"
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 xl:space-x-8 items-center">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`site-nav-link text-lg font-semibold text-[#35164f] ${pathname === item.href ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-3">
              <a href="/login" className="site-nav-action rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5">Login</a>
              <a href="/signup" className="site-nav-action rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5">Sign up</a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} className="site-menu-toggle p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="site-mobile-menu md:hidden absolute top-full left-0 w-full p-6 space-y-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={`site-nav-link site-nav-link-mobile block text-xl font-bold text-[#35164f] ${pathname === item.href ? 'is-active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <a href="/login" onClick={() => setIsOpen(false)} className="site-nav-action rounded-xl py-4 text-center font-bold text-white">Login</a>
            <a href="/signup" onClick={() => setIsOpen(false)} className="site-nav-action rounded-xl py-4 text-center font-bold text-white">Sign up</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
