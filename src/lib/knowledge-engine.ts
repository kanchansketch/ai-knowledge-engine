import type {
  Topic,
  KnowledgeEdge,
  UserProfile,
  ProgressSnapshot,
  Category,
  Difficulty,
  EvaluationStatus,
  Evidence,
  Gap,
  Goal,
} from './types';

let idCounter = 0;
function generateId(): string {
  return `topic-${Date.now()}-${++idCounter}`;
}

// ── Category detection based on topic name/description ──

function detectCategory(name: string, description: string): Category {
  const lower = `${name} ${description}`.toLowerCase();
  const mappings: [RegExp, Category][] = [
    [/framework|spring|react|angular|vue|django|rails|express|next/i, 'framework'],
    [/docker|kubernetes|terraform|ansible|jenkins|ci\/cd|devops/i, 'devops'],
    [/database|sql|sql|mongodb|postgres|redis|cassandra/i, 'database'],
    [/kubernetes|docker|container|orchestration/i, 'infrastructure'],
    [/security|oauth|authentication|encryption|vulnerability/i, 'security'],
    [/design pattern|singleton|factory|observer|strategy/i, 'design-pattern'],
    [/testing|test|junit|mockito|jest|cypress/i, 'testing'],
    [/machine learning|deep learning|ai|neural|nlp|tensorflow/i, 'ai-ml'],
    [/soft skill|leadership|communication|management/i, 'soft-skill'],
    [/architecture|microservice|event-driven|soa|monolith/i, 'architecture'],
    [/tool|plugin|extension|cli/i, 'tool'],
    [/concept|principle|theory|paradigm/i, 'concept'],
    [/project|app|system|platform/i, 'project'],
    [/certification|cert|exam/i, 'certification'],
    [/banking|finance|payment|transaction|compliance/i, 'business-domain'],
  ];
  for (const [pattern, category] of mappings) {
    if (pattern.test(lower)) return category;
  }
  return 'programming';
}

function estimateDifficulty(name: string, description: string): Difficulty {
  const lower = `${name} ${description}`.toLowerCase();
  let score = 2;
  if (/concurrency|parallel|distributed/.test(lower)) score += 1;
  if (/advanced|architecture|internals/.test(lower)) score += 1;
  if (/reactive|optimization/.test(lower)) score += 1;
  if (/complex|enterprise/.test(lower)) score += 1;
  return Math.min(5, Math.max(1, score)) as Difficulty;
}

function generateAliases(name: string): string[] {
  const aliases: string[] = [];
  // Add common variations
  const parts = name.split(/\s+/);
  if (parts.length > 1) {
    const acronym = parts.map((p) => p[0]).join('');
    aliases.push(acronym);
  }
  // Add lowercase variant
  if (name !== name.toLowerCase()) aliases.push(name.toLowerCase());
  // Add framework/library suffix variants
  if (!name.endsWith('JS') && !name.endsWith('js')) {
    aliases.push(`${name} framework`);
  }
  return aliases.slice(0, 4);
}

function estimateImportance(category: Category): number {
  const base: Record<Category, number> = {
    programming: 80,
    framework: 85,
    tool: 70,
    architecture: 85,
    concept: 75,
    'soft-skill': 60,
    'business-domain': 80,
    project: 65,
    certification: 50,
    database: 80,
    infrastructure: 75,
    security: 85,
    'design-pattern': 75,
    testing: 70,
    devops: 75,
    'ai-ml': 80,
    other: 50,
  };
  return base[category] ?? 60;
}

function estimateBankingUsage(category: Category): number {
  const base: Partial<Record<Category, number>> = {
    programming: 75,
    framework: 70,
    tool: 60,
    architecture: 80,
    concept: 60,
    security: 90,
    database: 85,
    'business-domain': 95,
    testing: 75,
    devops: 70,
  };
  return base[category] ?? 40;
}

// ── Main Topic Creation ──

