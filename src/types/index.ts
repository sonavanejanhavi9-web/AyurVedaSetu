export type ClaimType = 
  | 'Traditional textual description'
  | 'Modern research summary'
  | 'Educational interpretation'
  | 'Pending verification';

export type ReviewStatus = 
  | 'Source Verified' 
  | 'Reviewed Against Cited Edition'
  | 'Educational Demo Entry'
  | 'Pending Verification';

export type CategoryType = 
  | 'Fundamental Concepts'
  | 'Daily Lifestyle and Dinacharya'
  | 'Seasonal Practices and Ritucharya'
  | 'Diet and Ahara'
  | 'Classical Ayurvedic Texts'
  | 'Medicinal Plants'
  | 'Traditional Therapies'
  | 'IKS and Cultural Context';

export interface Source {
  id: string;
  title: string;
  authorOrOrganization: string;
  publicationDetails: string;
  sourceUrl?: string;
  sourceType: 'Classical Text' | 'Government / AYUSH' | 'Botanical Reference' | 'Scientific Journal' | 'WHO / International';
  accessDate?: string;
  isVerifiedUrl: boolean;
}

export interface KeyTerm {
  term: string;
  sanskritScript?: string;
  transliteration?: string;
  meaning: string;
}

export interface KnowledgeEntrySourceRef {
  sourceId: string;
  relevantSectionOrPage: string;
  relationshipNote: string;
}

export interface KnowledgeEntry {
  id: string;
  title: string;
  slug: string;
  category: CategoryType;
  summary: string;
  explanation: string;
  traditionalContext: string;
  modernResearchNote?: string;
  keyTerms: KeyTerm[];
  keywords: string[];
  claimType: ClaimType;
  reviewStatus: ReviewStatus;
  keyTakeaways: string[];
  sources: KnowledgeEntrySourceRef[];
  relatedEntryIds: string[];
  readingTimeMinutes: number;
  classicalReference?: string;
  plantRecordId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PlantRecord {
  id: string;
  knowledgeEntryId: string;
  commonName: string;
  sanskritName: string;
  sanskritScript: string;
  botanicalName: string;
  family: string;
  partsUsed: string[];
  rasa: string[]; // Tastes: Madhura, Amla, Lavana, Katu, Tikta, Kashaya
  guna: string[]; // Qualities: Laghu, Guru, Snigdha, Ruksha, etc.
  virya: string; // Potency: Ushna (hot) / Sheeta (cold)
  vipaka: string; // Post-digestive effect: Madhura, Amla, Katu
  prabhava?: string; // Specific action
  doshaKarma: string; // Balancing effect: Vata-Pitta Shamaka, Kapha-Vata Shamaka, etc.
  traditionalContext: string;
  modernResearchNote: string;
  precautions: string[];
  identificationNotes: string;
  reviewStatus: ReviewStatus;
  claimType: ClaimType;
  sourceRefs: KnowledgeEntrySourceRef[];
  habitat?: string;
}

export interface QuizQuestion {
  id: string;
  knowledgeEntryId?: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctOptionIndex: number; // 0, 1, 2, or 3
  explanation: string;
  sourceRef: string;
}

export interface QuizAttempt {
  id: string;
  topic: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  attemptedAt: string;
  answers: {
    questionId: string;
    questionText: string;
    selectedOption: number;
    correctOption: number;
    isCorrect: boolean;
  }[];
}

export interface FeedbackRecord {
  id: string;
  recordId?: string;
  recordTitle?: string;
  feedbackType: 'Correction Suggestion' | 'Missing Reference' | 'Citation Query' | 'General Feedback';
  message: string;
  submittedAt: string;
  userName?: string;
  userRole?: string;
}

export interface ActivityHistoryItem {
  id: string;
  actionType: 'view_entry' | 'view_plant' | 'quiz_completed' | 'chat_query';
  title: string;
  details?: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citedSources?: {
    title: string;
    sourceType: string;
    citation: string;
    url?: string;
  }[];
  informedEntries?: {
    id: string;
    title: string;
    category: string;
  }[];
  isMedicalWarning?: boolean;
}
