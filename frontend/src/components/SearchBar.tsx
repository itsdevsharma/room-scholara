import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock, DollarSign } from 'lucide-react';
import { LOCATIONS, DURATIONS, BUDGETS } from '../data';
import { SearchFilter } from '../types';

interface SearchBarProps {
  onSearch: (filters: SearchFilter) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [filters, setFilters] = useState<SearchFilter>({
    location: 'all',
    checkIn: '',
    checkOut: '',
    duration: 'any',
    budget: 'any',
  });

  const handleChange = (field: keyof SearchFilter, value: string) => {
    const updatedFilters = { ...filters, [field]: value };
    setFilters(updatedFilters);
    // Dynamic filtering while typing/selecting for snappy user response!
    onSearch(updatedFilters);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  return (
    <div className="relative z-25 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
      <form 
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-xl border border-slate-100 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 items-end animate-fade-in"
        id="search-homes-form"
      >
        
        {/* Location Dropdown */}
        <div className="flex flex-col gap-2 relative">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 matches-label">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            Location
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 hover:border-slate-350 text-navy font-medium text-sm py-3 px-4 rounded-lg outline-none focus:border-navy focus:bg-white transition-all appearance-none cursor-pointer"
            id="search-location"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.value} value={loc.value}>
                {loc.label}
              </option>
            ))}
          </select>
        </div>

        {/* Check-In */}
        <div className="flex flex-col gap-2 relative">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 matches-label">
            <Calendar className="w-3.5 h-3.5 text-gold" />
            Check-In
          </label>
          <input
            type="date"
            value={filters.checkIn}
            min="2026-05-24" // current date according to system metadata
            onChange={(e) => handleChange('checkIn', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 hover:border-slate-350 text-navy font-medium text-sm py-2.8 px-4 rounded-lg outline-none focus:border-navy focus:bg-white transition-all cursor-pointer"
            id="search-check-in"
          />
        </div>

        {/* Check-Out */}
        <div className="flex flex-col gap-2 relative">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 matches-label">
            <Calendar className="w-3.5 h-3.5 text-gold" />
            Check-Out
          </label>
          <input
            type="date"
            value={filters.checkOut}
            min={filters.checkIn || "2026-05-25"}
            onChange={(e) => handleChange('checkOut', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 hover:border-slate-350 text-navy font-medium text-sm py-2.8 px-4 rounded-lg outline-none focus:border-navy focus:bg-white transition-all cursor-pointer"
            id="search-check-out"
          />
        </div>

        {/* Stay Duration */}
        <div className="flex flex-col gap-2 relative">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 matches-label">
            <Clock className="w-3.5 h-3.5 text-gold" />
            Stay Duration
          </label>
          <select
            value={filters.duration}
            onChange={(e) => handleChange('duration', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 hover:border-slate-350 text-navy font-medium text-sm py-3 px-4 rounded-lg outline-none focus:border-navy focus:bg-white transition-all appearance-none cursor-pointer"
            id="search-duration"
          >
            {DURATIONS.map((dur) => (
              <option key={dur.value} value={dur.value}>
                {dur.label}
              </option>
            ))}
          </select>
        </div>

        {/* Budget */}
        <div className="flex flex-col gap-2 relative">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 matches-label">
            <DollarSign className="w-3.5 h-3.5 text-gold" />
            Budget (Per Week)
          </label>
          <select
            value={filters.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 hover:border-slate-350 text-navy font-medium text-sm py-3 px-4 rounded-lg outline-none focus:border-navy focus:bg-white transition-all appearance-none cursor-pointer"
            id="search-budget"
          >
            {BUDGETS.map((bud) => (
              <option key={bud.value} value={bud.value}>
                {bud.label}
              </option>
            ))}
          </select>
        </div>

        {/* Search Submit Button */}
        <div className="lg:col-span-5 flex justify-end mt-2 md:mt-0">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gold hover:bg-gold-dark text-navy font-semibold rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer font-sans"
            id="search-submit-btn"
          >
            <Search className="w-4 h-4 text-navy stroke-[2.5]" />
            Search Properties
          </button>
        </div>

      </form>
    </div>
  );
}
