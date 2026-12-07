import { motion } from 'framer-motion'
import { Fragment } from 'react'
import { EASE_ELEGANT, VIEWPORT_ONCE } from '@/constants/motion'

const wordVariants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.9, ease: EASE_ELEGANT } },
}

/**
 * Word-by-word reveal for long headings that wrap differently on each screen.
 * Each word slides up from behind an invisible mask when the heading scrolls into view.
 *
 * `parts` lets some words be italic accents:
 *   [{ text: 'Кожен візит починається' }, { text: 'розмови.', italic: true }]
 *
 * One-letter words (з, а, і, в, у…) are kept together with the next word,
 * so a line never ends with a lonely preposition.
 */
export default function RevealWords({ parts, stagger = 0.04, delay = 0 }) {
  const words = parts
    .flatMap((part) =>
      part.text
        .split(' ')
        .filter(Boolean)
        .map((word) => ({ word, italic: part.italic })),
    )
    .reduce((groups, word) => {
      const lastGroup = groups.at(-1)
      if (lastGroup && lastGroup.at(-1).word.length === 1) lastGroup.push(word)
      else groups.push([word])
      return groups
    }, [])

  return (
    <motion.span
      className="block"
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{ visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((group, index) => (
        <Fragment key={index}>
          {/* The small padding keeps letter tails and italic overhangs from being clipped */}
          <span className="-mb-[0.12em] inline-block overflow-hidden pr-[0.04em] pb-[0.12em] align-top">
            <motion.span variants={wordVariants} className="inline-block">
              {group.map(({ word, italic }, wordIndex) => (
                <Fragment key={wordIndex}>
                  {/* A non-breaking space joins a one-letter word to the next one */}
                  {wordIndex > 0 && ' '}
                  {italic ? <em className="text-brown">{word}</em> : word}
                </Fragment>
              ))}
            </motion.span>
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </motion.span>
  )
}
