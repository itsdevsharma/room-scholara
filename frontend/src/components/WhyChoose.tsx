import React from 'react';
import { ShieldCheck, MapPin, Bed, CalendarRange, Clock, Headset, CircleDollarSign } from 'lucide-react';

export default function WhyChoose() {
  const cards = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-navy stroke-[2]" />,
      title: 'Verified & Trusted Properties',
      desc: 'All student residences are thoroughly checked and verified for your absolute safety and peace of mind.'
    },
    {
      icon: <MapPin className="w-5 h-5 text-navy stroke-[2]" />,
      title: 'Prime Locations Across London',
      desc: 'Ideally positioned close to major universities, transport zones, tube stations, and vital city attractions.'
    },
    {
      icon: <Bed className="w-5 h-5 text-navy stroke-[2]" />,
      title: 'Fully Furnished & Well Maintained',
      desc: 'Move in hassle-free with high-quality styled designer furniture and top-tier modern amenities.'
    },
    {
      icon: <CalendarRange className="w-5 h-5 text-navy stroke-[2]" />,
      title: 'Flexible Contracts to Suit You',
      desc: 'Secure both short-term academic summer stays and full academic multi-year rentals customized to your schedule.'
    },
    {
      icon: <Headset className="w-5 h-5 text-navy stroke-[2]" />,
      title: '24/7 Support & Assistance',
      desc: 'Our dedicated student advisory and on-site maintenance desk is here to fully support your residency journey.'
    },
    {
      icon: <CircleDollarSign className="w-5 h-5 text-navy stroke-[2]" />,
      title: 'Best Value for Money',
      desc: 'Premium spaces at competitive local rates with zero hidden fees. All utility bills are included in your rent!'
    }
  ];

  return (
    <section className="bg-off-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="why-choose-section">
      <div className="mx-auto max-w-7xl">
        
        {/* Header with Custom Accent lines & dot */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-3">
            Why Choose Room Scholars?
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <div className="w-8 h-[2px] bg-gold rounded-full" />
            <div className="w-1.5 h-1.5 bg-gold rounded-full" />
            <div className="w-8 h-[2px] bg-gold rounded-full" />
          </div>
        </div>

        {/* 6-Column Grid matching standard layout card hover specs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6" id="why-choose-grid">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-xl p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center group cursor-pointer"
            >
              {/* Feature Icon Container */}
              <div className="w-12 h-12 rounded-full border-[1.5px] border-navy flex items-center justify-center mb-4 transition-colors group-hover:bg-navy group-hover:border-navy">
                <div className="transition-all group-hover:text-gold group-hover:scale-110">
                  {React.cloneElement(card.icon, {
                    className: "w-5 h-5 text-navy group-hover:text-gold transition-colors duration-200"
                  })}
                </div>
              </div>

              {/* Feature Content */}
              <h3 className="text-sm font-semibold text-navy mb-2.5 leading-tight">
                {card.title}
              </h3>
              
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
