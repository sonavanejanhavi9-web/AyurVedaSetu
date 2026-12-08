import React from 'react';
import { Leaf, BookOpen, ShieldCheck, HeartHandshake, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenFeedback: () => void;
  onOpenVivaModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenFeedback, onOpenVivaModal }) => {
  return (
    <footer className="bg-[#142E20] text-[#E0D8C3] border-t border-[#2C4A36] pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand & Mandate */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#244E37] flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/30">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-serif text-lg font-bold text-[#F3EEDD]">
                AyurVedaSetu
              </span>
            </div>
            <p className="text-xs text-[#B8AE96] leading-relaxed">
              An Indian Knowledge Systems (IKS) academic initiative bridging traditional Sanskrit Ayurvedic treatises with source-grounded digital pedagogical structures.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
              <ShieldCheck className="w-4 h-4" />
              <span>NEP 2020 IKS Compliant Platform</span>
            </div>
          </div>

          {/* Quick Access */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Curated Modules
            </h4>
            <ul className="space-y-2 text-xs text-[#C9BFAB]">
              <li>
                <button onClick={() => onNavigate('library')} className="hover:text-white transition-colors cursor-pointer">
                  Knowledge Library (Shastra Kosha)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('plants')} className="hover:text-white transition-colors cursor-pointer">
                  Medicinal Plants (Dravyaguna)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('assistant')} className="hover:text-white transition-colors cursor-pointer">
                  Educational AI Assistant
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quiz')} className="hover:text-white transition-colors cursor-pointer">
                  Interactive IKS Quiz
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('analytics')} className="hover:text-white transition-colors cursor-pointer">
                  Learning Analytics & Records
                </button>
              </li>
            </ul>
          </div>

          {/* Authoritative Sources */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Authoritative Citations
            </h4>
            <ul className="space-y-2 text-xs text-[#C9BFAB]">
              <li>
                <a href="https://ayushportal.nic.in" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                  <span>Ministry of AYUSH Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://pcimh.gov.in" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                  <span>Ayurvedic Pharmacopoeia (API)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://nmpb.nic.in" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                  <span>National Medicinal Plants Board</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <span className="text-[#8E836C]">Brihat Trayi: Charaka, Sushruta & Vagbhata</span>
              </li>
            </ul>
          </div>

          {/* Academic Viva & Feedback */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Academic & Evaluation
            </h4>
            <p className="text-xs text-[#B8AE96] leading-relaxed">
              Third-Year Engineering Information Technology Project. Includes complete SQLite schema, search algorithms, and viva report documentation.
            </p>
            <div className="pt-1 flex flex-col gap-2">
              <button
                onClick={onOpenFeedback}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs rounded-md bg-[#234D36] text-[#EFE7D5] hover:bg-[#2F6146] transition-colors border border-[#3A6E51]"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Submit Feedback / Corrections</span>
              </button>
              <button
                onClick={onOpenVivaModal}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs rounded-md bg-[#D4AF37]/20 text-[#F5E7B8] hover:bg-[#D4AF37]/30 transition-colors border border-[#D4AF37]/40"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Academic Viva Presentation Pack</span>
              </button>
            </div>
          </div>

        </div>

        {/* Mandatory Educational Disclaimer */}
        <div className="border-t border-[#234530] pt-6 pb-4 text-center">
          <p className="text-xs text-[#A89D82] max-w-4xl mx-auto leading-relaxed">
            <strong>Mandatory Educational Notice:</strong> AyurVedaSetu is an educational platform for exploring traditional Indian knowledge systems. It does not provide medical diagnosis, personalized treatment, or dosage advice. Traditional descriptions and modern clinical evidence are not interchangeable. Consult a qualified healthcare professional for medical concerns.
          </p>
          <div className="mt-4 text-[11px] text-[#786E58] flex flex-wrap justify-center items-center gap-4">
            <span>© 2026 AyurVedaSetu Platform</span>
            <span>·</span>
            <span>Third-Year Engineering IT College Capstone Project</span>
            <span>·</span>
            <span>Designed for Academic Demonstration & Viva Voce</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
