# Personal Portfolio – QA Manual Tester

Static website (HTML, CSS, Vanilla JS). No backend or build step.

## Run
Open `index.html` in a browser. Internet is only needed for the Google Font (a system font is used as fallback).

## Replace your content
| What | Where |
|---|---|
| Name, title, summary, links | `index.html` (search `Fauzi` and `fauzihaidar94` to change personal details) |
| Photo | `assets/images/profile.jpg` (portrait, about 880x1040 px) |
| CV | replace `assets/documents/cv.pdf` (keep file name or update the two Download CV links) |
| About & Experience | `index.html`, sections `#about` and `#experience` (copy a `<li class="rv">` block to add a job) |
| Testing Expertise | top of `js/script.js`, array `EXPERTISE` (categories: Functional, Integration, UAT, Database) |
| Projects | same file, array `PROJECTS` (contains the featured Timesheet Generator and Finwise; if empty, the section shows a "coming soon" message). A project with a `url` becomes a featured card: clicking the card opens the link, and "View Details" opens a modal built from its `paras` text. Add real, anonymised projects using the example in the comment above it. To remove the section completely, delete `<section id="projects">` and its menu link in `index.html` |
| Language (EN/ID) | dictionary `D` at the top of `js/script.js`: add new English text on the left and the Indonesian version on the right. Text not in the dictionary stays in English |
| Colours | CSS variables at the top of `css/style.css` |
| Contact email for the form | variable `to` in `js/script.js` |

## Contact form
Without a backend, the form validates input and opens the visitor's email app (`mailto:`). The page states clearly that nothing is sent automatically. For real submissions, connect a service such as Formspree or Netlify Forms.

## Confidentiality
Use only anonymised, simulated data in projects and screenshots. Never publish customer data, internal documents, credentials or company-confidential details.

## Deploy
Upload the folder to GitHub Pages, Netlify or Vercel.
