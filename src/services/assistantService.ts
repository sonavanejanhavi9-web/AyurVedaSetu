import { ChatMessage } from '../types';
import { db } from './db';
import { searchKnowledge } from './searchService';

// Medical safety regex patterns
const MEDICAL_ADVICE_TRIGGERS = [
  /how much .* (dose|dosage|take|mg|grams)/i,
  /can i take .* (cure|treat|stop|replace|substitute)/i,
  /prescribe/i,
  /my symptoms are/i,
  /i have (cancer|chest pain|stroke|heart attack|bleeding|seizure|infection|diabetes)/i,
  /should i stop taking (my|prescribed|insulin|metformin|blood pressure)/i,
  /pregnant.*can i take/i,
  /emergency/i,
  /cure my/i,
  /diagnose me/i,
  /is it safe for my child to take/i
];

export const SUGGESTED_QUESTIONS = [
  "What is the classical Dinacharya morning routine according to Ashtanga Hridaya?",
  "How are Vata, Pitta, and Kapha defined in the Tridosha framework?",
  "What is the botanical family and Ayurvedic energetic profile (Rasa Panchaka) of Haridra?",
  "What is the significance of the six seasons (Ritucharya) in preventive health?",
  "Which classical texts comprise the Brihat Trayi?",
  "What are the classical indications and precautions for Nimba (Neem)?"
];

export async function askAssistant(userQuery: string): Promise<ChatMessage> {
  const query = userQuery.trim();

  // 1. Check for medical advice / emergency safety triggers
  const isMedicalQuery = MEDICAL_ADVICE_TRIGGERS.some(trigger => trigger.test(query));
  if (isMedicalQuery) {
    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      isMedicalWarning: true,
      text: `⚠️ **Educational Safety Notice:**\n\nAyurVedaSetu is an academic educational platform for exploring Indian Knowledge Systems and classical texts. It is **not** licensed to provide medical diagnoses, treatment protocols, individualized prescriptions, or dosage recommendations.\n\n* **Do not stop or adjust prescribed medications** without direct clinical supervision.\n* Traditional herbal descriptions are not equivalent to emergency medical treatment.\n* If you or someone else is experiencing acute pain, respiratory distress, infection, or medical emergencies, please consult an appropriately qualified healthcare professional or visit an emergency healthcare facility immediately.`,
      citedSources: [
        {
          title: 'AyurVedaSetu Educational Ethics & Safety Framework',
          sourceType: 'Government / AYUSH',
          citation: 'National Ethical Guidelines for Biomedical Research & AYUSH Educational Practice',
          url: 'https://ayushportal.nic.in'
        }
      ],
      informedEntries: []
    };
  }

  // 2. Perform retrieval over curated database
  const searchResults = searchKnowledge(query);
  const relevantResults = searchResults.filter(r => r.score >= 5).slice(0, 3);

  // If no sufficiently relevant record is found
  if (relevantResults.length === 0) {
    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      text: `I couldn't find a sufficiently supported answer in the current AyurVedaSetu knowledge library.\n\nPlease consult the listed authoritative resources (such as the Ministry of AYUSH portal, Charaka Samhita, or Ayurvedic Pharmacopoeia of India) or ask an appropriately qualified professional for health-related concerns.\n\nYou can also browse the **Knowledge Library** or **Medicinal Plants** sections for verified entries on foundational concepts, Dinacharya, and classical flora.`,
      citedSources: [],
      informedEntries: []
    };
  }

  // Retrieve details of informed records
  const informedEntries: { id: string; title: string; category: string }[] = [];
  const citedSources: { title: string; sourceType: string; citation: string; url?: string }[] = [];
  const addedSourceIds = new Set<string>();

  const answerParagraphs: string[] = [];

  for (const res of relevantResults) {
    if (res.type === 'plant' && res.plantId) {
      const plant = db.getPlantRecordById(res.plantId);
      if (plant) {
        informedEntries.push({
          id: plant.knowledgeEntryId || plant.id,
          title: `${plant.sanskritName} (${plant.commonName}) - Botanical Monograph`,
          category: 'Medicinal Plants'
        });

        answerParagraphs.push(
          `**${plant.sanskritName} (${plant.commonName} / *${plant.botanicalName}*):**\n` +
          `• **Botanical Family:** ${plant.family}\n` +
          `• **Energetics (Rasa Panchaka):** Rasa: ${plant.rasa.join(', ')} · Virya: ${plant.virya} · Vipaka: ${plant.vipaka}.\n` +
          `• **Dosha Action:** ${plant.doshaKarma}.\n` +
          `• **Traditional Context:** ${plant.traditionalContext}\n` +
          `• **Precautions:** ${plant.precautions[0] || 'Use with appropriate traditional balance.'}`
        );

        for (const sRef of plant.sourceRefs) {
          if (!addedSourceIds.has(sRef.sourceId)) {
            addedSourceIds.add(sRef.sourceId);
            const src = db.getSourceById(sRef.sourceId);
            if (src) {
              citedSources.push({
                title: src.title,
                sourceType: src.sourceType,
                citation: sRef.relevantSectionOrPage,
                url: src.sourceUrl
              });
            }
          }
        }
      }
    } else {
      const entry = db.getKnowledgeEntryById(res.id);
      if (entry) {
        informedEntries.push({
          id: entry.id,
          title: entry.title,
          category: entry.category
        });

        const keyTermsSummary = entry.keyTerms.length > 0 
          ? ` (Key concept: *${entry.keyTerms[0].term}* – ${entry.keyTerms[0].meaning})`
          : '';

        answerParagraphs.push(
          `**${entry.title}:**\n` +
          `${entry.summary}${keyTermsSummary}\n\n` +
          `*Traditional Context:* ${entry.traditionalContext.slice(0, 320)}${entry.traditionalContext.length > 320 ? '...' : ''}` +
          (entry.modernResearchNote ? `\n\n*Modern Research Summary:* ${entry.modernResearchNote.slice(0, 240)}...` : '')
        );

        for (const sRef of entry.sources) {
          if (!addedSourceIds.has(sRef.sourceId)) {
            addedSourceIds.add(sRef.sourceId);
            const src = db.getSourceById(sRef.sourceId);
            if (src) {
              citedSources.push({
                title: src.title,
                sourceType: src.sourceType,
                citation: sRef.relevantSectionOrPage,
                url: src.sourceUrl
              });
            }
          }
        }
      }
    }
  }

  const synthesizedText = 
    `Based on the curated AyurVedaSetu knowledge records for your inquiry:\n\n` +
    answerParagraphs.join('\n\n---\n\n') +
    `\n\n*Note on IKS Methodology: Traditional textual descriptions and modern clinical evidence are distinct epistemological paradigms and are documented here for educational inquiry.*`;

  return {
    id: `msg-${Date.now()}`,
    sender: 'assistant',
    timestamp: new Date().toISOString(),
    text: synthesizedText,
    citedSources,
    informedEntries
  };
}
