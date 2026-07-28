// ── Core Domain Types for the Knowledge & Competency Graph ──

export type Difficulty = 1 | 2 | 3 | 4 | 5;
export type Priority = 'critical' | 'high' | 'medium' | 'low' | 'ignore';
export type EvaluationStatus = 'pending' | 'evaluated' | 'outdated';
export type Category =
  | 'programming'
  | 'framework'
  | 'tool'
  | 'architecture'
  | 'concept'
  | 'soft-skill'
  | 'business-domain'
  | 'project'
  | 'certification'
  | 'database'
  | 'infrastructure'
  | 'security'
  | 'design-pattern'
  | 'testing'
  | 'devops'
  | 'ai-ml'
  | 'other';

export interface Topic {
  id: string;
  name: string;
  aliases: string[];
  category: Category;
  subcategory: string;
  description: string;
  difficulty: Difficulty;
  importance: number; // 0–100
  enterpriseUsage: number; // 0–100
  bankingUsage: number; // 0–100
  interviewFrequency: number; // 0–100
  dependencies: string[]; // topic IDs
  prerequisites: string[]; // topic IDs
  learningPath: string[];
  estimatedHours: number;
  relatedSkills: string[];
  resources: Resource[];
  evaluationStatus: EvaluationStatus;
  lastUpdated: number; // timestamp
  knowledgeVersion: number;
  aiConfidence: number; // 0–100

  // Evaluation
  knowledgePercent: number; // 0–100
  confidencePercent: number; // 0–100
  currentScore: number; // 0–100
  evidence: Evidence[];

  // Learning plan
  learningPlan: LearningPlan;

  // Gap detection
  gaps: Gap[];
}

export interface Resource {
  title: string;
  url: string;
  type: 'article' | 'video' | 'course' | 'book' | 'documentation' | 'tool';
  duration?: string;
  difficulty?: Difficulty;
}

export interface Evidence {
  type: 'note' | 'question' | 'project' | 'code-review' | 'interview' | 'correction';
  description: string;
  timestamp: number;
  score?: number;
}

export interface LearningPlan {
  overview5min: string;
  study30min: string;
  deepDive2h: string;
  weekendProject: string;
  enterpriseImplementation: string;
  bankingImplementation: string;
  interviewPreparation: string;
  commonMistakes: string[];
  revisionNotes: string;
  flashcards: Flashcard[];
}

export interface Flashcard {
  question: string;
  answer: string;
  difficulty: Difficulty;
}

export interface Gap {
  type:
    | 'missing-prerequisite'
    | 'forgotten-concept'
    | 'weak-fundamental'
    | 'repeated-mistake'
    | 'knowledge-decay'
    | 'confidence-gap'
    | 'practical-gap'
    | 'communication-gap'
    | 'architecture-gap'
    | 'production-gap';
  description: string;
  severity: number; // 0–100
  resolved: boolean;
}

export interface KnowledgeEdge {
  sourceId: string;
  targetId: string;
  relationship:
    | 'prerequisite'
    | 'related'
    | 'extends'
    | 'implements'
    | 'depends-on'
    | 'similar-to'
    | 'part-of'
    | 'recommends';
  strength: number; // 0–1
}

export interface UserProfile {
  skillScores: Record<string, number>; // category → score
  categoryScores: Record<Category, number>;
  overallScore: number;
  weaknesses: string[];
  strengths: string[];
  learningHistory: LearningHistoryEntry[];
  goals: Goal[];
  knowledgeGraph: KnowledgeEdge[];
  confidence: number;
}

export interface LearningHistoryEntry {
  topicId: string;
  action: 'studied' | 'evaluated' | 'revised' | 'practiced';
  timestamp: number;
  scoreBefore?: number;
  scoreAfter?: number;
}

export interface Goal {
  id: string;
  description: string;
  targetDate?: number;
  priority: Priority;
  importance: number;
  businessImpact: number;
  promotionImpact: number;
  interviewImpact: number;
  salaryImpact: number;
  dailyUsage: number;
  progress: number; // 0–100
}

export interface ProgressSnapshot {
  date: string; // YYYY-MM-DD
  overallScore: number;
  topicsStudied: number;
  averageConfidence: number;
  categoriesCompleted: number;
}

export interface KnowledgeState {
  topics: Map<string, Topic>;
  edges: KnowledgeEdge[];
  profile: UserProfile;
  progressHistory: ProgressSnapshot[];
}
