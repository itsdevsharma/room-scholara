import React from 'react';
import { Mail, Shield, BookOpen, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#080f1a] text-slate-400 py-8 px-4 sm:px-6 lg:px-8 border-t border-white/5 font-sans" id="footer-section">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        
        {/* Left Side Copyright */}
        <div className="text-slate-500 text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} </span>
          <span className="font-semibold text-slate-400 font-serif">Room Scholars</span>
          <span>. All rights reserved – Premium Student Stays.</span>
        </div>

        {/* Right Side Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a 
            href="#" 
            className="hover:text-gold transition-colors flex items-center gap-1 focus:outline-none"
            onClick={(e) => e.preventDefault()}
          >
            <Shield className="w-3.5 h-3.5 opacity-80" />
            <span>Privacy Policy</span>
          </a>
          <span className="text-slate-700 hidden sm:inline">&middot;</span>
          <a 
            href="#" 
            className="hover:text-gold transition-colors flex items-center gap-1 focus:outline-none"
            onClick={(e) => e.preventDefault()}
          >
            <BookOpen className="w-3.5 h-3.5 opacity-80" />
            <span>Terms of Use</span>
          </a>
          <span className="text-slate-700 hidden sm:inline">&middot;</span>
          <a 
            href="mailto:hello@roomscholars.com" 
            className="hover:text-gold transition-colors flex items-center gap-1 text-gold font-medium"
          >
            <Mail className="w-3.5 h-3.5 text-gold opacity-90" />
            <span>hello@roomscholars.com</span>
          </a>
        </div>

      </div>
    </footer>
  );
}
