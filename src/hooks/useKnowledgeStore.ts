import { useCallback, useEffect, useRef, useState } from 'react';
import type { Topic, KnowledgeEdge, UserProfile, ProgressSnapshot, Goal } from '@/lib/types';
import {
  getAllTopics,
  getTopic,
  putTopic,
  searchTopics,
  topicExists,
  getAllEdges,
  putEdge,
  getEdgesForTopic,
  clearEdges,
  getProfile,
  saveProfile,
  getAllGoals,
  putGoal,
  getProgressHistory,
  saveProgressSnapshot,
  isSeeded,
  seedTopics,
} from '@/lib/db';
import {
  createTopic,
  generateEdgesForTopic,
  calculateTopicScore,
  recalculateProfile,
  generateProgressSnapshot,
  simulateResearch,
  detectGaps,
} from '@/lib/knowledge-engine';
import { seedTopics as mockSeedTopics, seedEdges, defaultProfile, seedProgressHistory } from '@/lib/mock-data';

let initialised = false;

export function useKnowledgeStore() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [edges, setEdges] = useState<KnowledgeEdge[]>([]);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [progressHistory, setProgressHistory] = useState<ProgressSnapshot[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [searchResults, setSearchResults] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const initRef = useRef(false);

  // ── Initialise database with seed data ──

  useEffect(() => {
    if (initRef.current || initialised) return;
    initRef.current = true;
    initialised = true;

    (async () => {
      try {
        const seeded = await isSeeded();
        if (!seeded) {
          // First visit — seed with mock data
          await seedTopics(mockSeedTopics as Topic[]);
          for (const edge of seedEdges) {
            await putEdge(edge);
          }
          await saveProfile(defaultProfile);
          for (const snapshot of seedProgressHistory) {
            await saveProgressSnapshot(snapshot);
          }
        }

        // Load data
        const [allTopics, allEdges, savedProfile, allGoals, history] = await Promise.all([
          getAllTopics(),
          getAllEdges(),
          getProfile(),
          getAllGoals(),
          getProgressHistory(),
        ]);

        setTopics(allTopics);
        setEdges(allEdges);
        if (savedProfile) setProfile(savedProfile);
        setGoals(allGoals);
        setProgressHistory(history);
        setLoaded(true);
      } catch (err) {
        console.error('Failed to initialise knowledge store:', err);
        setLoaded(true);
      }
    })();
  }, []);

  // ── Persist topics when they change ──

  const persistTopics = useCallback(async (updatedTopics: Topic[]) => {
    setTopics(updatedTopics);
    for (const topic of updatedTopics) {
      await putTopic(topic);
    }
    // Recalculate profile
    const currentProfile = await getProfile();
    if (currentProfile) {
      const newProfile = recalculateProfile(updatedTopics, currentProfile);
      await saveProfile(newProfile);
      setProfile(newProfile);

      // Save progress snapshot
      const snapshot = generateProgressSnapshot(updatedTopics, newProfile);
      await saveProgressSnapshot(snapshot);
      setProgressHistory((prev) => {
        const existing = prev.find((p) => p.date === snapshot.date);
        if (existing) {
          return prev.map((p) => (p.date === snapshot.date ? snapshot : p));
        }
        return [...prev, snapshot];
      });
    }
  }, []);

  // ── Add a new topic ──

  const addTopic = useCallback(
    async (name: string, description?: string) => {
      const existing = await topicExists(name);
      if (existing) {
        setSelectedTopic(existing);
        return existing;
      }

      const newTopic = createTopic(name, description);
      const researchedTopic = simulateResearch(newTopic, topics);

      // Generate edges
      const newEdges = generateEdgesForTopic(researchedTopic, topics);
      for (const edge of newEdges) {
        await putEdge(edge);
      }
      setEdges((prev) => [...prev, ...newEdges]);

      const updatedTopics = [...topics, researchedTopic];
      await persistTopics(updatedTopics);
      setSelectedTopic(researchedTopic);
      return researchedTopic;
    },
    [topics, persistTopics]
  );

  // ── Update topic evaluation ──

  const updateTopicEvaluation = useCallback(
    async (
      topicId: string,
      updates: Partial<Pick<Topic, 'knowledgePercent' | 'confidencePercent' | 'evidence' | 'evaluationStatus'>>
    ) => {
      const topic = topics.find((t) => t.id === topicId);
      if (!topic) return;

      const updatedTopic: Topic = {
        ...topic,
        ...updates,
        currentScore: calculateTopicScore({ ...topic, ...updates }),
        lastUpdated: Date.now(),
        gaps: detectGaps({ ...topic, ...updates }, topics),
      };

      const updatedTopics = topics.map((t) => (t.id === topicId ? updatedTopic : t));
      await persistTopics(updatedTopics);
      setSelectedTopic(updatedTopic);
    },
    [topics, persistTopics]
  );

  // ── Search ──

  const search = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    const results = await searchTopics(query);
    setSearchResults(results);
  }, []);

  // ── Select topic ──

  const selectTopic = useCallback(
    async (id: string) => {
      const topic = await getTopic(id);
      setSelectedTopic(topic ?? null);
    },
    []
  );

  // ── Get related edges ──

  const getRelatedEdges = useCallback(
    async (topicId: string): Promise<KnowledgeEdge[]> => {
      return getEdgesForTopic(topicId);
    },
    []
  );

  // ── Get related topics ──

  const getRelatedTopics = useCallback(
    (topicId: string): Topic[] => {
      const relevantEdges = edges.filter(
        (e) => e.sourceId === topicId || e.targetId === topicId
      );
      const relatedIds = new Set<string>();
      for (const edge of relevantEdges) {
        relatedIds.add(edge.sourceId === topicId ? edge.targetId : edge.sourceId);
      }
      return topics.filter((t) => relatedIds.has(t.id));
    },
    [edges, topics]
  );

  // ── Add evidence ──

  const addEvidence = useCallback(
    async (
      topicId: string,
      evidence: { type: Topic['evidence'][0]['type']; description: string; score?: number }
    ) => {
      const topic = topics.find((t) => t.id === topicId);
      if (!topic) return;

      const newEvidence = {
        ...evidence,
        timestamp: Date.now(),
      };

      const updatedTopic: Topic = {
        ...topic,
        evidence: [...topic.evidence, newEvidence],
        evaluationStatus: 'evaluated',
        lastUpdated: Date.now(),
      };
      updatedTopic.currentScore = calculateTopicScore(updatedTopic);

      const updatedTopics = topics.map((t) => (t.id === topicId ? updatedTopic : t));
      await persistTopics(updatedTopics);
      setSelectedTopic(updatedTopic);
    },
    [topics, persistTopics]
  );

  return {
    // State
    topics,
    edges,
    profile,
    goals,
    progressHistory,
    loaded,
    searchResults,
    selectedTopic,

    // Actions
    addTopic,
    updateTopicEvaluation,
    search,
    selectTopic,
    getRelatedEdges,
    getRelatedTopics,
    addEvidence,
    setSelectedTopic,
    setSearchResults,
  };
}
