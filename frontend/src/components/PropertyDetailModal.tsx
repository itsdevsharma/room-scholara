import React from 'react';
import { X, MapPin, Subtitles, Star, ShieldCheck, HelpCircle, Flame, Train, Heart, Check, Building } from 'lucide-react';
import { Property } from '../types';

interface PropertyDetailModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onInstantEnquiry: (property: Property) => void;
}

export default function PropertyDetailModal({ property, isOpen, onClose, onInstantEnquiry }: PropertyDetailModalProps) {
  if (!isOpen || !property) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden" id="room-detail-modal">
      
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-navy/70 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Detail Layout container */}
      <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 transition-transform transform duration-300 animate-fade-in max-h-[92vh] flex flex-col">
        
        {/* Dynamic header banner based on the gradient of property */}
        <div className={`bg-gradient-to-r ${property.bgGradient} p-6 text-white relative shrink-0`}>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-navy/35 backdrop-blur-xs hover:bg-navy/70 text-white p-1.5 rounded-full transition-colors focus:outline-none"
            aria-label="Close details"
          >
            <X className="w-4 h-4" />
          </button>

          <span className="bg-gold text-navy text-[10px] font-bold px-2.5 py-0.5 rounded tracking-wide uppercase">
            {property.badge}
          </span>

          <h3 className="font-serif text-2xl font-bold mt-2.5 pr-8 leading-tight">
            {property.name}
          </h3>

          <div className="flex items-center gap-1.5 mt-2.5 text-xs text-white/85">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <span>{property.address}</span>
          </div>
        </div>

        {/* Modal Scroll area */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-grow font-sans">
          
          {/* Bullet specifications Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            <div className="bg-slate-50 p-3 rounded-xl text-center border border-slate-100">
              <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Room Type</span>
              <span className="text-xs font-bold text-navy mt-1 block">{property.roomType}</span>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl text-center border border-slate-100">
              <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Weekly Price</span>
              <span className="text-xs font-bold text-navy mt-1 block">&pound;{property.pricePerWeek}/wk</span>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl text-center border border-slate-100">
              <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rating Score</span>
              <span className="text-xs font-bold text-navy mt-1 flex items-center justify-center gap-1">
                <Star className="w-3 h-3 text-gold fill-gold shrink-0" />
                <span>{property.rating} / 5.0</span>
              </span>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl text-center border border-slate-100">
              <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bed / Bath</span>
              <span className="text-xs font-bold text-navy mt-1 block">Studio / Suite</span>
            </div>

          </div>

          {/* About Accomodation Section */}
          <div className="space-y-2">
            <h4 className="font-serif text-base text-navy font-bold flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
              <Building className="w-4 h-4 text-gold shrink-0" />
              About the Residence
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed font-sans pt-1">
              {property.description}
            </p>
          </div>

          {/* Tube transit Proximity */}
          <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-150 flex items-center gap-3">
            <div className="w-9 h-9 bg-navy/5 text-navy rounded-full flex items-center justify-center shrink-0">
              <Train className="w-4 h-4 text-navy stroke-[2.5]" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide leading-none">University Transit Connection</p>
              <p className="text-xs text-navy font-semibold mt-1 leading-none">{property.distanceToTransport}</p>
            </div>
          </div>

          {/* Core Amenities Checklist */}
          <div className="space-y-3 pt-1">
            <h4 className="font-serif text-base text-navy font-bold border-b border-slate-100 pb-1.5">
              Included Premium Amenities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1" id="amenities-checklist">
              {property.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                  <div className="w-4 h-4 bg-emerald-100 text-emerald-650 rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Booking call Footer with price details */}
        <div className="border-t border-slate-100 p-5 bg-slate-50 flex items-center justify-between flex-wrap gap-4 shrink-0">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">All-Inclusive Rent</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="font-serif text-2xl font-bold text-navy">&pound;{property.pricePerWeek}</span>
              <span className="text-xs text-slate-400">/ week</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 hover:border-slate-350 text-slate-500 rounded-lg text-xs font-semibold cursor-pointer transition-colors focus:outline-none"
            >
              Back
            </button>
            <button
              onClick={() => onInstantEnquiry(property)}
              className="px-6 py-2 bg-gold hover:bg-gold-dark text-navy font-bold rounded-lg text-xs shadow-md transition-all active:scale-95 duration-100 cursor-pointer"
              id="instant-property-enquiry-btn"
            >
              Enquire For This Room
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
