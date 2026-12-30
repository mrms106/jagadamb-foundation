# Jagdamb Social Foundation website

The website of Jagdamb Social Foundation (जगदंब प्रतिष्ठान), an NGO in Baramati, Maharashtra, established in 2020. The foundation works in education, environment, women empowerment, skill development, healthcare and humanitarian relief.

![Preview of the website](public/previews/home.jpg)

## What is on the site

| Page | What visitors find |
| --- | --- |
| Home | The foundation's work, six areas and results |
| About Us | Why the foundation exists and who inspires it |
| Projects | Photos of the work, with before and after comparisons |
| Health | Jagdamb Arogya screening, the Arogya Card, blood donation and health camps |
| Relief | Work during COVID-19 and the Sangli floods |
| CSR | How companies can partner with the foundation |
| Volunteer | A form to join as a volunteer |
| Contact | Phone, email, address and a message form |

As you scroll, a saffron line grows down the side of the page. It adds a leaf at each section and ends in the sun from the foundation's logo. The page ends at a row of hills that rise behind the footer. The site works by keyboard, follows the reduced-motion setting and stays readable without JavaScript.

## Built with

- [Next.js](https://nextjs.org) and React
- [framer-motion](https://motion.dev) for scroll animations
- [Web3Forms](https://web3forms.com) for sending the forms
- Plain CSS, with no CSS framework

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check the version that goes live:

```bash
npm run build
npx serve out
```

`npm run build` makes the `out` folder. The site needs no server program: upload everything inside `out`, including the hidden `.htaccess` file.

## Settings

Copy `.env.example` to `.env.local` and fill in the values. The site also runs without them.

| Name | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live address. Link previews, the sitemap and Google need it. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Turns the Volunteer and Contact forms on. |
| `GOOGLE_SITE_VERIFICATION` | The code from Google Search Console. |

### Turn the forms on

1. Create an access key on Web3Forms with the email address that should receive the entries.
2. Add it as `NEXT_PUBLIC_WEB3FORMS_KEY`, on your computer and in your hosting settings.
3. Build and publish the site again.
4. Send one test entry from each form and check that the email arrives.

Until the key is set, the forms say they are not connected and offer email and phone instead. The key is visible in the browser, which is how Web3Forms is designed to work.

### Before going live

1. Set `NEXT_PUBLIC_SITE_URL` to the real address, for example `https://www.example.org`, then build and publish again.
2. Follow [docs/google-search-console.md](docs/google-search-console.md) so Google can find the site.

## Change the site

[README-FILES.md](src/README-FILES.md) lists what every file does and where to change words, photos and numbers.

## Contact

Jagdamb Social Foundation, Lifespace Swast, Baramati, Maharashtra
Phone: +91 95118 13559
Email: jagdambsocialfoundation1@gmail.com

The foundation's name, logo and photos belong to Jagdamb Social Foundation. Please ask before using them elsewhere.
