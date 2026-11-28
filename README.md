# My Portfolio

Pixel-garden portfolio built with Astro. All content is edited from a web admin panel — no code needed.

## Run it on your computer

```powershell
npm run dev
```

- Website: http://localhost:4321
- Admin panel: http://localhost:4321/admin/ → click **Login** (no password needed locally)

Changes you save in the admin panel are written straight into the project files and the website updates live.

## Pages

| Page | URL |
|---|---|
| Home (hero, intro, Projects, Work, About, Services, Commits, Writing, Elsewhere, Say hi) | `/` |
| Projects + case studies | `/projects`, `/projects/<name>` |
| Work history | `/work-experience` |
| Design & video gallery | `/graphics-videos` |
| Blog | `/blog`, `/blog/<post>` |
| Journey / Certificates | `/journey`, `/journey/certificates` |
| Uses (gear & apps) | `/gears` |
| Contact form | `/contact` |
| Resume | `/resume` |

## What you edit in the admin panel

| Section | What it controls |
|---|---|
| **Site Settings → My Details** | Name, role, intro, profile picture, location + time zone, "currently building" pill, resume PDF, email, booking link, socials, About, /now, stats, Services section, GitHub username, contact texts, Web3Forms key |
| **Site Settings → Journey** | Years and what happened in each |
| **Site Settings → Certificates** | Certificate list |
| **Site Settings → Uses** | Groups of devices/apps |
| **Site Settings → Design & Video** | Gallery images and videos (YouTube/Vimeo links or uploads) |
| **Site Settings → Bookshelf** | Books on the shelf (spine + cover images, or just colours), the handwritten note, which book starts open |
| **Projects** | Project cards + case-study pages (challenges, learnings, write-up) |
| **Blog** | Posts with a rich-text editor |
| **Work Experience** | Jobs with logo, dates, tech logos and bullet points |

### Formatting tricks (intro, About, /now, Journey)
- `{{TypeScript}}` → shows a chip with the tool's logo
- `**bold**` → bold
- `[text](https://link)` → link

### Turning on things
- **Contact form:** get a free access key at web3forms.com and paste it in My Details → Web3Forms access key.
- **Commits graph:** fill in your GitHub and/or LeetCode username (both → GitHub / LeetCode tabs). LeetCode data comes from a free public service (leetcode-api-faisalshohag.vercel.app, with alfa-leetcode-api as backup), since LeetCode doesn't let websites read it directly.
- **Bookshelf:** for the realistic look, upload a spine image (a tall, thin photo of the book's side) and a cover image for each book. Without them, spines are drawn from your chosen colours.
- **"Book a 20-min call" button:** paste a Cal.com / Calendly link (otherwise it says "Send me a message").
- **Services section:** hidden when the Services list is empty.

The sample entries (Sample Project, Hello World, Sample Company, sample journey/certificate/uses items) are placeholders — edit or delete them.

## Images

- `public/images/profile.png` — profile picture
- `public/images/sprite.png` — pixel sprite (favicon, footer, walks up the garden path)
- `public/images/header.webp` — garden header; fireflies, stars, lamp flicker and the catch-the-fireflies game are drawn on top in code

## Going live (later)

The online admin panel needs the site in a GitHub repo plus a host. Only the `backend:` block at the top of
`public/admin/config.yml` changes depending on the host you pick. Also set `site:` in `astro.config.mjs` to your live URL.
