// Photos of the «Галерея» page.
//
// Every photo is saved in src/assets/images/gallery/ in three widths: <name>-640.webp,
// <name>-1024.webp and <name>-1600.webp. `import.meta.glob` (a Vite feature) picks up all those
// files at once, so we don’t need 150 separate import lines. To add a photo: put its three files
// in that folder and add one line to GALLERY_ITEMS below.
//
// The photos are stock pictures (Unsplash / Pexels, credits in README.md). They show the mood
// of the studio, not finished work of our masters, so the page never calls them «наші роботи».

const files = import.meta.glob('@/assets/images/gallery/*.webp', { eager: true, import: 'default' })

const WIDTHS = [640, 1024, 1600]

// Width and height of each format, for the browser to reserve space before the image loads.
const ASPECTS = {
  portrait: { width: 4, height: 5 },
  landscape: { width: 3, height: 2 },
  square: { width: 1, height: 1 },
}

function fileUrl(name, width) {
  const key = Object.keys(files).find((path) => path.endsWith(`/${name}-${width}.webp`))
  if (!key) throw new Error(`Gallery image is missing: ${name}-${width}.webp`)
  return files[key]
}

/**
 * Sections of the page, in this order. `title` is the capital part of the heading and the label
 * in the category bar, `accent` the italic part, `text` a short line beside it.
 */
export const GALLERY_CATEGORIES = [
  { id: 'manicure', title: 'Манікюр', accent: 'чисті лінії', text: 'Нюдові відтінки, акуратна форма і догляд за шкірою рук.' },
  { id: 'pedicure', title: 'Педикюр', accent: 'час для себе', text: 'Тепла ванночка, м’які текстури й неспішний ритм.' },
  { id: 'facial', title: 'Обличчя', accent: 'сяйво шкіри', text: 'Ритуали догляду та засоби, з якими шкіра відпочиває.' },
  { id: 'brows', title: 'Брови', accent: 'природна форма', text: 'Форма, що підкреслює риси обличчя, а не модні тенденції.' },
  {
    id: 'lashes',
    title: 'Вії',
    accent: 'легкий погляд',
    text: 'Природний вигин і довжина, що виглядають легко навіть зблизька.',
  },
  {
    id: 'studio',
    title: 'Простір',
    accent: 'тепло і тиша',
    text: 'Тепле світло, натуральні матеріали й спокій, у якому хочеться залишитися.',
  },
]

/** Photos of one section, in page order. */
export const galleryItemsOf = (categoryId) => GALLERY_ITEMS.filter((item) => item.category === categoryId)

