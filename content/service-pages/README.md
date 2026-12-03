# Service page content

One JSON file per carried-over service page, named after its URL slug (e.g. `walmart-virtual-assistant-services.json`). Shape: `ServicePageData` in `lib/servicePages.ts`. The layout is `components/ServicePage.tsx`; it already adds the pricing table, hiring steps, Amazon login block (when `amazonLogin` is true), related services and the final call to action, so the JSON holds only what is specific to the page.

Rules for every file:
- Only facts from `owner-answers.md` "Say on the site"; nothing from its "Never claim" list.
- Each VA is trained for one kind of work (ecommerce, bookkeeping, sales calls, marketing); all can do light admin. Never imply one VA covers several specialisms.
- Prices: only "from $6.99/hr", with the rate depending on role and hours.
- `title` is the bare title (the site adds " | Keach"); keep it under about 55 characters, primary keyword first.
