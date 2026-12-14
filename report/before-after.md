# Mini Project 2 — Before/After Comparison

**Student:** Mohammad Hossam Gharib  
**Student ID:** 224115065  
**Project:** Interactive Portfolio Website  
**Project type:** Continues Mini Project 1

## 1. Website topic

The website is a four-page personal portfolio: Home, Projects, Blog and Contact.
It continues Mini Project 1. The Mini Project 1 HTML and existing CSS rules are
kept, and Mini Project 2 adds one external file, `js/main.js`, at the end of every
page, plus a small CSS section for the JavaScript-created interfaces.

## 2. Interactive features

1. **Blog reading list** — Saves or removes a blog post, shows the saved count in
   the header, lists saved posts in a drawer, and keeps them after reload with
   `localStorage`.
2. **Live search** — Filters the project or blog cards as the visitor types.
3. **Contact form validation** — Reads the form with `FormData`, prevents the
   default submit, shows inline errors for invalid fields, and shows a success
   summary when the form is valid.

The FAQ still works because `<details>` and `<summary>` are native HTML; it is
not part of the JavaScript feature list.

## 3. Before and after comparison

### 3.1 Blog reading list

| State | What the user sees | Screenshot |
|---|---|---|
| **Before** | The Blog page shows three posts, each with a **Save** button. The header counter is hidden. | `screenshots/01-save-before.png` |
| **After clicking Save** | The header counter shows **1**, and the first post’s button changes from **Save** to **Saved**. | `screenshots/02-save-after.png` |
| **After opening the Reading list** | The drawer lists the saved post as a link and provides a **Remove** button. | `screenshots/03-reading-list.png` |

### 3.2 Live search

| State | What the user sees | Screenshot |
|---|---|---|
| **Before** | The Projects page shows both case studies. | `screenshots/04-search-before.png` |
| **After typing “vidflow”** | GU Halls is hidden and VidFlow remains visible. | `screenshots/05-search-after.png` |

### 3.3 Contact form validation

| State | What the user sees | Screenshot |
|---|---|---|
| **Before** | The empty project brief form. | `screenshots/06-form-before.png` |
| **After an invalid submit** | Error messages appear beside the name, email, password and project-type fields. The first invalid field receives focus. | `screenshots/07-form-errors.png` |
| **After a valid submit** | A success summary appears above the form. Nothing is sent because the form is a static demo. | `screenshots/08-form-success.png` |

### 3.4 Mobile layout check

| State | What the user sees | Screenshot |
|---|---|---|
| **Mobile view** | At 390px, the project cards stack in one column and the navigation wraps into the header. The reading-list button is absent because the reading list is built only on the Blog page. | `screenshots/09-mobile-home.png` |

## 4. Where each JavaScript requirement is used

All references are to `js/main.js` unless stated otherwise.

| Requirement | File and line / function |
|---|---|
| One external script at the end of `<body>` | `index.html`, `projects.html`, `blog.html`, `contact.html`; `js/main.js` (271 lines) |
| `getElementById` | `buildReadingListUI()`, `setDrawer()`, `render()`, `setupClicks()`, `setupSearch()`, `setupForm()`, `showError()` |
| `querySelector` | `setupClicks()` |
| `querySelectorAll` | `render()`, `setupSearch()`, `clearFieldError()`, `clearFormErrors()` |
| `parentElement` | `showError()` |
| `children` | `render()` |
| `closest` | `setupClicks()` |
| `nextElementSibling` | `render()` |
| `textContent` | `createEl()`, `render()`, `setupClicks()`, `setupSearch()` |
| `setAttribute` | `buildReadingListUI()`, `setDrawer()`, `render()`, `setupForm()`, `showError()` |
| `dataset` | `render()`, `setupClicks()`, `showError()` |
| `classList.add` / `remove` / `toggle` | `setDrawer()`, `render()` |
| `style` | `setupSearch()` (`card.style.display`) |
| `createElement` | `createEl()`, `buildReadingListUI()` |
| `append` | `buildReadingListUI()`, `render()`, `setupForm()` |
| `prepend` | `setupForm()` |
| `remove` | `render()`, `setupForm()`, `clearFieldError()`, `clearFormErrors()` |
| `DocumentFragment` | `render()` |
| `click` | `setupClicks()` |
| `input` | `setupSearch()`, `setupForm()` |
| `keydown` | `setupSearch()` |
| `submit` | `setupForm()` |
| `event.target` / `event.key` | `setupClicks()`, `setupForm()`, `setupSearch()` |
| Event delegation on a parent | `setupClicks()` |
| `FormData` | `setupForm()` |
| `preventDefault()` | `setupForm()` |
| Validation and on-page messages | `setupForm()`, `showError()`, `clearFieldError()`, `clearFormErrors()` |
| State array | `savedItems`, `toggleSaved()`, `removeSaved()` |
| `render()` | `render()` |
| `localStorage` | `savedItems` load block, `saveAndRender()`; key `mhg-reading-list-blog-v1` |