// Within each section the photos appear in this order. Vertical and horizontal photos take
// turns, and two shots from the same photo session never stand side by side.
const ITEMS = [
  // Манікюр
  ['manicure-nude', 'manicure', 'portrait', 'Рука з нюдовим манікюром на м’якому білому хутрі'],
  ['manicure-white-linen', 'manicure', 'landscape', 'Складені руки з нюдовим манікюром на білій тканині'],
  ['manicure-pearl-flower', 'manicure', 'portrait', 'Рука з бежевим манікюром тримає білу квітку з перлинами'],
  ['manicure-glitter', 'manicure', 'portrait', 'Руки з нюдовим манікюром і мерехтливими нігтями'],
  ['manicure-lavender', 'manicure', 'landscape', 'Складені руки з ніжним лавандовим манікюром'],
  ['manicure-pampas', 'manicure', 'portrait', 'Руки з рожевим манікюром і каблучками на тлі пампасної трави'],
  ['manicure-hand-cream', 'manicure', 'portrait', 'Жінка наносить крем на руки з молочним манікюром'],
  ['manicure-sparkle', 'manicure', 'portrait', 'Руки з нюдовим манікюром, блискітками й тонким малюнком'],
  ['manicure-eucalyptus', 'manicure', 'portrait', 'Рука з перламутровим манікюром тримає гілочку евкаліпта'],
  ['manicure-pearls', 'manicure', 'portrait', 'Рука з бежевим манікюром над білою квіткою з перлинами'],
  // Педикюр
  ['pedicure-mirror', 'pedicure', 'portrait', 'Стопа з педикюром, відображена в круглому дзеркалі на бежевому тлі'],
  ['pedicure-care', 'pedicure', 'landscape', 'Майстер у рукавичках доглядає за нігтями на стопі над ванночкою'],
  ['pedicure-foot-bath', 'pedicure', 'portrait', 'Ванночка для ніг, рушники та квіти перед педикюром'],
  ['pedicure-polish', 'pedicure', 'portrait', 'Майстер у рукавичках покриває ніготь рожевим лаком'],
  ['pedicure-massage', 'pedicure', 'portrait', 'Масаж стопи з олією на м’якому рушнику'],
  ['pedicure-salon', 'pedicure', 'landscape', 'Педикюр над білою ванночкою, стопа на м’якому рушнику'],
  ['pedicure-cuticle', 'pedicure', 'portrait', 'Майстер у рукавичках обробляє кутикулу на стопі'],
  // Обличчя
  ['facial-mask', 'facial', 'portrait', 'Майстер наносить пензлем кремову маску на обличчя'],
  ['care-oil', 'facial', 'landscape', 'Олія з піпетки краплями на руку, поруч флакони і свічка'],
  ['facial-brush-mask', 'facial', 'portrait', 'Жінка з рушником на голові, майстер наносить маску пензлем'],
  ['facial-portrait', 'facial', 'portrait', 'Спокійне обличчя жінки під час догляду, тепле світло'],
  ['care-jar', 'facial', 'landscape', 'Скляна баночка з сушеними квітами у м’якому світлі'],
  ['facial-massage', 'facial', 'portrait', 'Майстер робить розслаблювальний масаж обличчя'],
  ['facial-mask-closeup', 'facial', 'portrait', 'Біла маска на обличчі жінки із заплющеними очима, тепле світло'],
  ['care-brush', 'facial', 'landscape', 'Дерев’яна щітка для масажу на старій дерев’яній лаві'],
  ['facial-device', 'facial', 'portrait', 'Апаратний догляд за обличчям у світлому кабінеті'],
  ['care-bottle', 'facial', 'landscape', 'Скляний флакон із корком на дерев’яній дошці в темряві'],
  // Брови
  ['brows-natural', 'brows', 'landscape', 'Природні доглянуті брови й карі очі крупним планом'],
  ['brows-brush', 'brows', 'portrait', 'Майстер у рукавичках розчісує брову щіточкою'],
  ['brows-shaping', 'brows', 'portrait', 'Майстер оформлює брови клієнтці із заплющеними очима'],
  ['brows-closeup', 'brows', 'portrait', 'Густі доглянуті брови та виразне око крупним планом'],
  ['brows-treatment', 'brows', 'landscape', 'Майстер у рукавичках оформлює брови клієнтці'],
  ['brows-correction', 'brows', 'portrait', 'Майстер олівцем позначає форму брови'],
  ['brows-styling', 'brows', 'portrait', 'Укладання брів пінцетом, на голові клієнтки затискачі'],
  ['brows-pencil', 'brows', 'portrait', 'Жінка підкреслює брову олівцем'],
  // Вії
  ['lashes-extensions', 'lashes', 'landscape', 'Нарощені вії та оформлена брова крупним планом'],
  ['lashes-tweezers', 'lashes', 'portrait', 'Майстер у рукавичках пінцетом нарощує вії'],
  ['lashes-strip', 'lashes', 'landscape', 'Майстер пінцетом бере вії зі стрічки над обличчям клієнтки'],
  ['lashes-process', 'lashes', 'portrait', 'Майстер пінцетом нарощує вії клієнтці'],
  ['lashes-closeup', 'lashes', 'landscape', 'Два пінцети біля вій клієнтки крупним планом'],
  ['lashes-studio', 'lashes', 'portrait', 'Майстриня з косами нарощує вії клієнтці під лампою'],
  ['lashes-curl', 'lashes', 'landscape', 'Довгі підкручені вії та карі очі крупним планом'],
  ['lashes-set', 'lashes', 'landscape', 'Майстер пінцетом бере пучок вій з коробочки'],
  // Простір
  ['studio-candle', 'studio', 'portrait', 'Запалена свічка у склянці на дерев’яній лаві поруч із кушеткою'],
  ['studio-lounge', 'studio', 'square', 'Два кремові крісла і рослина в затишній зоні очікування'],
  ['studio-towels', 'studio', 'landscape', 'Складені валиком білі рушники на дерев’яному настилі'],
  ['studio-shelves', 'studio', 'portrait', 'Світлі полиці з засобами догляду в студії'],
  ['studio-towel-shelves', 'studio', 'portrait', 'Полиці зі скрученими рушниками, вазами та рослинами'],
  ['studio-bath-towels', 'studio', 'landscape', 'Стос м’яких сірих рушників у теплому світлі'],
  ['studio-room', 'studio', 'landscape', 'Світлий кабінет для процедур із кушеткою та дзеркалом'],
]

/** All gallery photos, ready for <img>: src, srcSet, width, height, alt, category, aspect. */
export const GALLERY_ITEMS = ITEMS.map(([name, category, aspect, alt]) => {
  const ratio = ASPECTS[aspect]
  return {
    id: name,
    category,
    aspect,
    alt,
    src: fileUrl(name, 1024),
    srcSet: WIDTHS.map((width) => `${fileUrl(name, width)} ${width}w`).join(', '),
    width: 1024,
    height: Math.round((1024 * ratio.height) / ratio.width),
  }
})
