import React from 'react';
import { 
  ShieldCheck, 
  BookOpen, 
  GraduationCap, 
  ExternalLink, 
  Award, 
  Compass, 
  Library, 
  HeartHandshake 
} from 'lucide-react';
import { SafetyNotice } from '../components/SafetyNotice';

interface AboutPageProps {
  onOpenFeedback: () => void;
  onOpenVivaModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenFeedback, onOpenVivaModal }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-150 pb-12">
      
      {/* Title */}
      <div className="space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#996515]">
          Indian Knowledge Systems (IKS) · Academic Case Study
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#163826]">
          About AyurVedaSetu
        </h1>
        <p className="text-base text-[#594E3B] leading-relaxed">
          Bridging India’s millennia-old classical Ayurvedic treatises with source-grounded digital pedagogical structures for engineering and interdisciplinary scholars.
        </p>
      </div>

      {/* Safety Notice */}
      <SafetyNotice />

      {/* IKS Vision & NEP 2020 Section */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DCBA] space-y-4 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#FAF4E6] text-[#8C6D1F]">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163826]">
              Motivation & The IKS Mandate
            </h2>
            <p className="text-xs text-[#6B5F4A]">
              Alignment with India's National Education Policy (NEP 2020)
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#473D2C] leading-relaxed">
          The National Education Policy (NEP 2020) recognizes Indian Knowledge Systems as an invaluable reservoir of indigenous sciences, philosophy, mathematics, and healthcare. Ayurveda, codified in foundational Sanskrit treatises such as the <em>Brihat Trayi</em> (Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya), embodies a holistic, ecological worldview that anticipated contemporary systems biology by centuries.
        </p>

        <p className="text-xs sm:text-sm text-[#473D2C] leading-relaxed">
          However, traditional Ayurvedic knowledge in the digital age faces two distinct challenges:
        </p>
        <ul className="text-xs sm:text-sm text-[#473D2C] space-y-2 list-disc list-inside pl-2">
          <li><strong>Digital misinformation & pseudoscientific claims:</strong> Online content frequently strips traditional concepts of their rigorous textual context, misrepresenting ancient philosophical models as modern clinical cures without evidence.</li>
          <li><strong>Inaccessibility of primary Sanskrit sources:</strong> Classical literature remains difficult for modern engineering and scientific students to cross-reference and verify.</li>
        </ul>

        <p className="text-xs sm:text-sm text-[#473D2C] leading-relaxed">
          <strong>AyurVedaSetu ("The Bridge of Ayurveda")</strong> resolves this by creating a normalized, relational knowledge repository where every concept and medicinal plant is directly linked to an identifiable classical text, chapter, verse, or pharmacopoeial monograph.
        </p>
      </section>

      {/* Epistemological Framework */}
      <section className="bg-[#FAF4E6] p-6 sm:p-8 rounded-3xl border border-[#DFD1AA] space-y-4">
        <h2 className="font-serif text-xl font-bold text-[#163826] flex items-center gap-2">
          <Library className="w-5 h-5 text-[#8C6D1F]" />
          <span>Epistemological Integrity & Boundaries</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4D412F]">
          <div className="bg-white p-4 rounded-xl border border-[#E6DCBA] space-y-1.5">
            <h3 className="font-serif font-bold text-[#163826] text-sm">
              Traditional Textual Descriptions
            </h3>
            <p className="leading-relaxed">
              Derived directly from classical Ayurvedic manuscripts (e.g. Charaka Samhita 2nd c. CE). Formulated within the <em>Rasa Panchaka</em> framework of qualitative energetics, elements, and Doshic harmony.
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-[#E6DCBA] space-y-1.5">
            <h3 className="font-serif font-bold text-[#163826] text-sm">
              Modern Pharmacological Research
            </h3>
            <p className="leading-relaxed">
              Published in contemporary peer-reviewed scientific journals and government databases (AYUSH Research Portal, Kew POWO). Investigates isolated phytochemicals and biological assays without epistemic conflation.
            </p>
          </div>
        </div>

        <p className="text-xs text-[#63553F] pt-2 italic">
          *Note: AyurVedaSetu does not claim to replace existing governmental repositories like the AYUSH Research Portal or the National Medicinal Plants Board. Rather, it serves as a proposed student-centric pedagogical interface that organizes selected core knowledge into a structured digital learning experience.*
        </p>
      </section>

      {/* College Project Details */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DCBA] space-y-4 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#FAF4E6] text-[#8C6D1F]">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#163826]">
              College Project & Academic Case Study
            </h2>
            <p className="text-xs text-[#6B5F4A]">
              Third-Year Engineering (Information Technology) Capstone Project
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#4F4432] pt-1">
          <div className="p-3.5 bg-[#FAF7F0] rounded-xl border border-[#EBE1C9]">
            <span className="font-bold text-[#163826] block">Department</span>
            Information Technology Engineering
          </div>
          <div className="p-3.5 bg-[#FAF7F0] rounded-xl border border-[#EBE1C9]">
            <span className="font-bold text-[#163826] block">Curriculum Alignment</span>
            Indian Knowledge Systems (IKS) & Full-Stack Web Development
          </div>
          <div className="p-3.5 bg-[#FAF7F0] rounded-xl border border-[#EBE1C9]">
            <span className="font-bold text-[#163826] block">Database Architecture</span>
            Relational SQLite Normalized Entities
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            onClick={onOpenVivaModal}
            className="px-5 py-2.5 rounded-xl bg-[#163826] text-[#FAF7F0] text-xs font-semibold hover:bg-[#204F36] transition-colors flex items-center gap-2 cursor-pointer shadow-2xs"
          >
            <BookOpen className="w-4 h-4 text-[#D4AF37]" />
            <span>Open Viva Voce Defense Pack</span>
          </button>
          <button
            onClick={onOpenFeedback}
            className="px-5 py-2.5 rounded-xl border border-[#D9CDAE] text-[#524632] text-xs font-semibold hover:bg-[#FAF4E6] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <HeartHandshake className="w-4 h-4 text-[#8C6D1F]" />
            <span>Submit Academic Feedback</span>
          </button>
        </div>
      </section>

    </div>
  );
};
