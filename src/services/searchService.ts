import { KnowledgeEntry, PlantRecord, CategoryType, ClaimType } from '../types';
import { db } from './db';

export interface SearchResult {
  type: 'knowledge_entry' | 'plant';
  id: string;
  title: string;
  subtitle: string;
  category?: CategoryType;
  summary: string;
  claimType: ClaimType;
  reviewStatus: string;
  score: number;
  matchedFields: string[];
  slug?: string;
  plantId?: string;
}

export function searchKnowledge(query: string, filters?: {
  category?: CategoryType | 'All';
  claimType?: ClaimType | 'All';
  verifiedOnly?: boolean;
}): SearchResult[] {
  const cleanQuery = query.trim().toLowerCase();
  const entries = db.getKnowledgeEntries();
  const plants = db.getPlantRecords();
  const results: SearchResult[] = [];

  const queryTokens = cleanQuery.length > 0 
    ? cleanQuery.split(/\s+/).filter(t => t.length > 1)
    : [];

  // Search knowledge entries
  for (const entry of entries) {
    if (filters?.category && filters.category !== 'All' && entry.category !== filters.category) {
      continue;
    }
    if (filters?.claimType && filters.claimType !== 'All' && entry.claimType !== filters.claimType) {
      continue;
    }
    if (filters?.verifiedOnly && entry.reviewStatus !== 'Source Verified') {
      continue;
    }

    let score = 0;
    const matchedFields: string[] = [];

    if (queryTokens.length === 0) {
      // Default listing score
      score = 1;
    } else {
      const titleLower = entry.title.toLowerCase();
      const summaryLower = entry.summary.toLowerCase();
      const explLower = entry.explanation.toLowerCase();
      const tradLower = entry.traditionalContext.toLowerCase();
      const keywordsLower = entry.keywords.map(k => k.toLowerCase()).join(' ');
      const termsLower = entry.keyTerms.map(t => `${t.term} ${t.transliteration || ''} ${t.meaning}`).join(' ').toLowerCase();

      // Check title match
      if (titleLower.includes(cleanQuery)) {
        score += 30;
        matchedFields.push('Title');
      } else {
        queryTokens.forEach(t => {
          if (titleLower.includes(t)) {
            score += 10;
            if (!matchedFields.includes('Title')) matchedFields.push('Title');
          }
        });
      }

      // Check keywords
      if (keywordsLower.includes(cleanQuery)) {
        score += 20;
        matchedFields.push('Keywords');
      }

      // Check terms
      queryTokens.forEach(t => {
        if (termsLower.includes(t)) {
          score += 15;
          if (!matchedFields.includes('Key Term')) matchedFields.push('Key Term');
        }
      });

      // Check summary
      queryTokens.forEach(t => {
        if (summaryLower.includes(t)) {
          score += 6;
          if (!matchedFields.includes('Summary')) matchedFields.push('Summary');
        }
      });

      // Check traditional context / explanation
      queryTokens.forEach(t => {
        if (explLower.includes(t) || tradLower.includes(t)) {
          score += 3;
          if (!matchedFields.includes('Text Body')) matchedFields.push('Text Body');
        }
      });
    }

    if (score > 0) {
      results.push({
        type: 'knowledge_entry',
        id: entry.id,
        title: entry.title,
        subtitle: `${entry.category} · ${entry.readingTimeMinutes} min read`,
        category: entry.category,
        summary: entry.summary,
        claimType: entry.claimType,
        reviewStatus: entry.reviewStatus,
        score,
        matchedFields,
        slug: entry.slug
      });
    }
  }

  // Search plant records
  for (const plant of plants) {
    if (filters?.category && filters.category !== 'All' && filters.category !== 'Medicinal Plants') {
      continue;
    }
    if (filters?.claimType && filters.claimType !== 'All' && plant.claimType !== filters.claimType) {
      continue;
    }
    if (filters?.verifiedOnly && plant.reviewStatus !== 'Source Verified') {
      continue;
    }

    let score = 0;
    const matchedFields: string[] = [];

    if (queryTokens.length === 0) {
      score = 1;
    } else {
      const cName = plant.commonName.toLowerCase();
      const sName = plant.sanskritName.toLowerCase();
      const bName = plant.botanicalName.toLowerCase();
      const fam = plant.family.toLowerCase();
      const trad = plant.traditionalContext.toLowerCase();
      const rasa = plant.rasa.join(' ').toLowerCase();

      if (cName.includes(cleanQuery) || sName.includes(cleanQuery)) {
        score += 35;
        matchedFields.push('Plant Name');
      } else {
        queryTokens.forEach(t => {
          if (cName.includes(t) || sName.includes(t)) {
            score += 15;
            if (!matchedFields.includes('Plant Name')) matchedFields.push('Plant Name');
          }
        });
      }

      if (bName.includes(cleanQuery)) {
        score += 25;
        matchedFields.push('Botanical Name');
      }

      queryTokens.forEach(t => {
        if (fam.includes(t)) {
          score += 10;
          matchedFields.push('Family');
        }
        if (rasa.includes(t) || trad.includes(t)) {
          score += 5;
          matchedFields.push('Pharmacology');
        }
      });
    }

    if (score > 0) {
      results.push({
        type: 'plant',
        id: plant.knowledgeEntryId || plant.id,
        title: `${plant.sanskritName} (${plant.commonName})`,
        subtitle: `${plant.botanicalName} · ${plant.family}`,
        category: 'Medicinal Plants',
        summary: `${plant.traditionalContext.slice(0, 160)}...`,
        claimType: plant.claimType,
        reviewStatus: plant.reviewStatus,
        score: score + 2, // slight boost for explicit plant matches
        matchedFields,
        plantId: plant.id
      });
    }
  }

  // Sort descending by score
  return results.sort((a, b) => b.score - a.score);
}
