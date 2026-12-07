import { motion } from 'framer-motion'
import { useState } from 'react'
import ArrowLink from '@/components/ui/ArrowLink'
import { EASE_ELEGANT } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'

/**
 * One team member: portrait (3:4), role, name, a few words about her approach
 * and a link to book with her. The text sits under the photo (or beside it), never on it.
 * - A beige frame holds the place while the portrait loads, then it fades in.
 * - If the portrait can't be loaded, a short note replaces it.
 */
export default function TeamCard({ member, delay = 0, className = '', textClassName = '' }) {
  const [status, setStatus] = useState('loading')

  return (
    <motion.article
      aria-labelledby={`member-${member.id}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: EASE_ELEGANT, delay }}
      className={className}
    >
      <div className="group relative aspect-[3/4] overflow-hidden bg-beige">
        {status === 'error' ? (
          <p className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-brown">
            Фото не вдалося завантажити
          </p>
        ) : (
          <img
            {...member.image}
            sizes="(min-width: 1440px) 400px, (min-width: 1024px) 28vw, (min-width: 640px) 45vw, 85vw"
            loading="lazy"
            decoding="async"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
            className={`size-full object-cover transition-[opacity,scale] duration-[1200ms] ease-elegant group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 ${
              status === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      <div className={textClassName}>
        <p className="mt-6 text-[11px] font-semibold tracking-[0.24em] text-brown uppercase md:text-xs">
          {member.role}
        </p>
        <h2 id={`member-${member.id}`} className="mt-2 text-[1.875rem] leading-[1.15] text-charcoal md:text-[2rem]">
          {member.name}
        </h2>
        <p className="mt-3 max-w-[24rem] text-[15px] leading-[1.7] text-pretty text-brown">{member.about}</p>
        <ArrowLink to={`${ROUTES.booking}?specialist=${member.id}`} className="mt-4">
          Записатися до {member.bookingName}
        </ArrowLink>
      </div>
    </motion.article>
  )
}
