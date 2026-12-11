# digifab.ai

Source for [www.digifab.ai](https://www.digifab.ai), served by GitHub Pages. Plain HTML, CSS and JavaScript; there is no build step.

## Pages

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Home, written for working professionals |
| `/professionals/` | `professionals/index.html` | Lead with AI, the flagship program, and its waitlist |
| `/organizations/` | `organizations/index.html` | Corporate AI training, strategy, consulting and implementation |
| `/about/` | `about/index.html` | Founder page |
| `/courses/` | `courses/index.html` | LinkedIn Learning courses |
| `/contact/` | `contact/index.html` | Discovery call and contact form |

## Shared files

- `assets/site.css`: all styles. The original stylesheet comes first, followed by the 2027 layer (classes prefixed `lw-`).
- `assets/site.js`: mobile menu, call-to-action tracking and in-place form submission for every page except For Organizations.
- `assets/organizations.js`: the original page script (hero animation, demo carousel, case study cards).

## Forms

The contact form and the Lead with AI waitlist both post to the same Formspree form. Waitlist submissions arrive with the subject "Lead with AI waitlist signup". To send them to a separate Formspree form, change the `action` of the waitlist form in `professionals/index.html`.

## Preview locally

Paths are root-absolute, so open the site through a local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Notes

- Links to the old single-page anchors (`/#services`, `/#about`, and so on) are forwarded to the new pages by a small script in `index.html`.
- `index-old.html` is an earlier version kept for reference.
