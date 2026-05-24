import React from 'react';
import { X, Search, PhoneCall, FileText, CheckCircle, GraduationCap } from 'lucide-react';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnquireClick: () => void;
}

export default function HowItWorksModal({ isOpen, onClose, onEnquireClick }: HowItWorksModalProps) {
  if (!isOpen) return null;

  const steps = [
    {
      num: '01',
      icon: <Search className="w-6 h-6 text-navy" />,
      title: 'Explore & Filter',
      desc: 'Browse verified Premium Stays across London. Filter by location, budget, or contract weeks to find the ideal match.'
    },
    {
      num: '02',
      icon: <GraduationCap className="w-6 h-6 text-navy" />,
      title: 'Submit Enquiry',
      desc: 'Let us know your university, target check-in schedule, and lease duration. It is completely free and takes 1 minute.'
    },
    {
      num: '03',
      icon: <PhoneCall className="w-6 h-6 text-navy" />,
      title: 'Consult with Advisor',
      desc: 'An accommodation specialist gets in touch to answer concerns, coordinate virtual tours, and propose room options.'
    },
    {
      num: '04',
      icon: <FileText className="w-6 h-6 text-navy" />,
      title: 'Secure Your Stay',
      desc: 'Review contract conditions, complete digital signature, and pay deposit securely online. Welcome to London!'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="how-it-works-modal">
      
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-navy/70 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl relative z-10 transition-transform transform duration-300 animate-fade-in max-h-[90vh] flex flex-col">
        
        {/* Header decoration */}
        <div className="bg-navy px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-gold" />
            <span className="font-serif font-bold text-lg">Booking Process</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:text-gold transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="text-center max-w-md mx-auto">
            <h3 className="font-serif text-2xl text-navy">Finding a room is seamless</h3>
            <p className="text-xs text-slate-500 mt-1.5 font-sans leading-relaxed">
              We guide you from discovery directly to key handover, supporting all requirements for international scholars.
            </p>
          </div>

          {/* Stepper Grid map */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {steps.map((step, idx) => (
              <div 
                key={idx}
                className="bg-off-white/70 border border-slate-100 rounded-xl p-5 hover:border-gold/30 hover:bg-white hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3.5">
                  <div className="p-2 bg-navy/5 rounded-lg text-navy">
                    {step.icon}
                  </div>
                  <span className="font-mono text-2xl font-bold text-gold/50">{step.num}</span>
                </div>
                <h4 className="font-serif text-sm font-bold text-navy mb-1">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Button Action footer */}
        <div className="border-t border-slate-100 p-5 bg-slate-50 flex items-center justify-between flex-wrap gap-3">
          <span className="text-xs text-slate-500 font-sans">
            Need urgent guidance? Speak with us instantly.
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 hover:border-slate-350 text-slate-600 rounded-md text-xs font-semibold cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onEnquireClick();
              }}
              className="px-5 py-2 bg-gold hover:bg-gold-dark text-navy font-semibold rounded-md text-xs shadow-xs transition-colors cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
