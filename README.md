# ÉLAN BEAUTY

Website for ÉLAN BEAUTY, a fictional premium beauty studio in Kyiv. This is a portfolio project. See [CLAUDE.md](CLAUDE.md) for the brand and project brief.

## Tech stack

React · Vite · Tailwind CSS · React Router · Framer Motion · Lucide React

## Getting started

Requires [Node.js](https://nodejs.org/) 20.19+ (or 22.12+).

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server at http://localhost:5173
npm run build    # create a production build in /dist
npm run preview  # preview the production build locally
npm run lint     # check the code for common mistakes
```

### Contact form (Web3Forms)

The «Маєте запитання?» form on the «Контакти» page sends messages through [Web3Forms](https://web3forms.com), a free service that forwards them to your e-mail (the site has no server of its own).

1. Open https://web3forms.com, enter the e-mail that should receive the messages and press «Create Access Key».
2. The key arrives by e-mail. Copy `.env.example` to `.env.local` and paste it: `VITE_WEB3FORMS_KEY=your-key`.
3. Restart `npm run dev`. On a hosting service (Netlify, Vercel…), add the same variable in its settings.

Without a key the form still works: it opens the visitor’s e-mail app with a ready letter. `.env.local` is not committed to git.

### Online booking (Supabase)

The «Запис» page saves appointments in a [Supabase](https://supabase.com) database (free plan). Free hours are live: the form re-checks taken times every 15 seconds, and the database itself refuses a time that is already taken, so two people can’t book the same master at the same time.

1. Create a project on https://supabase.com (region: Central EU / Frankfurt is closest to Kyiv).
2. Open **SQL Editor → New query**, paste the whole of `supabase/schema.sql` and press **Run**.
3. Open **Connect** (or **Settings → API Keys**) and copy the Project URL and the publishable key into `.env.local`:
   `VITE_SUPABASE_URL=https://….supabase.co` and `VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_…`.
4. Restart `npm run dev`.

Clients get a code like «ELAN-7K3M9Q» on the confirmation screen. On **/booking/cancel** («Скасувати запис», linked from the «Запис» page) they enter the code and their phone number to see and cancel the visit, no later than 3 hours before it (the rule is in `supabase/schema.sql` and `CANCEL_NOTICE_HOURS` in `src/utils/bookingApi.js`). The studio gets an e-mail about every cancellation.
**SMS to clients (TurboSMS).** Right after saving, the database itself sends the client an SMS with the date, time and code (one Cyrillic SMS, e.g. «ELAN: запис 11.12 о 14:00 підтверджено. Код скасування ELAN-7K3M9Q»). The TurboSMS token never reaches the website: it is stored in Supabase Vault. Setup: create a TurboSMS account, enable the HTTP API and copy the token, then run the two `vault.create_secret` lines from the end of `supabase/schema.sql` in the SQL Editor. Limits protect the balance: one SMS per booking, 3 per phone number and 100 in total per day. Without the secrets, bookings work as before, just without SMS.

After changing `supabase/schema.sql`, run the whole file again in the SQL Editor: existing appointments stay.

Appointments appear in **Table Editor → bookings**. To cancel one, change its `status` to `cancelled`: the time becomes free again. With the Web3Forms key set, the studio also gets an e-mail about every new booking.
Visitors of the site can’t read the table (no names or phones are exposed): the site only calls two checked database functions. Without the Supabase keys the form works in demo mode and says honestly that nothing was saved.

## Publishing

The site is a set of static files: `npm run build` puts them in `/dist`, and any static hosting can serve them
(Vercel and Netlify have free plans and build the site from a GitHub repository by themselves).

1. Build command `npm run build`, output folder `dist`.
2. In the hosting settings add the variables from `.env.local` (`VITE_WEB3FORMS_KEY`, `VITE_SUPABASE_URL`,
   `VITE_SUPABASE_PUBLISHABLE_KEY`) and `VITE_SITE_URL`, the site's own address without a slash at the end
   (e.g. `https://elan-beauty.vercel.app`). It makes link previews in messengers and social networks show the
   picture `public/og-image.jpg` (1200×630, made from the hero photo).
3. `vercel.json` (Vercel) and `public/_redirects` (Netlify) send every address to `index.html`, so links like
   `/services` and page reloads open the right page instead of a hosting 404 error.

Speed: pages other than Home are separate files that load only when opened, and the hero photo starts downloading
together with the code (a `preload` tag added at build time, see `vite.config.js`). To check speed yourself, open the
published site in Chrome → DevTools (F12) → **Lighthouse** → **Analyze page load**.

## Project structure

```
public/                 Static files served as-is: favicon, og-image.jpg (link preview), _redirects (Netlify)
src/
  assets/images/        Photos and images imported by components
  components/
    layout/             Page shell: Layout, header/, footer/, ScrollToTop
    ui/                 Small reusable building blocks (Logo, ButtonLink, ...)
    gallery/            «Галерея» page: sections with sideways photo strips, full-screen viewer
    team/               «Команда» page: portraits over the giant «ÉLAN» / «BEAUTY», invitation
    contact/            «Контакти» page: contact list, Google map, «Маєте запитання?» form (sends via Web3Forms)
    booking/            «Запис» page: step-by-step form (procedure, master, date and time, contacts), saved to Supabase (demo mode without it)
  constants/            Page URLs and navigation labels, animation curves
  data/studio.js        Studio address, phone, email, hours and social links (demo values)
  data/services.js      Service categories, procedures, prices and durations (demo values)
  data/gallery.js       Gallery photos (with sizes for different screens) and page sections
  data/team.js          Team members: names, roles, short texts, portraits (demo values)
  data/testimonials.js  Home page testimonials (demo: invented guests, real procedure names)
  data/booking.js       What can be booked (services + free consultation), opening hours by weekday
  hooks/                Reusable React hooks (header scroll, mobile menu, active section, focus on mount, tab title)
  pages/                One file per page (Home, Services, Team, ..., CancelBooking)
  utils/format.js       Turns prices and durations into readable text («1 100 ₴», «2 год 30 хв»)
  utils/schedule.js     Booking days and free hours in Kyiv time (live or demo)
  utils/studioEmail.js  Letters to the studio via Web3Forms (contact form, new bookings)
  utils/bookingApi.js   Appointment book in Supabase: taken times, saving a booking
supabase/schema.sql     Database table and functions for the appointment book (run once in Supabase)
  App.jsx               Maps URLs to pages (all pages except Home load on demand)
  main.jsx              App entry point
  index.css             Tailwind setup and brand design tokens
```

## Photo credits

| Where | Photo | Author | Source and license |
| ----- | ----- | ------ | ------------------ |
| Home, hero (`src/assets/images/hero/spa-hero-wide-*.webp`, `spa-hero-mobile-*.webp`) | White candle holder on a wooden surface | Tima Miroshnichenko | [Pexels](https://www.pexels.com/photo/6186740/), [Pexels License](https://www.pexels.com/license/) |
| Home, «Філософія» (`src/assets/images/philosophy/touch-*.webp`) | Hands massaging a person's forearm with gentle pressure | [Stephen Olmo](https://unsplash.com/@seaolivestudios) | [Unsplash](https://unsplash.com/photos/hands-massaging-a-persons-forearm-with-gentle-pressure-YBfzGCJjLuI), [Unsplash License](https://unsplash.com/license) |
| Services — Манікюр (`src/assets/images/services/manicure-*.webp`) | Nude manicure on white fur | Chelson Tamares | [Unsplash](https://unsplash.com/photos/vtQHwU4F13s), [Unsplash License](https://unsplash.com/license) |
| Services — Педикюр (`src/assets/images/services/pedicure-*.webp`) | Feet with light pedicure on a wool blanket | Karola G (kaboompics) | [Pexels](https://www.pexels.com/photo/4963838/), [Pexels License](https://www.pexels.com/license/) |
| Services — Догляд за обличчям (`src/assets/images/services/facial-*.webp`) | «Skin» | Omid Armin | [Unsplash](https://unsplash.com/photos/KDCsN92zVs8), [Unsplash License](https://unsplash.com/license) |
| Services — Брови (`src/assets/images/services/brows-*.webp`) | Close-up of a woman's face | Hichem Dahmani | [Unsplash](https://unsplash.com/photos/T5AAr_PfdRA), [Unsplash License](https://unsplash.com/license) |
| Services — Вії (`src/assets/images/services/lashes-*.webp`) | Eye in warm light | Kimia Khoubani | [Unsplash](https://unsplash.com/photos/oc5j3o3L7oc), [Unsplash License](https://unsplash.com/license) |
| Home, «Чому обирають ÉLAN» — candles detail (`src/assets/images/principles/candles-*.webp`) | White pillar candles on a brown wooden table | Sixteen Miles Out | [Unsplash](https://unsplash.com/photos/bdVmIkx_gIs), [Unsplash License](https://unsplash.com/license) |
| Services page, hero (`src/assets/images/services-page/studio-wide-*.webp`, `studio-mobile-*.webp`) | Massage table and sink in spa | Mayur Roxan | [Unsplash](https://unsplash.com/photos/JnsuyfJrxQw), [Unsplash License](https://unsplash.com/license) |
| Services page, «Догляд за обличчям» (`src/assets/images/services-page/facial-ritual-*.webp`) | A person receiving a facial treatment | kimia kazemi | [Unsplash](https://unsplash.com/photos/RbIcMsh0NSk), [Unsplash License](https://unsplash.com/license) |
| Gallery (`src/assets/images/gallery/manicure-lavender-*.webp`) | Manicured hands with lavender | Kevin kevin | [Unsplash](https://unsplash.com/photos/WIo3zAWqUeQ), [Unsplash License](https://unsplash.com/license) |
| Gallery (`manicure-pampas-*.webp`) | A woman's hands with manicured nails and a ring | Julee Juu | [Unsplash](https://unsplash.com/photos/HnhhJAat9Eg), [Unsplash License](https://unsplash.com/license) |
| Gallery (`manicure-nude-*.webp`) | A woman's hand with a pink manicure on it | Esther Olayiwola | [Unsplash](https://unsplash.com/photos/aFbeH8Qpi2U), [Unsplash License](https://unsplash.com/license) |
| Gallery (`manicure-eucalyptus-*.webp`) | Woman's hand with ornate nails holding a delicate plant | Julia Schuwer | [Unsplash](https://unsplash.com/photos/mciNDxIq4J0), [Unsplash License](https://unsplash.com/license) |
| Gallery (`pedicure-foot-bath-*.webp`) | Person sitting with both feet in brown bowl | Toranong Mahachai | [Unsplash](https://unsplash.com/photos/xugoOgRPngU), [Unsplash License](https://unsplash.com/license) |
| Gallery (`pedicure-massage-*.webp`) | A woman getting a foot massage | Anna Keibalo | [Unsplash](https://unsplash.com/photos/QMgwloa7nQs), [Unsplash License](https://unsplash.com/license) |
| Gallery (`pedicure-mirror-*.webp`) | Woman hand over foot in mirror | Juliane Monari | [Pexels](https://www.pexels.com/photo/20363675/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`facial-mask-*.webp`) | Facial treatment with brush applying white cream to face | kimia kazemi | [Unsplash](https://unsplash.com/photos/Xxs9WvkUPLo), [Unsplash License](https://unsplash.com/license) |
| Gallery (`facial-portrait-*.webp`) | A woman getting a facial massage | Dominique Rivas | [Unsplash](https://unsplash.com/photos/rWwuf8yKw4Y), [Unsplash License](https://unsplash.com/license) |
| Gallery (`care-jar-*.webp`) | Small glass jar with clear liquid and dried flowers | Jennifer Maier | [Unsplash](https://unsplash.com/photos/HKUpK_RSvn0), [Unsplash License](https://unsplash.com/license) |
| Gallery (`care-brush-*.webp`) | Skincare products and a wooden body brush on a slatted bench | Katya Azimova | [Unsplash](https://unsplash.com/photos/fdnjoFzPGrM), [Unsplash License](https://unsplash.com/license) |
| Gallery (`care-oil-*.webp`) | A person applying oil from a glass dropper onto their arm | Chelsea shapouri | [Unsplash](https://unsplash.com/photos/r40EYKVyutI), [Unsplash License](https://unsplash.com/license) |
| Gallery (`care-bottle-*.webp`) | A clear bottle with cork on a wooden board | Sven Alex | [Unsplash](https://unsplash.com/photos/M-ZOxnH0Fdk), [Unsplash License](https://unsplash.com/license) |
| Gallery (`brows-closeup-*.webp`) | A close-up of a brown human eye with dark eyelashes and an eyebrow | takwa abdo | [Unsplash](https://unsplash.com/photos/2IK78QZhkfo), [Unsplash License](https://unsplash.com/license) |
| Gallery (`brows-natural-*.webp`) | Close-up of a person's eye | Gabrielle Wright | [Unsplash](https://unsplash.com/photos/YCMkMQevCIE), [Unsplash License](https://unsplash.com/license) |
| Gallery (`brows-treatment-*.webp`) | Technician applying eyebrow treatment to a woman | Sum Sum | [Unsplash](https://unsplash.com/photos/x0r5YvOJFCg), [Unsplash License](https://unsplash.com/license) |
| Gallery (`lashes-extensions-*.webp`) | A close up of a person's eye with long lashes | Milky Way Lashes | [Unsplash](https://unsplash.com/photos/GEct9d7zgos), [Unsplash License](https://unsplash.com/license) |
| Gallery (`lashes-process-*.webp`) | A person applying eyelash extensions with tweezers | Hayley Kim Studios | [Unsplash](https://unsplash.com/photos/sRSRuxkOuzI), [Unsplash License](https://unsplash.com/license) |
| Gallery (`lashes-curl-*.webp`) | Woman left eye | Aleks | [Unsplash](https://unsplash.com/photos/Wude2F3CMss), [Unsplash License](https://unsplash.com/license) |
| Gallery (`studio-lounge-*.webp`) | Armchairs and plant in waiting room | Enio Pereira da Silva | [Unsplash](https://unsplash.com/photos/81GtA2ztXZI), [Unsplash License](https://unsplash.com/license) |
| Gallery (`studio-shelves-*.webp`) | Shelves with skincare products and bottles in a salon | Ela De Pure | [Unsplash](https://unsplash.com/photos/y-jhNJt0ZsM), [Unsplash License](https://unsplash.com/license) |
| Gallery (`studio-room-*.webp`) | White wooden vanity table with mirror | Atikah Akhtar | [Unsplash](https://unsplash.com/photos/6xlyKFFvufg), [Unsplash License](https://unsplash.com/license) |
| Gallery (`studio-towels-*.webp`) | A stack of six white rolled towels on a wooden deck | iridial | [Unsplash](https://unsplash.com/photos/0Qv4fUvlSrI), [Unsplash License](https://unsplash.com/license) |
| Gallery (`studio-candle-*.webp`) | A lit candle in a glass on a wooden table | Alexandr Popadin | [Unsplash](https://unsplash.com/photos/8o3CKlJmjLs), [Unsplash License](https://unsplash.com/license) |
| Gallery (`studio-towel-shelves-*.webp`) | Luxurious spa interior with rolled towels | Valeria Boltneva | [Pexels](https://www.pexels.com/photo/29962514/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`studio-bath-towels-*.webp`) | Close-up shot of white bath towels | Tima Miroshnichenko | [Pexels](https://www.pexels.com/photo/6188050/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`manicure-pearl-flower-*.webp`) | Hand with nude manicure holding a white flower with pearls | elena_ sher | [Pexels](https://www.pexels.com/photo/34941704/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`manicure-white-linen-*.webp`) | Hands with nude nails resting on white fabric | cottonbro studio | [Pexels](https://www.pexels.com/photo/6941115/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`manicure-glitter-*.webp`) | Hands with nude and glitter manicure | Melih Can | [Pexels](https://www.pexels.com/photo/17280274/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`manicure-sparkle-*.webp`) | Nude and glitter manicure with a floral design | Jaki&Kari Jelevi | [Pexels](https://www.pexels.com/photo/35491156/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`manicure-hand-cream-*.webp`) | Woman applying hand cream, manicured nails | Kaboompics | [Pexels](https://www.pexels.com/photo/4210658/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`manicure-pearls-*.webp`) | Manicured hand with pearls and beads on fabric | elena_ sher | [Pexels](https://www.pexels.com/photo/34941685/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`pedicure-polish-*.webp`) | Beautician applying pink polish during a pedicure | Andrea Mosti | [Pexels](https://www.pexels.com/photo/17056220/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`pedicure-care-*.webp`) | Gloved hands performing nail care on a foot | José Antonio Otegui Auzmendi | [Pexels](https://www.pexels.com/photo/34930127/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`pedicure-cuticle-*.webp`) | Professional pedicure with cuticle tongs | Andrea Mosti | [Pexels](https://www.pexels.com/photo/17056219/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`pedicure-salon-*.webp`) | Pedicure treatment at a salon | José Antonio Otegui Auzmendi | [Pexels](https://www.pexels.com/photo/34930123/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`facial-brush-mask-*.webp`) | Woman receiving a soothing facial mask at a spa | DΛVΞ GΛRCIΛ | [Pexels](https://www.pexels.com/photo/37229301/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`facial-massage-*.webp`) | Calming facial massage in a spa | Tima Miroshnichenko | [Pexels](https://www.pexels.com/photo/6187305/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`facial-mask-closeup-*.webp`) | Facial mask application during a spa session | DΛVΞ GΛRCIΛ | [Pexels](https://www.pexels.com/photo/37229299/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`facial-device-*.webp`) | Relaxing facial treatment with a device at a spa | Elina Fairytale | [Pexels](https://www.pexels.com/photo/3865548/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`brows-shaping-*.webp`) | Beautician shaping a woman’s eyebrows | Alexander Mass | [Pexels](https://www.pexels.com/photo/29588096/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`brows-styling-*.webp`) | Eyebrow contouring in a salon | Nataliya Vaitkevich | [Pexels](https://www.pexels.com/photo/8558237/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`brows-brush-*.webp`) | Eyebrow treatment with a brush | Antoni Shkraba | [Pexels](https://www.pexels.com/photo/5178001/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`brows-pencil-*.webp`) | Woman applying makeup with an eyebrow pencil | Meruyert Gonullu | [Pexels](https://www.pexels.com/photo/8214033/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`brows-correction-*.webp`) | Beauty professional applying eyebrow makeup | Antoni Shkraba | [Pexels](https://www.pexels.com/photo/5178051/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`lashes-tweezers-*.webp`) | Eyelash extension application with tweezers | Nataliya Vaitkevich | [Pexels](https://www.pexels.com/photo/5128220/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`lashes-strip-*.webp`) | Eyelash extension procedure in a salon | RDNE Stock project | [Pexels](https://www.pexels.com/photo/7755525/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`lashes-closeup-*.webp`) | Beautician applying eyelash extensions | Екатерина Мясоед | [Pexels](https://www.pexels.com/photo/8554941/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`lashes-studio-*.webp`) | Beautician applying eyelash extensions in a salon | Nataliya Vaitkevich | [Pexels](https://www.pexels.com/photo/5128222/), [Pexels License](https://www.pexels.com/license/) |
| Gallery (`lashes-set-*.webp`) | Applying false eyelashes with tweezers | RDNE Stock project | [Pexels](https://www.pexels.com/photo/7755650/), [Pexels License](https://www.pexels.com/license/) |
| Team (`src/assets/images/team/manicure-marta-*.webp`) | Studio shot of a young woman in a white jacket holding nail polish bottles | Sandro Tavares | [Pexels](https://www.pexels.com/photo/17909397/), [Pexels License](https://www.pexels.com/license/) |
| Team (`facial-daryna-*.webp`) | Smiling woman in a blue button-up shirt | Tima Miroshnichenko | [Pexels](https://www.pexels.com/photo/8727454/), [Pexels License](https://www.pexels.com/license/) |
| Team (`lashes-olena-*.webp`) | Woman in a black apron and gloves holding tweezers | Nataliya Vaitkevich | [Pexels](https://www.pexels.com/photo/5128112/), [Pexels License](https://www.pexels.com/license/) |
| Team (`brows-sofiia-*.webp`) | Close-up of a woman in a white shirt | Arina Krasnikova | [Pexels](https://www.pexels.com/photo/7752620/), [Pexels License](https://www.pexels.com/license/) |
| Team (`pedicure-iryna-*.webp`) | Portrait of a brunette woman in a studio | Kawê Rodrigues | [Pexels](https://www.pexels.com/photo/16459036/), [Pexels License](https://www.pexels.com/license/) |
| Team (`consultant-viktoriia-*.webp`) | Confident woman in a beige suit | Geovannna Barreto | [Pexels](https://www.pexels.com/photo/30599317/), [Pexels License](https://www.pexels.com/license/) |

The Unsplash and Pexels licenses allow free commercial and personal use. Attribution is not required, but we credit photographers here.
The philosophy photo is a WebP version resized by Unsplash's image service to 640, 960 and 1400 px wide.
The hero photo was made from the full-size original (6000×4000) with a gentle colour grade: the full 3:2 frame
for wide screens (1280, 1920, 2560 px) and a 3:5 crop for phones (640, 960, 1280 px).
The five service photos were cropped to 4:5, gently colour-matched (slightly lower saturation and a touch of warmth,
no retouching) and saved as WebP at 640, 960 and 1400 px wide.
The «Чому обирають ÉLAN» candles photo was made the same way from the full-size original (5764×4117)
as a 4:5 crop (640, 960, 1400 px).
The «Послуги» page photos were made the same way from the full-size originals (3648×5472 and 5000×7500).
The studio photo was cropped below the overexposed window: a 3:2 crop for wide screens (1200, 1800, 2400 px)
and a 4:5 crop for phones (640, 960, 1280 px). The facial photo is a 3:2 crop (1200, 1800, 2400 px)
that leaves out a product bottle with a label.
The 50 gallery photos («Галерея» page) were made from the full-size originals with the same gentle colour grade
(no retouching), cropped to 4:5, 3:2 or 1:1 and saved as WebP at 640, 1024 and 1600 px wide. Some crops leave out
brand names: product labels (`care-brush`), a salon logo (`studio-lounge`), readable book titles (`studio-shelves`) and the print on a master’s clothes (`pedicure-care`, `pedicure-salon`).
These are stock photos that show the mood of the studio, not our own work.
The six team portraits were cropped to 3:4 from the full-size originals with the same colour grade and saved as
WebP at 480, 800 and 1200 px wide; the lash artist’s crop ends above the lettering on her apron. Names and texts
in `src/data/team.js` are invented (demo values); the photos are stock portraits, not real staff.

All service prices and durations in `src/data/services.js` are demo values.

## Brand tokens

| Token           | Hex       | Tailwind example          |
| --------------- | --------- | ------------------------- |
| Ivory           | `#F7F3EE` | `bg-ivory`                |
| Beige           | `#E7DCD2` | `bg-beige`                |
| Dusty Rose      | `#B99A8A` | `text-rose`               |
| Warm Brown      | `#66534B` | `text-brown`              |
| Charcoal        | `#292522` | `text-charcoal`           |
| Taupe (70% Warm Brown + 30% Dusty Rose) | `#7F685E` | `bg-taupe` (Services: facial section) |
| Cormorant (serif) | headings | `font-serif`             |
| Manrope (sans)  | body / UI | `font-sans` (default)     |
| Prata           | «Філософія» quote only | `font-quote` |