export function createTopic(
  name: string,
  description?: string
): Topic {
  const category = detectCategory(name, description ?? name);
  const desc =
    description ??
    `An exploration of ${name} and its applications in modern software development.`;

  return {
    id: generateId(),
    name,
    aliases: generateAliases(name),
    category,
    subcategory: `${name} → General`,
    description: desc,
    difficulty: estimateDifficulty(name, desc),
    importance: estimateImportance(category),
    enterpriseUsage: estimateImportance(category) - 5,
    bankingUsage: estimateBankingUsage(category),
    interviewFrequency: estimateImportance(category) - 10,
    dependencies: [],
    prerequisites: [],
    learningPath: [`Getting Started with ${name}`, `${name} Fundamentals`, `${name} Advanced`],
    estimatedHours: Math.max(10, estimateDifficulty(name, desc) * 10),
    relatedSkills: [],
    resources: [],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 50,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min: `${name} is a technology/concept in the ${category} domain. ${desc}`,
      study30min: `A focused 30-minute session covering the core concepts of ${name} and practical examples.`,
      deepDive2h: `An in-depth exploration of ${name} covering advanced features, edge cases, and production patterns.`,
      weekendProject: `Build a hands-on project using ${name} to gain practical experience.`,
      enterpriseImplementation: `Implement ${name} in an enterprise context with production-grade patterns.`,
      bankingImplementation: `Apply ${name} in a banking/finance context with appropriate security and compliance considerations.`,
      interviewPreparation: `Key ${name} interview questions covering fundamentals through advanced topics.`,
      commonMistakes: [
        `Not understanding the core concepts of ${name} before diving into implementation`,
        `Over-complicating ${name} usage where simpler alternatives exist`,
        `Ignoring best practices and established patterns for ${name}`,
      ],
      revisionNotes: `Core revision notes for ${name}.`,
      flashcards: [
        {
          question: `What is ${name}?`,
          answer: desc,
          difficulty: 1,
        },
      ],
    },
    gaps: [],
  };
}

// ── Generate knowledge edges for a new topic ──

export function generateEdgesForTopic(
  topic: Topic,
  existingTopics: Topic[]
): KnowledgeEdge[] {
  const edges: KnowledgeEdge[] = [];
  const lowerName = topic.name.toLowerCase();

  for (const existing of existingTopics) {
    const lowerExisting = existing.name.toLowerCase();
    // Check if names share words
    const nameWords = lowerName.split(/\s+/);
    const existingWords = lowerExisting.split(/\s+/);
    const commonWords = nameWords.filter((w) =>
      existingWords.includes(w)
    );

    if (commonWords.length > 0) {
      edges.push({
        sourceId: existing.id,
        targetId: topic.id,
        relationship: 'related',
        strength: commonWords.length / Math.max(nameWords.length, existingWords.length),
      });
    }

    // Same category
    if (existing.category === topic.category && existing.id !== topic.id) {
      edges.push({
        sourceId: existing.id,
        targetId: topic.id,
        relationship: 'related',
        strength: 0.3,
      });
    }
  }

  return edges;
}

// ── Score Calculation ──

export function calculateTopicScore(topic: Topic): number {
  // Weighted combination of knowledge, confidence, and evidence
  const knowledgeWeight = 0.4;
  const confidenceWeight = 0.3;
  const evidenceWeight = 0.3;

  const evidenceScore = Math.min(
    100,
    topic.evidence.length * 10 +
      topic.evidence.reduce((sum, e) => sum + (e.score ?? 50), 0) /
        Math.max(1, topic.evidence.length)
  );

  return Math.round(
    topic.knowledgePercent * knowledgeWeight +
      topic.confidencePercent * confidenceWeight +
      evidenceScore * evidenceWeight
  );
}

