import { motion } from 'framer-motion'
import { useState } from 'react'
import { EASE_ELEGANT } from '@/constants/motion'

const ASPECT_CLASSES = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[3/2]',
  square: 'aspect-square',
}

/**
 * One photo in the gallery grid. It is a button: a click (or Enter) opens it full screen.
 * - A beige frame of the right shape holds the place while the photo loads, then the photo fades in.
 * - With a mouse, the photo slowly zooms in a little.
 * - If the photo can't be loaded, a short note replaces it instead of an empty frame.
 */
export default function GalleryTile({ item, sizes, onOpen, className = 'w-full' }) {
  const [status, setStatus] = useState('loading')

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-gallery-id={item.id}
      aria-label={`Відкрити фото: ${item.alt}`}
      aria-haspopup="dialog"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE_ELEGANT }}
      className={`group relative block cursor-zoom-in overflow-hidden bg-beige ${ASPECT_CLASSES[item.aspect]} ${className}`}
    >
      {status === 'error' ? (
        <span className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-brown">
          Фото не вдалося завантажити
        </span>
      ) : (
        <img
          src={item.src}
          srcSet={item.srcSet}
          sizes={sizes}
          width={item.width}
          height={item.height}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`size-full object-cover transition-[opacity,scale] duration-[1200ms] ease-elegant group-hover:scale-[1.04] motion-reduce:group-hover:scale-100 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </motion.button>
  )
}
