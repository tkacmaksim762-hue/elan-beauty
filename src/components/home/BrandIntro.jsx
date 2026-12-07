import { motion } from 'framer-motion'
import touch640 from '@/assets/images/philosophy/touch-640.webp'
import touch960 from '@/assets/images/philosophy/touch-960.webp'
import touch1400 from '@/assets/images/philosophy/touch-1400.webp'
import ArrowLink from '@/components/ui/ArrowLink'
import RevealImage from '@/components/ui/RevealImage'
import RevealWords from '@/components/ui/RevealWords'
import { fadeUpOnView } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'

const QUOTE = [{ text: 'Кожен візит починається не з процедури, а з' }, { text: 'розмови.', italic: true }]

const PHOTO = {
  src: touch960,
  srcSet: `${touch640} 640w, ${touch960} 960w, ${touch1400} 1400w`,
  sizes: '(min-width: 768px) 50vw, 85vw',
  width: 960,
  height: 1440,
  alt: 'Руки майстрині з нюдовим манікюром м’яко масажують передпліччя клієнтки',
}

const BODY_TEXT = 'text-[15px] leading-[1.75] text-brown md:text-base lg:text-[17px]'

/**
 * Home page section «Філософія», composition "Маніфест":
 * - a large quote on top, shifted to the right;
 * - below: photo on the left (bleeding off the screen edge), text on the right.
 *
 * The photo and text are aligned to the bottom. The text ends with breathing room
 * above the section edge, while the photo always reaches 64px (phone) / 120px (tablet+)
 * further down, overlapping the beige section that follows.
 */
export default function BrandIntro() {
  return (
    <section aria-labelledby="philosophy-title" className="pt-24 md:pt-32 lg:pt-40">
      <div className="page-container">
        <h2
          id="philosophy-title"
          // Prata has no italic, so the accent word is set apart by colour only (not-italic avoids a fake slant)
          className="mx-auto max-w-[17em] text-center font-quote text-[1.75rem] leading-[1.35] text-balance text-charcoal md:text-[2.5rem] md:leading-[1.3] lg:text-[2.875rem] [&_em]:not-italic"
        >
          <RevealWords parts={QUOTE} />
        </h2>

        <div className="mt-16 flex flex-col md:mt-24 md:grid md:grid-cols-12 md:items-end md:gap-x-8 lg:mt-30">
          {/* Text: on phones it comes first; on larger screens it sits on the right */}
          <div className="md:col-span-6 md:col-start-7 md:row-start-1 md:pb-16 lg:col-span-5 lg:col-start-8 lg:pb-24">
            <div className="max-w-[460px]">
              <motion.p {...fadeUpOnView(0)} className={BODY_TEXT}>
                ÉLAN — це студія в тихому дворі на Ярославовому Валу, де час навмисно сповільнюється. Ми приймаємо
                небагато гостей на день, тож кожен візит проходить без черг, поспіху та «стандартних пакетів».
              </motion.p>
              <motion.p {...fadeUpOnView(0.1)} className={`mt-6 ${BODY_TEXT}`}>
                Перш ніж запропонувати догляд, майстер розпитає про ваш ритм життя, звички й побажання. Професійна
                косметика, стерильні інструменти та увага до дрібниць — те, що ви відчуєте, навіть якщо не помітите.
              </motion.p>
              <motion.p {...fadeUpOnView(0.2)} className="mt-10 font-serif text-2xl text-charcoal italic">
                Команда ÉLAN BEAUTY
              </motion.p>
              <motion.div {...fadeUpOnView(0.3)} className="mt-8">
                <ArrowLink to={ROUTES.team}>Познайомитися з командою</ArrowLink>
              </motion.div>
            </div>
          </div>

          {/* Photo: bleeds off the left edge of the screen and reaches into the next section */}
          <RevealImage
            {...PHOTO}
            // Enlarged and anchored to the top so the checked towel at the bottom stays out of frame;
            // shifted right so the specialist's fingertips are not cut off.
            zoom={1.2}
            reveal="fade"
            imageClassName="object-[70%_0%]"
            className="z-10 mt-14 -ml-5 -mb-16 aspect-[4/5] w-[85%] md:col-span-6 md:col-start-1 md:row-start-1 md:mt-0 md:-ml-10 md:-mb-30 md:w-auto xl:-ml-16 min-[1440px]:ml-[calc((1440px-100vw)/2-4rem)]"
          />
        </div>
      </div>
    </section>
  )
}
