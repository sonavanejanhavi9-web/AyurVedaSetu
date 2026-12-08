import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  Leaf, 
  CheckCircle2, 
  ShieldAlert, 
  ExternalLink, 
  BookOpen, 
  Layers, 
  ArrowRight,
  MessageSquarePlus,
  Compass
} from 'lucide-react';
import { db } from '../services/db';
import { SafetyNotice } from '../components/SafetyNotice';

interface PlantDetailPageProps {
  plantId: string;
  onNavigate: (tab: string, entryId?: string) => void;
  onOpenFeedback: (recordId: string, recordTitle: string) => void;
}

export const PlantDetailPage: React.FC<PlantDetailPageProps> = ({ 
  plantId, 
  onNavigate, 
  onOpenFeedback 
}) => {
  const plant = db.getPlantRecordById(plantId);

  useEffect(() => {
    if (plant) {
      db.recordActivity(
        'view_plant', 
        `Inspected: ${plant.sanskritName} (${plant.commonName})`, 
        plant.botanicalName
      );
    }
  }, [plantId, plant]);

  if (!plant) {
    return (
      <div className="bg-white rounded-2xl border border-[#E6DCBA] p-12 text-center space-y-4 max-w-xl mx-auto my-12">
        <h3 className="font-serif text-xl font-bold text-[#163826]">
          Plant Record Not Found
        </h3>
        <p className="text-xs text-[#7A6F5A]">
          The requested botanical record does not exist in the current database.
        </p>
        <button
          onClick={() => onNavigate('plants')}
          className="px-5 py-2.5 rounded-xl bg-[#163826] text-[#FAF7F0] text-xs font-semibold hover:bg-[#204F36] transition-colors"
        >
          Return to Medicinal Plants Directory
        </button>
      </div>
    );
  }

  const linkedKnowledgeEntry = plant.knowledgeEntryId 
    ? db.getKnowledgeEntryById(plant.knowledgeEntryId)
    : undefined;

  const sources = plant.sourceRefs.map(ref => {
    const src = db.getSourceById(ref.sourceId);
    return {
      src,
      relevantSectionOrPage: ref.relevantSectionOrPage,
      relationshipNote: ref.relationshipNote
    };
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-150 pb-12">
      
      {/* Back button and Suggest Correction */}
      <div className="flex items-center justify-between border-b border-[#E6DCBA] pb-4">
        <button
          onClick={() => onNavigate('plants')}
          className="flex items-center gap-2 text-xs font-semibold text-[#163826] hover:text-[#28633F] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Medicinal Plants</span>
        </button>

        <button
          onClick={() => onOpenFeedback(plant.id, `${plant.sanskritName} (${plant.commonName})`)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D9CDAE] text-xs font-semibold text-[#5A4F3B] hover:bg-[#F2E8D5] transition-colors"
        >
          <MessageSquarePlus className="w-3.5 h-3.5 text-[#996515]" />
          <span>Suggest Botanical Correction</span>
        </button>
      </div>

      {/* Hero Header */}
      <header className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6DCBA] shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5F4A]">
          <span className="font-semibold text-[#8C6D1F]">Family: {plant.family}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1 text-[#25613D]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{plant.reviewStatus}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[11px] text-[#8C6D1F]">
            {plant.claimType}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#F2EADB] pb-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#163826]">
              {plant.sanskritName}
            </h1>
            <div className="text-base text-[#4E4331] font-medium mt-1">
              Common Name: <strong>{plant.commonName}</strong>
            </div>
            <div className="text-sm font-serif italic text-[#70644E] mt-0.5">
              Botanical Name: {plant.botanicalName}
            </div>
          </div>
          <div className="text-3xl font-serif text-[#8C6D1F]">
            {plant.sanskritScript}
          </div>
        </div>

        {/* Botanical Parts & Habitat */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#4F4432] pt-2">
          <div>
            <span className="font-semibold text-[#163826] block mb-1">
              Officially Documented Parts Used (Prayojyanga):
            </span>
            <div className="flex flex-wrap gap-1.5">
              {plant.partsUsed.map((part, idx) => (
                <span key={idx} className="px-2.5 py-1 bg-[#F5EEDB] rounded-md font-medium">
                  {part}
                </span>
              ))}
            </div>
          </div>

          {plant.habitat && (
            <div>
              <span className="font-semibold text-[#163826] block mb-1">
                Natural Habitat & Geographic Distribution:
              </span>
              <p className="text-[#61543F] leading-relaxed">
                {plant.habitat}
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Rasa Panchaka (Ayurvedic Pharmacology Energetics Matrix) */}
      <section className="bg-[#FAF4E6] p-6 sm:p-8 rounded-2xl border border-[#DFD1AA] space-y-4">
        <div className="flex items-center justify-between border-b border-[#E6DCBA] pb-3">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#163826]">
              Dravyaguna Pharmacology Matrix (Rasa Panchaka)
            </h2>
            <p className="text-xs text-[#6B5F4A]">
              Classical bio-energetic parameters codified in the Ayurvedic Pharmacopoeia of India
            </p>
          </div>
          <span className="text-xs font-semibold text-[#8C6D1F]">
            5-Fold Energetics
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white p-3.5 rounded-xl border border-[#E6DCBA]">
            <span className="text-[11px] font-semibold text-[#8C6D1F] uppercase block">
              1. Rasa (Tastes)
            </span>
            <span className="font-medium text-xs sm:text-sm text-[#163826] mt-1 block">
              {plant.rasa.join(', ')}
            </span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-[#E6DCBA]">
            <span className="text-[11px] font-semibold text-[#8C6D1F] uppercase block">
              2. Guna (Qualities)
            </span>
            <span className="font-medium text-xs sm:text-sm text-[#163826] mt-1 block">
              {plant.guna.join(', ')}
            </span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-[#E6DCBA]">
            <span className="text-[11px] font-semibold text-[#8C6D1F] uppercase block">
              3. Virya (Potency)
            </span>
            <span className="font-medium text-xs sm:text-sm text-[#163826] mt-1 block">
              {plant.virya}
            </span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-[#E6DCBA]">
            <span className="text-[11px] font-semibold text-[#8C6D1F] uppercase block">
              4. Vipaka (Post-Digestive)
            </span>
            <span className="font-medium text-xs sm:text-sm text-[#163826] mt-1 block">
              {plant.vipaka}
            </span>
          </div>
        </div>

        {/* Prabhava & Dosha Karma */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {plant.prabhava && (
            <div className="bg-white p-3.5 rounded-xl border border-[#E6DCBA]">
              <span className="text-[11px] font-semibold text-[#8C6D1F] uppercase block">
                Prabhava (Unique Empirical Action)
              </span>
              <span className="text-xs text-[#30271A] font-medium mt-1 block">
                {plant.prabhava}
              </span>
            </div>
          )}

          <div className="bg-white p-3.5 rounded-xl border border-[#E6DCBA]">
            <span className="text-[11px] font-semibold text-[#8C6D1F] uppercase block">
              Dosha Karma (Balancing Action)
            </span>
            <span className="text-xs text-[#30271A] font-medium mt-1 block">
              {plant.doshaKarma}
            </span>
          </div>
        </div>
      </section>

      {/* Traditional Context & Attributed Uses */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6DCBA] space-y-3">
        <h2 className="font-serif text-lg font-bold text-[#163826]">
          Traditional Context & Classical Indications
        </h2>
        <p className="text-xs sm:text-sm text-[#453B2B] leading-relaxed">
          {plant.traditionalContext}
        </p>

        {plant.modernResearchNote && (
          <div className="mt-4 pt-4 border-t border-[#F2EADB] space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#996515]">
              Modern Phytochemical & Preclinical Research Summary
            </h3>
            <p className="text-xs sm:text-sm text-[#544835] leading-relaxed">
              {plant.modernResearchNote}
            </p>
          </div>
        )}
      </section>

      {/* Botanical Identification & Field Notes */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6DCBA] space-y-3">
        <h2 className="font-serif text-lg font-bold text-[#163826]">
          Botanical Identification & Morphology
        </h2>
        <p className="text-xs sm:text-sm text-[#453B2B] leading-relaxed">
          {plant.identificationNotes}
        </p>
      </section>

      {/* Precautions & Safety Notice (Strictly no dosage/prescriptions) */}
      <section className="bg-[#FFF8F0] p-6 sm:p-8 rounded-2xl border border-[#EBD6BE] space-y-3">
        <div className="flex items-center gap-2 text-[#99471E]">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <h2 className="font-serif text-base font-bold">
            Documented Precautions & Contraindications
          </h2>
        </div>
        <p className="text-xs text-[#70563E]">
          Herbal substances exert active biochemical effects on human physiology. The following contraindications are recorded in clinical literature:
        </p>
        <ul className="space-y-1.5 text-xs text-[#523E2E] list-disc list-inside">
          {plant.precautions.map((prec, i) => (
            <li key={i} className="leading-relaxed">{prec}</li>
          ))}
        </ul>
      </section>

      {/* Source References */}
      <section className="bg-[#FAF7F0] p-6 sm:p-8 rounded-2xl border border-[#DECFA7] space-y-4">
        <div className="flex items-center justify-between border-b border-[#E6DCBA] pb-3">
          <h2 className="font-serif text-lg font-bold text-[#163826]">
            Monograph Citations & Pharmacopoeial Standards
          </h2>
          <span className="text-xs font-semibold text-[#8C6D1F]">
            API / Classical Texts
          </span>
        </div>

        <div className="space-y-3">
          {sources.map(({ src, relevantSectionOrPage, relationshipNote }, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-[#E6DCBA] space-y-1.5">
              <div className="flex justify-between items-baseline">
                <h4 className="font-serif text-sm font-bold text-[#163826]">
                  {src ? src.title : 'Classical Pharmacopoeial Reference'}
                </h4>
                {src && (
                  <span className="text-[11px] font-semibold text-[#8C6D1F] bg-[#FAF3DE] px-2 py-0.5 rounded">
                    {src.sourceType}
                  </span>
                )}
              </div>
              <div className="text-xs text-[#5C503B]">
                <div className="text-[#8C461F]"><strong>Monograph / Page:</strong> {relevantSectionOrPage}</div>
                <div className="text-[11px] text-[#786C56] italic"><strong>Context:</strong> {relationshipNote}</div>
              </div>
              {src?.sourceUrl && (
                <div className="pt-1.5">
                  <a
                    href={src.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163826] hover:text-[#25613D] underline"
                  >
                    <span>Open Official Pharmacopoeia Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Linked Knowledge Entry Action */}
      {linkedKnowledgeEntry && (
        <div className="p-5 bg-white rounded-2xl border border-[#E6DCBA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6D1F]">
              Linked Knowledge Record
            </span>
            <h3 className="font-serif text-base font-bold text-[#163826]">
              {linkedKnowledgeEntry.title}
            </h3>
            <p className="text-xs text-[#6B5F4A] mt-0.5">
              Read in-depth theoretical analysis and classical shloka interpretations.
            </p>
          </div>
          <button
            onClick={() => onNavigate('detail', linkedKnowledgeEntry.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#163826] text-[#FAF7F0] text-xs font-semibold hover:bg-[#204F36] transition-colors shrink-0 cursor-pointer"
          >
            <span>Open Classical Study</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Educational Medical Safety Notice */}
      <SafetyNotice />

    </div>
  );
};
