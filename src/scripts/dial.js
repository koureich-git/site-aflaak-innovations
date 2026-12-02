// Anime la valeur et l'aiguille d'un composant Dial.astro.
// Respecte prefers-reduced-motion : saute directement a la valeur finale.

const CENTER_X = 120;
const CENTER_Y = 140;
const ANGLE_MIN = -110;
const ANGLE_SWEEP = 220;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function angleFor(value, visualMax) {
  const clamped = Math.max(0, Math.min(value, visualMax));
  return ANGLE_MIN + (clamped / visualMax) * ANGLE_SWEEP;
}

function defaultFormat(value) {
  return Math.round(value).toLocaleString('fr-FR');
}

/**
 * @param {HTMLElement} root - element portant [data-dial]
 * @param {number} targetValue
 * @param {{ duration?: number, formatter?: (v: number) => string }} [options]
 */
export function animateDialValue(root, targetValue, options = {}) {
  const { duration = 900, formatter = defaultFormat } = options;
  const valueEl = root.querySelector('[data-dial-value]');
  const needleEl = root.querySelector('[data-dial-needle]');
  const visualMax = Number(root.dataset.dialMax || 60);

  if (!valueEl) return;

  const safeTarget = Number.isFinite(targetValue) ? Math.max(0, targetValue) : 0;

  if (prefersReducedMotion()) {
    valueEl.textContent = formatter(safeTarget);
    valueEl.dataset.current = String(safeTarget);
    if (needleEl) {
      const angle = angleFor(safeTarget, visualMax);
      needleEl.setAttribute('transform', `rotate(${angle} ${CENTER_X} ${CENTER_Y})`);
    }
    return;
  }

  const from = Number(valueEl.dataset.current || 0);
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = from + (safeTarget - from) * eased;

    valueEl.textContent = formatter(current);
    valueEl.dataset.current = String(current);

    if (needleEl) {
      const angle = angleFor(current, visualMax);
      needleEl.setAttribute('transform', `rotate(${angle} ${CENTER_X} ${CENTER_Y})`);
    }

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

/**
 * Declenche animateDialValue une seule fois quand le cadran entre dans le
 * viewport. Lit la cible depuis data-dial-target (nombre) sur l'element.
 */
export function initAutoDials(selector = '[data-dial-auto]') {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const target = Number(entry.target.dataset.dialTarget || 0);
          animateDialValue(entry.target, target);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.4 }
  );

  elements.forEach((el) => observer.observe(el));
}
