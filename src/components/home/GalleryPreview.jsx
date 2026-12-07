import { motion } from 'framer-motion'
import { Link } from 'react-router'
import ButtonLink from '@/components/ui/ButtonLink'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT, fadeUpOnView } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '@/data/gallery'

const CATEGORY_LABELS = Object.fromEntries(GALLERY_CATEGORIES.map(({ id, title }) => [id, title]))

/*
 * The collage: which gallery photos, where they sit and the short notes under some of them.
 * `place` is for phones/tablets (6 columns), `placeLg` for computers (12 columns).
 * The different widths and heights make the photos read like a moodboard, not a grid.
 */
const COLLAGE = [
  { id: 'manicure-nude', place: 'col-span-3', placeLg: 'lg:col-span-2', note: 'Деталі, які роблять догляд особливим.' },
  { id: 'brows-closeup', place: 'col-span-3 mt-16', placeLg: 'lg:col-span-2 lg:mt-32' },
  { id: 'facial-portrait', place: 'col-span-5 col-start-2', placeLg: 'lg:col-span-3 lg:col-start-auto lg:mt-0' },
  {
    id: 'pedicure-mirror',
    place: 'col-span-3',
    placeLg: 'lg:col-span-3 lg:mt-20',
    note: 'М’яке світло й тиша, щоб ви могли видихнути.',
  },
  { id: 'manicure-eucalyptus', place: 'col-span-3 mt-20', placeLg: 'lg:col-span-2 lg:mt-44' },
]

const PHOTOS = COLLAGE.map((cell) => ({ ...cell, item: GALLERY_ITEMS.find((item) => item.id === cell.id) }))

/** One collage photo: a link to the gallery, opened at the photo's section. */
function CollagePhoto({ item, note, className, delay }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE_ELEGANT, delay }}
      className={className}
    >
      <Link
        to={`${ROUTES.gallery}#${item.category}`}
        aria-label={`Галерея: ${CATEGORY_LABELS[item.category]}`}
        className="group block aspect-[4/5] overflow-hidden bg-ivory/50"
      >
        <img
          src={item.src}
          srcSet={item.srcSet}
          sizes="(min-width: 1440px) 340px, (min-width: 1024px) 24vw, 50vw"
          width={item.width}
          height={item.height}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-[scale] duration-[1200ms] ease-elegant group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
        />
      </Link>
      {note && (
        <figcaption className="mt-4 max-w-[16rem] text-[13px] leading-[1.6] text-brown md:text-sm">{note}</figcaption>
      )}
    </motion.figure>
  )
}

/**
 * Home page «Галерея» preview: a heading and a button,
 * then a moodboard collage of five photos. Each photo opens the gallery at its section.
 * These are mood photos (not "our works"). Solid Beige after the Warm Brown section above;
 * the Beige meets the Ivory testimonials below at a clean edge.
 */
export default function GalleryPreview() {
  return (
    <section
      aria-labelledby="gallery-preview-title"
      className="bg-beige pt-24 pb-24 md:pt-32 md:pb-32 lg:pt-40 lg:pb-40"
    >
      <div className="page-container">
        <div className="flex flex-col gap-8 md:gap-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-7">
            <MixHeading id="gallery-preview-title" lead="Простір, де час" accent="сповільнюється" />
          </div>
          {/* The button sits a little lower than the heading, as a quiet step towards the collage */}
          <motion.div
            {...fadeUpOnView(0.15)}
            className="mt-4 md:mt-8 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:translate-y-8 lg:justify-self-end"
          >
            <ButtonLink to={ROUTES.gallery} variant="solid" className="w-full sm:w-auto">
              Уся галерея
            </ButtonLink>
          </motion.div>
        </div>

        <div className="mt-14 grid grid-cols-6 items-start gap-x-3 gap-y-10 md:mt-20 md:gap-x-6 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          {PHOTOS.map(({ id, item, note, place, placeLg }, index) => (
            <CollagePhoto key={id} item={item} note={note} className={`${place} ${placeLg}`} delay={index * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
