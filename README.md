# Interactive Portfolio Website — Mini Project 2

**Student:** Mohammad Hossam Gharib  
**Student ID:** 224115065  
**Course:** Web Development — Individual Mini Project  
**Project type:** Continues Mini Project 1

## Topic

A four-page personal portfolio (Home, Projects, Blog, Contact) with a
black-and-white visual style. Mini Project 2 keeps the Mini Project 1 HTML and
CSS and adds one external JavaScript file, `js/main.js`, at the end of every
page.

## Interactive features

1. **Blog reading list** — Save/remove blog posts, see the count in the header,
   open the saved posts in a drawer, and keep them after reload with
   `localStorage`. The reading-list button and drawer are available on every
   page; Save buttons are only on blog posts.
2. **Live search** — Filters the project/blog cards while typing.
3. **Contact form validation** — Reads the form with `FormData`, prevents the
   default submit, shows inline error messages, and shows a success summary for a
   valid form.

The FAQ still opens and closes because `<details>` and `<summary>` are native
HTML; it is not part of the JavaScript feature list.

## Files

```
index.html                        Home page
projects.html                     Projects page
blog.html                         Blog page (reading list)
contact.html                      Contact page
css/style.css                     MP1 styles + styles for the JS interfaces
js/main.js                        All JavaScript (269 lines, one external file)
images/programming.jpg            Home page image
favicon.ico                       Site icon
report/                           Report (HTML, PDF and before/after screenshots)
```

## Run

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

To reset the reading list, open DevTools → Application → Local Storage and
delete `mhg-reading-list-blog-v1`.

## Notes

- No framework, library or build step is used.
- The contact form is a static demo; nothing is sent to a server.
- The reading list is blog-only; project cards do not have Save buttons.
- The reading list is stored per browser and per origin.
- The report is in `report/Mohammad_Hossam_224115065_Mini_Project_2_Report.pdf`.
