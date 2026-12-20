import React from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
  slow?: boolean;
  hoverOnly?: boolean;
  as?: keyof JSX.IntrinsicElements;
}

const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  className = '',
  slow = false,
  hoverOnly = false,
  as: Tag = 'span',
}) => {
  const classes = [
    'glitch-text',
    slow ? 'glitch-slow' : '',
    hoverOnly ? 'glitch-hover' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag className={classes} data-text={text}>
      {text}
    </Tag>
  );
};

export default GlitchText;
