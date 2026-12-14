const STORAGE_KEY = 'mhg-reading-list-blog-v1';
const isBlog = window.location.pathname.endsWith('blog.html');


function createEl(tag, className = '', text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

// ---------- state and storage ----------

let savedItems;
try {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  savedItems = Array.isArray(data) ? data : [];
} catch {
  savedItems = [];
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
  render();
}

function toggleSaved(item) {
  const saved = savedItems.some((entry) => entry.id === item.id);
  savedItems = saved
    ? savedItems.filter((entry) => entry.id !== item.id)
    : [...savedItems, item];
  saveAndRender();
}

function removeSaved(id) {
  savedItems = savedItems.filter((item) => item.id !== id);
  saveAndRender();
}

// ---------- header button and drawer ----------

function buildReadingListUI() {
  if (!isBlog) return;
  const bar = document.getElementById('header-bar');
  if (!bar) return;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'saved-toggle';
  toggle.className = 'tool-button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'saved-drawer');
  toggle.innerHTML =
    'Reading list <span id="saved-count" class="saved-count" hidden></span>';
  bar.append(toggle);
  const drawer = document.createElement('aside');
  drawer.id = 'saved-drawer';
  drawer.className = 'saved-drawer';
  drawer.hidden = true;
  drawer.setAttribute('aria-label', 'Reading list');
  drawer.innerHTML = `
    <div class="drawer-head">
      <h2>Reading list</h2>
      <button type="button" id="saved-close" class="tool-button">Close</button>
    </div>
    <ul id="saved-list" class="saved-list"></ul>
    <p id="saved-empty" class="saved-empty">
      Nothing saved yet. Use a Save button on a blog post.
    </p>
  `;
  document.body.append(drawer);
}

function setDrawer(open) {
  const drawer = document.getElementById('saved-drawer');
  const toggle = document.getElementById('saved-toggle');
  if (!drawer || !toggle) return;
  drawer.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  if (open) document.body.classList.add('drawer-open');
  else document.body.classList.remove('drawer-open');
  const focusTarget = open ? document.getElementById('saved-close') : toggle;
  focusTarget?.focus();
}

// ---------- redraw the reading list ----------

function render() {
  const list = document.getElementById('saved-list');
  if (!list) return;
  const empty = list.nextElementSibling;
  const count = document.getElementById('saved-count');
  if (!empty || !count) return;
  const fragment = document.createDocumentFragment();
  savedItems.forEach((item) => {
    const row = createEl('li', 'saved-item');
    const link = createEl('a', 'saved-link', item.title);
    link.href = `blog.html#${item.id}`;
    const remove = createEl('button', 'saved-remove', 'Remove');
    remove.type = 'button';
    remove.dataset.id = item.id;
    remove.setAttribute('aria-label', `Remove ${item.title}`);
    row.append(link, remove);
    fragment.append(row);
  });
  Array.from(list.children).forEach((child) => child.remove());
  list.append(fragment);

  const savedIds = new Set(savedItems.map((item) => item.id));
  count.textContent = String(savedItems.length);
  count.hidden = savedItems.length === 0;
  empty.hidden = savedItems.length > 0;
  document.querySelectorAll('.save-btn').forEach((button) => {
    const saved = savedIds.has(button.dataset.id);
    button.classList.toggle('is-saved', saved);
    button.textContent = saved ? 'Saved' : 'Save';
    button.setAttribute('aria-pressed', String(saved));
  });
}

// ---------- add a Save button to every blog post ----------

function addSaveButtons() {
  if (!isBlog) return;
  document.querySelectorAll('.case').forEach((card) => {
    const heading = card.querySelector('h2');
    if (!heading) return;
    // Store the searchable text before the Save button changes it.
    card.dataset.search = card.textContent.toLowerCase();
    if (!card.id) return;
    const button = createEl('button', 'save-btn', 'Save');
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    button.dataset.id = card.id;
    button.dataset.title = heading.textContent.trim();
    card.append(button);
  });
}

// ---------- one delegated click listener ----------

function setupClicks() {
  document.body.addEventListener('click', (event) => {
    const saveButton = event.target.closest('.save-btn');
    if (saveButton) {
      const { id, title } = saveButton.dataset;
      toggleSaved({ id, title });
      return;
    }
    const removeButton = event.target.closest('.saved-remove');
    if (removeButton) {
      removeSaved(removeButton.dataset.id);
      return;
    }
    if (event.target.closest('#saved-toggle')) {
      const drawer = document.getElementById('saved-drawer');
      setDrawer(drawer?.hidden ?? false);
      return;
    }
    if (event.target.closest('#saved-close, .saved-link')) setDrawer(false);
  });
}

// ---------- live search ----------

function setupSearch() {
  const input = document.getElementById('content-search');
  const cards = document.querySelectorAll('.case');
  if (!input || cards.length === 0) return;
  const update = () => {
    const term = input.value.trim().toLowerCase();
    cards.forEach((card) => {
      const text = card.dataset.search || card.textContent.toLowerCase();
      card.style.display = text.includes(term) ? '' : 'none';
    });
  };
  input.addEventListener('input', update);
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    input.value = '';
    update();
    input.blur();
  });
  update();
}

