import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import Button from '@/components/ui/Button'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT } from '@/constants/motion'
import { BOOKING_CATEGORIES } from '@/data/booking'
import { STUDIO } from '@/data/studio'
import useBusyTimes from '@/hooks/useBusyTimes'
import useFocusOnMount from '@/hooks/useFocusOnMount'
import { LIVE_BOOKING } from '@/utils/bookingApi'
import { isChoiceFree } from '@/utils/schedule'
import BookingConfirmation from './BookingConfirmation'
import ContactStep from './ContactStep'
import ServiceStep from './ServiceStep'
import SpecialistStep from './SpecialistStep'
import StepProgress from './StepProgress'
import TimeStep from './TimeStep'
import VisitSummary from './VisitSummary'
import { saveBooking } from './saveBooking'
import { STEPS, choiceForCategory, describeVisit, initialChoice, missingOnStep, validateContacts } from './visit'

const EMPTY_CONTACTS = { name: '', phone: '', comment: '' }
const LAST_STEP = STEPS.length - 1
const HEADING_ID = 'booking-step-title'
const TIME_STEP = STEPS.findIndex((item) => item.id === 'time')
const TAKEN_HINT = 'На жаль, цей час щойно зайняли. Оберіть, будь ласка, інший.'

// Steps softly replace each other
const FADE = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.35, ease: EASE_ELEGANT },
}

/** Heading of the current step, e.g. «ОБЕРІТЬ / процедуру». */
function StepHeading({ step, focusOnMount }) {
  useFocusOnMount(HEADING_ID, focusOnMount)
  return (
    <MixHeading
      id={HEADING_ID}
      tabIndex={-1}
      lead={step.lead}
      accent={step.accent}
      size="chapter"
      trigger="mount"
      className="outline-none"
    />
  )
}

/**
 * The booking form, step by step: Процедура → Майстриня → Дата і час → Контакти → confirmation.
 * - «Ваш візит» beside the form (under it on phones) shows the choice, length and price as it grows.
 * - «Далі» checks the step first; if something is missing, a short hint says what.
 * - Changing the procedure, the master or the day clears the chosen time, because free hours depend on them.
 * - With the appointment book connected (utils/bookingApi.js), free hours are live: they are re-checked every
 *   few seconds, the database refuses a time someone else has just taken, and the visit is really saved.
 *   Without it (demo mode) nothing is sent anywhere, and the confirmation says so.
 */
