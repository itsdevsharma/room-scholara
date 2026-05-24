import React from 'react';
import { ShieldCheck, MapPin, Bed, Headset, Play, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onHowItWorksClick: () => void;
}

export default function Hero({ onExploreClick, onHowItWorksClick }: HeroProps) {
  return (
    <section className="relative bg-white overflow-hidden" id="hero-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
        
        {/* Left Side: Contents & Details */}
        <div className="col-span-1 lg:col-span-6 flex flex-col justify-center px-4 sm:px-8 lg:px-12 py-12 lg:py-16 bg-white z-10">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 text-gold-dark rounded-full text-xs font-semibold tracking-wide w-fit mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Top-Tier London Student Residences</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-5.5xl text-navy leading-[1.1] tracking-tight mb-5">
            Premium Student <br />
            Stays in <span className="text-gold">London</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-500 font-sans max-w-lg mb-8 leading-relaxed">
            Fully furnished student accommodation in prime locations with flexible stays, premium amenities, and total academic comfort.
          </p>

          {/* Core Feature Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 pt-2 border-t border-slate-100" id="hero-features-grid">
            
            <div className="flex flex-col items-start gap-2.5 p-1">
              <div className="p-2 bg-navy/5 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-navy" />
              </div>
              <span className="text-xs font-medium text-navy leading-snug">
                Verified &amp; Trusted Properties
              </span>
            </div>

            <div className="flex flex-col items-start gap-2.5 p-1">
              <div className="p-2 bg-navy/5 rounded-lg">
                <MapPin className="w-6 h-6 text-navy" />
              </div>
              <span className="text-xs font-medium text-navy leading-snug">
                Prime Locations Across London
              </span>
            </div>

            <div className="flex flex-col items-start gap-2.5 p-1">
              <div className="p-2 bg-navy/5 rounded-lg">
                <Bed className="w-6 h-6 text-navy" />
              </div>
              <span className="text-xs font-medium text-navy leading-snug">
                Fully Furnished &amp; Well Maintained
              </span>
            </div>

            <div className="flex flex-col items-start gap-2.5 p-1">
              <div className="p-2 bg-navy/5 rounded-lg">
                <Headset className="w-6 h-6 text-navy" />
              </div>
              <span className="text-xs font-medium text-navy leading-snug">
                24/7 Support &amp; Assistance
              </span>
            </div>

          </div>

          {/* Hero CTA Actions */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreClick}
              className="px-7 py-3.5 bg-navy hover:bg-navy-mid text-white font-sans text-sm font-semibold rounded-md shadow-md transition-all active:scale-95 duration-150"
              id="hero-explore-btn"
            >
              Explore Properties
            </button>
            
            <button
              onClick={onHowItWorksClick}
              className="group inline-flex items-center gap-3 px-5 py-3.5 bg-white border border-slate-200 hover:border-navy text-navy font-sans text-sm font-medium rounded-md transition-all active:scale-95 duration-150 shadow-xs"
              id="hero-how-it-works-btn"
            >
              <span className="w-6 h-6 bg-gold rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" />
              </span>
              How It Works
            </button>
          </div>

        </div>

        {/* Right Side: The Premium Scalable London Art Illustration and Map Badge */}
        <div className="col-span-1 lg:col-span-6 relative bg-gradient-to-br from-[#1a3a5c] via-[#0d1b2e] to-[#2d5a8e] min-h-[380px] sm:min-h-[460px] lg:min-h-full flex items-center justify-center p-4 lg:p-8 overflow-hidden">
          
          {/* Animated London Skyline SVG Graphic */}
          <div className="w-full max-w-[500px] transition-transform duration-500 hover:scale-[1.02] relative z-10" id="skyline-artwork">
            <svg className="w-full h-auto drop-shadow-2xl" viewBox="0 0 600 380" xmlns="http://www.w3.org/2000/svg">
              {/* Sky base - transparent to let gradient container shine */}
              <rect width="600" height="380" fill="none"/>
              
              {/* Stars in the deep sky */}
              <circle cx="50" cy="30" r="1.5" fill="white" opacity="0.75" />
              <circle cx="130" cy="50" r="1" fill="white" opacity="0.6" />
              <circle cx="220" cy="20" r="1.5" fill="white" opacity="0.7" />
              <circle cx="340" cy="40" r="1" fill="white" opacity="0.5" />
              <circle cx="450" cy="35" r="1.2" fill="white" opacity="0.7" />
              <circle cx="530" cy="15" r="1.5" fill="white" opacity="0.85" />
              <circle cx="580" cy="45" r="1" fill="white" opacity="0.5" />

              {/* Sunset glow behind Westminster */}
              <ellipse cx="480" cy="90" rx="85" ry="65" fill="#F5A623" opacity="0.14"/>
              <ellipse cx="480" cy="90" rx="45" ry="35" fill="#F5A623" opacity="0.1"/>

              {/* Background buildings left (deep silhouette) */}
              <rect x="0" y="220" width="60" height="80" fill="#112238" />
              <rect x="20" y="200" width="30" height="90" fill="#112238" />
              <rect x="0" y="180" width="25" height="110" fill="#0f1e30" />
              
              {/* Small windows glowing in left buildings */}
              <rect x="4" y="188" width="6" height="6" fill="#F5A623" opacity="0.35" rx="1"/>
              <rect x="14" y="188" width="6" height="6" fill="#F5A623" opacity="0.55" rx="1"/>
              <rect x="4" y="200" width="6" height="6" fill="#F5A623" opacity="0.2" rx="1"/>
              <rect x="14" y="200" width="6" height="6" fill="#F5A623" opacity="0.45" rx="1"/>

              {/* Thames water layer */}
              <rect x="0" y="300" width="600" height="80" fill="#0a1e35" />
              <ellipse cx="300" cy="300" rx="600" ry="20" fill="#0f2a45" />
              {/* Reflections on the River Thames */}
              <rect x="0" y="308" width="600" height="3" fill="#1a3a5c" opacity="0.5" />
              <rect x="0" y="318" width="600" height="2" fill="#1a3a5c" opacity="0.3" />
              <rect x="340" y="312" width="120" height="2.5" fill="#F5A623" opacity="0.25" rx="1" />

              {/* Westminster Palace layout */}
              <rect x="160" y="210" width="200" height="90" fill="#1a3a5c" />
              {/* Palace detailing (pointed gothic crenellations) */}
              <rect x="162" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="182" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="202" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="222" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="242" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="262" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="282" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="302" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="322" y="200" width="12" height="15" fill="#1a3a5c" />
              <rect x="342" y="200" width="12" height="15" fill="#1a3a5c" />

              {/* Big Ben Tower structure */}
              <rect x="360" y="100" width="52" height="200" fill="#22446e" />
              {/* Spire roof */}
              <polygon points="360,100 412,100 386,50" fill="#2d5a8e" />
              {/* Spire tip ornamental point */}
              <line x1="386" y1="50" x2="386" y2="35" stroke="#2d5a8e" strokeWidth="2.5" />
              
              {/* Beautiful glowing Clock Face */}
              <circle cx="386" cy="155" r="20" fill="#0d1b2e" stroke="#F5A623" strokeWidth="2" />
              <circle cx="386" cy="155" r="2.5" fill="#F5A623" />
              {/* Clock hands pointing at scholars stay-up time */}
              <line x1="386" y1="155" x2="386" y2="140" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" />
              <line x1="386" y1="155" x2="397" y2="155" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" />
              
              {/* Gothic vertical Window outlines */}
              <rect x="373" y="115" width="10" height="14" fill="#F5A623" opacity="0.65" rx="1.5" />
              <rect x="389" y="115" width="10" height="14" fill="#F5A623" opacity="0.65" rx="1.5" />
              <rect x="373" y="190" width="10" height="18" fill="#F5A623" opacity="0.4" rx="1" />
              <rect x="389" y="190" width="10" height="18" fill="#F5A623" opacity="0.4" rx="1" />
              <rect x="373" y="225" width="10" height="18" fill="#F5A623" opacity="0.3" rx="1" />
              <rect x="389" y="225" width="10" height="18" fill="#F5A623" opacity="0.3" rx="1" />

              {/* Westminster Bridge arches spanning across */}
              <rect x="0" y="290" width="600" height="14" fill="#1a3a5c" />
              <path d="M20 290 Q50 270 80 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />
              <path d="M80 290 Q110 270 140 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />
              <path d="M140 290 Q170 270 200 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />
              <path d="M200 290 Q230 270 260 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />
              <path d="M260 290 Q290 270 320 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />
              <path d="M320 290 Q350 270 380 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />
              <path d="M380 290 Q410 270 440 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />
              <path d="M440 290 Q470 270 500 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />
              <path d="M500 290 Q530 270 560 290" fill="#0d1b2e" stroke="#2d5a8e" strokeWidth="1" />

              {/* Dynamic classic Red Double-Decker London Bus */}
              <g className="transition-transform duration-300 hover:translate-x-2 cursor-pointer">
                <rect x="60" y="256" width="90" height="36" fill="#cc2222" rx="4" />
                <rect x="60" y="256" width="90" height="18" fill="#dd2222" rx="4" />
                {/* Upper Windows */}
                <rect x="68" y="259" width="14" height="10" fill="#87ceeb" rx="1.5" opacity="0.85" />
                <rect x="86" y="259" width="14" height="10" fill="#87ceeb" rx="1.5" opacity="0.85" />
                <rect x="104" y="259" width="14" height="10" fill="#87ceeb" rx="1.5" opacity="0.85" />
                <rect x="122" y="259" width="20" height="10" fill="#87ceeb" rx="1.5" opacity="0.85" />
                {/* Lower Windows */}
                <rect x="68" y="272" width="14" height="8" fill="#87ceeb" rx="1" opacity="0.75" />
                <rect x="86" y="272" width="14" height="8" fill="#87ceeb" rx="1" opacity="0.75" />
                <rect x="104" y="272" width="14" height="8" fill="#87ceeb" rx="1" opacity="0.75" />
                {/* Bus Door */}
                <rect x="124" y="270" width="18" height="22" fill="#bb1111" rx="1" />
                {/* Wheels */}
                <circle cx="80" cy="295" r="8" fill="#111" />
                <circle cx="80" cy="295" r="4" fill="#a1a1a1" />
                <circle cx="132" cy="295" r="8" fill="#111" />
                <circle cx="132" cy="295" r="4" fill="#a1a1a1" />
                {/* "Room Scholars" route banner on side of bus */}
                <rect x="68" y="249" width="70" height="9" fill="#F5A623" rx="1" />
                <text x="103" y="256" fontSize="6.5" fill="#0d1b2e" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold">
                  ROOM SCHOLARS
                </text>
              </g>

              {/* Decorative Street lamp */}
              <rect x="430" y="220" width="4" height="72" fill="#1a3a5c" />
              <ellipse cx="432" cy="218" rx="12" ry="5" fill="#1a3a5c" />
              <circle cx="432" cy="216" r="6" fill="#F5A623" opacity="0.8" />
              <circle cx="432" cy="216" r="1.5" fill="white" />

              {/* Human figures walking tourists silhouettes */}
              <ellipse cx="210" cy="284" rx="4" ry="12" fill="#0a1525" />
              <circle cx="210" cy="270" r="4" fill="#0a1525" />
              <ellipse cx="235" cy="282" rx="3.5" ry="10" fill="#0a1525" />
              <circle cx="235" cy="270" r="3.5" fill="#0a1525" />
              <ellipse cx="260" cy="284" rx="4" ry="12" fill="#0a1525" />
              <circle cx="260" cy="270" r="4" fill="#0a1525" />

              {/* Background buildings right */}
              <rect x="500" y="200" width="100" height="100" fill="#112238" />
              <rect x="540" y="175" width="40" height="125" fill="#0f1e30" />
              <rect x="560" y="155" width="24" height="145" fill="#112238" />
              {/* Windows right side */}
              <rect x="506" y="210" width="7" height="8" fill="#F5A623" opacity="0.4" rx="1" />
              <rect x="520" y="210" width="7" height="8" fill="#F5A623" opacity="0.25" rx="1" />
              <rect x="546" y="185" width="7" height="8" fill="#F5A623" opacity="0.5" rx="1" />
              <rect x="559" y="165" width="7" height="8" fill="#F5A623" opacity="0.3" rx="1" />
            </svg>
          </div>

          {/* Floater Location Tag badge */}
          <div className="absolute top-6 right-6 bg-navy text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-white/10 max-w-xs animate-fade-in z-20">
            <div className="w-8 h-8 rounded-lg bg-gold/25 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-gold" />
            </div>
            <div>
              <div className="font-sans font-bold text-sm tracking-wide leading-none">London</div>
              <div className="font-sans text-xs text-white/60 mt-1 leading-none">United Kingdom</div>
            </div>
          </div>

          {/* Background Ambient Circles */}
          <div className="absolute inset-0 bg-radial-gradient from-gold/5 via-transparent to-transparent pointer-events-none z-0" />
        </div>

      </div>
    </section>
  );
}
