import { useNavigate } from 'react-router';
import { Brain, GitBranch, Target, BarChart3, Sparkles, ArrowRight, BookOpen, Network, Shield, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

const asciiArt = `
   ╔══════════════════════════════════╗
   ║   ██╗  ██╗███╗   ██╗ ██████╗   ║
   ║   ██║ ██╔╝████╗  ██║██╔════╝   ║
   ║   █████╔╝ ██╔██╗ ██║██║  ███╗  ║
   ║   ██╔═██╗ ██║╚██╗██║██║   ██║  ║
   ║   ██║  ██╗██║ ╚████║╚██████╔╝  ║
   ║   ╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝   ║
   ╚══════════════════════════════════╝
`;

export default function Landing() {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const fullText = '// Autonomous Knowledge & Competency Engine';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Brain,
      title: 'Autonomous Research',
      desc: 'Provide any topic. The engine researches, categorises, and structures knowledge from trusted sources automatically.',
      color: 'text-[#3da44d]',
    },
    {
      icon: GitBranch,
      title: 'Knowledge Graph',
      desc: 'Topics are linked through relationships—prerequisites, dependencies, related concepts—forming a dynamic graph.',
      color: 'text-[#4a7db4]',
    },
    {
      icon: Target,
      title: 'Adaptive Evaluation',
      desc: 'Personalised questions at 5 difficulty levels probe your understanding until confidence exceeds 85%.',
      color: 'text-[#d4a017]',
    },
    {
      icon: BarChart3,
      title: 'Competency Scoring',
      desc: 'Every topic, category, and your overall profile is scored with evidence-backed metrics. No guessing.',
      color: 'text-[#5ea8a0]',
    },
    {
      icon: Shield,
      title: 'Gap Detection',
      desc: 'Automatic detection of missing prerequisites, knowledge decay, and practical gaps in your understanding.',
      color: 'text-[#d4755e]',
    },
    {
      icon: Zap,
      title: 'Goal Alignment',
      desc: 'Every topic is evaluated against your career goals. Priority, importance, and business impact are calculated.',
      color: 'text-[#9b6bb4]',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f6f0] font-mono">
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-[#d4d0c8]">
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#2a2a2a 1px, transparent 1px), linear-gradient(90deg, #2a2a2a 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 pt-20 pb-24 sm:pt-28 sm:pb-32">
          {/* ASCII art */}
          <pre className="text-[6px] sm:text-[8px] leading-[1.1] text-[#3da44d] opacity-60 mb-8 select-none">
            {asciiArt}
          </pre>

          {/* Typed intro */}
          <div className="mb-6">
            <span className="text-sm text-[#3da44d]">$ </span>
            <span className="text-sm text-[#2a2a2a]">{typedText}</span>
            <span className="inline-block w-2 h-4 bg-[#3da44d] ml-0.5 animate-pulse" />
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl font-bold text-[#2a2a2a] leading-tight mb-4 tracking-tight">
            Your Personal Learning
            <br />
            <span className="text-[#3da44d]">Operating System</span>
          </h1>

          <p className="text-sm sm:text-base text-[#6b6b6b] max-w-xl mb-10 leading-relaxed">
            A self-organising knowledge engine that automatically researches topics,
            evaluates your proficiency, detects gaps, and aligns every concept with
            your career goals. No configuration needed — just provide a topic.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/knowledge')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#3da44d] text-white text-sm font-medium hover:bg-[#35943e] transition-colors"
            >
              <Sparkles className="size-4" />
              Explore Knowledge Graph
              <ArrowRight className="size-4" />
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-[#d4d0c8] text-[#2a2a2a] text-sm font-medium hover:bg-[#e8e6df] transition-colors"
            >
              <BarChart3 className="size-4" />
              View Competency Profile
            </button>
          </div>

          {/* Stats row */}
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { value: '16+', label: 'topics' },
              { value: '8', label: 'categories' },
              { value: '24/7', label: 'offline' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl font-bold text-[#2a2a2a]">{stat.value}</div>
                <div className="text-[10px] text-[#b0aca0] uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-sm font-medium text-[#3da44d] mb-2">// capabilities</h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#2a2a2a]">
            What the Knowledge Engine Does
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group p-4 rounded-sm border border-[#d4d0c8] bg-[#faf9f5] hover:border-[#3da44d]/30 hover:bg-[#f5f3ed] transition-all duration-200"
              >
                <div className={`mb-3 inline-flex p-2 rounded-sm bg-[#f0eee8] ${feature.color}`}>
                  <Icon className="size-4" />
                </div>
                <h4 className="text-sm font-medium text-[#2a2a2a] mb-1.5">
                  {feature.title}
                </h4>
                <p className="text-[11px] text-[#6b6b6b] leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-[#d4d0c8] bg-[#f5f3ed]">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-sm font-medium text-[#3da44d] mb-2">// pipeline</h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#2a2a2a]">
              16-Step Autonomous Pipeline
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { step: '01', title: 'Understand Intent', desc: 'Classify topic, domain, and category automatically' },
              { step: '02', title: 'AI Research', desc: 'Collect definitions, concepts, best practices, and code' },
              { step: '03', title: 'Knowledge Graph', desc: 'Link topics through relationships and dependencies' },
              { step: '04', title: 'Existing Knowledge', desc: 'Check, merge, and version existing topic data' },
              { step: '05', title: 'Create Topic', desc: 'Auto-generate all fields with AI confidence scores' },
              { step: '06', title: 'Personal Evaluation', desc: 'Estimate knowledge from past sessions and evidence' },
              { step: '07', title: 'Adaptive Questions', desc: 'Generate difficulty-tiered questions until 85% confidence' },
              { step: '08', title: 'Profile Update', desc: 'Recalculate all scores, strengths, and weaknesses' },
              { step: '09', title: 'Learning Plan', desc: 'Generate 5min overview through weekend project plans' },
              { step: '10', title: 'Recommendations', desc: 'Suggest related topics and next best concepts' },
              { step: '11', title: 'Gap Detection', desc: 'Find missing prerequisites, decay, and practice gaps' },
              { step: '12', title: 'Goal Alignment', desc: 'Score each topic against career goals' },
              { step: '13', title: 'Score Update', desc: 'Recalculate topic, category, and overall scores' },
              { step: '14', title: 'Progress Tracking', desc: 'Track daily/weekly/monthly improvement velocity' },
              { step: '15', title: 'AI Memory', desc: 'Remember all evidence, questions, and evaluations' },
              { step: '16', title: 'Continuous Improvement', desc: 'Auto-update when new information becomes available' },
            ].map((item) => (
              <div
                key={item.step}
                className="p-3 rounded-sm border border-[#d4d0c8] bg-[#faf9f5]"
              >
                <span className="text-[10px] text-[#3da44d] font-medium">Step {item.step}</span>
                <h4 className="text-xs font-medium text-[#2a2a2a] mt-1">{item.title}</h4>
                <p className="text-[10px] text-[#6b6b6b] mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <div className="inline-block rounded-sm border border-[#d4d0c8] bg-[#faf9f5] p-6 sm:p-8">
          <p className="text-xs text-[#b0aca0] mb-2">// ready to begin</p>
          <h3 className="text-lg font-bold text-[#2a2a2a] mb-3">
            Start building your knowledge graph
          </h3>
          <p className="text-xs text-[#6b6b6b] mb-5 max-w-md mx-auto">
            Works offline. All data stays in your browser. No account required.
          </p>
          <button
            onClick={() => navigate('/knowledge')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#3da44d] text-white text-sm font-medium hover:bg-[#35943e] transition-colors"
          >
            <Network className="size-4" />
            Open Knowledge Engine
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#d4d0c8] py-6 text-center text-[10px] text-[#b0aca0]">
        <p>knowledge engine  ·  offline-first  ·  v1.0.0</p>
        <p className="mt-1">
          <span className="text-[#3da44d]">❯</span> All data stored locally in your browser
        </p>
      </footer>
    </div>
  );
}