export default function BookingWizard() {
  const [searchParams] = useSearchParams()
  const [choice, setChoice] = useState(() => initialChoice(searchParams))
  const [step, setStep] = useState(0)
  const [contacts, setContacts] = useState(EMPTY_CONTACTS)
  const [contactErrors, setContactErrors] = useState({})
  const [triedToSend, setTriedToSend] = useState(false)
  const [hint, setHint] = useState('')
  const [isDone, setIsDone] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  // The saved visit (live mode): { code, smsSent }, shown on the confirmation so the client can cancel later
  const [savedBooking, setSavedBooking] = useState(null)
  // Focus moves to the new heading only after the visitor has moved between steps (not on page load)
  const [hasMoved, setHasMoved] = useState(false)
  const topRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const visit = describeVisit(choice)
  // Taken times are kept fresh from the «Дата і час» step on (live mode only)
  const busy = useBusyTimes(!isDone && step >= TIME_STEP)
  // Someone else has taken the chosen time while this visitor was still filling in the form
  const takenMeanwhile = Boolean(choice.time) && !isChoiceFree(choice, visit.duration, busy.busyTimes)

  const update = (changes) => {
    setChoice((current) => ({ ...current, ...changes }))
    setHint('')
  }

  // If the visitor has scrolled down, bring the top of the form back into view
  const scrollToForm = () => {
    if (topRef.current.getBoundingClientRect().top < 0) {
      topRef.current.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }

  const goTo = (index) => {
    setStep(index)
    setHint('')
    setHasMoved(true)
    scrollToForm()
  }

  // Back to «Дата і час» with the chosen time cleared and a short explanation
  const backToTimeStep = () => {
    setChoice((current) => ({ ...current, time: null }))
    goTo(TIME_STEP)
    setHint(TAKEN_HINT)
  }

  const submit = async (event) => {
    event.preventDefault()
    if (isSaving) return
    if (step < LAST_STEP) {
      const missing = step === TIME_STEP && takenMeanwhile ? TAKEN_HINT : missingOnStep(STEPS[step].id, choice)
      if (missing) setHint(missing)
      else goTo(step + 1)
      return
    }

    setTriedToSend(true)
    const found = validateContacts(contacts)
    setContactErrors(found)
    const firstWrong = Object.keys(found)[0]
    if (firstWrong) {
      document.getElementById(firstWrong)?.focus()
      return
    }
    if (LIVE_BOOKING) {
      if (takenMeanwhile) {
        backToTimeStep()
        return
      }
      setIsSaving(true)
      setHint('')
      try {
        setSavedBooking(await saveBooking(choice, visit, contacts))
      } catch (error) {
        if (error.kind === 'taken') {
          busy.refresh()
          backToTimeStep()
        } else {
          setHint(`Не вдалося зберегти запис. Спробуйте ще раз або зателефонуйте нам: ${STUDIO.phone.display}.`)
        }
        return
      } finally {
        setIsSaving(false)
      }
    }
    setIsDone(true)
    setHasMoved(true)
    scrollToForm()
  }

  const changeContact = (event) => {
    const next = { ...contacts, [event.target.name]: event.target.value }
    setContacts(next)
    // After the first attempt, hints update while typing
    if (triedToSend) setContactErrors(validateContacts(next))
  }

  const restart = () => {
    setChoice(choiceForCategory(BOOKING_CATEGORIES[0].id))
    setContacts(EMPTY_CONTACTS)
    setContactErrors({})
    setTriedToSend(false)
    setStep(0)
    setIsDone(false)
    setSavedBooking(null)
    scrollToForm()
  }

  const stepBodies = {
    service: (
      <ServiceStep
        choice={choice}
        onCategory={(id) => {
          if (id === choice.categoryId) return
          setChoice(choiceForCategory(id))
          setHint('')
        }}
        onProcedure={(title) => update({ procedure: title, addons: [], time: null })}
        onToggleAddon={(title) =>
          update({
            addons: choice.addons.includes(title)
              ? choice.addons.filter((item) => item !== title)
              : [...choice.addons, title],
            time: null,
          })
        }
      />
    ),
    specialist: (
      <SpecialistStep
        choice={choice}
        categoryTitle={visit.category.title}
        onSelect={(id) => update({ specialistId: id, time: null })}
      />
    ),
    time: (
      <TimeStep
        choice={choice}
        duration={visit.duration}
        busyTimes={busy.busyTimes}
        busyStatus={busy.status}
        onRetry={busy.retry}
        takenMeanwhile={takenMeanwhile}
        onDate={(key) => update({ date: key, time: null })}
        onTime={(time) => update({ time })}
      />
    ),
    contact: <ContactStep values={contacts} errors={contactErrors} onChange={changeContact} />,
  }

  return (
    <section
      ref={topRef}
      aria-label="Онлайн-запис"
      className="scroll-mt-28 bg-beige pt-16 pb-24 md:pt-20 md:pb-32 lg:pb-40"
    >
      <div className="page-container">
        <AnimatePresence mode="wait" initial={false}>
          {isDone ? (
            <motion.div key="done" {...FADE} className="pt-4 md:pt-8">
              <BookingConfirmation
                visit={visit}
                choice={choice}
                name={contacts.name}
                isSaved={LIVE_BOOKING}
                savedBooking={savedBooking}
                onRestart={restart}
                focusOnMount={hasMoved}
              />
            </motion.div>
          ) : (
            <motion.div key="form" {...FADE} className="flex flex-col gap-14 lg:grid lg:grid-cols-12 lg:gap-x-8">
              <form noValidate onSubmit={submit} aria-label="Запис на візит" className="lg:col-span-7">
                <StepProgress steps={STEPS} current={step} onGo={goTo} />

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={step} {...FADE} className="mt-12 md:mt-16">
                    <StepHeading step={STEPS[step]} focusOnMount={hasMoved} />
                    <div className="mt-10 md:mt-12">{stepBodies[STEPS[step].id]}</div>
                  </motion.div>
                </AnimatePresence>

                <p aria-live="polite" className="mt-8 min-h-6 text-sm text-brown">
                  {hint && (
                    <>
                      <span aria-hidden="true">— </span>
                      {hint}
                    </>
                  )}
                </p>

                <div className="mt-4 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => goTo(step - 1)}
                      className="inline-flex cursor-pointer items-center gap-3 self-center py-2 text-xs font-medium tracking-[0.16em] text-brown uppercase transition-colors duration-300 hover:text-charcoal sm:self-auto"
                    >
                      <ArrowLeft aria-hidden="true" strokeWidth={1.25} className="size-4" />
                      Назад
                    </button>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  <Button
                    type="submit"
                    disabled={isSaving}
                    className="w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto"
                  >
                    {step < LAST_STEP ? 'Далі' : isSaving ? 'Записуємо…' : 'Записатися'}
                  </Button>
                </div>
              </form>

              <aside
                aria-label="Підсумок візиту"
                className="lg:sticky lg:top-32 lg:col-span-4 lg:col-start-9 lg:self-start"
              >
                {/* A time someone else has just taken is no longer shown as chosen */}
                <VisitSummary visit={visit} choice={takenMeanwhile ? { ...choice, time: null } : choice} />
              </aside>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
