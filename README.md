# Keach Assistants website

Next.js 16 site for keachassistants.com. Content lives in code; there is no CMS.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npx next start -p 3100   # production build
npm test           # redirect map checks
```

## Where things are

- `content/site.ts`: business facts (address, phone, hours), menus, footer, Calendly link.
- `content/home.ts`: homepage copy, FAQs, pricing rows.
- `content/services.ts`: one-line service descriptions used by the hubs.
- `content/service-pages/*.json`: the 21 carried-over service pages (rendered by `components/ServicePage.tsx`).
- `content/blog/*.json`: the 288 blog posts, kept at their old WordPress URLs (`app/[...slug]/page.tsx`).
- `content/competitors.ts`: facts for the `/compare/*-alternative/` pages, each dated.
- `content/legal/`: privacy policy and terms (carried over; needs legal review).
- `redirects.ts`: permanent redirects from old URLs (generated from the redirect map).

## Rules for content

Only publish owner-confirmed facts. VAs are trained for one kind of work each; prices are "from $6.99/hr" with the exact rate quoted before payment. No testimonials, ratings or statistics unless they are real and current.
