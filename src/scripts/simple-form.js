import { prepare, take } from './pow-client.js';

// Liste d'attente et renvoi : meme mecanique, scopes distincts.
export function wireSimpleForm(id, scope, url, okText, extra = () => ({})) {
  const el = document.getElementById(id);
  if (!el) return;
  const out = el.querySelector('.form-msg');
  el.addEventListener('focusin', () => prepare(scope).catch(() => {}), { once: true });
  el.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = String(new FormData(el).get('email') || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) {
      out.textContent = 'Adresse e-mail invalide.';
      return;
    }
    const btn = el.querySelector('button[type="submit"]');
    btn.disabled = true;
    out.textContent = 'Envoi...';
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, ...extra(), pow: await take(scope) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Erreur, réessayez.');
      out.textContent = data.message || okText;
      el.reset();
    } catch (err) {
      out.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  });
}
