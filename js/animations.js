/**
 * ============================================================================
 * HANSAI CORP — Framer Motion Animation Controller (Vanilla JS)
 * ============================================================================
 * Powered by Framer Motion DOM (`framer-motion@12/dom`):
 *   - Hero staggered entrance
 *   - Scroll-triggered editorial reveals (inView)
 *   - Subtle architectural image parallax (scroll)
 *   - Verified portfolio count-up (inView)
 *   - Smooth mobile drawer transitions
 * ============================================================================
 */

let motionLib = null;

async function loadFramerMotion() {
  if (motionLib) return motionLib;
  try {
    motionLib = await import('https://cdn.jsdelivr.net/npm/framer-motion@12.43.0/dom/+esm');
    return motionLib;
  } catch (err) {
    console.warn('Framer Motion CDN unavailable; falling back to immediate visibility.', err);
    return null;
  }
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export async function initAnimations() {
  const revealNodes = document.querySelectorAll('[data-reveal]');
  const heroNodes = document.querySelectorAll('[data-hero-animate]');

  if (prefersReducedMotion()) {
    revealNodes.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    heroNodes.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const motion = await loadFramerMotion();

  if (!motion) {
    revealNodes.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    heroNodes.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const { animate, inView, scroll } = motion;
  const corporateEase = [0.22, 1, 0.36, 1];

  // 1. Hero Entrance Animation
  heroNodes.forEach((el, index) => {
    const customDelay = parseFloat(el.getAttribute('data-delay') || String(index * 0.09));
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    animate(
      el,
      { opacity: [0, 1], y: [18, 0] },
      { duration: 0.72, delay: customDelay, ease: corporateEase }
    );
  });

  // 2. Scroll-Triggered Editorial Reveals
  revealNodes.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
  });

  inView(
    '[data-reveal]',
    (element) => {
      const delay = parseFloat(element.getAttribute('data-delay') || '0');
      animate(
        element,
        { opacity: [0, 1], y: [22, 0] },
        { duration: 0.65, delay, ease: corporateEase }
      );
    },
    { amount: 'some' }
  );

  // 3. Subtle Hero & Feature Image Parallax
  const heroBg = document.querySelector('[data-parallax-hero]');
  if (heroBg) {
    scroll(animate(heroBg, { y: [0, 72], scale: [1.03, 1.09] }), {
      target: document.getElementById('home'),
      offset: ['start start', 'end start']
    });
  }

  document.querySelectorAll('[data-parallax-media]').forEach((media) => {
    const wrapper = media.closest('section') || media.parentElement;
    if (!wrapper) return;
    scroll(animate(media, { y: [-14, 14] }), {
      target: wrapper,
      offset: ['start end', 'end start']
    });
  });

  // 4. Verified Numeric Counter Animation (Only verified portfolio counts)
  inView(
    '[data-count-target]',
    (el) => {
      const target = parseInt(el.getAttribute('data-count-target'), 10);
      if (Number.isNaN(target)) return;
      animate(0, target, {
        duration: 0.9,
        ease: corporateEase,
        onUpdate: (latest) => {
          el.textContent = String(Math.round(latest));
        }
      });
    },
    { amount: 'some' }
  );
}

export async function animateElementIn(el) {
  if (!el || prefersReducedMotion()) return;
  const motion = await loadFramerMotion();
  if (!motion) return;
  motion.animate(
    el,
    { opacity: [0, 1], y: [12, 0] },
    { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
  );
}
