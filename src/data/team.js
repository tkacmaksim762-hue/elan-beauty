// The studio's team, shown on the «Команда» page.
//
// DEMO data for a fictional studio: names and texts are invented, the portraits are stock
// photos from Pexels (credits in README.md). Replace them here and the page updates.
//
// Each portrait is saved in src/assets/images/team/ in three widths (3:4):
// <photo>-480.webp, <photo>-800.webp and <photo>-1200.webp.
//
// Fields:
//   id          short name used in links (/booking?specialist=marta)
//   name        first name and surname
//   bookingName how the name sounds in «Записатися до …»
//   role        what she does
//   services    ids of the service categories she does (see src/data/services.js;
//               'consultation' is the free consultation from src/data/booking.js)
//   about       one or two sentences about her approach
//   photo       file name of the portrait, alt — its description for screen readers

const files = import.meta.glob('@/assets/images/team/*.webp', { eager: true, import: 'default' })

const WIDTHS = [480, 800, 1200]

function fileUrl(name, width) {
  const key = Object.keys(files).find((path) => path.endsWith(`/${name}-${width}.webp`))
  if (!key) throw new Error(`Team portrait is missing: ${name}-${width}.webp`)
  return files[key]
}

const MEMBERS = [
  {
    id: 'marta',
    name: 'Марта Коваль',
    bookingName: 'Марти',
    role: 'Майстриня манікюру',
    services: ['manicure'],
    about: 'Любить чисті форми й нюдові відтінки. Підбирає довжину та колір так, щоб манікюр пасував до вашого ритму життя.',
    photo: 'manicure-marta',
    alt: 'Марта Коваль у світлому робочому костюмі тримає флакони лаку',
  },
  {
    id: 'daryna',
    name: 'Дарина Мельник',
    bookingName: 'Дарини',
    role: 'Косметологиня',
    services: ['facial'],
    about: 'Починає з діагностики шкіри й пояснює кожен крок догляду. Прихильниця делікатних процедур без ефекту маски.',
    photo: 'facial-daryna',
    alt: 'Дарина Мельник у блакитній сорочці спокійно усміхається',
  },
  {
    id: 'olena',
    name: 'Олена Бондар',
    bookingName: 'Олени',
    role: 'Лешмейкерка',
    services: ['lashes'],
    about: 'Створює легкий ефект, що виглядає природно навіть зблизька. Ретельно підбирає вигин і довжину вій.',
    photo: 'lashes-olena',
    alt: 'Олена Бондар у фартусі та рукавичках тримає пінцети для нарощування вій',
  },
  {
    id: 'sofiia',
    name: 'Софія Литвин',
    bookingName: 'Софії',
    role: 'Бровистка',
    services: ['brows'],
    about: 'Шукає форму, що підкреслює риси обличчя, а не модні тенденції. Працює з природною густотою брів.',
    photo: 'brows-sofiia',
    alt: 'Софія Литвин у білій сорочці з рукою біля підборіддя',
  },
  {
    id: 'iryna',
    name: 'Ірина Савчук',
    bookingName: 'Ірини',
    role: 'Майстриня педикюру',
    services: ['pedicure'],
    about: 'Перетворює педикюр на маленький ритуал відпочинку: тепла ванночка, уважна обробка і жодного поспіху.',
    photo: 'pedicure-iryna',
    alt: 'Ірина Савчук із довгим волоссям широко усміхається',
  },
  {
    id: 'viktoriia',
    name: 'Вікторія Гнатюк',
    bookingName: 'Вікторії',
    role: 'Консультантка з догляду',
    services: ['consultation'],
    about: 'Допоможе скласти план догляду й підібрати процедури, якщо ви не знаєте, з чого почати.',
    photo: 'consultant-viktoriia',
    alt: 'Вікторія Гнатюк у світлому костюмі стоїть зі складеними руками',
  },
]

/** The team, with each portrait ready for <img>: src, srcSet, width, height, alt. */
export const TEAM = MEMBERS.map(({ photo, alt, ...member }) => ({
  ...member,
  image: {
    src: fileUrl(photo, 800),
    srcSet: WIDTHS.map((width) => `${fileUrl(photo, width)} ${width}w`).join(', '),
    width: 800,
    height: 1067,
    alt,
  },
}))
