// Studio details used across the site (header menu, footer, contact page).
// These are DEMO values for a fictional studio: replace them with real data here
// and every place on the site updates automatically.

const ADDRESS = 'вул. Ярославів Вал, 21, Київ'

export const STUDIO = {
  name: 'ÉLAN BEAUTY',
  description: 'Студія краси в центрі Києва. Догляд, що підкреслює вашу природну красу, без поспіху та зайвого.',

  address: {
    street: 'вул. Ярославів Вал, 21',
    city: 'Київ, 01034',
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
    // The map shown on the contact page (Google Maps "embed" view, no API key needed)
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&z=16&hl=uk&output=embed`,
    // How to find the studio (demo text for the fictional address)
    directions: [
      'Кілька хвилин пішки від станції метро «Золоті ворота».',
      'Вхід через арку з вулиці: студія в тихому дворі, на першому поверсі.',
    ],
  },

  // Shown as plain text (components/ui/StudioPhone.jsx), not as a «tel:» link: the number is invented
  phone: {
    display: '+380 (44) 228 47 15',
  },

  // Plain text too, not a «mailto:» link: the domain is invented
  email: 'hello@elanbeauty.kyiv.ua',

  hours: [
    { days: 'Пн – Пт', time: '09:00 – 21:00' },
    { days: 'Сб – Нд', time: '10:00 – 19:00' },
  ],
}

// Social profiles. Replace `href` with the studio's real account URLs.
export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Telegram', href: 'https://telegram.org/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/' },
]
