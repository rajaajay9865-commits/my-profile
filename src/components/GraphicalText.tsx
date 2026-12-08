import { motion } from 'motion/react';

interface GraphicalTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  highlightText?: string;
  highlightClassName?: string;
}

export function GraphicalText({
  text,
  as = 'h2',
  className = '',
  delay = 0.05,
  highlightText,
  highlightClassName = 'text-[#3D4E29]',
}: GraphicalTextProps) {
  const words = text.split(' ');
  const highlightWords = highlightText ? new Set(highlightText.split(' ')) : null;

  const content = (
    <span className="inline-flex flex-wrap gap-x-[0.28em] gap-y-0.5" style={{ perspective: '900px' }}>
      {words.map((word, idx) => {
        const isHighlighted = highlightWords?.has(word.replace(/[.,]/g, ''));
        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ opacity: 0, y: 18, rotateX: 34 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.48,
              delay: delay + idx * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block origin-bottom ${
              isHighlighted ? highlightClassName : ''
            }`}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );

  if (as === 'h1') {
    return <h1 className={className}>{content}</h1>;
  }
  if (as === 'h3') {
    return <h3 className={className}>{content}</h3>;
  }
  return <h2 className={className}>{content}</h2>;
}
