import React, { useState } from 'react';
import { 
  Leaf, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Filter, 
  Sparkles, 
  ShieldAlert 
} from 'lucide-react';
import { db } from '../services/db';
import { SafetyNotice } from '../components/SafetyNotice';

interface MedicinalPlantsPageProps {
  onNavigate: (tab: string, entryId?: string) => void;
}

export const MedicinalPlantsPage: React.FC<MedicinalPlantsPageProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const plants = db.getPlantRecords();

  const families = ['All', ...Array.from(new Set(plants.map(p => p.family)))];

  const filteredPlants = plants.filter(plant => {
    if (selectedFamily !== 'All' && plant.family !== selectedFamily) {
      return false;
    }
    if (!query.trim()) return true;

    const q = query.toLowerCase();
    return (
      plant.commonName.toLowerCase().includes(q) ||
      plant.sanskritName.toLowerCase().includes(q) ||
      plant.botanicalName.toLowerCase().includes(q) ||
      plant.traditionalContext.toLowerCase().includes(q) ||
      plant.rasa.join(' ').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-150">
      
      {/* Page Title & Intro */}
      <div className="space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#996515]">
          Dravyaguna Vijnana · Botanical Monographs
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#163826]">
          Medicinal Plants of India
        </h1>
        <p className="text-xs sm:text-sm text-[#665B47] max-w-3xl leading-relaxed">
          Structured botanical monographs documenting Ayurvedic energetics (Rasa Panchaka), plant family classifications, classical shloka citations, and modern pharmacopoeial standards.
        </p>
      </div>

      {/* Safety Notice */}
      <SafetyNotice compact />

      {/* Search and Family Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-[#7A7160] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plant by English name, Sanskrit name, botanical name, or taste..."
            className="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl border border-[#D9CDAE] bg-white text-[#26221D] placeholder-[#8F816A] focus:outline-hidden focus:ring-1 focus:ring-[#163826] shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedFamily}
            onChange={(e) => setSelectedFamily(e.target.value)}
            className="text-xs py-2.5 px-3 rounded-xl border border-[#D9CDAE] bg-white text-[#30281C] focus:outline-hidden"
          >
            {families.map(fam => (
              <option key={fam} value={fam}>
                {fam === 'All' ? 'All Botanical Families' : `Family: ${fam}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Plants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlants.map(plant => (
          <div
            key={plant.id}
            onClick={() => onNavigate('plantDetail', plant.id)}
            className="group bg-white rounded-2xl p-6 border border-[#E6DCBA] hover:border-[#163826] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              
              {/* Botanical badge header */}
              <div className="flex items-center justify-between text-xs text-[#6B5F4A]">
                <span className="font-semibold text-[#8C6D1F]">{plant.family}</span>
                <span className="flex items-center gap-1 text-[#25613D]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{plant.reviewStatus}</span>
                </span>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl font-bold text-[#163826] group-hover:text-[#255E3D] transition-colors">
                    {plant.sanskritName}
                  </h3>
                  <span className="font-serif text-sm text-[#8C6D1F]">
                    {plant.sanskritScript}
                  </span>
                </div>
                <div className="text-xs text-[#524939] font-medium">
                  {plant.commonName}
                </div>
                <div className="text-xs italic text-[#70644E] font-serif mt-0.5">
                  {plant.botanicalName}
                </div>
              </div>

              {/* Rasa Panchaka Summary Strip */}
              <div className="p-3 rounded-xl bg-[#FAF7F0] border border-[#EAE0CA] space-y-1.5 text-xs text-[#4A4030]">
                <div className="flex justify-between">
                  <span className="font-semibold text-[#6E5B37]">Virya (Potency):</span>
                  <span className="font-medium text-[#163826]">{plant.virya}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-[#6E5B37]">Vipaka:</span>
                  <span className="font-medium text-[#163826]">{plant.vipaka}</span>
                </div>
                <div className="text-[11px] text-[#736652] pt-1 border-t border-[#E8DEC7]">
                  <strong>Action:</strong> {plant.doshaKarma}
                </div>
              </div>

              <p className="text-xs text-[#5C503D] line-clamp-3 leading-relaxed">
                {plant.traditionalContext}
              </p>

            </div>

            <div className="pt-4 mt-4 border-t border-[#F2EADB] flex items-center justify-between text-xs font-semibold text-[#163826]">
              <span>View Full Monograph</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
