# Internship Portfolio

A four-page static portfolio built for Task 1 of a web development internship.

**Live site:** https://karthikeyapodicheti.github.io/internshipportfolio/

Plain HTML, one stylesheet, one script. No framework, no build step, no dependencies.

## Pages

- `index.html` - intro, what I work with, selected projects
- `about.html` - background, education, tools
- `projects.html` - real repositories with links to the live builds
- `contact.html` - contact form

## Accessibility

This was the point of the task, so most of the work went here.

- Skip link at the top of every page, jumping to `#main-content`
- Semantic landmarks: `header`, `nav`, `main`, `footer`, with `aria-label` on both navs
- `aria-current="page"` on the active nav link
- Mobile menu button carries `aria-expanded`, and Escape closes the menu and returns focus to the toggle
- Every form field has a visible `<label>`, a hint paragraph wired with `aria-describedby`, and its own error slot
- Invalid fields get `aria-invalid="true"`; errors are announced through a `role="status"` live region
- Focus is moved to the first invalid field on submit
- `:focus-visible` outlines, `prefers-reduced-motion` respected
- One `h1` per page, headings in order

Tab order was checked by hand on the contact page: skip link, nav, name, email, message, submit.

## SEO

Per-page `<title>` and `<meta name="description">`, Open Graph tags, `theme-color`, and an inline SVG favicon. The home page carries JSON-LD `Person` structured data.

## Files

| File | Contents |
|---|---|
| `index.html`, `about.html`, `projects.html`, `contact.html` | Pages |
| `style.css` | Shared layout and theme |
| `script.js` | Menu toggle and form validation |

## Running it

Open `index.html` in a browser. Nothing to install.

## Known limits

The contact form validates on the client and stops there. There is no backend, so nothing is actually sent; a real deployment would need a form endpoint.