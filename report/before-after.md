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
| One external script at the end of `<body>` | `index.html:175`, `projects.html:100`, `blog.html:64`, `contact.html:273`; `js/main.js:1–294` |
| `getElementById` | `buildReadingListUI()` 44, 74–75; `setDrawer()` 74–75, 81; `render()` 88, 91; `setupClicks()` 155; `setupSearch()` 166; `setupForm()` 189 |
| `querySelector` | `addSaveButtons()` 125 |
| `querySelectorAll` | `render()` 112; `addSaveButtons()` 124; `setupSearch()` 167; `clearFieldError()` 270–271; `clearFormErrors()` 277–278 |
| `parentElement` | `showError()` 259 |
| `children` | `render()` 105 |
| `closest` | `setupClicks()` 143, 149, 154, 159 |
| `nextElementSibling` | `render()` 90 |
| `textContent` | `createEl()` 8; `render()` 109, 115; `addSaveButtons()` 128, 134; `setupSearch()` 172 |
| `setAttribute` | `buildReadingListUI()` 50–51, 59; `setDrawer()` 78; `render()` 101, 116; `addSaveButtons()` 132; `setupForm()` 232; `showError()` 263 |
| `dataset` | `render()` 100, 113; `addSaveButtons()` 128, 133–134; `setupClicks()` 145, 151; `setupSearch()` 172; `showError()` 261 |
| `classList.add` / `remove` / `toggle` | `setDrawer()` 79–80; `render()` 114 |
| `style` | `setupSearch()` 173 (`card.style.display`) |
| `createElement` | `createEl()` 6; `buildReadingListUI()` 46, 55 (and every `createEl()` call) |
| `append` | `buildReadingListUI()` 54, 70; `render()` 102–103, 106; `addSaveButtons()` 135; `setupForm()` 233 |
| `prepend` | `setupForm()` 241 |
| `remove` | `render()` 105; `setupForm()` 205, 250; `clearFieldError()` 270; `clearFormErrors()` 277 |
| `DocumentFragment` | `render()` 93, 106 |
| `click` | `setupClicks()` 142 |
| `input` | `setupSearch()` 176; `setupForm()` 244 |
| `keydown` | `setupSearch()` 177 |
| `submit` | `setupForm()` 192 |
| `event.target` / `event.key` | `setupClicks()` 143, 149, 154, 159; `setupForm()` 245; `setupSearch()` 178 |
| Event delegation on a parent | `setupClicks()` 142–162 |
| `FormData` | `setupForm()` 194 |
| `preventDefault()` | `setupForm()` 193 |
| Validation and on-page messages | `setupForm()` 207–228; `showError()` 255–264; `clearFieldError()` 266–274; `clearFormErrors()` 276–283 |
| State array | `savedItems` 14–20; `toggleSaved()` 27–33; `removeSaved()` 35–39 |
| `render()` | `render()` 87–120 |
| `localStorage` | `savedItems` 14–20; `saveAndRender()` 22–25; key `mhg-reading-list-blog-v1` line 1 |
