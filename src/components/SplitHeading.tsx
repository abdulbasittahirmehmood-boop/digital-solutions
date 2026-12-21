import { motion } from 'framer-motion';
import { EASE_LUXURY } from './Reveal';

interface SplitHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  delayStart?: number;
  stagger?: number;
  once?: boolean;
  amount?: number;
}

export function SplitHeading({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  delayStart = 0,
  stagger = 0.045,
  once = true,
  amount = 0.2,
}: SplitHeadingProps) {
  const words = text.split(' ');
  const Tag = as;

  const containerProps = immediate
    ? {
        initial: 'hidden' as const,
        animate: 'visible' as const,
      }
    : {
        initial: 'hidden' as const,
        whileInView: 'visible' as const,
        viewport: { once, amount },
      };

  return (
    <Tag className={`font-display text-balance ${className}`}>
      <motion.span
        {...containerProps}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger,
              delayChildren: delayStart,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em]"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: '100%' },
                visible: {
                  opacity: 1,
                  y: '0%',
                  transition: { duration: 0.56, ease: EASE_LUXURY },
                },
              }}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
