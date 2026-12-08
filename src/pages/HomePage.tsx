import React, { useState } from 'react';
import { 
  Search, 
  BookOpen, 
  Leaf, 
  Sparkles, 
  HelpCircle, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink,
  BookMarked
} from 'lucide-react';
import { db } from '../services/db';
import { SafetyNotice } from '../components/SafetyNotice';

interface HomePageProps {
  onNavigate: (tab: string, entryId?: string) => void;
  onSearchSubmit: (query: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSearchSubmit }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const entries = db.getKnowledgeEntries();
  const plants = db.getPlantRecords();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit(searchQuery.trim());
    }
  };

  const featuredEntries = entries.slice(0, 4);

  return (
    <div className="space-y-12 sm:space-y-16 animate-in fade-in duration-150">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#FAF4E6] via-[#F5EDDA] to-[#ECE1C8] border border-[#DFCFA8] p-6 sm:p-10 lg:p-14 shadow-xs">
        {/* Decorative Background Botanical SVG watermark */}
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-12 translate-y-12">
          <svg width="400" height="400" viewBox="0 0 100 100" fill="#163826">
            <path d="M50 0 C60 30 90 40 100 50 C70 60 60 90 50 100 C40 70 10 60 0 50 C30 40 40 10 50 0 Z" />
          </svg>
        </div>

        <div className="max-w-3xl space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#163826]/10 border border-[#163826]/20 text-[#163826] text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
            <span>Indian Knowledge Systems (IKS) Educational Portal</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-5xl font-bold tracking-tight text-[#163826] leading-[1.15]">
            Discover India’s Authentic Ayurvedic Heritage
          </h1>

          <p className="text-base sm:text-lg text-[#554A37] leading-relaxed font-normal">
            An academic digital bridge organizing traditional Sanskrit medical treatises with verifiable classical citations, botanical monographs, and structured interactive learning.
          </p>

          {/* Working Search Bar */}
          <form onSubmit={handleSearch} className="pt-2">
            <div className="flex flex-col sm:flex-row items-stretch gap-2.5 p-2 bg-white rounded-2xl border border-[#D5C6A0] shadow-md">
              <div className="flex-1 flex items-center gap-3 px-3">
                <Search className="w-5 h-5 text-[#8A7959] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search concepts, plants, texts, or terms (e.g., Tridosha, Haridra, Dinacharya)..."
                  className="w-full text-sm py-2 text-[#26221D] placeholder-[#948772] bg-transparent focus:outline-hidden"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#163826] text-[#FAF7F0] font-semibold text-sm hover:bg-[#204E35] transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span>Search Repository</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            {/* Quick Topic Chips */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-[#73654D]">
              <span className="font-semibold text-[#4F4432]">Quick Explore:</span>
              {[
                'Tridosha Siddhanta', 
                'Dinacharya', 
                'Haridra (Turmeric)', 
                'Panchakarma', 
                'Ahara Vidhi', 
                'Tulsi'
              ].map(topic => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => onSearchSubmit(topic)}
                  className="px-2.5 py-1 rounded-md bg-[#EDE4CE] hover:bg-[#E2D5B8] text-[#3D3321] transition-colors cursor-pointer"
                >
                  {topic}
                </button>
              ))}
            </div>
          </form>

        </div>
      </section>

      {/* Educational Safety Notice */}
      <SafetyNotice />

      {/* Four Main Module Cards (A1 Requirement) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E6DCBA] pb-3">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#163826]">
              Core Learning Modules
            </h2>
            <p className="text-xs text-[#6B6255]">
              Structured pathways for self-paced Indian Knowledge System study
            </p>
          </div>
          <span className="text-xs font-semibold text-[#8C6D1F]">
            4 Functional Modules Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Module 1: Knowledge Library */}
          <div 
            onClick={() => onNavigate('library')}
            className="group bg-white rounded-2xl p-6 border border-[#E6DCBA] hover:border-[#163826] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#EAF2EC] text-[#163826] flex items-center justify-center group-hover:bg-[#163826] group-hover:text-[#D4AF37] transition-colors">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#163826] group-hover:text-[#255E3D] transition-colors">
                  Knowledge Library
                </h3>
                <p className="text-xs text-[#706450] mt-1.5 leading-relaxed">
                  Explore curated records across fundamental principles, Dinacharya, Ritucharya, diet, and classical texts.
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-[#F2EADB] flex items-center justify-between text-xs font-semibold text-[#163826]">
              <span>{entries.length} Structured Records</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 2: Medicinal Plants */}
          <div 
            onClick={() => onNavigate('plants')}
            className="group bg-white rounded-2xl p-6 border border-[#E6DCBA] hover:border-[#163826] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#F4EFE0] text-[#735A18] flex items-center justify-center group-hover:bg-[#163826] group-hover:text-[#D4AF37] transition-colors">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#163826] group-hover:text-[#255E3D] transition-colors">
                  Medicinal Plants
                </h3>
                <p className="text-xs text-[#706450] mt-1.5 leading-relaxed">
                  Botanical monographs with Rasa Panchaka pharmacology, plant family taxonomy, and pharmacopoeial citations.
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-[#F2EADB] flex items-center justify-between text-xs font-semibold text-[#163826]">
              <span>{plants.length} Verified Flora</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 3: Educational AI Assistant */}
          <div 
            onClick={() => onNavigate('assistant')}
            className="group bg-white rounded-2xl p-6 border border-[#E6DCBA] hover:border-[#163826] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#E8EFF7] text-[#1D4A75] flex items-center justify-center group-hover:bg-[#163826] group-hover:text-[#D4AF37] transition-colors">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#163826] group-hover:text-[#255E3D] transition-colors">
                  Learning Assistant
                </h3>
                <p className="text-xs text-[#706450] mt-1.5 leading-relaxed">
                  Retrieval-grounded interactive question answering strictly linked to verified texts with medical guardrails.
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-[#F2EADB] flex items-center justify-between text-xs font-semibold text-[#163826]">
              <span>Grounded Retrieval</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 4: Interactive IKS Quiz */}
          <div 
            onClick={() => onNavigate('quiz')}
            className="group bg-white rounded-2xl p-6 border border-[#E6DCBA] hover:border-[#163826] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FAF0E4] text-[#8C461F] flex items-center justify-center group-hover:bg-[#163826] group-hover:text-[#D4AF37] transition-colors">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#163826] group-hover:text-[#255E3D] transition-colors">
                  Interactive IKS Quiz
                </h3>
                <p className="text-xs text-[#706450] mt-1.5 leading-relaxed">
                  Topic-based formative assessments with instant score calculations, verified explanations, and source links.
                </p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-[#F2EADB] flex items-center justify-between text-xs font-semibold text-[#163826]">
              <span>Formative Testing</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </section>

      {/* Featured Knowledge Cards */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#E6DCBA] pb-3">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#163826]">
              Featured Knowledge Records
            </h2>
            <p className="text-xs text-[#6B6255]">
              Curated classical concepts with bibliographic source references
            </p>
          </div>
          <button
            onClick={() => onNavigate('library')}
            className="text-xs font-bold text-[#163826] hover:text-[#296841] flex items-center gap-1 cursor-pointer"
          >
            <span>View All ({entries.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredEntries.map(entry => (
            <div
              key={entry.id}
              onClick={() => onNavigate('detail', entry.id)}
              className="bg-white rounded-2xl p-6 border border-[#E6DCBA] hover:border-[#163826] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#6B6255]">
                  <span className="font-semibold text-[#8C6D1F]">{entry.category}</span>
                  <span className="flex items-center gap-1 text-[#25613D]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{entry.reviewStatus}</span>
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[#163826]">
                  {entry.title}
                </h3>

                <p className="text-xs text-[#5C513E] line-clamp-3 leading-relaxed">
                  {entry.summary}
                </p>

                {entry.classicalReference && (
                  <div className="p-2.5 rounded-lg bg-[#FAF6EC] border border-[#EFE5CC] text-[11px] font-serif text-[#635338] italic">
                    {entry.classicalReference}
                  </div>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-[#F2EADB] flex items-center justify-between text-xs text-[#6B6255]">
                <span className="text-[11px]">{entry.claimType}</span>
                <span className="font-semibold text-[#163826] flex items-center gap-1">
                  <span>Read Shastra Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How the platform supports IKS Learning (NEP 2020) */}
      <section className="bg-[#FAF4E6] rounded-2xl p-6 sm:p-8 border border-[#DFD1AA] space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#163826] rounded-xl text-[#D4AF37]">
            <BookMarked className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-[#163826]">
              IKS Pedagogical Philosophy & NEP 2020 Integration
            </h3>
            <p className="text-xs text-[#6B6255]">
              Connecting traditional Pramana Vijnana with modern computational rigor
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-white p-4 rounded-xl border border-[#E6DCBA] space-y-1.5">
            <h4 className="text-xs font-bold text-[#163826] uppercase tracking-wide">
              1. Authentic Textual Lineage
            </h4>
            <p className="text-xs text-[#544A3A] leading-relaxed">
              Every concept is mapped to the <em>Brihat Trayi</em> (Charaka, Sushruta, Vagbhata) or official Government of India pharmacopoeias (API), preserving academic integrity.
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-[#E6DCBA] space-y-1.5">
            <h4 className="text-xs font-bold text-[#163826] uppercase tracking-wide">
              2. Epistemic Transparency
            </h4>
            <p className="text-xs text-[#544A3A] leading-relaxed">
              We strictly distinguish ancient experiential treatises from contemporary randomized clinical trials, ensuring students do not conflate historical claims with modern laboratory proofs.
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-[#E6DCBA] space-y-1.5">
            <h4 className="text-xs font-bold text-[#163826] uppercase tracking-wide">
              3. Interactive Formative Practice
            </h4>
            <p className="text-xs text-[#544A3A] leading-relaxed">
              Active retrieval practice through source-linked quizzes and contextual question answering deepens comprehension for engineering and interdisciplinary scholars.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
