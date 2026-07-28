import { TopBar } from '@/components/TopBar';
import { ScoreBar } from '@/components/ScoreBar';
import { useKnowledgeStore } from '@/hooks/useKnowledgeStore';
import type { Category } from '@/lib/types';
import {
  User,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Brain,
  BarChart3,
  ArrowUpRight,
  Clock,
  Zap,
  BookOpen,
  Loader2,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { useMemo } from 'react';

const categoryLabels: Record<string, string> = {
  programming: 'Programming',
  framework: 'Frameworks',
  architecture: 'Architecture',
  tool: 'Tools',
  devops: 'DevOps',
  database: 'Databases',
  security: 'Security',
  'design-pattern': 'Design Patterns',
  testing: 'Testing',
  'soft-skill': 'Soft Skills',
  'business-domain': 'Business Domain',
  concept: 'Concepts',
  project: 'Projects',
  certification: 'Certifications',
  'ai-ml': 'AI / ML',
  infrastructure: 'Infrastructure',
  other: 'Other',
};

export default function Profile() {
  const navigate = useNavigate();
  const { topics, profile, progressHistory, goals, loaded } = useKnowledgeStore();

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#f8f6f0] flex items-center justify-center font-mono">
        <div className="text-center">
          <Loader2 className="size-5 animate-spin text-[#3da44d] mx-auto mb-3" />
          <p className="text-xs text-[#6b6b6b]">loading profile...</p>
        </div>
      </div>
    );
  }

  const totalHours = topics.reduce((s, t) => s + t.estimatedHours, 0);
  const evaluatedCount = topics.filter((t) => t.evaluationStatus === 'evaluated').length;
  const pendingCount = topics.filter((t) => t.evaluationStatus === 'pending').length;

  const categoryEntries = Object.entries(profile.categoryScores)
    .filter(([_, score]) => score > 0)
    .sort(([, a], [, b]) => b - a);

  // Calculate progress chart data
  const chartData = useMemo(() => {
    return progressHistory.slice(-12);
  }, [progressHistory]);

  return (
    <div className="min-h-screen bg-[#f8f6f0] font-mono">
      <TopBar />

      <main className="mx-auto max-w-5xl px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs text-[#b0aca0] mb-1">
            <User className="size-3" />
            <span>profile</span>
            <span className="text-[#d4d0c8]">/</span>
            <span className="text-[#3da44d]">competency dashboard</span>
          </div>
          <h1 className="text-xl font-bold text-[#2a2a2a]">
            Competency Profile
          </h1>
        </div>

        {/* Top stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
            <div className="text-[10px] text-[#b0aca0] mb-1">overall score</div>
            <div className="text-2xl font-bold text-[#3da44d]">{profile.overallScore}%</div>
            <ScoreBar value={profile.overallScore} size="sm" color="green" className="mt-2" />
          </div>
          <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
            <div className="text-[10px] text-[#b0aca0] mb-1">topics</div>
            <div className="text-2xl font-bold text-[#2a2a2a]">{topics.length}</div>
            <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#6b6b6b]">
              <CheckCircle2 className="size-3 text-[#3da44d]" />
              <span>{evaluatedCount} evaluated</span>
              <span className="text-[#b0aca0]">·</span>
              <Clock className="size-3 text-[#d4a017]" />
              <span>{pendingCount} pending</span>
            </div>
          </div>
          <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
            <div className="text-[10px] text-[#b0aca0] mb-1">confidence</div>
            <div className="text-2xl font-bold text-[#2a2a2a]">{profile.confidence}%</div>
            <ScoreBar value={profile.confidence} size="sm" color="amber" className="mt-2" />
          </div>
          <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
            <div className="text-[10px] text-[#b0aca0] mb-1">est. hours</div>
            <div className="text-2xl font-bold text-[#2a2a2a]">{totalHours}</div>
            <div className="mt-2 text-[10px] text-[#b0aca0]">total learning time</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-4">
            {/* Category scores */}
            <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="size-3.5 text-[#4a7db4]" />
                <h2 className="text-xs font-medium text-[#2a2a2a]">Category Scores</h2>
              </div>
              <div className="space-y-2.5">
                {categoryEntries.map(([cat, score]) => (
                  <div key={cat}>
                    <ScoreBar
                      label={categoryLabels[cat] ?? cat}
                      value={score}
                      color={score >= 50 ? 'green' : 'amber'}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Progress chart */}
            <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="size-3.5 text-[#3da44d]" />
                <h2 className="text-xs font-medium text-[#2a2a2a]">Progress Over Time</h2>
              </div>
              {chartData.length > 1 ? (
                <div className="relative">
                  {/* SVG chart */}
                  <svg
                    viewBox="0 0 400 120"
                    className="w-full h-auto"
                  >
                    {/* Grid lines */}
                    {[0, 25, 50, 75, 100].map((pct) => (
                      <line
                        key={pct}
                        x1="0"
                        y1={120 - (pct / 100) * 100}
                        x2="400"
                        y2={120 - (pct / 100) * 100}
                        stroke="#ecebe4"
                        strokeWidth="0.5"
                      />
                    ))}

                    {/* Area fill */}
                    <path
                      d={`M${chartData
                        .map(
                          (d, i) =>
                            `${(i / Math.max(1, chartData.length - 1)) * 380 + 10},${120 - (d.overallScore / 100) * 100}`
                        )
                        .join(' L')} L${(chartData.length - 1) * (380 / Math.max(1, chartData.length - 1)) + 10},120 L10,120 Z`}
                      fill="#3da44d"
                      fillOpacity="0.08"
                    />

                    {/* Line */}
                    <polyline
                      points={chartData
                        .map(
                          (d, i) =>
                            `${(i / Math.max(1, chartData.length - 1)) * 380 + 10},${120 - (d.overallScore / 100) * 100}`
                        )
                        .join(' ')}
                      fill="none"
                      stroke="#3da44d"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Points */}
                    {chartData.map((d, i) => (
                      <circle
                        key={d.date}
                        cx={(i / Math.max(1, chartData.length - 1)) * 380 + 10}
                        cy={120 - (d.overallScore / 100) * 100}
                        r="3"
                        fill="#3da44d"
                      />
                    ))}

                    {/* Labels */}
                    {chartData.filter((_, i) => i % Math.max(1, Math.floor(chartData.length / 6)) === 0 || i === chartData.length - 1).map((d, i, arr) => {
                      const idx = chartData.indexOf(d);
                      return (
                        <text
                          key={d.date}
                          x={(idx / Math.max(1, chartData.length - 1)) * 380 + 10}
                          y="115"
                          textAnchor={i === 0 ? 'start' : i === arr.length - 1 ? 'end' : 'middle'}
                          className="fill-[#b0aca0]"
                          fontSize="8"
                          fontFamily="monospace"
                        >
                          {d.date.slice(5)}
                        </text>
                      );
                    })}
                  </svg>

                  {/* Legend */}
                  <div className="mt-2 flex items-center gap-4 text-[10px] text-[#b0aca0]">
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-0.5 bg-[#3da44d]" />
                      <span>overall score</span>
                    </div>
                    <div>
                      <span>from </span>
                      <span className="text-[#2a2a2a] font-medium">
                        {chartData[0]?.overallScore ?? 0}%
                      </span>
                      <span> to </span>
                      <span className="text-[#2a2a2a] font-medium">
                        {chartData[chartData.length - 1]?.overallScore ?? 0}%
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-[#b0aca0] py-4 text-center">
                  Not enough data yet. Study some topics to see your progress over time.
                </p>
              )}
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-sm border border-[#3da44d]/20 bg-[#faf9f5]">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="size-3.5 text-[#3da44d]" />
                  <h2 className="text-xs font-medium text-[#2a2a2a]">Strengths</h2>
                </div>
                {profile.strengths.length > 0 ? (
                  <ul className="space-y-1">
                    {profile.strengths.map((s) => (
                      <li key={s} className="flex items-center gap-1.5 text-[11px] text-[#6b6b6b]">
                        <span className="text-[#3da44d]">+</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[11px] text-[#b0aca0]">No strengths identified yet</p>
                )}
              </div>

              <div className="p-4 rounded-sm border border-[#d4755e]/20 bg-[#faf9f5]">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="size-3.5 text-[#d4755e]" />
                  <h2 className="text-xs font-medium text-[#2a2a2a]">Weaknesses</h2>
                </div>
                {profile.weaknesses.length > 0 ? (
                  <ul className="space-y-1">
                    {profile.weaknesses.map((w) => (
                      <li key={w} className="flex items-center gap-1.5 text-[11px] text-[#6b6b6b]">
                        <span className="text-[#d4755e]">-</span>
                        {w}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[11px] text-[#b0aca0]">No weaknesses identified yet</p>
                )}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Goals */}
            <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <div className="flex items-center gap-2 mb-3">
                <Target className="size-3.5 text-[#d4a017]" />
                <h2 className="text-xs font-medium text-[#2a2a2a]">Goal</h2>
              </div>
              {goals.length > 0 ? (
                <div className="space-y-3">
                  {goals.map((goal) => (
                    <div key={goal.id}>
                      <p className="text-[11px] text-[#6b6b6b] mb-2 leading-relaxed">
                        {goal.description}
                      </p>
                      <ScoreBar
                        label="progress"
                        value={goal.progress}
                        color="amber"
                      />
                      <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-[#b0aca0]">
                        <span className="flex items-center gap-1">
                          <span className="text-[#2a2a2a] font-medium">{goal.importance}%</span>
                          importance
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="text-[#2a2a2a] font-medium">{goal.promotionImpact}%</span>
                          promotion
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="text-[#2a2a2a] font-medium">{goal.salaryImpact}%</span>
                          salary
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-[#b0aca0]">No goals set</p>
              )}
            </div>

            {/* Learning History */}
            <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="size-3.5 text-[#3da44d]" />
                <h2 className="text-xs font-medium text-[#2a2a2a]">Learning History</h2>
              </div>
              {profile.learningHistory.length > 0 ? (
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {profile.learningHistory.map((entry, i) => (
                    <div key={i} className="flex items-center gap-2 text-[10px] text-[#6b6b6b] py-1 border-b border-[#ecebe4] last:border-0">
                      <Zap className="size-3 text-[#d4a017]" />
                      <span className="text-[#b0aca0]">[{entry.action}]</span>
                      <span className="truncate flex-1">{entry.topicId}</span>
                      <span className="text-[#b0aca0]">
                        {new Date(entry.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-[#b0aca0]">No learning history yet</p>
              )}
            </div>

            {/* Quick links */}
            <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <h2 className="text-xs font-medium text-[#2a2a2a] mb-3">Quick Actions</h2>
              <div className="space-y-1.5">
                <button
                  onClick={() => navigate('/knowledge')}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-sm text-[11px] text-[#6b6b6b] hover:bg-[#e8e6df] hover:text-[#2a2a2a] transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <Brain className="size-3" />
                    <span>Browse topics</span>
                  </div>
                  <ArrowUpRight className="size-3" />
                </button>
                <button
                  onClick={() => navigate('/graph')}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-sm text-[11px] text-[#6b6b6b] hover:bg-[#e8e6df] hover:text-[#2a2a2a] transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <BarChart3 className="size-3" />
                    <span>View knowledge graph</span>
                  </div>
                  <ArrowUpRight className="size-3" />
                </button>
              </div>
            </div>

            {/* Knowledge stats */}
            <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <h2 className="text-xs font-medium text-[#2a2a2a] mb-3">Knowledge Stats</h2>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center p-2 rounded-sm bg-[#f0eee8]">
                  <div className="text-sm font-bold text-[#2a2a2a]">{topics.length}</div>
                  <div className="text-[9px] text-[#b0aca0]">topics</div>
                </div>
                <div className="text-center p-2 rounded-sm bg-[#f0eee8]">
                  <div className="text-sm font-bold text-[#2a2a2a]">
                    {new Set(topics.map((t) => t.category)).size}
                  </div>
                  <div className="text-[9px] text-[#b0aca0]">categories</div>
                </div>
                <div className="text-center p-2 rounded-sm bg-[#f0eee8]">
                  <div className="text-sm font-bold text-[#2a2a2a]">{evaluatedCount}</div>
                  <div className="text-[9px] text-[#b0aca0]">evaluated</div>
                </div>
                <div className="text-center p-2 rounded-sm bg-[#f0eee8]">
                  <div className="text-sm font-bold text-[#2a2a2a]">
                    {progressHistory.filter((p) => p.date === new Date().toISOString().slice(0, 10)).length > 0 ? '✓' : '—'}
                  </div>
                  <div className="text-[9px] text-[#b0aca0]">today</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
