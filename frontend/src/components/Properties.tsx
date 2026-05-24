import React from 'react';
import { MapPin, ArrowRight, BedDouble, HelpCircle, Star, Sparkles } from 'lucide-react';
import { Property } from '../types';

interface PropertiesProps {
  properties: Property[];
  onPropertySelect: (property: Property) => void;
  onResetFilters: () => void;
}

export default function Properties({ properties, onPropertySelect, onResetFilters }: PropertiesProps) {
  return (
    <section className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="properties-section">
      <div className="mx-auto max-w-7xl">
        
        {/* Header with custom Accent lines & dot */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-3">
            Featured Student Properties
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <div className="w-8 h-[2px] bg-gold rounded-full" />
            <div className="w-1.5 h-1.5 bg-gold rounded-full" />
            <div className="w-8 h-[2px] bg-gold rounded-full" />
          </div>
          <p className="text-sm text-slate-500 mt-4 max-w-md mx-auto font-sans">
            Explore our curated student housing with verified high ratings, responsive support, and rich amenities.
          </p>
        </div>

        {/* Empty State */}
        {properties.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200 shadow-xs max-w-xl mx-auto animate-fade-in">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-navy font-serif">No Matching Properties Found</h3>
            <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto font-sans px-4">
              We couldn't find active properties in that budget or duration. Try seeking our West London or East London options.
            </p>
            <button
              onClick={onResetFilters}
              className="mt-6 px-5 py-2.5 bg-navy hover:bg-navy-mid text-white text-xs font-semibold rounded-lg transition-all"
            >
              Reset Search Filters
            </button>
          </div>
        ) : (
          /* Cards Grid matching 3-up on desktop, 1-up on mobile */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="featured-properties-grid">
            {properties.map((prop) => (
              <div
                key={prop.id}
                onClick={() => onPropertySelect(prop)}
                className="group bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col h-full"
                id={`property-card-${prop.id}`}
              >
                {/* Simulated Room Interior Banner via SVG on styled beautiful CSS gradients */}
                <div className={`h-[190px] relative bg-gradient-to-br ${prop.bgGradient} flex items-center justify-center overflow-hidden shrink-0`}>
                  
                  {/* Floating Availability Badge */}
                  <span className="absolute top-4 left-4 bg-gold text-navy text-[11px] font-bold px-3 py-1 rounded shadow-xs z-10 transition-transform duration-200 group-hover:scale-105">
                    {prop.badge}
                  </span>

                  {/* Star Rating Tag */}
                  <span className="absolute top-4 right-4 bg-navy/80 backdrop-blur-xs text-white text-[10.5px] font-mono font-medium px-2.5 py-1 rounded flex items-center gap-1 z-10">
                    <Star className="w-3 h-3 text-gold fill-gold" />
                    <span>{prop.rating}</span>
                  </span>

                  {/* Illustrated Architectural House Visual Icon */}
                  <div className="relative group-hover:scale-110 transition-transform duration-500 text-white/20">
                    <svg className="w-20 h-20 opacity-30 select-none pointer-events-none" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="0.5">
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                      <polyline points="9,22 9,12 15,12 15,22"/>
                    </svg>
                  </div>

                  {/* Small architectural wire overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-grow">
                  
                  {/* Room Type Tag */}
                  <div className="text-[11px] font-bold text-gold uppercase tracking-wider mb-1">
                    {prop.roomType}
                  </div>

                  <h3 className="font-serif text-lg text-navy font-bold leading-tight group-hover:text-amber-800 transition-colors">
                    {prop.name}
                  </h3>

                  {/* Location Area Text */}
                  <div className="flex items-center gap-1 mt-2 mb-4 text-xs text-slate-400 font-sans">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 scale-90 shrink-0" />
                    <span>{prop.subLocation}</span>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-5 font-sans flex-grow">
                    {prop.description}
                  </p>

                  <div className="h-[1px] bg-slate-100 my-4" />

                  {/* Price & Action button footer */}
                  <div className="flex items-center justify-between mt-auto pt-1">
                    <div className="flex flex-col">
                      <div className="font-serif text-2xl text-navy font-bold leading-none">
                        £{prop.pricePerWeek}
                      </div>
                      <span className="text-[10.5px] text-slate-400 font-sans mt-1">/ week (all inclusive)</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onPropertySelect(prop);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-gold-dark border border-gold hover:border-gold-dark bg-transparent hover:bg-gold/5 py-2 px-4 rounded-md transition-all duration-200"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
