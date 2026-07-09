import { useState } from 'react';

interface InfoTooltipProps {
  text: string;
}

export function InfoTooltip({ text }: InfoTooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <span className="relative inline-block ml-1">
      <button
        type="button"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onClick={() => setVisible(!visible)}
        className="w-5 h-5 rounded-full bg-[var(--color-hintalu-text-muted)] text-white text-xs flex items-center justify-center cursor-help hover:bg-[var(--color-hintalu-primary)] transition-colors"
        aria-label="Info"
      >
        ⓘ
      </button>
      {visible && (
        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 text-xs text-[var(--color-hintalu-text-muted)] bg-white rounded-lg shadow-lg border border-gray-200 pointer-events-none">
          {text}
        </div>
      )}
    </span>
  );
}
