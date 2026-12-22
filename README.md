# Portal, free Astro template

**Industry:** Windows and doors

Portal is a website template for window, door and garage door companies with a showroom, with a hero framed like a window onto a daylit room, two paths for people building a new home or replacing old windows, a product catalogue grouped into windows, doors and installation, a navy showroom section with colour swatches and questions for the adviser, a three-step process with timing on each step, a FAQ with structured data and client reviews with an average rating. Navy, oak and daylight grey with Chivo headings give the website a calm, trustworthy character.

[![Portal homepage](docs/screenshot.webp)](https://webscale.pl/preview/portal/)

- **Live preview:** https://webscale.pl/preview/portal/
- **Template page:** https://webscale.pl/en/astro-templates/portal/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Hero with the photo set in a window frame and a free measurement call to action
- Two paths for a new build or a window and door replacement, each with what to prepare
- Product catalogue in three groups: windows, doors and garage doors, installation and service
- Showroom section with colour swatches, questions for the adviser and opening hours
- Three-step process from the first call to installation, with the timing of each step
- FAQ on Uw values, dust, delivery, warranty and tax relief, with FAQPage structured data
- Client reviews with an average rating
- Three product pages: windows, doors and garage doors, installation and service
- Projects page with three projects and their scope
- Measurement enquiry form with a product choice
- Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.
- Warranty terms and certificates for windows and doors.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Portal is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
