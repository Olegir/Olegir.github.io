/* Дві мови для застосунків портфоліо: українська й англійська.

   Як користуватися:
   1. У HTML: <h2 data-en="Forecast">Прогноз</h2>. Англійський текст стоїть поруч з українським.
      Для підказок: data-en-aria-label="..." і data-en-placeholder="...".
   2. У JavaScript: tr('Прогноз', 'Forecast') повертає текст потрібною мовою.
   3. applyLang() один раз наприкінці сторінки підставляє тексти й додає кнопку EN / UA. */
'use strict';

const LANG = (() => {
  const wanted = new URLSearchParams(location.search).get('lang');   // адреса з ?lang=en
  let saved = null;
  try {
    if (wanted === 'uk' || wanted === 'en') localStorage.setItem('lang', wanted);
    saved = localStorage.getItem('lang');
  } catch (e) { /* сховище може бути вимкнене */ }
  const lang = wanted || saved;
  if (lang === 'uk' || lang === 'en') return lang;
  return /^(uk|ru)/i.test(navigator.language || 'uk') ? 'uk' : 'en';
})();
const LOCALE = LANG === 'en' ? 'en-GB' : 'uk-UA';   // формат чисел і дат
const tr = (uk, en) => LANG === 'en' ? en : uk;
document.documentElement.lang = LANG;

function applyLang() {
  if (LANG === 'en') {
    document.querySelectorAll('[data-en]').forEach(el => { el.textContent = el.dataset.en; });
    for (const attr of ['aria-label', 'placeholder']) {
      document.querySelectorAll(`[data-en-${attr}]`).forEach(el => el.setAttribute(attr, el.getAttribute('data-en-' + attr)));
    }
  }

  // Кнопка мови праворуч від «До портфоліо»
  const back = document.querySelector('.back');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = tr('EN', 'UA');
  button.setAttribute('aria-label', tr('Switch to English', 'Перемкнути на українську'));
  button.style.cssText = 'flex:none;min-width:48px;height:42px;border-radius:999px;border:1px solid var(--line);' +
    'background:none;color:inherit;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
  button.onclick = () => {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    try { localStorage.setItem('lang', tr('en', 'uk')); } catch (e) { url.searchParams.set('lang', tr('en', 'uk')); }
    if (url.href === location.href) location.reload(); else location.replace(url.href);
  };
  const bar = document.createElement('div');
  bar.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-start;gap:12px;width:100%';
  back.replaceWith(bar);
  bar.append(back, button);
}
