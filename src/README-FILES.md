# What each file does

A guide for anyone who maintains this website. For what the project is and how to run it, see [README.md](README.md).

## I want to change...

| What | File |
| --- | --- |
| Name, phone, email, address, numbers, areas of work | `src/content/site.js` |
| Words on the homepage | `src/content/home.js` |
| The story on the About page | `src/content/about.js` |
| Photos and before/after pairs on the Projects page | `src/content/projects.js` |
| The steps on the CSR page | `src/content/csr.js` |
| A photo or its description | `src/content/photos.js` |
| Menu and footer links | `src/content/navigation.js` |
| Social media links | `src/content/socials.js` |
| Questions in the forms | `src/components/forms/fields.js` |
| Colours of the whole site | `src/styles/colors.css` |
| Title and Google description of a page | `page.js` of that page, inside `src/app` |
| Picture shown when a page is shared | `public/previews` (JPG, 1200 x 630) |

In headings, put stars around the words to highlight: `"How we can *begin*"`.

### Add a photo

1. Put the file in `src/assets/photos`.
2. Add it to `src/content/photos.js` with a short description of what it shows.
3. Use it in a content file as `photos.yourPhoto`.

### Show the social media icons

Paste the full address of each page in `src/content/socials.js`. Icons without an address stay hidden.

### Add a page

1. Create `src/app/your-page/page.js`. Copy `src/app/csr/page.js` as a start.
2. Add the page to `src/content/navigation.js`. The menu, footer and sitemap update themselves.
3. Add its share picture to `public/previews`.

## Folders

```
public/            Files served as they are: logo and share pictures
docs/              Google Search Console steps
src/app/           One folder per page, plus the shared layout
src/content/       All words, numbers, links and photo descriptions
src/components/    The parts pages are built from, each with its own CSS
src/styles/        Colours, text, spacing and the change between pages
src/lib/           Helpers for search engines and link previews
src/assets/photos/ All photos
```

## src/app: pages

| File | What it does |
| --- | --- |
| `layout.js` | Wraps every page: font, header, footer, opening animation, Google verification |
| `globals.css` | Basic rules for the whole site; loads the files in `src/styles` |
| `page.js` | Home |
| `about/page.js`, `projects/page.js`, `csr/page.js`, `volunteer/page.js`, `contact/page.js` | One page each |
| `thank-you/page.js` | Opens after a form is sent. Hidden from Google |
| `not-found.js` | Shown for a wrong address |
| `sitemap.js`, `robots.js` | Tell search engines which pages exist |
| `icon.png`, `apple-icon.png` | Icons for the browser tab and phone home screen |

## src/components: parts

### layout: around every page

| File | What it does |
| --- | --- |
| `Navbar.jsx` | Header and mobile menu |
| `NavItem.jsx` | One menu link, or a menu with a dropdown |
| `Brand.jsx` | Logo and name, used in the header and footer |
| `Footer.jsx` | Footer |
| `FooterLinks.jsx`, `FooterContact.jsx` | Columns in the footer |
| `SocialLinks.jsx` | Social media icons |
| `SiteLoader.jsx` | Opening animation, once per visit |
| `PageMain.jsx` | Wraps the content of each page: change between pages and the growing line |

### motion: animations

| File | What it does |
| --- | --- |
| `GrowingLine.jsx` | The saffron line with leaves at the side of each page |
| `ScrollScene.jsx` | Ties a section to scrolling, step by step, in both directions |
| `Heading.jsx` | A heading that appears line by line |
| `Photo.jsx` | A photo that opens like a rising sun and drifts slowly |
| `InView.jsx` | Plays a small effect when something comes into view |
| `CountUp.jsx` | Counts a number up once |
| `watchView.js` | Notices when things come into view; used by the files above |
| `motion.css` | The effects themselves |

### ui: used on several pages

| File | What it does |
| --- | --- |
| `Button.jsx` | The button style of the site |
| `PageHero.jsx` | Top of each inner page |
| `Breadcrumbs.jsx` | "Home / Page" links |
| `SectionIntro.jsx` | Section heading with a line of text |
| `ImpactNumbers.jsx` | All impact numbers |
| `MapCard.jsx` | Address card that opens Google Maps |
| `MessagePage.jsx` | Layout of the thank-you and not-found pages |

### home: homepage sections, in order

| File | What it does |
| --- | --- |
| `Home.jsx` | Puts the sections in order |
| `hero/HeroSlider.jsx` | Photo slider at the top |
| `hero/HeroHighlights.jsx` | Four results under the slider |
| `challenge/ChallengeSection.jsx`, `ChallengeCard.jsx` | Why the work is needed |
| `whatwedo/AreaBranch.jsx` | Six areas that join the line one by one |
| `whatwedo/WhatWeDo.jsx`, `InitiativeCard.jsx` | Large coloured cards |
| `programs/OurPrograms.jsx`, `ProgramExplorer.jsx`, `ProgramItem.jsx` | List of programmes that open |
| `impact/OurImpact.jsx` | Main numbers with a photo |
| `field/FromTheField.jsx` | Four photos of the work |
| `join/JoinMovement.jsx` | Invitation to join; also on About and Projects |

### Other pages

| File | What it does |
| --- | --- |
| `about/StorySteps.jsx` | The story that unfolds |
| `about/BeliefBand.jsx` | The belief that lights up word by word |
| `about/Inspiration.jsx`, `about/AreaList.jsx` | Inspiration and list of areas |
| `projects/ProjectNav.jsx` | Links to each area, under the header |
| `projects/ProjectSection.jsx` | One area of work |
| `projects/BeforeAfter.jsx` | Before photo that changes to the after photo |
| `csr/PartnerAreas.jsx`, `PartnerSteps.jsx`, `PartnerContact.jsx` | Sections of the CSR page |
| `volunteer/VolunteerJoin.jsx`, `VolunteerAside.jsx` | Volunteer form and the text beside it |
| `contact/ContactWays.jsx`, `ContactMessage.jsx` | Contact details and message form |

### forms and seo

| File | What it does |
| --- | --- |
| `forms/EnquiryForm.jsx` | Checks the answers, sends them to Web3Forms and opens the thank-you page |
| `forms/fields.js` | The questions of both forms |
| `seo/JsonLd.jsx` | Adds structured data to a page |

A `.css` file with a similar name next to a component holds its styles.

## src/lib

| File | What it does |
| --- | --- |
| `seo.js` | Live address, page titles, descriptions and share pictures |
| `schema.js` | Facts about the foundation in the form Google reads |

## Files in the main folder

| File | What it does |
| --- | --- |
| `.env.example` | List of settings to copy into `.env.local` |
| `next.config.mjs` | Next.js settings |
| `package.json`, `package-lock.json` | Packages the project uses |
| `eslint.config.mjs`, `jsconfig.json` | Code checks and the `@/` shortcut for `src/` |
| `AGENTS.md` | Notes for coding assistants, added by Next.js |
