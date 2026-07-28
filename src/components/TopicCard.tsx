import type { Topic } from '@/lib/types';
import { ArrowUpRight, BookOpen, Brain, Target } from 'lucide-react';

interface Props {
  topic: Topic;
  onClick: (id: string) => void;
  compact?: boolean;
}

const categoryLabels: Record<string, string> = {
  programming: 'prg',
  framework: 'frm',
  architecture: 'arc',
  tool: 'tls',
  devops: 'dev',
  database: 'db',
  security: 'sec',
  'design-pattern': 'ptr',
  testing: 'tst',
  concept: 'cpt',
  'business-domain': 'biz',
};

const categoryColors: Record<string, string> = {
  programming: 'text-[#3da44d] bg-[#3da44d]/10 border-[#3da44d]/20',
  framework: 'text-[#d4a017] bg-[#d4a017]/10 border-[#d4a017]/20',
  architecture: 'text-[#4a7db4] bg-[#4a7db4]/10 border-[#4a7db4]/20',
  tool: 'text-[#9b6bb4] bg-[#9b6bb4]/10 border-[#9b6bb4]/20',
  devops: 'text-[#d4755e] bg-[#d4755e]/10 border-[#d4755e]/20',
  database: 'text-[#5ea8a0] bg-[#5ea8a0]/10 border-[#5ea8a0]/20',
};

export function TopicCard({ topic, onClick, compact }: Props) {
  const label = categoryLabels[topic.category] ?? 'oth';
  const colorClass = categoryColors[topic.category] ?? 'text-[#6b6b6b] bg-[#6b6b6b]/10 border-[#6b6b6b]/20';

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-[#3da44d]';
    if (score >= 40) return 'text-[#d4a017]';
    return 'text-[#b0aca0]';
  };

  return (
    <button
      onClick={() => onClick(topic.id)}
      className="w-full text-left group rounded-sm border border-[#d4d0c8] bg-[#faf9f5] hover:border-[#3da44d]/40 hover:bg-[#f5f3ed] transition-all duration-200"
    >
      <div className={compact ? 'p-2.5' : 'p-3'}>
        {/* Header row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm border ${colorClass}`}
            >
              {label}
            </span>
            <h3 className={`font-mono font-medium text-[#2a2a2a] truncate ${compact ? 'text-xs' : 'text-sm'}`}>
              {topic.name}
            </h3>
          </div>
          <ArrowUpRight className={`shrink-0 text-[#b0aca0] group-hover:text-[#3da44d] transition-colors ${compact ? 'size-3' : 'size-3.5'}`} />
        </div>

        {/* Score row */}
        {!compact && (
          <div className="mt-2 flex items-center gap-3 text-[11px] text-[#6b6b6b]">
            <div className="flex items-center gap-1">
              <Brain className="size-3" />
              <span className={getScoreColor(topic.currentScore)}>
                {topic.currentScore}%
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Target className="size-3" />
              <span className={getScoreColor(topic.confidencePercent)}>
                {topic.confidencePercent}%
              </span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="size-3" />
              <span className="text-[#b0aca0]">{topic.estimatedHours}h</span>
            </div>
          </div>
        )}

        {/* Difficulty bar */}
        <div className={`flex items-center gap-2 ${compact ? 'mt-1.5' : 'mt-2'}`}>
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((d) => (
              <div
                key={d}
                className={`h-1 w-3 rounded-sm transition-colors ${
                  d <= topic.difficulty ? 'bg-[#d4a017]' : 'bg-[#ecebe4]'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] text-[#b0aca0]">L{topic.difficulty}</span>

          {/* Status dot */}
          <span className="ml-auto flex items-center gap-1">
            <span
              className={`inline-block w-1.5 h-1.5 rounded-full ${
                topic.evaluationStatus === 'evaluated'
                  ? 'bg-[#3da44d]'
                  : topic.evaluationStatus === 'pending'
                    ? 'bg-[#d4a017]'
                    : 'bg-[#b0aca0]'
              }`}
            />
            <span className="text-[10px] text-[#b0aca0]">
              {topic.evaluationStatus}
            </span>
          </span>
        </div>
      </div>
    </button>
  );
}
