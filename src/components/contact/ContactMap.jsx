import { motion } from 'framer-motion'
import { useState } from 'react'
import ButtonLink from '@/components/ui/ButtonLink'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'
import { STUDIO } from '@/data/studio'

/**
 * «Як нас знайти»: the title across the page, then directions on the left and a Google map on the right.
 * - The map is toned down to warm greys (CSS filter), so it doesn't break the palette.
 * - It loads only when the visitor scrolls close to it (loading="lazy").
 * - While it loads, a beige frame with a short note holds its place. If the map can't load
 *   (no internet, blocked), the «Відкрити в Google Maps» button below still works.
 * - The dark, warm section of the page: solid Warm Brown between the ivory details and the beige form,
 *   meeting both at clean edges.
 */
export default function ContactMap() {
  const [loaded, setLoaded] = useState(false)

  return (
    <section aria-labelledby="directions-title" className="bg-brown pt-24 pb-24 md:pt-32 md:pb-32 lg:pt-40 lg:pb-40">
      <div className="page-container">
        <MixHeading id="directions-title" lead="У тихому дворі" accent="в центрі Києва" tone="dark" />

        <div className="mt-12 flex flex-col gap-12 md:mt-16 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-4 lg:pb-2">
            <motion.div {...fadeUpOnView(0.1)} className="max-w-[26rem] space-y-3">
              {STUDIO.address.directions.map((line) => (
                <p key={line} className="text-[15px] leading-[1.75] text-pretty text-beige/85 md:text-base">
                  {line}
                </p>
              ))}
            </motion.div>
            <motion.div {...fadeUpOnView(0.2)} className="mt-10">
              <ButtonLink
                to={STUDIO.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Відкрити в Google Maps (відкриється в новій вкладці)"
                variant="outlineLight"
                className="w-full sm:w-auto"
              >
                Відкрити в Google Maps
              </ButtonLink>
            </motion.div>
          </div>

          <motion.div
            {...fadeUpOnView(0)}
            className="relative aspect-[4/5] overflow-hidden bg-ivory/10 sm:aspect-[3/2] lg:col-span-8 lg:aspect-[16/11]"
          >
            {!loaded && (
              <p className="absolute inset-0 flex items-center justify-center text-sm text-beige">
                Завантаження карти…
              </p>
            )}
            <iframe
              src={STUDIO.address.mapEmbedUrl}
              title={`Карта: ${STUDIO.address.street}, ${STUDIO.address.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setLoaded(true)}
              className={`absolute inset-0 size-full border-0 [filter:grayscale(1)_sepia(0.22)_contrast(0.92)_brightness(1.02)] transition-opacity duration-700 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
