import { useState } from 'react'
import GalleryHero from '@/components/gallery/GalleryHero'
import GalleryInvitation from '@/components/gallery/GalleryInvitation'
import GalleryStrip from '@/components/gallery/GalleryStrip'
import Lightbox from '@/components/gallery/Lightbox'
import CategoryNav from '@/components/ui/CategoryNav'
import { GALLERY_CATEGORIES, galleryItemsOf } from '@/data/gallery'

const CATEGORY_LABELS = Object.fromEntries(GALLERY_CATEGORIES.map(({ id, title }) => [id, title]))

// Sections take turns: ivory, beige, ivory… each a solid colour meeting the next at a clean edge.
// The last one («Простір») is the dark, warm section of the page (Warm Brown); the beige invitation follows it.
const LAST = GALLERY_CATEGORIES.length - 1
const sectionStyle = (index) => {
  if (index === LAST) return { background: 'bg-brown', tone: 'dark' }
  return { background: index % 2 === 0 ? 'bg-ivory' : 'bg-beige', tone: 'light' }
}

/**
 * «Галерея» page, concept «Розділи-стрічки»:
 * title → sticky bar with sections → one short section per category, each with a sideways
 * strip of photos → invitation to book. A section can be opened by its address: /gallery#lashes.
 */
export default function GalleryPage() {
  // Which photo is open full screen: its section and position there, or null when closed
  const [viewer, setViewer] = useState(null)
  const viewerItems = viewer ? galleryItemsOf(viewer.categoryId) : []

  const closeViewer = () => {
    const lastId = viewerItems[viewer.index]?.id
    setViewer(null)
    // Keyboard users continue from the photo they opened
    requestAnimationFrame(() => document.querySelector(`[data-gallery-id="${lastId}"]`)?.focus({ preventScroll: true }))
  }

  return (
    <>
      <GalleryHero />
      <CategoryNav categories={GALLERY_CATEGORIES} label="Розділи галереї" />

      {GALLERY_CATEGORIES.map((category, index) => (
        <GalleryStrip
          key={category.id}
          category={category}
          items={galleryItemsOf(category.id)}
          {...sectionStyle(index)}
          onOpen={(photoIndex) => setViewer({ categoryId: category.id, index: photoIndex })}
        />
      ))}

      <GalleryInvitation />

      <Lightbox
        items={viewerItems}
        index={viewer ? viewer.index : null}
        categoryLabels={CATEGORY_LABELS}
        onClose={closeViewer}
        onIndexChange={(index) => setViewer((current) => ({ ...current, index }))}
      />
    </>
  )
}
