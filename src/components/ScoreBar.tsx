interface Props {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'green' | 'amber' | 'blue' | 'gray';
  className?: string;
}

const colorMap = {
  green: { bar: 'bg-[#3da44d]', track: 'bg-[#d4d0c8]' },
  amber: { bar: 'bg-[#d4a017]', track: 'bg-[#ecebe4]' },
  blue: { bar: 'bg-[#4a7db4]', track: 'bg-[#dce4ed]' },
  gray: { bar: 'bg-[#8a8680]', track: 'bg-[#d4d0c8]' },
};

const sizeMap = {
  sm: { bar: 'h-1.5', text: 'text-[10px]' },
  md: { bar: 'h-2', text: 'text-xs' },
  lg: { bar: 'h-3', text: 'text-sm' },
};

export function ScoreBar({ value, max = 100, label, showValue = true, size = 'md', color = 'green', className = '' }: Props) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const colors = colorMap[color];
  const sizes = sizeMap[size];

  return (
    <div className={`font-mono ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1">
          {label && <span className={`${sizes.text} text-[#6b6b6b]`}>{label}</span>}
          {showValue && (
            <span className={`${sizes.text} text-[#2a2a2a] font-medium`}>
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full rounded-full ${colors.track} ${sizes.bar} overflow-hidden`}>
        <div
          className={`${colors.bar} h-full rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
