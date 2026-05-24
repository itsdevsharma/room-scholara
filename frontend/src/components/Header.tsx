import React, { useState } from 'react';
import { Phone, Mail, Menu, X, Hotel } from 'lucide-react';

interface HeaderProps {
  onEnquireClick: () => void;
  onNavigate: (section: string) => void;
  activeTab: string;
}

export default function Header({ onEnquireClick, onNavigate, activeTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Properties', id: 'properties' },
    { label: 'Why Us', id: 'why-us' },
    { label: 'FAQs & Support', id: 'faqs' }
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-navy shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex flex-col cursor-pointer logo group"
            id="header-logo"
          >
            <span className="font-serif text-white text-xl sm:text-2xl leading-none tracking-tight group-hover:text-gold transition-colors">
              Room
              <br />
              <span className="text-white">Scholars</span>
            </span>
            <div className="logo-dot w-9 h-[2.5px] bg-gold mt-1.5 rounded-full" />
          </div>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden md:flex items-center space-x-7" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-sans tracking-wide transition-all border-b-2 py-1 ${
                  activeTab === item.id 
                    ? 'text-gold border-gold font-semibold' 
                    : 'text-white/85 border-transparent hover:text-gold hover:border-gold/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Quick Contact & Action Buttons */}
          <div className="hidden lg:flex items-center space-x-6" id="desktop-contacts">
            <div className="flex flex-col text-xs text-white/80 space-y-1">
              <a 
                href="tel:+919315820864" 
                className="flex items-center gap-1.5 hover:text-gold transition-colors font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-gold/90" />
                <span>+91 93158 20864</span>
              </a>
              <a 
                href="mailto:hello@roomscholars.com" 
                className="flex items-center gap-1.5 hover:text-gold transition-colors font-mono"
              >
                <Mail className="w-3.5 h-3.5 text-gold/90" />
                <span>hello@roomscholars.com</span>
              </a>
            </div>
            
            <button
              onClick={onEnquireClick}
              className="bg-gold hover:bg-gold-dark text-navy font-sans font-semibold text-xs py-2.5 px-5 rounded-md shadow-xs transition-all duration-200 active:scale-95"
              id="btn-enquire-header"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Actions Container */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={onEnquireClick}
              className="bg-gold hover:bg-gold-dark text-navy font-semibold text-xs py-2 px-3.5 rounded-md transition-all"
              id="btn-enquire-mobile-header"
            >
              Enquire
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-white hover:text-gold transition-colors focus:outline-none"
              id="btn-mobile-hamburger"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation with backdrop filter */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-navy/98 border-t border-white/10 animate-fade-in absolute w-full left-0 py-6 px-5 shadow-xl">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left text-base font-medium py-2 px-3 rounded-md transition-all ${
                  activeTab === item.id 
                    ? 'bg-gold/10 text-gold font-bold' 
                    : 'text-white/90 hover:bg-white/5 hover:text-gold'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="h-[1px] bg-white/10 my-2" />
            
            <div className="flex flex-col space-y-3.5 px-3 pt-2">
              <a 
                href="tel:+919315820864" 
                className="flex items-center gap-2 text-white/80 hover:text-gold transition-all text-sm font-mono"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>+91 93158 20864</span>
              </a>
              <a 
                href="mailto:hello@roomscholars.com" 
                className="flex items-center gap-2 text-white/80 hover:text-gold transition-all text-sm font-mono"
              >
                <Mail className="w-4 h-4 text-gold" />
                <span>hello@roomscholars.com</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
