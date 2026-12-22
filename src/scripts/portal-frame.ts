// Portal: magic line w nawigacji i na parapecie hero oraz podmiana kadru w ramie okna.
// Delegacja na dokumencie i ponowne wyszukanie elementów przy każdym zdarzeniu, żeby
// zachowanie przetrwało podmianę strony i nie wiązało się podwójnie.

function placeLine(nav: HTMLElement, item: HTMLElement | null) {
  const line = nav.querySelector<HTMLElement>('[data-magic-line]');
  if (!line) return;
  if (!item) {
    line.style.opacity = '0';
    return;
  }
  const navBox = nav.getBoundingClientRect();
  const box = item.getBoundingClientRect();
  const fill = line.offsetHeight > 10 || nav.matches('.p-hero__sill');
  line.style.width = `${box.width}px`;
  if (fill) {
    line.style.height = `${box.height}px`;
    line.style.transform = `translate(${box.left - navBox.left}px, ${box.top - navBox.top}px)`;
  } else {
    line.style.transform = `translateX(${box.left - navBox.left}px)`;
  }
  line.style.opacity = '1';
}

function restingItem(nav: HTMLElement) {
  return nav.querySelector<HTMLElement>('[data-magic-item].is-active, [data-magic-item].is-current');
}

function showPane(hero: HTMLElement, key: string) {
  hero.querySelectorAll<HTMLElement>('[data-hero-pane]').forEach((pane) => {
    pane.classList.toggle('is-active', pane.dataset.heroPane === key);
  });
}

function preview(target: HTMLElement) {
  const nav = target.closest<HTMLElement>('[data-portal-magic]');
  const item = target.closest<HTMLElement>('[data-magic-item]');
  if (!nav || !item) return;
  placeLine(nav, item);
  const hero = item.closest<HTMLElement>('[data-hero]');
  if (hero && item.dataset.heroTarget) {
    nav.querySelectorAll('[data-magic-item]').forEach((other) => other.classList.toggle('is-current', other === item));
    showPane(hero, item.dataset.heroTarget);
  }
}

function settle(nav: HTMLElement) {
  placeLine(nav, restingItem(nav));
}

function settleAll() {
  document.querySelectorAll<HTMLElement>('[data-portal-magic]').forEach(settle);
}

document.addEventListener('pointerover', (event) => {
  if (event.pointerType === 'touch') return;
  preview(event.target as HTMLElement);
});

document.addEventListener('focusin', (event) => preview(event.target as HTMLElement));

// Nawigacja wraca do aktywnej strony; parapet zostaje na ostatnio wskazanym produkcie.
document.addEventListener('pointerout', (event) => {
  const nav = (event.target as HTMLElement).closest<HTMLElement>('[data-portal-magic]');
  if (!nav || nav.contains(event.relatedTarget as Node | null)) return;
  settle(nav);
});

document.addEventListener('focusout', (event) => {
  const nav = (event.target as HTMLElement).closest<HTMLElement>('[data-portal-magic]');
  if (!nav || nav.contains(event.relatedTarget as Node | null)) return;
  settle(nav);
});

window.addEventListener('resize', settleAll);
document.addEventListener('astro:after-swap', settleAll);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', settleAll);
else settleAll();
// Po wczytaniu fontów zmieniają się szerokości linków, więc linię ustawiamy jeszcze raz.
document.fonts?.ready.then(settleAll);

export {};
