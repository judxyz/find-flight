### find-flight

### Project brief
Build a flight-search web app that lets people compare fares across flexible dates and multi-leg trips, then optionally monitor saved searches for price drops. It uses Google Flights pages via a headless browser rather than a paid flight-data API. The current project’s overview is in `README.md`.


### Core user experience

- **Search form:** choose one-way, round-trip, or multi-leg travel; enter origin and destination; set a date or date window; choose passengers and currency.
- **Airport autocomplete:** search by city or airport code. Some cities have “any airport” options that represent multiple airports
- **Flexible dates:** offer strict, ±2-day, and ±7-day options. Display prices by date and compare the cheapest fare with fares on the requested dates.
- **Layover preferences:** warn about conflict-zone or Middle East layovers, and allow custom country exclusions.
- **Results:** show per-leg flight cards with price, date, carrier, stops, duration, layover warnings, and a link to Google Flights. Include filters for all dates, ideal dates, and cheapest first, plus a price calendar.
- **Optional email monitoring:** save a search, send price-drop alerts and a digest, and provide a private link to manage or pause alerts.



### Suggested stack

Next.js App Router, React, TypeScript, and Tailwind for the web app; Zod for request validation; Playwright and Chromium for scraping; PostgreSQL with Prisma for persistent monitoring data; Resend for email; and GitHub Actions for scheduled checks. Environment variables include the database URL, Resend API key, sender address, and public app URL.

