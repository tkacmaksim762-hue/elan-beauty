import facialRitual1200 from '@/assets/images/services-page/facial-ritual-1200.webp'
import facialRitual1800 from '@/assets/images/services-page/facial-ritual-1800.webp'
import facialRitual2400 from '@/assets/images/services-page/facial-ritual-2400.webp'
import brows640 from '@/assets/images/services/brows-640.webp'
import brows960 from '@/assets/images/services/brows-960.webp'
import brows1400 from '@/assets/images/services/brows-1400.webp'
import facial640 from '@/assets/images/services/facial-640.webp'
import facial960 from '@/assets/images/services/facial-960.webp'
import facial1400 from '@/assets/images/services/facial-1400.webp'
import lashes640 from '@/assets/images/services/lashes-640.webp'
import lashes960 from '@/assets/images/services/lashes-960.webp'
import lashes1400 from '@/assets/images/services/lashes-1400.webp'
import manicure640 from '@/assets/images/services/manicure-640.webp'
import manicure960 from '@/assets/images/services/manicure-960.webp'
import manicure1400 from '@/assets/images/services/manicure-1400.webp'
import pedicure640 from '@/assets/images/services/pedicure-640.webp'
import pedicure960 from '@/assets/images/services/pedicure-960.webp'
import pedicure1400 from '@/assets/images/services/pedicure-1400.webp'

// Every category photo is cropped to 4:5 and saved in three widths.
const photo = (small, medium, large, alt) => ({
  src: medium,
  srcSet: `${small} 640w, ${medium} 960w, ${large} 1400w`,
  width: 960,
  height: 1200,
  alt,
})

/**
 * The studio's services: one shared list for the home page,
 * the «Послуги» page and the future booking form.
 *
 * ALL PRICES AND DURATIONS ARE DEMO VALUES for the portfolio project — edit them here only.
 *
 * Category fields:
 * - id:          stable key, used for page anchors (/services#facial) and booking links (/booking?service=facial)
 * - priceFrom:   the «від …» price shown next to the category, set by hand (in hryvnias)
 * - bookingLabel: text of the booking button in the category's section on the «Послуги» page
 * - procedures:  the price list. Each procedure has:
 *     title, description, duration (in minutes), price (in hryvnias)
 *     addons (optional): extras that can only be added to this procedure,
 *                        with the same fields; their duration and price are added on top
 */
