import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { Loader2, Lightbulb } from 'lucide-react';

interface Props {
  onAdd: (name: string, description?: string) => Promise<void>;
  disabled?: boolean;
}

const suggestions = [
  'Java Streams',
  'Microservices',
  'Docker',
  'Kubernetes',
  'Spring Boot',
  'TypeScript',
  'React',
  'System Design',
  'Database Indexing',
  'REST API Design',
];

export function KnowledgeInput({ onAdd, disabled }: Props) {
  const [value, setValue] = useState('');
  const [desc, setDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async () => {
    const trimmed = value.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onAdd(trimmed, desc.trim() || undefined);
      setValue('');
      setDesc('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-3 font-mono">
      {/* Main input area */}
      <div className="relative rounded-sm border border-[#d4d0c8] bg-[#faf9f5] px-3 py-2.5 focus-within:border-[#3da44d] focus-within:ring-1 focus-within:ring-[#3da44d]/30 transition-all">
        {/* Terminal prompt prefix */}
        <div className="flex items-start gap-2">
          <span className="text-[#3da44d] text-sm leading-6 shrink-0">$</span>
          <div className="flex-1 min-w-0">
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="enter a topic to research..."
              disabled={disabled}
              className="w-full bg-transparent text-sm text-[#2a2a2a] placeholder:text-[#b0aca0] outline-none"
            />
            {/* Description sub-input */}
            {value && (
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="optional description or context..."
                className="w-full bg-transparent text-xs text-[#6b6b6b] placeholder:text-[#b0aca0] outline-none mt-1 border-t border-[#e8e6df] pt-1"
              />
            )}
          </div>
          <button
            onClick={handleSubmit}
            disabled={!value.trim() || isSubmitting || disabled}
            className="shrink-0 px-2.5 py-1 rounded-sm text-xs font-mono bg-[#3da44d] text-white hover:bg-[#35943e] disabled:bg-[#d4d0c8] disabled:text-[#b0aca0] transition-colors"
          >
            {isSubmitting ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              'run'
            )}
          </button>
        </div>
      </div>

      {/* Suggestions */}
      {showSuggestions && !value && (
        <div className="rounded-sm border border-[#d4d0c8] bg-[#faf9f5] p-2">
          <div className="flex items-center gap-1.5 text-[10px] text-[#b0aca0] uppercase tracking-wider mb-2 px-1">
            <Lightbulb className="size-3" />
            <span>suggested topics</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                onMouseDown={() => {
                  setValue(s);
                  inputRef.current?.focus();
                }}
                className="px-2 py-1 rounded-sm text-xs text-[#6b6b6b] bg-[#f0eee8] hover:bg-[#e8e6df] hover:text-[#2a2a2a] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active search indicator */}
      {value && (
        <div className="text-[10px] text-[#b0aca0] flex items-center gap-1.5 px-1">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3da44d] animate-pulse" />
          <span>Press Enter to submit or type a description below</span>
        </div>
      )}
    </div>
  );
}
