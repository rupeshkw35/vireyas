# Vireya Resort & Spa

Vireya is a fictional resort in Uluwatu, Bali. The site has 28 guest-facing pages, a reservation system and an enquiry form. It uses the Next.js App Router, React, TypeScript, local fonts and CSS. The layout and photography are original. The section structure draws inspiration from [Golden Palm](https://github.com/rupesh040/golden-palm).

## Run locally

Use Node.js 22.13 or newer with the built-in `node:sqlite` module. The project was tested on Node.js 22.20.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To use a different port, run `npm run dev -- --port 3011`.

## Verify

```sh
npm run lint
npm run build
npx playwright install chromium --only-shell
npm test
```

Playwright starts a production server on port 3197. Every test run uses a separate database under `.resort/tests`. The tests cover all page URLs, local image loading, responsive layout, navigation, gallery controls, FAQs, contact, occupancy, concurrent bookings and price calculation.

## Page guide

| Area | Paths | Count |
| --- | --- | ---: |
| Resort | `/`, `/about`, `/amenities`, `/dining`, `/wellness`, `/offers`, `/gallery` | 7 |
| Accommodation | `/rooms` and its four room pages | 5 |
| Services | `/services`, airport transfers, private dining, weddings | 4 |
| Experiences | `/experiences`, sunset sail, Balinese kitchen, morning yoga | 4 |
| Journal | `/blog` and three stories | 4 |
| Guest information | `/faqs`, `/testimonials`, `/contact`, `/booking` | 4 |

Shared resort content, prices, room counts and descriptions live in [data/resort.ts](data/resort.ts). Journal entries live in [data/journal.ts](data/journal.ts). Page-specific copy lives alongside each page. [Image prompts](docs/image-prompts.md) cover all 17 local WebP images. The homepage uses a separate portrait composition on tall screens.

## How reservations work

- The date picker uses Bali calendar dates. One reservation covers one room, with up to six people depending on the room. Arrival is inclusive and departure is exclusive.
- `GET /api/availability` checks nightly inventory against overlapping stays. `POST /api/requests` accepts reservations or contact messages and returns a reference. A write transaction rechecks availability and computes totals on the server before recording each booking.
- Rates are in USD. The quote includes taxes, service and breakfast. Five or more nights receive a 15% discount rounded to whole dollars. Guests pay at the property.
- Records live in the `bookings` and `messages` tables in `.resort/vireya.sqlite`. You can open this file with a SQLite viewer. Set `RESORT_STORE` to choose a different writable directory outside the public web root. The database contains private guest details. Keep it out of source control and restrict access to staff.

## Before accepting real guests

Replace the fictional brand details, rates, policies, address, phone, example email and sample testimonials with approved property information. The application saves submissions locally. It does not send emails, charge cards, sync with a property management system or provide a staff dashboard. Changes and cancellation enquiries require staff handling.

For a single production server, provide persistent private storage, backups and a process to monitor new records. For multiple instances or ephemeral hosting, move the persistence layer in [lib/database.ts](lib/database.ts) to a shared transactional database. Configure guest communications and appropriate privacy, data retention and abuse controls before public use.
