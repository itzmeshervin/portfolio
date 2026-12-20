import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  accent?: 'neon' | 'cyber' | 'amber';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  className = '',
  accent = 'neon',
}) => {
  const accentColors = {
    neon: 'text-neon',
    cyber: 'text-cyber',
    amber: 'text-amber',
  };

  const lineColors = {
    neon: 'bg-neon/30',
    cyber: 'bg-cyber/30',
    amber: 'bg-amber/30',
  };

  const dotColors = {
    neon: 'bg-neon shadow-[0_0_6px_#00ff41]',
    cyber: 'bg-cyber shadow-[0_0_6px_#00e5ff]',
    amber: 'bg-amber shadow-[0_0_6px_#ffb300]',
  };

  return (
    <div className={`mb-5 ${className}`}>
      <p className={`font-terminal text-xs tracking-[0.2em] uppercase mb-2 ${accentColors[accent]} opacity-60`}>
        // {subtitle || 'section'}
      </p>
      <div className="flex items-center gap-3">
        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColors[accent]}`} />
        <h2 className="font-orbitron text-sm font-bold tracking-widest text-white/90 uppercase">
          {title}
        </h2>
        <div className={`flex-1 h-px ${lineColors[accent]}`} />
      </div>
    </div>
  );
};

export default SectionHeader;
