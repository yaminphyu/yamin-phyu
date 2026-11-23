# Portfolio (Next.js + Tailwind CSS)

Requires Node 20 or newer. These files target Tailwind CSS v4, the default in current `create-next-app`.

## Setup

```bash
npx create-next-app@latest portfolio --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*"
cd portfolio
```

Copy the `app/`, `components/` and `lib/` folders from this zip into the new project, replacing the existing `app/` files. Then:

```bash
npm run dev
```

Open http://localhost:3000.

## Make it yours

- Text, projects, skills, experience: `lib/content.ts`
- Colors (light, dark and the three accents): top of `app/globals.css`
- Page title and description: `app/layout.tsx`

Deploy by pushing to GitHub and importing the repo on Vercel.

## Notes

- Theme and accent are saved in localStorage and applied before paint by a small script in `app/layout.tsx`.
- All animation uses `motion-safe:` so it turns off when a visitor has reduced motion enabled.
- If you chose a `src/` folder, move the three folders inside `src/` (the `@/*` alias then points there).

## Your content

- Add your resume at `public/resume.pdf` (the "My resume" button downloads it).
- Add a photo at `public/profile.jpg` and set `photo: "/profile.jpg"` in `lib/content.ts`.
- Add project screenshots in `public/projects/` and set `image: "/projects/name.png"` on each project.
- Replace every `"#"` for Live demo, GitHub and LinkedIn in `lib/content.ts`.

## Contact form

The form posts to `app/api/contact/route.ts`, which sends the message through Resend. Create `.env.local`:

```
RESEND_API_KEY=your_resend_key
CONTACT_TO_EMAIL=ymp2171995@gmail.com
# Optional, once you verify a domain in Resend:
# CONTACT_FROM=Portfolio <hello@yourdomain.com>
```

Add the same variables in your Vercel project settings before deploying.
# yamin-phyu
