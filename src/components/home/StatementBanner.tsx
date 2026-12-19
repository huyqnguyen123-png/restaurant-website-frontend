import { motion } from 'framer-motion'
import WithJapanese from '../WithJapanese'

// Full-width food photo with a large, staggered headline on top of it.
// The photo slowly settles from a slight zoom as it comes into view.
export default function StatementBanner({
  image,
  alt,
  kicker,
  lines,
  align = 'left',
}: {
  image: { small: string; large: string }
  alt: string
  kicker: string
  lines: string[]
  align?: 'left' | 'right'
}) {
  // Each line steps further in from its side, like the lines of a poem.
  const indents = ['0%', '10%', '20%']
  const right = align === 'right'

  return (
    <section className="relative h-[78svh] min-h-[440px] max-h-[860px] lg:h-[88vh] overflow-hidden">
      <motion.img
        src={image.large}
        srcSet={`${image.small} 900w, ${image.large} 1600w`}
        sizes="100vw"
        alt={alt}
        loading="lazy"
        decoding="async"
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Melt the top and bottom edges into the page, and darken only the
          side the text sits on so the food stays bright. */}
      <div className="absolute inset-x-0 top-0 h-28 sm:h-40 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 sm:h-40 bg-gradient-to-t from-background to-transparent" />
      <div
        className={`absolute inset-0 ${
          right ? 'bg-gradient-to-l' : 'bg-gradient-to-r'
        } from-black/75 via-black/35 to-black/5`}
      />

      <div className="relative h-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 flex flex-col justify-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className={`text-primary text-xs sm:text-sm tracking-[0.3em] uppercase font-medium mb-4 sm:mb-6 ${
            right ? 'text-right' : ''
          }`}
        >
          <WithJapanese text={kicker} />
        </motion.p>
        <h2
          className={`font-display text-white text-[clamp(2.9rem,13vw,8rem)] leading-[0.95] font-medium drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)] ${
            right ? 'text-right' : ''
          }`}
        >
          {lines.map((line, i) => (
            <motion.span
              key={line}
              className="block whitespace-nowrap"
              style={right ? { paddingRight: indents[i % indents.length] } : { paddingLeft: indents[i % indents.length] }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {i === lines.length - 1 ? <em className="italic text-primary">{line}</em> : line}
            </motion.span>
          ))}
        </h2>
      </div>
    </section>
  )
}
