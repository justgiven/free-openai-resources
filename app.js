import { resources } from './resources.js';
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const savedOnly = document.querySelector('#saved');
let saved = new Set();
try {
  const stored = JSON.parse(localStorage.getItem('saved-resources') || '[]');
  if (Array.isArray(stored)) saved = new Set(stored.filter(url => resources.some(r => r.url === url)));
} catch { /* The directory works when storage is disabled or invalid. */ }
function render() {
  const query = search.value.trim().toLowerCase();
  const matches = resources.filter(r => (category.value === 'All' || r.category === category.value)
    && (!savedOnly.checked || saved.has(r.url))
    && `${r.title} ${r.description} ${r.category} ${r.label}`.toLowerCase().includes(query));
  const container = document.querySelector('#resources');
  container.replaceChildren();
  for (const resource of matches) {
    const card = document.createElement('article');
    const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = `${resource.category} / ${resource.label}`;
    const heading = document.createElement('h3'); heading.textContent = resource.title;
    const description = document.createElement('p'); description.textContent = resource.description;
    const actions = document.createElement('div'); actions.className = 'card-actions';
    const link = document.createElement('a'); link.href = resource.url; link.textContent = 'Visit resource';
    link.setAttribute('aria-label', `Visit ${resource.title}`);
    const button = document.createElement('button');
    function updateButton() {
      button.textContent = saved.has(resource.url) ? 'Saved' : 'Save';
      button.setAttribute('aria-pressed', String(saved.has(resource.url)));
      button.setAttribute('aria-label', `${saved.has(resource.url) ? 'Unsave' : 'Save'} ${resource.title}`);
    }
    updateButton();
    button.addEventListener('click', () => {
      if (saved.has(resource.url)) saved.delete(resource.url); else saved.add(resource.url);
      let persisted = true;
      try { localStorage.setItem('saved-resources', JSON.stringify([...saved])); } catch { persisted = false; }
      if (savedOnly.checked) render(); else updateButton();
      if (!persisted) document.querySelector('#count').textContent = 'Saved for this session only. Browser storage is unavailable.';
    });
    actions.append(link, button); card.append(tag, heading, description, actions); container.append(card);
  }
  document.querySelector('#count').textContent = `${matches.length} of ${resources.length} resources`;
  document.querySelector('#empty').hidden = matches.length > 0;
}
search.addEventListener('input', render);
category.addEventListener('change', render);
savedOnly.addEventListener('change', render);
for (const button of document.querySelectorAll('.copy')) {
  button.addEventListener('click', async () => {
    const prompt = button.closest('article').querySelector('.prompt');
    const status = document.querySelector('#copy-status');
    try { await navigator.clipboard.writeText(prompt.textContent); status.textContent = 'Prompt copied. Paste it into your assistant.'; }
    catch {
      const selection = window.getSelection(); const range = document.createRange(); range.selectNodeContents(prompt);
      selection.removeAllRanges(); selection.addRange(range);
      status.textContent = 'Automatic copying is unavailable. The prompt is selected; use your browser’s Copy command.';
    }
  });
}
render();
