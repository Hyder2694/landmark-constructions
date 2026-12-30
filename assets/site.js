const menu = document.querySelector('.menu'), nav = document.getElementById('nav');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
const tower = document.querySelector('.tower');
if (tower) new IntersectionObserver((e, o) => {
  if (e[0].isIntersecting) { tower.classList.add('lit'); o.disconnect(); }
}, { threshold: 0.4 }).observe(tower);
const form = document.getElementById('planner');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const lines = [...new FormData(form)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
  const text = 'Hello Landmark Constructions, I would like to discuss a project.\n\n' + lines.join('\n');
  const box = document.getElementById('result'), acts = box.querySelector('.acts'), status = box.querySelector('p');
  box.querySelector('pre').textContent = text;
  acts.replaceChildren();
  status.textContent = '';
  const link = (label, href) => { const a = document.createElement('a'); a.className = 'btn'; a.textContent = label; a.href = href; acts.append(a); };
  if (form.dataset.wa) link('Send on WhatsApp', `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`);
  if (form.dataset.email) link('Send by email', `mailto:${form.dataset.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(text)}`);
  const copy = document.createElement('button');
  copy.type = 'button'; copy.className = 'btn'; copy.textContent = 'Copy message';
  copy.onclick = () => navigator.clipboard.writeText(text).then(() => { status.textContent = 'Message copied.'; }, () => { status.textContent = 'Could not copy. Please select the text above.'; });
  acts.append(copy);
  box.hidden = false;
  box.querySelector('h3').focus();
});
