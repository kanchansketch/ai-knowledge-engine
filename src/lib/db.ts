import { openDB, type IDBPDatabase } from 'idb';
import type {
  Topic,
  KnowledgeEdge,
  UserProfile,
  ProgressSnapshot,
  Goal,
  Category,
} from './types';

const DB_NAME = 'knowledge-engine';
const DB_VERSION = 1;

interface KnowledgeDB {
  topics: Topic;
  edges: KnowledgeEdge;
  profile: UserProfile;
  goals: Goal;
  progressHistory: ProgressSnapshot;
}

let dbPromise: Promise<IDBPDatabase<KnowledgeDB>> | null = null;

function getDb(): Promise<IDBPDatabase<KnowledgeDB>> {
  if (!dbPromise) {
    dbPromise = openDB<KnowledgeDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('topics')) {
          db.createObjectStore('topics', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('edges')) {
          db.createObjectStore('edges', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('profile')) {
          db.createObjectStore('profile', { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains('goals')) {
          db.createObjectStore('goals', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('progressHistory')) {
          db.createObjectStore('progressHistory', {
            keyPath: 'date',
          });
        }
      },
    });
  }
  return dbPromise;
}

// ── Topics ──

export async function getAllTopics(): Promise<Topic[]> {
  const db = await getDb();
  return db.getAll('topics');
}

export async function getTopic(id: string): Promise<Topic | undefined> {
  const db = await getDb();
  return db.get('topics', id);
}

export async function putTopic(topic: Topic): Promise<void> {
  const db = await getDb();
  await db.put('topics', topic);
}

export async function deleteTopic(id: string): Promise<void> {
  const db = await getDb();
  await db.delete('topics', id);
}

export async function searchTopics(query: string): Promise<Topic[]> {
  const db = await getDb();
  const all = await db.getAll('topics');
  const lower = query.toLowerCase();
  return all.filter(
    (t: Topic) =>
      t.name.toLowerCase().includes(lower) ||
      t.aliases.some((a: string) => a.toLowerCase().includes(lower)) ||
      t.description.toLowerCase().includes(lower) ||
      t.category.toLowerCase().includes(lower)
  );
}

export async function topicExists(name: string): Promise<Topic | undefined> {
  const db = await getDb();
  const all = await db.getAll('topics');
  return all.find(
    (t: Topic) =>
      t.name.toLowerCase() === name.toLowerCase() ||
      t.aliases.some((a: string) => a.toLowerCase() === name.toLowerCase())
  );
}

// ── Edges ──

export async function getAllEdges(): Promise<KnowledgeEdge[]> {
  const db = await getDb();
  return db.getAll('edges');
}

export async function putEdge(edge: KnowledgeEdge): Promise<void> {
  const db = await getDb();
  await db.put('edges', edge);
}

export async function getEdgesForTopic(id: string): Promise<KnowledgeEdge[]> {
  const db = await getDb();
  const all = await db.getAll('edges');
  return all.filter((e) => e.sourceId === id || e.targetId === id);
}

export async function clearEdges(): Promise<void> {
  const db = await getDb();
  await db.clear('edges');
}

// ── Profile ──

export async function getProfile(): Promise<UserProfile | null> {
  const db = await getDb();
  const result = await db.get('profile', 'main');
  return result ?? null;
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  const db = await getDb();
  await db.put('profile', { key: 'main', ...profile });
}

// ── Goals ──

export async function getAllGoals(): Promise<Goal[]> {
  const db = await getDb();
  return db.getAll('goals');
}

export async function putGoal(goal: Goal): Promise<void> {
  const db = await getDb();
  await db.put('goals', goal);
}

// ── Progress History ──

export async function getProgressHistory(): Promise<ProgressSnapshot[]> {
  const db = await getDb();
  return db.getAll('progressHistory');
}

export async function saveProgressSnapshot(
  snapshot: ProgressSnapshot
): Promise<void> {
  const db = await getDb();
  await db.put('progressHistory', snapshot);
}

// ── Seeding ──

export async function isSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.count('topics');
  return count > 0;
}

export async function seedTopics(topics: Topic[]): Promise<void> {
  const db = await getDb();
  const tx = db.transaction('topics', 'readwrite');
  for (const topic of topics) {
    await tx.store.put(topic);
  }
  await tx.done;
}