export function recalculateProfile(topics: Topic[], profile: UserProfile): UserProfile {
  const categoryScores: Record<string, number[]> = {};
  let totalScore = 0;
  let topicCount = 0;
  const allWeaknesses: string[] = [];
  const allStrengths: string[] = [];
  let totalConfidence = 0;

  for (const topic of topics) {
    const score = topic.currentScore;
    totalScore += score;
    topicCount++;
    totalConfidence += topic.confidencePercent;

    if (!categoryScores[topic.category]) {
      categoryScores[topic.category] = [];
    }
    categoryScores[topic.category].push(score);
  }

  const newCategoryScores: Record<string, number> = {};
  for (const [cat, scores] of Object.entries(categoryScores)) {
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    newCategoryScores[cat] = avg;

    if (avg < 30) {
      allWeaknesses.push(cat);
    } else if (avg > 70) {
      allStrengths.push(cat);
    }
  }

  return {
    ...profile,
    categoryScores: { ...profile.categoryScores, ...newCategoryScores } as UserProfile['categoryScores'],
    overallScore: topicCount > 0 ? Math.round(totalScore / topicCount) : 0,
    weaknesses: allWeaknesses.length > 0 ? allWeaknesses : profile.weaknesses,
    strengths: allStrengths.length > 0 ? allStrengths : profile.strengths,
    confidence: topicCount > 0 ? Math.round(totalConfidence / topicCount) : 0,
  };
}

// ── Generate Progress Snapshot ──

export function generateProgressSnapshot(
  topics: Topic[],
  profile: UserProfile
): ProgressSnapshot {
  const evaluated = topics.filter((t) => t.evaluationStatus === 'evaluated');
  const uniqueCategories = new Set(topics.map((t) => t.category));
  const avgConfidence =
    topics.length > 0
      ? Math.round(
          topics.reduce((s, t) => s + t.confidencePercent, 0) / topics.length
        )
      : 0;

  return {
    date: new Date().toISOString().slice(0, 10),
    overallScore: profile.overallScore,
    topicsStudied: topics.length,
    averageConfidence: avgConfidence,
    categoriesCompleted: uniqueCategories.size,
  };
}

// ── Simulated "AI" Research ──

export function simulateResearch(topic: Topic, existingTopics: Topic[]): Topic {
  // Find related topics
  const relatedIds = existingTopics
    .filter(
      (t) =>
        t.category === topic.category &&
        t.id !== topic.id
    )
    .slice(0, 5)
    .map((t) => t.id);

  const relatedNames = existingTopics
    .filter(
      (t) =>
        t.category === topic.category &&
        t.id !== topic.id
    )
    .slice(0, 5)
    .map((t) => t.name);

  return {
    ...topic,
    dependencies: relatedIds.slice(0, 3),
    relatedSkills: relatedNames,
    knowledgeVersion: topic.knowledgeVersion + 1,
    aiConfidence: Math.min(85, topic.aiConfidence + 25),
  };
}

// ── Generate Adaptive Questions ──

export function generateAdaptiveQuestions(
  topic: Topic,
  level: 1 | 2 | 3 | 4 | 5
): { question: string; expectedAnswer: string }[] {
  const questions: { question: string; expectedAnswer: string }[] = [];

  if (level >= 1) {
    questions.push({
      question: `What is ${topic.name} in simple terms?`,
      expectedAnswer: topic.description,
    });
    questions.push({
      question: `Which category does ${topic.name} belong to?`,
      expectedAnswer: topic.category,
    });
  }

  if (level >= 2) {
    questions.push({
      question: `What are the prerequisites for learning ${topic.name}?`,
      expectedAnswer: topic.prerequisites.length > 0
        ? topic.prerequisites.join(', ')
        : 'No specific prerequisites',
    });
    questions.push({
      question: `How would you use ${topic.name} in a real project?`,
      expectedAnswer: topic.learningPlan.weekendProject,
    });
  }

  if (level >= 3) {
    questions.push({
      question: `Explain a common mistake developers make with ${topic.name}.`,
      expectedAnswer: topic.learningPlan.commonMistakes[0] ?? 'No common mistakes identified',
    });
    questions.push({
      question: `How would you implement ${topic.name} in an enterprise setting?`,
      expectedAnswer: topic.learningPlan.enterpriseImplementation,
    });
  }

  if (level >= 4) {
    questions.push({
      question: `Describe a${topic.name.startsWith('a') ? 'n' : ''} advanced scenario using ${topic.name} and potential pitfalls.`,
      expectedAnswer: `Advanced usage of ${topic.name} requires understanding of ${topic.relatedSkills.slice(0, 3).join(', ') || 'core concepts'}.`,
    });
  }

  if (level >= 5) {
    questions.push({
      question: `How does ${topic.name} compare to alternative approaches? When would you NOT use it?`,
      expectedAnswer: `Consider alternatives based on ${topic.category} requirements. Evaluate tradeoffs in ${topic.relatedSkills.slice(0, 2).join(' and ') || 'performance and maintainability'}.`,
    });
  }

  return questions;
}