// ---------- contact form ----------

function setupForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.noValidate = true;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (key) => String(data.get(key) ?? '').trim();
    const name = value('name');
    const email = value('email');
    const password = String(data.get('password') ?? '');
    const type = value('type');
    const message = value('message');
    const engagement = data.get('engagement');
    const consent = data.get('consent');

    clearFormErrors(form);
    document.getElementById('form-success')?.remove();

    const errors = [];
    if (name.length < 2) {
      errors.push(['name', 'Enter your full name (at least 2 characters).']);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push(['email', 'Enter a valid email address.']);
    }
    if (password.length < 8) {
      errors.push(['password', 'The portal password must be at least 8 characters.']);
    }
    if (type === '') errors.push(['type', 'Choose a project type.']);
    if (!engagement) errors.push(['engagement-freelance', 'Choose an engagement type.']);
    if (message.length < 10) {
      errors.push(['message', 'Describe the project in at least 10 characters.']);
    }
    if (!consent) errors.push(['consent', 'Please agree to be contacted.']);

    if (errors.length > 0) {
      errors.forEach(([id, text]) => showError(id, text));
      document.getElementById(errors[0][0]).focus();
      return;
    }

    const box = createEl('div', 'form-success');
    box.id = 'form-success';
    box.setAttribute('role', 'status');
    box.append(
      createEl('h3', '', `Thanks, ${name}!`),
      createEl(
        'p',
        '',
        `Your ${type} brief is ready. This is a static demo, so nothing was sent.`
      )
    );
    form.prepend(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  form.addEventListener('input', (event) => {
    if (event.target.matches('input, select, textarea')) clearFieldError(event.target);
  });
  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      clearFormErrors(form);
      document.getElementById('form-success')?.remove();
    }, 0);
  });
}

function showError(id, message) {
  const field = document.getElementById(id);
  if (!field) return;
  const isChoice = field.type === 'radio' || field.type === 'checkbox';
  const anchor = isChoice ? field.parentElement : field;
  const error = createEl('p', 'form-error', message);
  error.dataset.for = field.name || field.id;
  anchor.after(error);
  field.setAttribute('aria-invalid', 'true');
}

function clearFieldError(field) {
  const key = field.name || field.id;
  const form = field.form;
  if (!form) return;
  form.querySelectorAll(`.form-error[data-for="${key}"]`).forEach((error) => error.remove());
  form.querySelectorAll(`[name="${field.name}"]`).forEach((input) => {
    input.removeAttribute('aria-invalid');
  });
}

function clearFormErrors(form) {
  form.querySelectorAll('.form-error').forEach((error) => error.remove());
  form.querySelectorAll('[aria-invalid="true"]').forEach((field) => {
    field.removeAttribute('aria-invalid');
  });
}

// ---------- start ----------

function init() {
  buildReadingListUI();
  addSaveButtons();
  render();
  setupClicks();
  setupSearch();
  setupForm();
}

init();
