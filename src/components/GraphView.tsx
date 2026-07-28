import { useMemo, useState } from 'react';
import type { Topic, KnowledgeEdge } from '@/lib/types';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface Props {
  topics: Topic[];
  edges: KnowledgeEdge[];
  onSelectTopic: (id: string) => void;
  selectedId?: string | null;
}

interface Position {
  x: number;
  y: number;
}

interface LayoutNode extends Position {
  id: string;
  name: string;
  category: string;
  score: number;
}

export function GraphView({ topics, edges, onSelectTopic, selectedId }: Props) {
  const [zoom, setZoom] = useState(1);
  const [hoveredEdge, setHoveredEdge] = useState<string | null>(null);

  // Compute layout positions
  const nodes = useMemo(() => {
    const layout: LayoutNode[] = [];
    const centerX = 350;
    const centerY = 250;
    const radius = 180;
    const count = topics.length;

    // Place related topics in concentric rings based on connectedness
    const connectedCounts = new Map<string, number>();
    for (const edge of edges) {
      connectedCounts.set(edge.sourceId, (connectedCounts.get(edge.sourceId) ?? 0) + 1);
      connectedCounts.set(edge.targetId, (connectedCounts.get(edge.targetId) ?? 0) + 1);
    }

    // Sort by connectedness
    const sorted = [...topics].sort(
      (a, b) => (connectedCounts.get(b.id) ?? 0) - (connectedCounts.get(a.id) ?? 0)
    );

    sorted.forEach((topic, i) => {
      const connections = connectedCounts.get(topic.id) ?? 1;
      const ringRadius = radius * (1 - Math.min(connections, 5) / 7);
      const angle = (2 * Math.PI * i) / count - Math.PI / 2 + (connections % 3) * 0.3;
      layout.push({
        id: topic.id,
        name: topic.name,
        category: topic.category,
        score: topic.currentScore,
        x: centerX + ringRadius * Math.cos(angle),
        y: centerY + ringRadius * Math.sin(angle),
      });
    });

    return layout;
  }, [topics, edges]);

  const nodeMap = useMemo(() => {
    const map = new Map<string, LayoutNode>();
    for (const node of nodes) map.set(node.id, node);
    return map;
  }, [nodes]);

  // Edge paths
  const edgePaths = useMemo(() => {
    return edges.map((edge) => {
      const source = nodeMap.get(edge.sourceId);
      const target = nodeMap.get(edge.targetId);
      if (!source || !target) return null;

      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const midX = (source.x + target.x) / 2;
      const midY = (source.y + target.y) / 2;
      const curve = 30 * (1 - edge.strength);
      return {
        key: `${edge.sourceId}-${edge.targetId}`,
        sourceId: edge.sourceId,
        targetId: edge.targetId,
        strength: edge.strength,
        relationship: edge.relationship,
        d: `M${source.x},${source.y} Q${midX + (dx * curve) / 100},${midY - (dy * curve) / 100} ${target.x},${target.y}`,
      };
    }).filter(Boolean) as {
      key: string;
      sourceId: string;
      targetId: string;
      strength: number;
      relationship: string;
      d: string;
    }[];
  }, [nodes, edges]);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      programming: '#3da44d',
      framework: '#d4a017',
      architecture: '#4a7db4',
      tool: '#9b6bb4',
      devops: '#d4755e',
      database: '#5ea8a0',
      security: '#b45454',
      'design-pattern': '#6b9e4a',
    };
    return colors[category] ?? '#999999';
  };

  return (
    <div className="relative font-mono">
      {/* Controls */}
      <div className="absolute top-2 right-2 z-10 flex items-center gap-1">
        <button
          onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
          className="p-1 rounded-sm bg-[#faf9f5] border border-[#d4d0c8] text-[#6b6b6b] hover:text-[#2a2a2a] hover:bg-[#e8e6df] transition-all"
        >
          <ZoomIn className="size-3.5" />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
          className="p-1 rounded-sm bg-[#faf9f5] border border-[#d4d0c8] text-[#6b6b6b] hover:text-[#2a2a2a] hover:bg-[#e8e6df] transition-all"
        >
          <ZoomOut className="size-3.5" />
        </button>
        <button
          onClick={() => setZoom(1)}
          className="p-1 rounded-sm bg-[#faf9f5] border border-[#d4d0c8] text-[#6b6b6b] hover:text-[#2a2a2a] hover:bg-[#e8e6df] transition-all"
        >
          <Maximize2 className="size-3.5" />
        </button>
        <span className="ml-1 text-[10px] text-[#b0aca0]">
          {Math.round(zoom * 100)}%
        </span>
      </div>

      {/* Graph SVG */}
      <div className="overflow-hidden rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
        <svg
          viewBox="0 0 700 500"
          className="w-full h-auto"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
        >
          {/* Grid pattern */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ecebe4" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="700" height="500" fill="url(#grid)" />

          {/* Edges */}
          {edgePaths.map((edge) => {
            const isHovered = hoveredEdge === edge.key;
            const isConnectedToSelected =
              selectedId && (edge.sourceId === selectedId || edge.targetId === selectedId);
            return (
              <g key={edge.key}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke={
                    isHovered
                      ? '#3da44d'
                      : isConnectedToSelected
                        ? '#d4a017'
                        : '#d4d0c8'
                  }
                  strokeWidth={isHovered ? 2 : 0.5 + edge.strength * 1.5}
                  strokeOpacity={isConnectedToSelected ? 0.8 : 0.4}
                  className="transition-all duration-200"
                  onMouseEnter={() => setHoveredEdge(edge.key)}
                  onMouseLeave={() => setHoveredEdge(null)}
                />
                {/* Relationship label */}
                {isHovered && (
                  <text
                    x={
                      (nodeMap.get(edge.sourceId)!.x +
                        nodeMap.get(edge.targetId)!.x) /
                      2
                    }
                    y={
                      (nodeMap.get(edge.sourceId)!.y +
                        nodeMap.get(edge.targetId)!.y) /
                      2 -
                      8
                    }
                    textAnchor="middle"
                    className="text-[8px] fill-[#3da44d]"
                    fontSize="8"
                  >
                    {edge.relationship}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const isSelected = node.id === selectedId;
            const color = getCategoryColor(node.category);
            const size = isSelected ? 12 : 8 + (node.score / 100) * 6;

            return (
              <g
                key={node.id}
                onClick={() => onSelectTopic(node.id)}
                className="cursor-pointer"
              >
                {/* Glow for selected */}
                {isSelected && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={size + 6}
                    fill="none"
                    stroke={color}
                    strokeWidth={2}
                    strokeOpacity={0.3}
                    className="animate-pulse"
                  />
                )}
                {/* Node circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={size}
                  fill={color}
                  fillOpacity={isSelected ? 1 : 0.7}
                  stroke={isSelected ? '#2a2a2a' : 'none'}
                  strokeWidth={isSelected ? 2 : 0}
                  className="transition-all duration-200 hover:fill-opacity-100"
                />
                {/* Score ring */}
                {node.score > 0 && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={size + 3}
                    fill="none"
                    stroke={color}
                    strokeWidth={1}
                    strokeDasharray={`${(node.score / 100) * 40} 40`}
                    strokeOpacity={0.5}
                  />
                )}
                {/* Label */}
                <text
                  x={node.x}
                  y={node.y + size + 14}
                  textAnchor="middle"
                  className="text-[9px] fill-[#6b6b6b]"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {node.name.length > 18
                    ? node.name.slice(0, 16) + '…'
                    : node.name}
                </text>
                {/* Score */}
                <text
                  x={node.x}
                  y={node.y + 1}
                  textAnchor="middle"
                  className="text-[7px] fill-white"
                  fontSize="7"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {node.score}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-2 flex flex-wrap gap-3 text-[10px] text-[#6b6b6b]">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#3da44d]" />
          programming
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#d4a017]" />
          framework
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#4a7db4]" />
          architecture
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#9b6bb4]" />
          tool
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#d4755e]" />
          devops
        </span>
      </div>
    </div>
  );
}
