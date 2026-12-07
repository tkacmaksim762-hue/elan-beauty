import ContactForm from '@/components/contact/ContactForm'
import ContactHero from '@/components/contact/ContactHero'
import ContactMap from '@/components/contact/ContactMap'

/**
 * «Контакти» page, concept "Візитівка":
 * title + contact list + photo → how to find us (map) → «Напишіть нам» form.
 */
export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactMap />
      <ContactForm />
    </>
  )
}
