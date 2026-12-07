import { createBooking } from '@/utils/bookingApi'
import { studioMoment } from '@/utils/schedule'
import { CAN_SEND_FROM_SITE, sendStudioEmail } from '@/utils/studioEmail'
import { formatBookingCode, formatVisitDate, formatVisitPrice } from './visit'

/**
 * Saves the visit in the appointment book, then e-mails the studio about it.
 * The appointment is what matters: if only the letter fails, the booking still counts
 * (the studio sees it in the Supabase table anyway). Returns { code, smsSent }; throws BookingError when saving fails.
 */
export async function saveBooking(choice, visit, contacts) {
  const { code, sms } = await createBooking({
    specialistId: choice.specialistId,
    start: studioMoment(choice.date, choice.time),
    duration: visit.duration,
    category: visit.category.title,
    procedure: visit.procedure.title,
    addons: visit.addons.map((addon) => addon.title),
    price: visit.price,
    name: contacts.name.trim(),
    phone: contacts.phone.trim(),
    comment: contacts.comment.trim(),
  })

  if (CAN_SEND_FROM_SITE) {
    const when = `${formatVisitDate(choice.date)}, ${choice.time}`
    sendStudioEmail(`Новий запис: ${visit.procedure.title}, ${when}`, {
      Клієнтка: contacts.name.trim(),
      Телефон: contacts.phone.trim(),
      Коли: when,
      Майстриня: visit.master?.name ?? choice.specialistId,
      Процедура: visit.procedure.title,
      Додатково: visit.addons.map((addon) => addon.title).join(', ') || '—',
      Тривалість: `${visit.duration} хв`,
      Вартість: formatVisitPrice(visit.price),
      Коментар: contacts.comment.trim() || '—',
      'Код запису': formatBookingCode(code),
    }).catch(() => {})
  }
  return { code, smsSent: Boolean(sms) }
}
