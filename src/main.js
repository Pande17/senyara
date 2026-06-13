import './main.css'

// ---------- Mobile menu toggle ----------
const menuButton = document.querySelector('[data-menu-toggle]')
const mobileMenu = document.querySelector('[data-mobile-menu]')

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('hidden') === false
    menuButton.setAttribute('aria-expanded', String(isOpen))
  })

  // Close menu when a link is tapped
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden')
      menuButton.setAttribute('aria-expanded', 'false')
    })
  })
}

// ---------- Header elevation on scroll ----------
const header = document.querySelector('[data-header]')
if (header) {
  const onScroll = () => {
    if (window.scrollY > 8) {
      header.classList.add('is-scrolled')
    } else {
      header.classList.remove('is-scrolled')
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

// ---------- Year stamp ----------
const yearEl = document.querySelector('[data-year]')
if (yearEl) {
  yearEl.textContent = new Date().getFullYear()
}

// ---------- Scroll reveal (fade-up) ----------
// Uses IntersectionObserver to add `.is-visible` once an element enters the
// viewport. Elements above the fold are revealed immediately so the hero
// never appears empty on first paint.
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches

const revealTargets = document.querySelectorAll('[data-reveal]')

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  // No animation — just show everything.
  revealTargets.forEach((el) => el.classList.add('is-visible'))
} else {
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight

  // Reveal anything already in (or above) the viewport on load.
  revealTargets.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top < viewportHeight * 0.9) {
      // Defer one frame so the initial transition still plays.
      requestAnimationFrame(() => el.classList.add('is-visible'))
    }
  })

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    {
      // Trigger a touch before the element fully enters for a smoother feel.
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.08,
    }
  )

  revealTargets.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      observer.observe(el)
    }
  })
}