// ── Detect Gaps ──

export function detectGaps(topic: Topic, allTopics: Topic[]): Gap[] {
  const gaps: Gap[] = [];

  // Check missing prerequisites
  for (const prereqId of topic.prerequisites) {
    const prereqTopic = allTopics.find((t) => t.id === prereqId);
    if (!prereqTopic || prereqTopic.currentScore < 40) {
      gaps.push({
        type: 'missing-prerequisite',
        description: `Need to strengthen prerequisite: ${prereqTopic?.name ?? prereqId}`,
        severity: 60,
        resolved: false,
      });
    }
  }

  // Knowledge decay check
  const timeSinceUpdate = Date.now() - topic.lastUpdated;
  if (timeSinceUpdate > 90 * 24 * 60 * 60 * 1000) {
    gaps.push({
      type: 'knowledge-decay',
      description: `Knowledge of ${topic.name} may have decayed (last updated ${Math.round(timeSinceUpdate / (24 * 60 * 60 * 1000))} days ago)`,
      severity: 40,
      resolved: false,
    });
  }

  // Confidence gap
  if (topic.confidencePercent < 50 && topic.knowledgePercent > 60) {
    gaps.push({
      type: 'confidence-gap',
      description: `Confidence (${topic.confidencePercent}%) is lower than knowledge (${topic.knowledgePercent}%) — more practice needed`,
      severity: 45,
      resolved: false,
    });
  }

  // Lack of practical evidence
  const hasPracticalEvidence = topic.evidence.some(
    (e) => e.type === 'project' || e.type === 'code-review'
  );
  if (topic.knowledgePercent > 40 && !hasPracticalEvidence) {
    gaps.push({
      type: 'practical-gap',
      description: `No practical project evidence for ${topic.name}`,
      severity: 50,
      resolved: false,
    });
  }

  // Communication gap (no explanations given)
  if (topic.evidence.length === 0) {
    gaps.push({
      type: 'communication-gap',
      description: `No evidence of explaining or discussing ${topic.name}`,
      severity: 30,
      resolved: false,
    });
  }

  return gaps;
}

// ── Goal Alignment ──

export function alignWithGoal(
  topic: Topic,
  goals: Goal[]
): { importance: number; priority: string } {
  if (goals.length === 0) {
    return { importance: 50, priority: 'medium' };
  }

  let maxAlignment = 0;
  for (const goal of goals) {
    const goalKeywords = goal.description.toLowerCase().split(/\s+/);
    const topicText = `${topic.name} ${topic.description} ${topic.relatedSkills}`.toLowerCase();
    const matchCount = goalKeywords.filter((kw) => topicText.includes(kw)).length;
    const alignment = (matchCount / goalKeywords.length) * goal.importance;
    maxAlignment = Math.max(maxAlignment, alignment);
  }

  if (maxAlignment > 80) return { importance: Math.round(maxAlignment), priority: 'critical' };
  if (maxAlignment > 60) return { importance: Math.round(maxAlignment), priority: 'high' };
  if (maxAlignment > 40) return { importance: Math.round(maxAlignment), priority: 'medium' };
  return { importance: Math.round(maxAlignment), priority: 'low' };
}
