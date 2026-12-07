import FormField from '@/components/ui/FormField'

/** Step «Контакти»: name and phone, plus optional wishes for the master. */
export default function ContactStep({ values, errors, onChange }) {
  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-col gap-9 sm:grid sm:grid-cols-2 sm:gap-x-8">
        <FormField
          id="name"
          label="Ваше ім’я"
          autoComplete="name"
          value={values.name}
          onChange={onChange}
          error={errors.name}
        />
        <FormField
          id="phone"
          label="Телефон"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+380"
          value={values.phone}
          onChange={onChange}
          error={errors.phone}
        />
      </div>
      <FormField
        id="comment"
        label="Побажання (необов’язково)"
        multiline
        rows={3}
        placeholder="Наприклад: чутлива шкіра або бажаний відтінок покриття"
        value={values.comment}
        onChange={onChange}
      />
    </div>
  )
}
