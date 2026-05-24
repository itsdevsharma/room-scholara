import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Send, 
  X, 
  Phone, 
  GraduationCap 
} from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import WhyChoose from './components/WhyChoose';
import Properties from './components/Properties';
import Footer from './components/Footer';

// Modals
import HowItWorksModal from './components/HowItWorksModal';
import EnquiryModal from './components/EnquiryModal';
import PropertyDetailModal from './components/PropertyDetailModal';

// Data & Types
import { PROPERTIES, FAQS } from './data';
import { Property, SearchFilter } from './types';

export default function App() {
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [propertiesLoading, setPropertiesLoading] = useState(true);
  const [propertiesError, setPropertiesError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState('home');
  const [filters, setFilters] = useState<SearchFilter>({
    location: 'all',
    checkIn: '',
    checkOut: '',
    duration: 'any',
    budget: 'any',
  });

  // Modal open states
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // FAQ Accordion expanded state
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  // Advisor Float Helper Chat Simulated State
  const [advisorChatOpen, setAdvisorChatOpen] = useState(false);
  const [advisorMessages, setAdvisorMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string }>>([
    { sender: 'ai', text: 'Hi there! 👋 I am Sarah, your Room Scholars accommodation advisor. Looking for a premium stay near your university?' }
  ]);
  const [userChatInput, setUserChatInput] = useState('');

  // Refs for smooth navigation scrollings
  const propertiesRef = useRef<HTMLDivElement>(null);
  const whyUsRef = useRef<HTMLDivElement>(null);
  const faqsRef = useRef<HTMLDivElement>(null);

  // Filter properties base on current Search Bar criteria
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // 1. Filter Location
      if (filters.location !== 'all' && prop.locationCode !== filters.location) {
        return false;
      }

      // 2. Filter Budget (pricePerWeek)
      if (filters.budget !== 'any') {
        const p = prop.pricePerWeek;
        if (filters.budget === 'under150' && p >= 150) return false;
        if (filters.budget === '150-250' && (p < 150 || p > 250)) return false;
        if (filters.budget === '250-400' && (p < 250 || p > 400)) return false;
        if (filters.budget === '400plus' && p < 400) return false;
      }

      return true;
    });
  }, [filters, properties]);

  useEffect(() => {
    const loadProperties = async () => {
      try {
        setPropertiesLoading(true);
        setPropertiesError(null);
        const response = await fetch('/api/properties');
        if (!response.ok) {
          throw new Error(`Failed to fetch properties (${response.status})`);
        }
        const payload = await response.json();
        if (Array.isArray(payload?.data)) {
          setProperties(payload.data as Property[]);
        } else {
          throw new Error('Invalid properties response');
        }
      } catch (error) {
        setPropertiesError(error instanceof Error ? error.message : 'Unable to load properties');
      } finally {
        setPropertiesLoading(false);
      }
    };

    loadProperties();
  }, []);

  const handleSearchFiltersChange = (newFilters: SearchFilter) => {
    setFilters(newFilters);
    // If we filtered from home page, automatically scroll down to properties area!
    if (propertiesRef.current) {
      propertiesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    setActiveTab(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId === 'properties' && propertiesRef.current) {
      propertiesRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'why-us' && whyUsRef.current) {
      whyUsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'faqs' && faqsRef.current) {
      faqsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePropertySelect = (property: Property) => {
    setSelectedProperty(property);
    setDetailOpen(true);
  };

  const handleInstantEnquiryFromModal = (property: Property) => {
    setSelectedProperty(property);
    setDetailOpen(false);
    setEnquiryOpen(true);
  };

  const handleResetFilters = () => {
    setFilters({
      location: 'all',
      checkIn: '',
      checkOut: '',
      duration: 'any',
      budget: 'any',
    });
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userChatInput.trim()) return;

    const userMsg = userChatInput;
    setAdvisorMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setUserChatInput('');

    // Simulated responsive student advisor response logic
    setTimeout(() => {
      let reply = "That sounds fantastic! London has amazing student hubs. Let's get you set up. Submit a consultation stay enquiry using the 'Enquire Now' button so we can hold a custom list of rooms for you!";
      if (userMsg.toLowerCase().includes('camden')) {
        reply = "Camden is incredible! Extremely popular for its markets and quick access to UCL and are available now. I recommend submitting an enquiry to hold Camden Student Suites before rooms sell out.";
      } else if (userMsg.toLowerCase().includes('budget') || userMsg.toLowerCase().includes('cheap') || userMsg.toLowerCase().includes('price')) {
         reply = "Our 'Best Value' rooms starts from only &pound;145/wk in Greenwich and Shoreditch, and all utility bills are 100% included. Which of these sounds better?";
      } else if (userMsg.toLowerCase().includes('kensington')) {
        reply = "South Kensington contains our premium luxury studios, perfect for Imperial College students. They feature private gyms and movie theatres. Would you like to check the Kensington Luxury Rooms?";
      }

      setAdvisorMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 850);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative flex flex-col font-sans antialiased text-navy">
      
      {/* Promo banner alerting users about booking deadlines */}
      <div className="bg-gold text-navy text-center py-2 px-4 text-xs font-semibold tracking-wide flex items-center justify-center gap-1.5 z-45 shrink-0" id="notification-banner">
        <Sparkles className="w-3.5 h-3.5 text-navy/80 animate-spin" />
        <span>Early Bird Academic Year 2026/27 Stays Open: Secure rent rates instantly with fully-included bills!</span>
      </div>

      {/* Header component */}
      <Header 
        onEnquireClick={() => {
          setSelectedProperty(null);
          setEnquiryOpen(true);
        }} 
        onNavigate={handleNavigateSection}
        activeTab={activeTab}
      />

      <main className="flex-grow">
        
        {/* Core Hero Frame with Skyline illustration vector */}
        <Hero 
          onExploreClick={() => {
            if (propertiesRef.current) {
              propertiesRef.current.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          onHowItWorksClick={() => setHowItWorksOpen(true)}
        />

        {/* Dynamic Booking inputs search container */}
        <SearchBar onSearch={handleSearchFiltersChange} />

        {/* Properties Listings module with reactive filtering */}
        <div ref={propertiesRef} className="scroll-mt-20">
          {propertiesError && (
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                Could not load live properties from backend ({propertiesError}). Showing local fallback data.
              </p>
            </div>
          )}
          {propertiesLoading && (
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
              <p className="text-xs text-slate-500">Loading properties...</p>
            </div>
          )}
          <Properties 
            properties={filteredProperties}
            onPropertySelect={handlePropertySelect}
            onResetFilters={handleResetFilters}
          />
        </div>

        {/* Features highlights container */}
        <div ref={whyUsRef} className="scroll-mt-20">
          <WhyChoose />
        </div>

        {/* Expandable FAQs accordion */}
        <section ref={faqsRef} className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-150 scroll-mt-20" id="faq-section">
          <div className="mx-auto max-w-3xl">
            
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl text-navy">Frequently Asked Questions</h2>
              <div className="w-12 h-[2px] bg-gold rounded-full mx-auto mt-3" />
            </div>

            <div className="space-y-4" id="faq-accordion-group">
              {FAQS.map((faq, idx) => {
                const isOpen = expandedFaqIndex === idx;
                return (
                  <div 
                    key={idx}
                    className="border border-slate-100 rounded-xl overflow-hidden transition-all bg-slate-50/50 hover:bg-slate-50"
                  >
                    <button
                      onClick={() => setExpandedFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left py-4.5 px-6 flex items-center justify-between font-serif text-sm font-bold text-navy hover:text-gold-dark transition-all focus:outline-none"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                    </button>
                    
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-xs text-slate-500 leading-relaxed font-sans border-t border-slate-100/50 animate-fade-in">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* Closing conversion CTA matching mockup layout */}
        <section className="bg-navy py-16 px-4 text-center relative overflow-hidden" id="bottom-cta-section">
          <div className="relative z-10 max-w-xl mx-auto space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-white">Ready to Find Your Perfect Stay?</h2>
            <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
              Join thousands of undergraduate and postgraduate students who booked their ideal, secure London student stay through Room Scholars.
            </p>
            <div className="flex justify-center gap-3.5 flex-wrap pt-2">
              <button
                onClick={() => {
                  if (propertiesRef.current) {
                    propertiesRef.current.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-6 py-3 bg-gold hover:bg-gold-dark text-navy font-bold rounded-lg text-xs transition-colors shadow-sm cursor-pointer"
              >
                Browse All Properties
              </button>
              <button
                onClick={() => setAdvisorChatOpen(true)}
                className="px-6 py-3 bg-transparent border border-white/30 hover:border-white/75 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer"
              >
                Talk to an Advisor
              </button>
            </div>
          </div>
          {/* Subtle art shadow circles under CTA */}
          <div className="absolute inset-0 bg-radial-gradient from-navy-mid/60 via-transparent to-transparent pointer-events-none" />
        </section>

      </main>

      {/* Styled Footer copyright block */}
      <Footer />

      {/* OVERLAY MODALS */}

      {/* Tutorial How It Works walkthrough modal */}
      <HowItWorksModal 
        isOpen={howItWorksOpen}
        onClose={() => setHowItWorksOpen(false)}
        onEnquireClick={() => {
          setSelectedProperty(null);
          setEnquiryOpen(true);
        }}
      />

      {/* Selected Property Details Modal card */}
      <PropertyDetailModal 
        property={selectedProperty}
        isOpen={detailOpen}
        onClose={() => {
          setDetailOpen(false);
          setSelectedProperty(null);
        }}
        onInstantEnquiry={handleInstantEnquiryFromModal}
      />

      {/* Complete Interactive Stay Enquiry Registration Form */}
      <EnquiryModal 
        isOpen={enquiryOpen}
        onClose={() => {
          setEnquiryOpen(false);
          setSelectedProperty(null);
        }}
        preselectedProperty={selectedProperty || undefined}
      />

      {/* FIXED ADVISOR CHAT ASSISTANT WIDGET (Sarrah) */}
      <div className="fixed bottom-6 right-6 z-40 font-sans" id="advisor-assistant-widget">
        
        {/* Chat button when closed */}
        {!advisorChatOpen ? (
          <button
            onClick={() => setAdvisorChatOpen(true)}
            className="w-14 h-14 bg-navy hover:bg-navy-mid text-gold hover:text-white rounded-full flex items-center justify-center shadow-2xl relative transition-transform hover:scale-105 active:scale-95 duration-150 focus:outline-none cursor-pointer border border-white/10"
            title="Talk to an Advisor"
          >
            <MessageSquare className="w-6 h-6 shrink-0" />
            <span className="absolute top-0.5 right-0.5 w-3 h-3 bg-emerald-500 border-2 border-navy rounded-full" />
          </button>
        ) : (
          /* Opened Mini Advisor Chat block */
          <div className="bg-white rounded-2xl w-80 sm:w-85 shadow-2xl border border-slate-100/80 overflow-hidden flex flex-col h-100 max-h-[80vh] animate-fade-in">
            
            {/* Advisor Chat header */}
            <div className="bg-navy p-4 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center font-serif text-sm font-bold text-gold">
                    S
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-navy rounded-full" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-sans">Sarah &ndash; Room Scholars</h4>
                  <p className="text-[10px] text-emerald-400 mt-0.5 font-sans">Online Advisor</p>
                </div>
              </div>
              <button 
                onClick={() => setAdvisorChatOpen(false)}
                className="text-white/60 hover:text-white focus:outline-none"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Chat Messages Workspace */}
            <div className="flex-grow p-4 overflow-y-auto space-y-3 bg-slate-50/50">
              {advisorMessages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                >
                  <p className={`text-xs max-w-[85%] py-2.5 px-3.5 rounded-xl leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-navy text-white rounded-tr-none' 
                      : 'bg-white text-navy shadow-xs rounded-tl-none border border-slate-100'
                  }`}>
                    {msg.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Simulated Chat input */}
            <form onSubmit={handleSendChatMessage} className="p-3 border-t border-slate-100 bg-white flex items-center gap-2 shrink-0">
              <input
                type="text"
                placeholder="Ask about Camden, Kensington, pricing..."
                value={userChatInput}
                onChange={(e) => setUserChatInput(e.target.value)}
                className="flex-grow border border-slate-200 focus:border-navy outline-none rounded-lg text-xs py-2 px-3 focus:bg-slate-50/40"
              />
              <button 
                type="submit"
                className="p-2 bg-navy hover:bg-navy-mid text-gold hover:text-white rounded-lg transition-colors focus:outline-none"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>
        )}

      </div>

    </div>
  );
}
