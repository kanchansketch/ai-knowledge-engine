import { useNavigate } from 'react-router';
import { TopBar } from '@/components/TopBar';
import { KnowledgeInput } from '@/components/KnowledgeInput';
import { TopicCard } from '@/components/TopicCard';
import { GraphView } from '@/components/GraphView';
import { useKnowledgeStore } from '@/hooks/useKnowledgeStore';
import { Brain, Search, List, Grid, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function KnowledgeGraph() {
  const {
    topics,
    edges,
    loaded,
    addTopic,
    search,
    searchResults,
    selectTopic,
    selectedTopic,
    setSearchResults,
  } = useKnowledgeStore();

  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'graph' | 'list'>('list');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    search(query);
  };

  const handleSelectTopic = (id: string) => {
    navigate(`/topic/${id}`);
  };

  const displayTopics = searchQuery && searchResults.length > 0 ? searchResults : topics;

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#f8f6f0] flex items-center justify-center font-mono">
        <div className="text-center">
          <Loader2 className="size-5 animate-spin text-[#3da44d] mx-auto mb-3" />
          <p className="text-xs text-[#6b6b6b]">initialising knowledge engine...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f6f0] font-mono">
      <TopBar />

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs text-[#b0aca0] mb-1">
            <Brain className="size-3" />
            <span>knowledge graph</span>
            <span className="text-[#d4d0c8]">/</span>
            <span className="text-[#3da44d]">{topics.length} topics</span>
          </div>
          <h1 className="text-xl font-bold text-[#2a2a2a]">
            Topic Explorer
          </h1>
        </div>

        {/* Input */}
        <div className="mb-6">
          <KnowledgeInput onAdd={async (name, desc) => { await addTopic(name, desc); }} disabled={!loaded} />
        </div>

        {/* Search bar */}
        <div className="mb-4 flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#b0aca0]" />
            <input
              type="text"
              placeholder="filter topics..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-sm border border-[#d4d0c8] bg-[#faf9f5] text-[#2a2a2a] placeholder:text-[#b0aca0] outline-none focus:border-[#3da44d] focus:ring-1 focus:ring-[#3da44d]/30 transition-all"
            />
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 border border-[#d4d0c8] rounded-sm bg-[#faf9f5] p-0.5">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-sm transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#e8e6df] text-[#2a2a2a]'
                  : 'text-[#b0aca0] hover:text-[#6b6b6b]'
              }`}
            >
              <List className="size-3.5" />
            </button>
            <button
              onClick={() => setViewMode('graph')}
              className={`p-1.5 rounded-sm transition-colors ${
                viewMode === 'graph'
                  ? 'bg-[#e8e6df] text-[#2a2a2a]'
                  : 'text-[#b0aca0] hover:text-[#6b6b6b]'
              }`}
            >
              <Grid className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Content */}
        {displayTopics.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-[#d4d0c8] rounded-sm">
            <Brain className="size-8 text-[#d4d0c8] mx-auto mb-3" />
            <p className="text-sm text-[#6b6b6b] mb-1">No topics found</p>
            <p className="text-[11px] text-[#b0aca0]">
              {searchQuery
                ? 'Try a different search term'
                : 'Enter a topic above to start building your knowledge graph'}
            </p>
          </div>
        ) : viewMode === 'graph' ? (
          <GraphView
            topics={displayTopics}
            edges={edges}
            onSelectTopic={handleSelectTopic}
            selectedId={selectedTopic?.id}
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {displayTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                onClick={handleSelectTopic}
              />
            ))}
          </div>
        )}

        {/* Stats bar */}
        <div className="mt-6 flex flex-wrap gap-4 text-[11px] text-[#6b6b6b] border-t border-[#d4d0c8] pt-4">
          <div>
            <span className="text-[#b0aca0]">topics: </span>
            <span className="text-[#2a2a2a] font-medium">{topics.length}</span>
          </div>
          <div>
            <span className="text-[#b0aca0]">edges: </span>
            <span className="text-[#2a2a2a] font-medium">{edges.length}</span>
          </div>
          <div>
            <span className="text-[#b0aca0]">evaluated: </span>
            <span className="text-[#2a2a2a] font-medium">
              {topics.filter((t) => t.evaluationStatus === 'evaluated').length}
            </span>
          </div>
          <div>
            <span className="text-[#b0aca0]">pending: </span>
            <span className="text-[#d4a017] font-medium">
              {topics.filter((t) => t.evaluationStatus === 'pending').length}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
