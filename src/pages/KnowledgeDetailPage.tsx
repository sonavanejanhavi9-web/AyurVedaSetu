import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  BookOpen, 
  CheckCircle2, 
  ExternalLink, 
  Clock, 
  Bookmark, 
  Share2, 
  MessageSquarePlus, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { db } from '../services/db';
import { SafetyNotice } from '../components/SafetyNotice';

interface KnowledgeDetailPageProps {
  entryId: string;
  onNavigate: (tab: string, entryId?: string) => void;
  onOpenFeedback: (recordId: string, recordTitle: string) => void;
}

export const KnowledgeDetailPage: React.FC<KnowledgeDetailPageProps> = ({ 
  entryId, 
  onNavigate, 
  onOpenFeedback 
}) => {
  const entry = db.getKnowledgeEntryById(entryId);

  useEffect(() => {
    if (entry) {
      db.recordActivity('view_entry', `Viewed: ${entry.title}`, entry.category);
    }
  }, [entryId, entry]);

  if (!entry) {
    return (
      <div className="bg-white rounded-2xl border border-[#E6DCBA] p-12 text-center space-y-4 max-w-xl mx-auto my-12">
        <h3 className="font-serif text-xl font-bold text-[#163826]">
          Knowledge Record Not Found
        </h3>
        <p className="text-xs text-[#7A6F5A]">
          The requested record ID does not exist in the current AyurVedaSetu database.
        </p>
        <button
          onClick={() => onNavigate('library')}
          className="px-5 py-2.5 rounded-xl bg-[#163826] text-[#FAF7F0] text-xs font-semibold hover:bg-[#204F36] transition-colors"
        >
          Return to Knowledge Library
        </button>
      </div>
    );
  }

  const sourceDetails = db.getSourcesForEntry(entry.id);
  const relatedEntries = entry.relatedEntryIds
    .map(id => db.getKnowledgeEntryById(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-150 pb-12">
      
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between border-b border-[#E6DCBA] pb-4">
        <button
          onClick={() => onNavigate('library')}
          className="flex items-center gap-2 text-xs font-semibold text-[#163826] hover:text-[#28633F] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Knowledge Library</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenFeedback(entry.id, entry.title)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D9CDAE] text-xs font-semibold text-[#5A4F3B] hover:bg-[#F2E8D5] transition-colors"
            title="Suggest a textual correction or report missing citation"
          >
            <MessageSquarePlus className="w-3.5 h-3.5 text-[#996515]" />
            <span>Suggest Correction</span>
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <header className="space-y-4">
        {/* Unboxed Metadata Line */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5F4A]">
          <span className="font-semibold text-[#8C6D1F]">{entry.category}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1 text-[#25613D]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{entry.reviewStatus}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1 text-[#665A46]">
            <Clock className="w-3 h-3" />
            <span>{entry.readingTimeMinutes} min read</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[11px] text-[#8C6D1F]">
            Classification: {entry.claimType}
          </span>
        </div>

        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#163826] leading-tight">
          {entry.title}
        </h1>

        {/* Classical Shloka Banner */}
        {entry.classicalReference && (
          <div className="p-4 rounded-xl bg-[#F5EEDB] border-l-4 border-[#163826] text-xs sm:text-sm font-serif italic text-[#382E1E] shadow-2xs">
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#8C6D1F] block mb-1">
              Classical Shloka Excerpt:
            </span>
            {entry.classicalReference}
          </div>
        )}

        {/* Short Introduction */}
        <p className="text-sm sm:text-base text-[#4F4432] leading-relaxed font-medium bg-[#FFFFFF] p-4 sm:p-5 rounded-2xl border border-[#E6DCBA]">
          {entry.summary}
        </p>
      </header>

      {/* Plain Language Explanation */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6DCBA] space-y-4 shadow-2xs">
        <h2 className="font-serif text-xl font-bold text-[#163826] flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#8C6D1F]" />
          <span>Systematic Conceptual Exposition</span>
        </h2>
        <div className="text-xs sm:text-sm text-[#3E3628] leading-relaxed whitespace-pre-line space-y-3">
          {entry.explanation}
        </div>
      </section>

      {/* Traditional & Historical Context */}
      <section className="bg-[#FAF4E6] p-6 sm:p-8 rounded-2xl border border-[#DFD1AA] space-y-4">
        <h2 className="font-serif text-xl font-bold text-[#163826] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#163826]" />
          <span>Traditional & Textual Lineage Context</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#4A3E2C] leading-relaxed">
          {entry.traditionalContext}
        </p>

        {entry.modernResearchNote && (
          <div className="mt-4 pt-4 border-t border-[#DECFA7] space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#996515]">
              Modern Biomedical / Epistemological Research Note:
            </h3>
            <p className="text-xs sm:text-sm text-[#544733] leading-relaxed">
              {entry.modernResearchNote}
            </p>
          </div>
        )}
      </section>

      {/* Important Sanskrit Terminology Glossary */}
      {entry.keyTerms.length > 0 && (
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6DCBA] space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#163826] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#8C6D1F]" />
            <span>Essential Terminology & Etymology</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {entry.keyTerms.map((term, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#FAF7F0] border border-[#EBE2CB] space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <span className="font-bold text-sm text-[#163826]">{term.term}</span>
                  {term.sanskritScript && (
                    <span className="text-sm font-serif text-[#8C6D1F]">{term.sanskritScript}</span>
                  )}
                </div>
                {term.transliteration && (
                  <div className="text-[11px] text-[#786D58] italic font-serif">
                    IAST: {term.transliteration}
                  </div>
                )}
                <p className="text-xs text-[#524734] leading-relaxed pt-1">
                  {term.meaning}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Key Takeaways */}
      {entry.keyTakeaways.length > 0 && (
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6DCBA] space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#163826]">
            Key Pedagogical Takeaways
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-[#4A402F]">
            {entry.keyTakeaways.map((takeaway, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF2EC] text-[#163826] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Keywords */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5F4A] pt-1">
        <span className="font-semibold text-[#483E2D]">Indexed Keywords:</span>
        {entry.keywords.map(kw => (
          <span key={kw} className="px-2.5 py-1 bg-[#EFE7D5] rounded-md text-[#3A301E]">
            {kw}
          </span>
        ))}
      </div>

      {/* Source References with Bibliographic Details */}
      <section className="bg-[#FAF7F0] p-6 sm:p-8 rounded-2xl border border-[#DECFA7] space-y-4">
        <div className="flex items-center justify-between border-b border-[#E6DCBA] pb-3">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#163826]">
              Bibliographic Source References
            </h2>
            <p className="text-xs text-[#7A6F5A]">
              Checked against primary classical manuscripts and official pharmacopoeias
            </p>
          </div>
          <span className="text-xs font-semibold text-[#25613D] flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Strict IKS Grounding</span>
          </span>
        </div>

        <div className="space-y-3">
          {sourceDetails.map(({ source, relevantSectionOrPage, relationshipNote }, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-[#E6DCBA] space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-serif text-sm font-bold text-[#163826]">
                  {source.title}
                </h3>
                <span className="text-[11px] font-semibold text-[#8C6D1F] bg-[#FAF3DE] px-2 py-0.5 rounded">
                  {source.sourceType}
                </span>
              </div>

              <div className="text-xs text-[#5C503B] space-y-1">
                <div><strong>Author / Organization:</strong> {source.authorOrOrganization}</div>
                <div><strong>Publication & Edition:</strong> {source.publicationDetails}</div>
                <div className="text-[#8C461F]"><strong>Exact Cited Section/Page:</strong> {relevantSectionOrPage}</div>
                <div className="text-[11px] text-[#736650] italic"><strong>Context Note:</strong> {relationshipNote}</div>
              </div>

              {source.sourceUrl && (
                <div className="pt-2">
                  <a
                    href={source.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163826] hover:text-[#25613D] underline"
                  >
                    <span>Open Verified Source Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Safety Notice */}
      <SafetyNotice compact />

      {/* Related Learning Records */}
      {relatedEntries.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-[#E6DCBA]">
          <h2 className="font-serif text-lg font-bold text-[#163826]">
            Related Knowledge Records
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedEntries.map(rel => (
              <div
                key={rel.id}
                onClick={() => onNavigate('detail', rel.id)}
                className="group bg-white p-4 rounded-xl border border-[#E6DCBA] hover:border-[#163826] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-semibold text-[#8C6D1F] mb-1">
                    {rel.category}
                  </div>
                  <h4 className="font-serif text-sm font-bold text-[#163826] group-hover:text-[#255E3D]">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-[#665B47] line-clamp-2 mt-1">
                    {rel.summary}
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-[#F0E8D7] flex items-center justify-between text-xs font-semibold text-[#163826]">
                  <span>Explore Topic</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
