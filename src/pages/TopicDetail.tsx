import { useParams, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { ScoreBar } from '@/components/ScoreBar';
import { useKnowledgeStore } from '@/hooks/useKnowledgeStore';
import type { Topic } from '@/lib/types';
import {
  ArrowLeft,
  Brain,
  Target,
  AlertTriangle,
  BookOpen,
  BarChart3,
  Lightbulb,
  FileText,
  ChevronDown,
  ChevronRight,
  Plus,
  CheckCircle2,
  Clock,
  Zap,
} from 'lucide-react';

export default function TopicDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { topics, selectTopic, selectedTopic, getRelatedTopics, updateTopicEvaluation, addEvidence } =
    useKnowledgeStore();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'evaluation' | 'learning' | 'gaps'
  >('overview');
  const [sections, setSections] = useState<Record<string, boolean>>({
    learningPlan: false,
    flashcards: false,
    gaps: false,
  });

  useEffect(() => {
    if (id) selectTopic(id);
  }, [id, selectTopic]);

  const topic = selectedTopic && selectedTopic.id === id ? selectedTopic : topics.find((t) => t.id === id);
  const relatedTopics = topic ? getRelatedTopics(topic.id) : [];

  if (!topic) {
    return (
      <div className="min-h-screen bg-[#f8f6f0] font-mono">
        <TopBar />
        <main className="mx-auto max-w-4xl px-4 py-12 text-center">
          <Brain className="size-8 text-[#d4d0c8] mx-auto mb-3" />
          <p className="text-sm text-[#6b6b6b]">Topic not found</p>
          <button
            onClick={() => navigate('/knowledge')}
            className="mt-4 text-xs text-[#3da44d] hover:underline"
          >
            ← back to knowledge graph
          </button>
        </main>
      </div>
    );
  }

  const toggleSection = (key: string) => {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddEvidence = () => {
    if (!topic) return;
    const types: Topic['evidence'][0]['type'][] = [
      'note',
      'question',
      'project',
      'code-review',
      'interview',
      'correction',
    ];
    const type = types[Math.floor(Math.random() * types.length)];
    const descriptions = [
      'Reviewed documentation and took notes',
      'Answered practice questions on this topic',
      'Applied knowledge in a hands-on project',
      'Used in a code review session',
      'Discussed in mock interview',
      'Corrected misunderstanding through practice',
    ];
    const desc = descriptions[Math.floor(Math.random() * descriptions.length)];
    const score = Math.floor(Math.random() * 41) + 40;

    addEvidence(topic.id, { type, description: desc, score });

    // Also update knowledge/confidence
    const newKnowledge = Math.min(100, (topic.knowledgePercent ?? 0) + 10);
    const newConfidence = Math.min(100, (topic.confidencePercent ?? 0) + 8);
    updateTopicEvaluation(topic.id, {
      knowledgePercent: newKnowledge,
      confidencePercent: newConfidence,
      evaluationStatus: 'evaluated',
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-[#3da44d]';
    if (score >= 40) return 'text-[#d4a017]';
    return 'text-[#b0aca0]';
  };

  return (
    <div className="min-h-screen bg-[#f8f6f0] font-mono">
      <TopBar />

      <main className="mx-auto max-w-4xl px-4 py-6">
        {/* Back nav */}
        <button
          onClick={() => navigate('/knowledge')}
          className="flex items-center gap-1.5 text-xs text-[#6b6b6b] hover:text-[#3da44d] mb-4 transition-colors"
        >
          <ArrowLeft className="size-3" />
          <span>back to explorer</span>
        </button>

        {/* Topic header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm border border-[#3da44d]/20 bg-[#3da44d]/10 text-[#3da44d]">
              {topic.category}
            </span>
            <span className="text-[10px] text-[#b0aca0]">{topic.subcategory}</span>
          </div>
          <h1 className="text-2xl font-bold text-[#2a2a2a]">{topic.name}</h1>
          <p className="text-sm text-[#6b6b6b] mt-2 leading-relaxed max-w-2xl">
            {topic.description}
          </p>

          {/* Quick stats */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <div className="text-[10px] text-[#b0aca0] mb-1">knowledge</div>
              <div className={`text-lg font-bold ${getScoreColor(topic.knowledgePercent)}`}>
                {topic.knowledgePercent}%
              </div>
            </div>
            <div className="p-3 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <div className="text-[10px] text-[#b0aca0] mb-1">confidence</div>
              <div className={`text-lg font-bold ${getScoreColor(topic.confidencePercent)}`}>
                {topic.confidencePercent}%
              </div>
            </div>
            <div className="p-3 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <div className="text-[10px] text-[#b0aca0] mb-1">score</div>
              <div className={`text-lg font-bold ${getScoreColor(topic.currentScore)}`}>
                {topic.currentScore}
              </div>
            </div>
            <div className="p-3 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
              <div className="text-[10px] text-[#b0aca0] mb-1">difficulty</div>
              <div className="text-lg font-bold text-[#2a2a2a]">L{topic.difficulty}</div>
            </div>
          </div>
        </div>

        {/* Add evidence button */}
        <div className="mb-6">
          <button
            onClick={handleAddEvidence}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium bg-[#3da44d] text-white hover:bg-[#35943e] transition-colors"
          >
            <Plus className="size-3" />
            Add Evidence of Learning
          </button>
          <span className="ml-2 text-[10px] text-[#b0aca0]">
            {topic.evidence.length} evidence entries
          </span>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 mb-6 border-b border-[#d4d0c8]">
          {[
            { key: 'overview' as const, label: 'overview', icon: Brain },
            { key: 'evaluation' as const, label: 'evaluation', icon: Target },
            { key: 'learning' as const, label: 'learning plan', icon: BookOpen },
            { key: 'gaps' as const, label: 'gaps', icon: AlertTriangle },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? 'border-[#3da44d] text-[#2a2a2a] font-medium'
                    : 'border-transparent text-[#b0aca0] hover:text-[#6b6b6b]'
                }`}
              >
                <Icon className="size-3" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div className="space-y-4">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              {/* Attributes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'importance', value: topic.importance, color: 'green' as const },
                  { label: 'enterprise usage', value: topic.enterpriseUsage, color: 'blue' as const },
                  { label: 'banking usage', value: topic.bankingUsage, color: 'amber' as const },
                  { label: 'interview freq.', value: topic.interviewFrequency, color: 'gray' as const },
                ].map((attr) => (
                  <div key={attr.label} className="p-3 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                    <div className="text-[10px] text-[#b0aca0] mb-1.5">{attr.label}</div>
                    <ScoreBar value={attr.value} size="sm" color={attr.color} />
                  </div>
                ))}
              </div>

              {/* Related skills */}
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <h3 className="text-xs font-medium text-[#2a2a2a] mb-2">related skills</h3>
                <div className="flex flex-wrap gap-1.5">
                  {topic.relatedSkills.length > 0 ? (
                    topic.relatedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-sm text-[10px] bg-[#e8e6df] text-[#6b6b6b]"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] text-[#b0aca0]">No related skills identified</span>
                  )}
                </div>
              </div>

              {/* Evidence */}
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <h3 className="text-xs font-medium text-[#2a2a2a] mb-2">
                  evidence ({topic.evidence.length})
                </h3>
                {topic.evidence.length > 0 ? (
                  <div className="space-y-2">
                    {topic.evidence.map((e, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-[11px] text-[#6b6b6b] py-1.5 border-b border-[#ecebe4] last:border-0"
                      >
                        <CheckCircle2 className="size-3 mt-0.5 text-[#3da44d] shrink-0" />
                        <div className="flex-1">
                          <span className="text-[10px] text-[#b0aca0]">[{e.type}]</span>{' '}
                          {e.description}
                          {e.score && (
                            <span className="ml-1 text-[#d4a017]">(+{e.score})</span>
                          )}
                        </div>
                        <span className="text-[10px] text-[#b0aca0] shrink-0">
                          {new Date(e.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-[#b0aca0]">
                    No evidence recorded yet. Click "Add Evidence of Learning" above.
                  </p>
                )}
              </div>

              {/* Related topics */}
              {relatedTopics.length > 0 && (
                <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                  <h3 className="text-xs font-medium text-[#2a2a2a] mb-2">related topics</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {relatedTopics.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => navigate(`/topic/${t.id}`)}
                        className="px-2 py-0.5 rounded-sm text-[10px] bg-[#e8e6df] text-[#6b6b6b] hover:bg-[#3da44d]/10 hover:text-[#3da44d] transition-colors"
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Alias */}
              {topic.aliases.length > 0 && (
                <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                  <h3 className="text-xs font-medium text-[#2a2a2a] mb-2">also known as</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.aliases.map((a) => (
                      <span
                        key={a}
                        className="px-2 py-0.5 rounded-sm text-[10px] bg-[#e8e6df] text-[#6b6b6b]"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* EVALUATION TAB */}
          {activeTab === 'evaluation' && (
            <>
              {/* Score breakdown */}
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <h3 className="text-xs font-medium text-[#2a2a2a] mb-3">score breakdown</h3>
                <div className="space-y-3">
                  <ScoreBar
                    label="knowledge"
                    value={topic.knowledgePercent}
                    color="green"
                  />
                  <ScoreBar
                    label="confidence"
                    value={topic.confidencePercent}
                    color="amber"
                  />
                  <ScoreBar
                    label="AI confidence"
                    value={topic.aiConfidence}
                    color="blue"
                  />
                  <ScoreBar
                    label="overall score"
                    value={topic.currentScore}
                    color="green"
                    size="lg"
                  />
                </div>
              </div>

              {/* Evaluation status */}
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <h3 className="text-xs font-medium text-[#2a2a2a] mb-2">evaluation status</h3>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-sm text-[11px] font-medium ${
                      topic.evaluationStatus === 'evaluated'
                        ? 'bg-[#3da44d]/10 text-[#3da44d]'
                        : topic.evaluationStatus === 'pending'
                          ? 'bg-[#d4a017]/10 text-[#d4a017]'
                          : 'bg-[#b0aca0]/10 text-[#b0aca0]'
                    }`}
                  >
                    {topic.evaluationStatus === 'evaluated' ? (
                      <CheckCircle2 className="size-3" />
                    ) : (
                      <Clock className="size-3" />
                    )}
                    {topic.evaluationStatus}
                  </span>
                  <span className="text-[10px] text-[#b0aca0]">
                    v{topic.knowledgeVersion} · last updated{' '}
                    {new Date(topic.lastUpdated).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Prerequisites */}
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <h3 className="text-xs font-medium text-[#2a2a2a] mb-2">prerequisites</h3>
                {topic.prerequisites.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {topic.prerequisites.map((p) => (
                      <span
                        key={p}
                        className="px-2 py-0.5 rounded-sm text-[10px] bg-[#e8e6df] text-[#6b6b6b]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-[11px] text-[#b0aca0]">No prerequisites</span>
                )}
              </div>

              {/* Quick actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const newK = Math.min(100, (topic.knowledgePercent ?? 0) + 15);
                    updateTopicEvaluation(topic.id, {
                      knowledgePercent: newK,
                      evaluationStatus: 'evaluated',
                    });
                  }}
                  className="px-3 py-1.5 rounded-sm text-xs font-medium bg-[#f0eee8] text-[#2a2a2a] hover:bg-[#e8e6df] transition-colors"
                >
                  + Boost Knowledge
                </button>
                <button
                  onClick={() => {
                    const newC = Math.min(100, (topic.confidencePercent ?? 0) + 10);
                    updateTopicEvaluation(topic.id, {
                      confidencePercent: newC,
                      evaluationStatus: 'evaluated',
                    });
                  }}
                  className="px-3 py-1.5 rounded-sm text-xs font-medium bg-[#f0eee8] text-[#2a2a2a] hover:bg-[#e8e6df] transition-colors"
                >
                  + Boost Confidence
                </button>
              </div>
            </>
          )}

          {/* LEARNING PLAN TAB */}
          {activeTab === 'learning' && (
            <>
              {/* Sections */}
              <div className="space-y-2">
                {[
                  { key: 'overview5min', label: '5-Minute Overview', content: topic.learningPlan.overview5min },
                  { key: 'study30min', label: '30-Minute Study', content: topic.learningPlan.study30min },
                  { key: 'deepDive2h', label: '2-Hour Deep Dive', content: topic.learningPlan.deepDive2h },
                  { key: 'weekendProject', label: 'Weekend Project', content: topic.learningPlan.weekendProject },
                  { key: 'enterprise', label: 'Enterprise Implementation', content: topic.learningPlan.enterpriseImplementation },
                  { key: 'banking', label: 'Banking Implementation', content: topic.learningPlan.bankingImplementation },
                  { key: 'interview', label: 'Interview Preparation', content: topic.learningPlan.interviewPreparation },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="size-3.5 text-[#d4a017]" />
                      <h3 className="text-xs font-medium text-[#2a2a2a]">{item.label}</h3>
                    </div>
                    <p className="text-[11px] text-[#6b6b6b] leading-relaxed">{item.content}</p>
                  </div>
                ))}
              </div>

              {/* Common mistakes */}
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <button
                  onClick={() => toggleSection('commonMistakes')}
                  className="flex items-center justify-between w-full"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="size-3.5 text-[#d4755e]" />
                    <h3 className="text-xs font-medium text-[#2a2a2a]">
                      Common Mistakes ({topic.learningPlan.commonMistakes.length})
                    </h3>
                  </div>
                  {sections.commonMistakes ? (
                    <ChevronDown className="size-3.5 text-[#b0aca0]" />
                  ) : (
                    <ChevronRight className="size-3.5 text-[#b0aca0]" />
                  )}
                </button>
                {sections.commonMistakes && (
                  <ul className="mt-3 space-y-1.5">
                    {topic.learningPlan.commonMistakes.map((m, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] text-[#6b6b6b]">
                        <span className="text-[#d4755e] mt-0.5">!</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Flashcards */}
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <button
                  onClick={() => toggleSection('flashcards')}
                  className="flex items-center justify-between w-full"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="size-3.5 text-[#3da44d]" />
                    <h3 className="text-xs font-medium text-[#2a2a2a]">
                      Flashcards ({topic.learningPlan.flashcards.length})
                    </h3>
                  </div>
                  {sections.flashcards ? (
                    <ChevronDown className="size-3.5 text-[#b0aca0]" />
                  ) : (
                    <ChevronRight className="size-3.5 text-[#b0aca0]" />
                  )}
                </button>
                {sections.flashcards && (
                  <div className="mt-3 space-y-2">
                    {topic.learningPlan.flashcards.map((f, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-sm border border-[#d4d0c8] bg-[#f8f6f0]"
                      >
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className="text-[10px] text-[#b0aca0]">Q{i + 1}:</span>
                          <span className="text-[11px] font-medium text-[#2a2a2a]">
                            {f.question}
                          </span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <span className="text-[10px] text-[#3da44d]">A:</span>
                          <span className="text-[11px] text-[#6b6b6b]">{f.answer}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Revision notes */}
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="size-3.5 text-[#4a7db4]" />
                  <h3 className="text-xs font-medium text-[#2a2a2a]">Revision Notes</h3>
                </div>
                <p className="text-[11px] text-[#6b6b6b] leading-relaxed">
                  {topic.learningPlan.revisionNotes}
                </p>
              </div>
            </>
          )}

          {/* GAPS TAB */}
          {activeTab === 'gaps' && (
            <>
              <div className="p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]">
                <h3 className="text-xs font-medium text-[#2a2a2a] mb-3">
                  Detected Gaps ({topic.gaps.length})
                </h3>
                {topic.gaps.length > 0 ? (
                  <div className="space-y-2">
                    {topic.gaps.map((gap, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-sm border ${
                          gap.resolved
                            ? 'border-[#3da44d]/20 bg-[#3da44d]/5'
                            : 'border-[#d4755e]/20 bg-[#d4755e]/5'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-medium text-[#b0aca0] uppercase">
                            {gap.type.replace(/-/g, ' ')}
                          </span>
                          <div className="flex items-center gap-2">
                            <ScoreBar
                              value={gap.severity}
                              size="sm"
                              color="amber"
                              className="w-16"
                              showValue={false}
                            />
                            <span className="text-[10px] text-[#b0aca0]">{gap.severity}%</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-[#6b6b6b]">{gap.description}</p>
                        <div className="mt-1.5">
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] ${
                              gap.resolved ? 'text-[#3da44d]' : 'text-[#d4755e]'
                            }`}
                          >
                            {gap.resolved ? (
                              <>
                                <CheckCircle2 className="size-3" /> resolved
                              </>
                            ) : (
                              <>
                                <AlertTriangle className="size-3" /> unresolved
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-[#b0aca0]">
                    No gaps detected for this topic. Great work!
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
