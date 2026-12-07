import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import StudioPhone from '@/components/ui/StudioPhone'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'
import { STUDIO } from '@/data/studio'
import { CAN_SEND_FROM_SITE, sendContactMessage } from '@/utils/studioEmail'

const EMPTY = { name: '', contact: '', message: '' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Returns a short hint for every field that is not filled in properly ({} when all is fine). */
function validate({ name, contact, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Вкажіть, будь ласка, ваше ім’я.'

  const digits = contact.replace(/\D/g, '')
  const isEmail = EMAIL_PATTERN.test(contact.trim())
  const isPhone = /^[\d\s()+-]+$/.test(contact.trim()) && digits.length >= 10
  if (!isEmail && !isPhone) errors.contact = 'Вкажіть телефон (10+ цифр) або e-mail, щоб ми могли відповісти.'

  if (message.trim().length < 10) errors.message = 'Напишіть кілька слів про ваше запитання.'
  return errors
}

const DEMO_NOTE = 'Це демонстраційний сайт. Надсилання повідомлень наразі недоступне.'

/**
 * «Маєте запитання?». After checking the fields, the message is sent to the studio's e-mail
 * through Web3Forms (see utils/studioEmail.js): «Надсилаємо…» → «Дякуємо…» or an error with other ways to reach us.
 * Demo mode (no Web3Forms key, as on the published portfolio site): the fields are still checked, then the form
 * only says that sending is unavailable. Nothing is sent anywhere and no e-mail app opens; what was typed stays
 * only in the form on this page.
 */
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  // After the first attempt, hints update while typing (not before: no red text on an empty form)
  const [triedToSend, setTriedToSend] = useState(false)
  // idle → sending → sent | failed; "demo" on the demo site (nothing is sent)
  const [status, setStatus] = useState('idle')
  const formRef = useRef(null)

  const change = (event) => {
    const next = { ...values, [event.target.name]: event.target.value }
    setValues(next)
    if (status !== 'sending') setStatus('idle')
    if (triedToSend) setErrors(validate(next))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    setTriedToSend(true)
    const found = validate(values)
    setErrors(found)

    const firstWrong = Object.keys(found)[0]
    if (firstWrong) {
      // Take keyboard and screen reader users straight to the field that needs attention
      formRef.current.elements[firstWrong].focus()
      return
    }
    if (!CAN_SEND_FROM_SITE) {
      setStatus('demo')
      return
    }

    setStatus('sending')
    try {
      await sendContactMessage(values)
      setValues(EMPTY)
      setTriedToSend(false)
      setStatus('sent')
    } catch {
      // Whatever went wrong (no internet, the service refused), the text the visitor typed stays in the form
      setStatus('failed')
    }
  }

  const otherWays = (
    <>
      <span className="text-charcoal">{STUDIO.email}</span> або зателефонуйте: <StudioPhone className="text-charcoal" />
      .
    </>
  )

  const statusText = {
    idle: null,
    sending: 'Надсилаємо ваше повідомлення…',
    sent: 'Дякуємо! Повідомлення надіслано — ми відповімо найближчим часом.',
    failed: <>Не вдалося надіслати повідомлення. Спробуйте ще раз або напишіть нам на {otherWays}</>,
    demo: DEMO_NOTE,
  }[status]

  return (
    <section aria-labelledby="write-us-title" className="bg-beige pt-24 pb-24 md:pt-32 md:pb-32 lg:pt-40 lg:pb-40">
      <div className="page-container flex flex-col gap-14 lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-6">
          <MixHeading id="write-us-title" lead="Маєте" accent="запитання?" />
          <motion.p {...fadeUpOnView(0.1)} className="lead-note mt-8 max-w-[26rem] text-brown">
            {CAN_SEND_FROM_SITE
              ? 'Напишіть нам — ми відповімо телефоном або листом, як вам зручніше.'
              : 'Так виглядає форма для запитань до студії. Це демонстраційний сайт, тож повідомлення з неї не надсилаються.'}
          </motion.p>
        </div>

        <motion.form
          {...fadeUpOnView(0.1)}
          ref={formRef}
          onSubmit={submit}
          noValidate
          aria-label="Лист до студії"
          className="flex flex-col gap-9 lg:col-span-6 lg:col-start-7"
        >
          <div className="flex flex-col gap-9 sm:grid sm:grid-cols-2 sm:gap-x-8">
            <FormField
              id="name"
              label="Ваше ім’я"
              autoComplete="name"
              value={values.name}
              onChange={change}
              error={errors.name}
            />
            <FormField
              id="contact"
              label="Телефон або e-mail"
              value={values.contact}
              onChange={change}
              error={errors.contact}
            />
          </div>
          <FormField
            id="message"
            label="Повідомлення"
            multiline
            rows={4}
            placeholder="Наприклад: яку процедуру обрати для чутливої шкіри?"
            value={values.message}
            onChange={change}
            error={errors.message}
          />

          <div className="flex flex-col gap-5">
            <Button
              type="submit"
              disabled={status === 'sending'}
              className="w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:self-start"
            >
              Надіслати
            </Button>
            <p aria-live="polite" className="max-w-[30rem] text-sm leading-[1.6] text-brown">
              {statusText}
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
