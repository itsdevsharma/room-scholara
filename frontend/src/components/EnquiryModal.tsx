import React, { useState } from 'react';
import { X, Check, ArrowRight, Sparkles, Send, GraduationCap, CheckCircle2 } from 'lucide-react';
import { Property, Enquiry } from '../types';
import { PROPERTIES } from '../data';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProperty?: Property;
}

export default function EnquiryModal({ isOpen, onClose, preselectedProperty }: EnquiryModalProps) {
  const [form, setForm] = useState<Enquiry>({
    fullName: '',
    email: '',
    phone: '',
    university: '',
    moveInDate: '',
    contractLength: '3-6months',
    selectedPropertyId: preselectedProperty?.id || 'all',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const tempErrors: Partial<Record<keyof Enquiry, string>> = {};
    if (!form.fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!form.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!form.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (form.phone.replace(/\D/g, '').length < 8) {
      tempErrors.phone = 'Please provide a valid phone number (at least 8 digits)';
    }
    if (!form.moveInDate) tempErrors.moveInDate = 'Preferred move-in date is required';
    if (!form.university.trim()) tempErrors.university = 'Please specify your University/College';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (field: keyof Enquiry, value: string) => {
    setForm({ ...form, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      // Simulate API registration delay
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
      }, 900);
    }
  };

  const selectedProperty = PROPERTIES.find(p => p.id === form.selectedPropertyId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="enquiry-modal">
      
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-navy/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative z-10 transition-transform transform duration-300 animate-fade-in max-h-[92vh] flex flex-col">
        
        {/* Header Decor strip */}
        <div className="bg-navy px-6 py-4.5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-gold" />
            <h3 className="font-serif font-bold text-lg leading-tight">
              {isSubmitted ? 'Enquiry Received' : 'Stay Consultation Enquiry'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:text-gold transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Workspace */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-grow">
          {isSubmitted ? (
            /* Animated success visual layout */
            <div className="text-center py-6 animate-fade-in space-y-5" id="enquiry-success-view">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-sm ring-8 ring-emerald-500/5 animate-pulse">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 font-mono tracking-widest uppercase">Consultation Booked</span>
                <h4 className="font-serif text-2xl text-navy">Thank You, {form.fullName}!</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed font-sans">
                  We have received your request for <strong className="text-navy">{selectedProperty ? selectedProperty.name : 'premium student stay'}</strong>. An advisor has been assigned to contact you.
                </p>
              </div>

              {/* Verified response guarantee details */}
              <div className="bg-amber-50/50 border border-amber-100/60 rounded-xl p-4 text-left max-w-sm mx-auto space-y-3 font-sans">
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full mt-1.5 shrink-0" />
                  <p className="text-xs text-navy font-medium leading-normal">
                    Assigned advisor will reach you at <span className="text-amber-800 font-mono">{form.phone}</span> or <span className="text-amber-800 font-mono">{form.email}</span> within 2 hours.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-500 leading-normal">
                    We will send digital catalog options from <strong className="text-slate-600">{form.university}</strong> zone.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-navy hover:bg-navy-mid text-white text-xs font-semibold rounded-lg transition-transform hover:-translate-y-0.5 active:translate-y-0 shadow-sm cursor-pointer"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          ) : (
            /* Complete interactive accommodation request form */
            <form onSubmit={handleSubmit} className="space-y-5" id="consultation-form">
              
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-gold/15 text-gold-dark rounded-full flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-none">Selected Residence</p>
                  <select
                    value={form.selectedPropertyId}
                    onChange={(e) => handleChange('selectedPropertyId', e.target.value)}
                    className="bg-transparent text-xs text-navy font-bold pr-4 outline-none focus:text-gold-dark transition-all border-none font-serif mt-1 leading-none cursor-pointer"
                  >
                    <option value="all">General Stay Finder Advisor</option>
                    {PROPERTIES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (&pound;{p.pricePerWeek}/wk - {p.roomType})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Emily Watson"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className={`border text-[#0D1B2E] font-medium text-xs py-2.8 px-3.5 rounded-lg bg-teal-50/5 focus:bg-white outline-none focus:border-navy transition-all ${
                      errors.fullName ? 'border-red-400 bg-red-50/10' : 'border-slate-200'
                    }`}
                  />
                  {errors.fullName && <span className="text-[10px] text-red-500 font-sans">{errors.fullName}</span>}
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. emily@college.ac.uk"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`border text-[#0D1B2E] font-medium text-xs py-2.8 px-3.5 rounded-lg bg-teal-50/5 focus:bg-white outline-none focus:border-navy transition-all ${
                      errors.email ? 'border-red-400 bg-red-50/10' : 'border-slate-200'
                    }`}
                  />
                  {errors.email && <span className="text-[10px] text-red-500 font-sans">{errors.email}</span>}
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Contact Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Telephone Phone</label>
                  <input
                    type="tel"
                    placeholder="Include country code, e.g. +44 77..."
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className={`border text-[#0D1B2E] font-medium text-xs py-2.8 px-3.5 rounded-lg bg-teal-50/5 focus:bg-white outline-none focus:border-navy transition-all ${
                      errors.phone ? 'border-red-400 bg-red-50/10' : 'border-slate-200'
                    }`}
                  />
                  {errors.phone && <span className="text-[10px] text-red-500 font-sans">{errors.phone}</span>}
                </div>

                {/* University / College */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">University / Institution</label>
                  <input
                    type="text"
                    placeholder="e.g. Imperial College London"
                    value={form.university}
                    onChange={(e) => handleChange('university', e.target.value)}
                    className={`border text-[#0D1B2E] font-medium text-xs py-2.8 px-3.5 rounded-lg bg-teal-50/5 focus:bg-white outline-none focus:border-navy transition-all ${
                      errors.university ? 'border-red-400 bg-red-50/10' : 'border-slate-200'
                    }`}
                  />
                  {errors.university && <span className="text-[10px] text-red-500 font-sans">{errors.university}</span>}
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Target Move In */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Target Move-in Date</label>
                  <input
                    type="date"
                    min="2026-05-24"
                    value={form.moveInDate}
                    onChange={(e) => handleChange('moveInDate', e.target.value)}
                    className={`border text-[#0D1B2E] font-medium text-xs py-2.8 px-3.5 rounded-lg bg-teal-50/5 focus:bg-white outline-none focus:border-navy transition-all cursor-pointer ${
                      errors.moveInDate ? 'border-red-400 bg-red-50/10' : 'border-slate-200'
                    }`}
                  />
                  {errors.moveInDate && <span className="text-[10px] text-red-500 font-sans">{errors.moveInDate}</span>}
                </div>

                {/* Contract Length option */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Target Contract Length</label>
                  <select
                    value={form.contractLength}
                    onChange={(e) => handleChange('contractLength', e.target.value)}
                    className="border border-slate-200 text-[#0D1B2E] font-medium text-xs py-3 px-3.5 rounded-lg bg-teal-50/5 focus:bg-white outline-none focus:border-navy transition-all cursor-pointer"
                  >
                    <option value="1-4weeks">Flexible Short (1-4 Weeks)</option>
                    <option value="1-3months">Mild Lease (1-3 Months)</option>
                    <option value="3-6months">Academic Lease (3-6 Months)</option>
                    <option value="6-12months">Standard Lease (6-12 Months)</option>
                  </select>
                </div>

              </div>

              {/* Message Details */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Special Requests or Message (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Tell us about roommates, dietary choices, or disabled accessibility help..."
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  className="border border-slate-200 text-[#0D1B2E] font-medium text-xs py-2.8 px-3.5 rounded-lg bg-teal-50/5 focus:bg-white outline-none focus:border-navy transition-all"
                />
              </div>

              {/* Submit panel click */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-navy hover:bg-navy-mid text-white text-xs font-semibold rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95 duration-100 disabled:opacity-50 cursor-pointer"
                  id="submit-enquiry-form-btn"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Submit Stay Enquiry</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
