import { useNavigate } from 'react-router';
import { TopBar } from '@/components/TopBar';
import { GraphView } from '@/components/GraphView';
import { useKnowledgeStore } from '@/hooks/useKnowledgeStore';
import { GitBranch, Loader2, Info } from 'lucide-react';
import { useState } from 'react';
import { TopicCard } from '@/components/TopicCard';

export default function Graph() {
  const navigate = useNavigate();
  const { topics, edges, loaded, selectTopic, selectedTopic } = useKnowledgeStore();
  const [showInfo, setShowInfo] = useState(false);

  const handleSelectTopic = (id: string) => {
    navigate(`/topic/${id}`);
  };

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#f8f6f0] flex items-center justify-center font-mono">
        <div className="text-center">
          <Loader2 className="size-5 animate-spin text-[#3da44d] mx-auto mb-3" />
          <p className="text-xs text-[#6b6b6b]">loading graph...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f6f0] font-mono">
      <TopBar />

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#b0aca0] mb-1">
              <GitBranch className="size-3" />
              <span>graph</span>
              <span className="text-[#d4d0c8]">/</span>
              <span className="text-[#3da44d]">knowledge graph visualization</span>
            </div>
            <h1 className="text-xl font-bold text-[#2a2a2a]">
              Knowledge Graph
            </h1>
          </div>
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="p-1.5 rounded-sm text-[#b0aca0] hover:text-[#2a2a2a] hover:bg-[#e8e6df] transition-colors"
          >
            <Info className="size-4" />
          </button>
        </div>

        {/* Info panel */}
        {showInfo && (
          <div className="mb-4 p-3 rounded-sm border border-[#d4d0c8] bg-[#faf9f5] text-[11px] text-[#6b6b6b] leading-relaxed">
            <p>
              <strong className="text-[#2a2a2a]">Node size:</strong> topic score (larger = higher score)
            </p>
            <p>
              <strong className="text-[#2a2a2a]">Node color:</strong> category (see legend below)
            </p>
            <p>
              <strong className="text-[#2a2a2a]">Edge weight:</strong> relationship strength
            </p>
            <p>
              <strong className="text-[#2a2a2a]">Dashed ring:</strong> score indicator around each node
            </p>
            <p className="mt-1 text-[#b0aca0]">Click any node to view its details. Hover an edge to see the relationship type.</p>
          </div>
        )}

        {/* Graph */}
        <GraphView
          topics={topics}
          edges={edges}
          onSelectTopic={handleSelectTopic}
          selectedId={selectedTopic?.id}
        />

        {/* Topic list below graph */}
        {topics.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xs font-medium text-[#2a2a2a] mb-3">
              All Topics ({topics.length})
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              {topics.map((topic) => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  onClick={handleSelectTopic}
                  compact
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {topics.length === 0 && (
          <div className="text-center py-16 border border-dashed border-[#d4d0c8] rounded-sm mt-4">
            <GitBranch className="size-8 text-[#d4d0c8] mx-auto mb-3" />
            <p className="text-sm text-[#6b6b6b] mb-1">No topics yet</p>
            <p className="text-[11px] text-[#b0aca0]">
              Add topics from the Knowledge Explorer to build your graph
            </p>
            <button
              onClick={() => navigate('/knowledge')}
              className="mt-4 px-3 py-1.5 rounded-sm text-xs font-medium bg-[#3da44d] text-white hover:bg-[#35943e] transition-colors"
            >
              Go to Explorer
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
