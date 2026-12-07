import { BOOKING_CATEGORIES, mastersFor } from '@/data/booking'
import { TEAM } from '@/data/team'
import { formatPrice } from '@/utils/format'
import { fromDayKey } from '@/utils/schedule'

/** The steps of the booking form, in order. `lead` / `accent` make up the step's heading. */
export const STEPS = [
  { id: 'service', label: 'Процедура', lead: 'Оберіть', accent: 'процедуру' },
  { id: 'specialist', label: 'Майстриня', lead: 'Оберіть', accent: 'майстриню' },
  { id: 'time', label: 'Дата і час', lead: 'Оберіть', accent: 'дату і час' },
  { id: 'contact', label: 'Контакти', lead: 'Ваші', accent: 'контакти' },
]

/**
 * A fresh choice for this category: if the category has only one procedure or only one master,
 * they are chosen straight away, so nobody has to click a single option.
 */
export function choiceForCategory(categoryId, specialistId = null) {
  const category = BOOKING_CATEGORIES.find((item) => item.id === categoryId)
  const masters = mastersFor(categoryId)
  return {
    categoryId,
    procedure: category.procedures.length === 1 ? category.procedures[0].title : null,
    addons: [],
    specialistId: specialistId ?? (masters.length === 1 ? masters[0].id : null),
    date: null,
    time: null,
  }
}

/**
 * The first choice when the page opens. Links from other pages can pre-select things:
 * /booking?service=facial opens «Догляд за обличчям», /booking?specialist=marta — Марта and her procedures.
 */
export function initialChoice(searchParams) {
  const master = TEAM.find((member) => member.id === searchParams.get('specialist'))
  if (master) return choiceForCategory(master.services[0], master.id)

  const requested = BOOKING_CATEGORIES.find((item) => item.id === searchParams.get('service'))
  return choiceForCategory((requested ?? BOOKING_CATEGORIES[0]).id)
}

/** Everything the summary needs, worked out from the choice: procedure, extras, master, length and price. */
export function describeVisit(choice) {
  const category = BOOKING_CATEGORIES.find((item) => item.id === choice.categoryId)
  const procedure = category.procedures.find((item) => item.title === choice.procedure) ?? null
  const addons = procedure?.addons?.filter((addon) => choice.addons.includes(addon.title)) ?? []
  const parts = procedure ? [procedure, ...addons] : []

  return {
    category,
    procedure,
    addons,
    master: TEAM.find((member) => member.id === choice.specialistId) ?? null,
    duration: parts.reduce((sum, part) => sum + part.duration, 0),
    price: parts.reduce((sum, part) => sum + part.price, 0),
  }
}

/** 0 → «Безкоштовно», 1100 → «1 100 ₴». */
export const formatVisitPrice = (price) => (price === 0 ? 'Безкоштовно' : formatPrice(price))

const DATE_FORMAT = new Intl.DateTimeFormat('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' })

/** '2026-12-11' → «п’ятниця, 11 грудня». */
export const formatVisitDate = (key) => DATE_FORMAT.format(fromDayKey(key))

/** Returns a short hint for every contact field that is not filled in properly ({} when all is fine). */
export function validateContacts({ name, phone }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Вкажіть, будь ласка, ваше ім’я.'
  const digits = phone.replace(/\D/g, '')
  if (!/^[\d\s()+-]+$/.test(phone.trim()) || digits.length < 10) {
    errors.phone = 'Вкажіть номер телефону: щонайменше 10 цифр.'
  }
  return errors
}

/** What is still missing on this step, as a short hint (null when the step is complete). */
export function missingOnStep(stepId, choice) {
  if (stepId === 'service' && !choice.procedure) return 'Оберіть процедуру, щоб продовжити.'
  if (stepId === 'specialist' && !choice.specialistId) return 'Оберіть майстриню, щоб продовжити.'
  if (stepId === 'time' && !choice.date) return 'Оберіть день візиту.'
  if (stepId === 'time' && !choice.time) return 'Оберіть зручний час.'
  return null
}

/** '7K3M9Q' → «ELAN-7K3M9Q»: how the visit's code is shown to the client and to the studio. */
export const formatBookingCode = (code) => `ELAN-${code}`
