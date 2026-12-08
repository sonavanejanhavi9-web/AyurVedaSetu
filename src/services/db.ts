import { 
  KnowledgeEntry, 
  PlantRecord, 
  Source, 
  QuizQuestion, 
  QuizAttempt, 
  FeedbackRecord, 
  ActivityHistoryItem 
} from '../types';
import { 
  INITIAL_SOURCES, 
  INITIAL_PLANT_RECORDS, 
  INITIAL_KNOWLEDGE_ENTRIES, 
  INITIAL_QUIZ_QUESTIONS 
} from '../data/seedData';

const STORAGE_KEYS = {
  SOURCES: 'ayurvedasetu_sources_v1',
  PLANTS: 'ayurvedasetu_plants_v1',
  ENTRIES: 'ayurvedasetu_entries_v1',
  QUESTIONS: 'ayurvedasetu_quiz_questions_v1',
  ATTEMPTS: 'ayurvedasetu_quiz_attempts_v1',
  FEEDBACK: 'ayurvedasetu_feedback_v1',
  ACTIVITY: 'ayurvedasetu_activity_v1',
};

class DatabaseService {
  constructor() {
    this.ensureInitialized();
  }

  private ensureInitialized() {
    if (typeof window === 'undefined') return;

    if (!localStorage.getItem(STORAGE_KEYS.SOURCES)) {
      localStorage.setItem(STORAGE_KEYS.SOURCES, JSON.stringify(INITIAL_SOURCES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PLANTS)) {
      localStorage.setItem(STORAGE_KEYS.PLANTS, JSON.stringify(INITIAL_PLANT_RECORDS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ENTRIES)) {
      localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(INITIAL_KNOWLEDGE_ENTRIES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.QUESTIONS)) {
      localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(INITIAL_QUIZ_QUESTIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ATTEMPTS)) {
      localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.FEEDBACK)) {
      localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACTIVITY)) {
      const initialActivities: ActivityHistoryItem[] = [
        {
          id: 'act-init-1',
          actionType: 'view_entry',
          title: 'Explored Tridosha Siddhanta',
          details: 'Reviewed foundational concept definitions and shloka citations.',
          timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
        },
        {
          id: 'act-init-2',
          actionType: 'view_plant',
          title: 'Inspected Haridra (Turmeric) Botanical Monograph',
          details: 'Checked Zingiberaceae taxonomy and API Part I monograph.',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
        }
      ];
      localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(initialActivities));
    }
  }

  public getSources(): Source[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SOURCES);
      return raw ? JSON.parse(raw) : INITIAL_SOURCES;
    } catch {
      return INITIAL_SOURCES;
    }
  }

  public getSourceById(id: string): Source | undefined {
    return this.getSources().find(s => s.id === id);
  }

  public getKnowledgeEntries(): KnowledgeEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ENTRIES);
      return raw ? JSON.parse(raw) : INITIAL_KNOWLEDGE_ENTRIES;
    } catch {
      return INITIAL_KNOWLEDGE_ENTRIES;
    }
  }

  public getKnowledgeEntryById(id: string): KnowledgeEntry | undefined {
    return this.getKnowledgeEntries().find(e => e.id === id);
  }

  public getKnowledgeEntryBySlug(slug: string): KnowledgeEntry | undefined {
    return this.getKnowledgeEntries().find(e => e.slug === slug);
  }

  public getPlantRecords(): PlantRecord[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PLANTS);
      return raw ? JSON.parse(raw) : INITIAL_PLANT_RECORDS;
    } catch {
      return INITIAL_PLANT_RECORDS;
    }
  }

  public getPlantRecordById(id: string): PlantRecord | undefined {
    return this.getPlantRecords().find(p => p.id === id);
  }

  public getPlantRecordByEntryId(entryId: string): PlantRecord | undefined {
    return this.getPlantRecords().find(p => p.knowledgeEntryId === entryId);
  }

  public getSourcesForEntry(entryId: string): { source: Source; relevantSectionOrPage: string; relationshipNote: string }[] {
    const entry = this.getKnowledgeEntryById(entryId);
    if (!entry) return [];
    const allSources = this.getSources();
    return entry.sources.map(ref => {
      const src = allSources.find(s => s.id === ref.sourceId) || {
        id: ref.sourceId,
        title: 'Referenced Classical Source',
        authorOrOrganization: 'Traditional Source Reference',
        publicationDetails: ref.relationshipNote,
        sourceType: 'Classical Text',
        isVerifiedUrl: false
      };
      return {
        source: src,
        relevantSectionOrPage: ref.relevantSectionOrPage,
        relationshipNote: ref.relationshipNote
      };
    });
  }

  public getQuizQuestions(topic?: string): QuizQuestion[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
      const all: QuizQuestion[] = raw ? JSON.parse(raw) : INITIAL_QUIZ_QUESTIONS;
      if (!topic || topic === 'All Topics') return all;
      return all.filter(q => q.topic.toLowerCase() === topic.toLowerCase());
    } catch {
      return INITIAL_QUIZ_QUESTIONS;
    }
  }

  public getQuizAttempts(): QuizAttempt[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ATTEMPTS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  public recordQuizAttempt(attempt: Omit<QuizAttempt, 'id' | 'attemptedAt'>): QuizAttempt {
    const attempts = this.getQuizAttempts();
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: `attempt-${Date.now()}`,
      attemptedAt: new Date().toISOString()
    };
    attempts.unshift(newAttempt);
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(attempts));

    this.recordActivity(
      'quiz_completed',
      `Completed Quiz: ${attempt.topic}`,
      `Scored ${attempt.score}/${attempt.totalQuestions} (${attempt.percentage}%)`
    );

    return newAttempt;
  }

  public getFeedbackRecords(): FeedbackRecord[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.FEEDBACK);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  public submitFeedback(feedback: Omit<FeedbackRecord, 'id' | 'submittedAt'>): FeedbackRecord {
    const records = this.getFeedbackRecords();
    const newRecord: FeedbackRecord = {
      ...feedback,
      id: `fb-${Date.now()}`,
      submittedAt: new Date().toISOString()
    };
    records.unshift(newRecord);
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(records));
    return newRecord;
  }

  public getActivityHistory(): ActivityHistoryItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ACTIVITY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  public recordActivity(actionType: ActivityHistoryItem['actionType'], title: string, details?: string): void {
    try {
      const activities = this.getActivityHistory();
      const newItem: ActivityHistoryItem = {
        id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        actionType,
        title,
        details,
        timestamp: new Date().toISOString()
      };
      // Keep last 30 activities
      const updated = [newItem, ...activities].slice(0, 30);
      localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(updated));
    } catch {
      // safe fallback
    }
  }

  public getAnalyticsSummary() {
    const entries = this.getKnowledgeEntries();
    const plants = this.getPlantRecords();
    const sources = this.getSources();
    const attempts = this.getQuizAttempts();
    const feedback = this.getFeedbackRecords();
    const questions = this.getQuizQuestions();

    const verifiedEntries = entries.filter(e => e.reviewStatus === 'Source Verified').length;
    const reviewedEntries = entries.filter(e => e.reviewStatus === 'Reviewed Against Cited Edition').length;

    const totalQuizzes = attempts.length;
    const avgScore = totalQuizzes > 0
      ? Math.round(attempts.reduce((acc, curr) => acc + curr.percentage, 0) / totalQuizzes)
      : 0;

    const categoryDistribution: Record<string, number> = {};
    entries.forEach(e => {
      categoryDistribution[e.category] = (categoryDistribution[e.category] || 0) + 1;
    });

    const topicDistribution: Record<string, number> = {};
    questions.forEach(q => {
      topicDistribution[q.topic] = (topicDistribution[q.topic] || 0) + 1;
    });

    return {
      totalEntries: entries.length,
      verifiedEntries,
      reviewedEntries,
      totalPlants: plants.length,
      totalSources: sources.length,
      totalQuestions: questions.length,
      totalQuizzesAttempted: totalQuizzes,
      averageQuizScore: avgScore,
      totalFeedbackCount: feedback.length,
      categoryDistribution,
      topicDistribution
    };
  }

  public resetToDefaultSeed(): void {
    localStorage.setItem(STORAGE_KEYS.SOURCES, JSON.stringify(INITIAL_SOURCES));
    localStorage.setItem(STORAGE_KEYS.PLANTS, JSON.stringify(INITIAL_PLANT_RECORDS));
    localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(INITIAL_KNOWLEDGE_ENTRIES));
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(INITIAL_QUIZ_QUESTIONS));
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify([]));
  }
}

export const db = new DatabaseService();
