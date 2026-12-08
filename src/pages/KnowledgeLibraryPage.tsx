import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Filter, 
  Clock, 
  BookOpen, 
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { CategoryType, ClaimType } from '../types';
import { searchKnowledge } from '../services/searchService';
import { db } from '../services/db';

interface KnowledgeLibraryPageProps {
  initialSearchQuery?: string;
  onNavigate: (tab: string, entryId?: string) => void;
}

const CATEGORIES: (CategoryType | 'All')[] = [
  'All',
  'Fundamental Concepts',
  'Daily Lifestyle and Dinacharya',
  'Seasonal Practices and Ritucharya',
  'Diet and Ahara',
  'Classical Ayurvedic Texts',
  'Medicinal Plants',
  'Traditional Therapies',
  'IKS and Cultural Context'
];

export const KnowledgeLibraryPage: React.FC<KnowledgeLibraryPageProps> = ({ 
  initialSearchQuery = '', 
  onNavigate 
}) => {
  const [query, setQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'All'>('All');
  const [selectedClaimType, setSelectedClaimType] = useState<ClaimType | 'All'>('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'title' | 'readingTime'>('relevance');

  const allEntries = db.getKnowledgeEntries();

  const searchResults = useMemo(() => {
    const raw = searchKnowledge(query, {
      category: selectedCategory,
      claimType: selectedClaimType,
      verifiedOnly
    });

    // Apply sorting
    if (sortBy === 'title') {
      return [...raw].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'readingTime') {
      return [...raw].sort((a, b) => {
        const entryA = allEntries.find(e => e.id === a.id);
        const entryB = allEntries.find(e => e.id === b.id);
        return (entryA?.readingTimeMinutes || 0) - (entryB?.readingTimeMinutes || 0);
      });
    }

    return raw;
  }, [query, selectedCategory, selectedClaimType, verifiedOnly, sortBy, allEntries]);

  const handleResetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedClaimType('All');
    setVerifiedOnly(false);
    setSortBy('relevance');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-150">
      
      {/* Page Title & Search Bar */}
      <div className="space-y-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#996515]">
            Shastra Kosha · Curated Knowledge Repository
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#163826] mt-1">
            Knowledge Library
          </h1>
          <p className="text-xs sm:text-sm text-[#665B47] mt-1">
            Search, filter, and inspect verified Ayurvedic concepts, classical methodologies, and botanical indices.
          </p>
        </div>

        {/* Search Input */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-[#7A7160] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, concept term (e.g. Ama, Virya), or classical text..."
              className="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl border border-[#D9CDAE] bg-white text-[#26221D] placeholder-[#8F816A] focus:outline-hidden focus:ring-1 focus:ring-[#163826] shadow-2xs"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8A7C64] hover:text-[#26221D]"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs py-2.5 px-3 rounded-xl border border-[#D9CDAE] bg-white text-[#30281C] focus:outline-hidden"
            >
              <option value="relevance">Sort: Highest Relevance</option>
              <option value="title">Sort: Alphabetical (A-Z)</option>
              <option value="readingTime">Sort: Reading Time (Short to Long)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills & Filters */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#70644E]">
          <span className="font-semibold flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-[#163826]" />
            <span>Filter by IKS Category:</span>
          </span>
          {(selectedCategory !== 'All' || selectedClaimType !== 'All' || verifiedOnly || query) && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-[#8C461F] hover:underline font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset all filters</span>
            </button>
          )}
        </div>

        {/* Category Tab Segmented Control */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-[#F0E8D7] rounded-xl border border-[#E0D4BB]">
          {CATEGORIES.map(cat => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#163826] text-[#FAF7F0] shadow-xs'
                    : 'text-[#4F4432] hover:bg-[#E5DAC1] hover:text-[#163826]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Secondary Filter row */}
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#5C503D]">
          <div className="flex items-center gap-1.5">
            <span>Claim Classification:</span>
            <select
              value={selectedClaimType}
              onChange={(e) => setSelectedClaimType(e.target.value as any)}
              className="py-1 px-2 rounded-lg border border-[#D9CDAE] bg-white text-xs text-[#2A2317] focus:outline-hidden"
            >
              <option value="All">All Claim Types</option>
              <option value="Traditional textual description">Traditional textual description</option>
              <option value="Modern research summary">Modern research summary</option>
              <option value="Educational interpretation">Educational interpretation</option>
            </select>
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="rounded text-[#163826] focus:ring-[#163826]"
            />
            <span className="font-semibold text-[#163826]">Show only Source Verified entries</span>
          </label>
        </div>
      </div>

      {/* Results Count & Status */}
      <div className="flex items-center justify-between text-xs text-[#7A6F5A] border-b border-[#E6DCBA] pb-2">
        <span>
          Showing <strong>{searchResults.length}</strong> matching learning records
        </span>
        {query && (
          <span>
            Keyword matched: "<em>{query}</em>"
          </span>
        )}
      </div>

      {/* Results Grid */}
      {searchResults.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6DCBA] p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#FAF0E4] text-[#A65B24] flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-[#163826]">
              No Matching Knowledge Records Found
            </h3>
            <p className="text-xs text-[#7A6F5A] max-w-md mx-auto mt-1">
              We couldn't find records matching "{query || selectedCategory}". Try adjusting your query or resetting filters.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-[#163826] text-[#FAF7F0] text-xs font-semibold hover:bg-[#204F36] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {searchResults.map(result => {
            const fullEntry = allEntries.find(e => e.id === result.id);
            const isPlant = result.type === 'plant';

            return (
              <div
                key={result.id}
                onClick={() => {
                  if (isPlant && result.plantId) {
                    onNavigate('plantDetail', result.plantId);
                  } else {
                    onNavigate('detail', result.id);
                  }
                }}
                className="group bg-white rounded-2xl p-5 border border-[#E6DCBA] hover:border-[#163826] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-3">
                  
                  {/* Clean unboxed metadata header */}
                  <div className="flex items-center justify-between text-xs text-[#706450]">
                    <span className="font-semibold text-[#8C6D1F]">
                      {result.category}
                    </span>
                    <span className="flex items-center gap-1 text-[#25613D]">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{result.reviewStatus}</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-base font-bold text-[#163826] group-hover:text-[#255E3D] transition-colors">
                    {result.title}
                  </h3>

                  <p className="text-xs text-[#594E3D] line-clamp-3 leading-relaxed">
                    {result.summary}
                  </p>

                  {/* Matched Fields Highlight (if searching) */}
                  {query && result.matchedFields.length > 0 && (
                    <div className="text-[10px] text-[#8C6D1F] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Matched in: {result.matchedFields.join(', ')}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-[#F2EADB] space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#7A6F5B]">
                    <span>{result.claimType}</span>
                    {fullEntry && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{fullEntry.readingTimeMinutes} min read</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-[#163826] pt-1">
                    <span>{isPlant ? 'Inspect Plant Monograph' : 'Open Shastra Study'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