export const SERVICES = [
  {
    id: 'manicure',
    title: 'Манікюр',
    description:
      'Делікатна обробка кутикули, форма, що пасує саме вашим рукам, і акуратне покриття, підібране під ваш ритм життя.',
    priceFrom: 700,
    bookingLabel: 'Записатися на манікюр',
    image: photo(manicure640, manicure960, manicure1400, 'Рука з охайним нюдовим манікюром на м’якому білому хутрі'),
    procedures: [
      {
        title: 'Манікюр без покриття',
        description: 'Обробка кутикули, форма нігтів, догляд за шкірою рук.',
        duration: 60,
        price: 700,
      },
      {
        title: 'Манікюр із покриттям гель-лаком',
        description: 'Манікюр, вирівнювання нігтьової пластини та однотонне покриття.',
        duration: 120,
        price: 1100,
        addons: [
          {
            title: 'Зміцнення нігтів',
            description: 'Додатковий шар бази для тонких або ламких нігтів.',
            duration: 20,
            price: 250,
          },
        ],
      },
      {
        title: 'SPA-догляд для рук',
        description: 'М’який пілінг, живильна маска й масаж рук.',
        duration: 30,
        price: 450,
      },
      {
        title: 'Зняття покриття',
        description: 'Делікатне зняття попереднього покриття без травмування нігтя.',
        duration: 15,
        price: 200,
      },
    ],
  },
  {
    id: 'pedicure',
    title: 'Педикюр',
    description:
      'Неспішний догляд за стопами: м’яка шкіра, акуратна форма нігтів і стійке покриття. А поки триває процедура — теплий плед і чай.',
    priceFrom: 1000,
    bookingLabel: 'Записатися на педикюр',
    image: photo(pedicure640, pedicure960, pedicure1400, 'Стопи зі світлим покриттям нігтів на теплому вовняному пледі'),
    procedures: [
      {
        title: 'Педикюр без покриття',
        description: 'Обробка стоп і пальців, кутикула, форма нігтів.',
        duration: 75,
        price: 1000,
      },
      {
        title: 'Педикюр із покриттям гель-лаком',
        description: 'Повний педикюр та однотонне покриття.',
        duration: 120,
        price: 1300,
      },
      {
        title: 'Експрес-педикюр із покриттям',
        description: 'Обробка пальців і нігтів без стоп, покриття гель-лаком.',
        duration: 90,
        price: 1100,
      },
      {
        title: 'SPA-догляд для стоп',
        description: 'Пілінг, маска й розслабливий масаж стоп.',
        duration: 30,
        price: 500,
      },
      {
        title: 'Зняття покриття',
        description: 'Делікатне зняття попереднього покриття.',
        duration: 15,
        price: 200,
      },
    ],
  },
  {
    id: 'facial',
    title: 'Догляд за обличчям',
    description:
      'Очищення, зволоження та масаж, підібрані після діагностики шкіри, — для рівного тону й природного сяйва без ефекту маски.',
    priceFrom: 1400,
    bookingLabel: 'Записатися на догляд',
    image: photo(facial640, facial960, facial1400, 'Доглянута сяйна шкіра обличчя в м’якому розсіяному світлі'),
    // A second, wide photo used only on the «Послуги» page (3:2, three widths)
    wideImage: {
      src: facialRitual1800,
      srcSet: `${facialRitual1200} 1200w, ${facialRitual1800} 1800w, ${facialRitual2400} 2400w`,
      width: 1800,
      height: 1200,
      alt: 'Майстриня в рукавичках наносить пензликом маску на обличчя клієнтки, поруч керамічна чаша',
    },
    procedures: [
      {
        title: 'Зволожувальний догляд',
        description: 'Очищення, ензимний пілінг, сироватка й маска за типом шкіри.',
        duration: 60,
        price: 1400,
      },
      {
        title: 'Комбінована чистка обличчя',
        description: 'Ультразвукова й мануальна чистка, заспокійлива маска.',
        duration: 90,
        price: 1600,
      },
      {
        title: 'Масаж обличчя',
        description: 'Ручний масаж для розслаблення м’язів і свіжого вигляду.',
        duration: 45,
        price: 1100,
      },
      {
        title: 'Поверхневий пілінг',
        description: 'Делікатний пілінг, який підбирають після огляду шкіри.',
        duration: 45,
        price: 1500,
      },
      {
        title: 'Комплексний догляд «Сяйво»',
        description: 'Очищення, пілінг, масаж і маска за один візит.',
        duration: 120,
        price: 2400,
      },
    ],
  },
  {
    id: 'brows',
    title: 'Брови',
    description:
      'Форма за пропорціями вашого обличчя: корекція, фарбування чи ламінування — виразно, але без «намальованості».',
    priceFrom: 400,
    bookingLabel: 'Записатися на брови',
    image: photo(brows640, brows960, brows1400, 'Природні доглянуті брови й теплий погляд крупним планом'),
    procedures: [
      {
        title: 'Корекція брів',
        description: 'Форма за пропорціями обличчя, воском або пінцетом.',
        duration: 30,
        price: 400,
      },
      {
        title: 'Корекція та фарбування',
        description: 'Корекція й фарбування фарбою або хною.',
        duration: 60,
        price: 650,
      },
      {
        title: 'Ламінування брів',
        description: 'Укладання волосків, живлення й корекція форми.',
        duration: 75,
        price: 900,
      },
      {
        title: 'Ламінування з фарбуванням',
        description: 'Ламінування, фарбування й корекція за один візит.',
        duration: 90,
        price: 1100,
      },
    ],
  },
  {
    id: 'lashes',
    title: 'Вії',
    description:
      'Ламінування та делікатне нарощування, що підкреслюють ваш погляд, а не змінюють його до невпізнання.',
    priceFrom: 1000,
    bookingLabel: 'Записатися на вії',
    image: photo(lashes640, lashes960, lashes1400, 'Око з довгими природними віями в теплому золотому світлі'),
    procedures: [
      {
        title: 'Фарбування вій',
        description: 'Глибший колір без нарощування.',
        duration: 20,
        price: 300,
      },
      {
        title: 'Ламінування вій',
        description: 'Підкручування, фарбування й живильний догляд.',
        duration: 75,
        price: 1000,
      },
      {
        title: 'Класичне нарощування',
        description: 'Одна штучна вія на одну натуральну, природний ефект.',
        duration: 150,
        price: 1300,
      },
      {
        title: 'Нарощування 2D',
        description: 'Виразніший, але легкий об’єм.',
        duration: 180,
        price: 1600,
      },
      {
        title: 'Корекція нарощування',
        description: 'Заповнення проміжків і оновлення вій.',
        duration: 120,
        price: 1000,
      },
      {
        title: 'Зняття нарощених вій',
        description: 'Безпечне зняття без пошкодження власних вій.',
        duration: 20,
        price: 250,
      },
    ],
  },
]

// Kept here as well, so existing imports (`from '@/data/services'`) keep working.
export { formatPriceFrom } from '@/utils/format'
