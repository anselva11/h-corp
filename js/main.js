/**
 * ============================================================================
 * HANSAI CORP — Application Logic & DOM Hydration (Vanilla JS)
 * ============================================================================
 */

import {
  CORPORATE_PROFILE,
  PORTFOLIO_COMPANIES,
  PRESENCE_TIERS,
  GOVERNANCE_PILLARS,
  SUSTAINABILITY_PILLARS,
  INSIGHTS_CATEGORIES,
  INSIGHTS_POSTS,
  CAREERS_PATHWAYS
} from './data.js';
import { initPresenceMap } from './map.js';
import { initAnimations, animateElementIn } from './animations.js';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* --------------------------------------------------------------------------
   Render: About Mission & Corporate Values
   -------------------------------------------------------------------------- */
function renderAboutSection() {
  const missionList = document.getElementById('mission-list');
  const valuesGrid = document.getElementById('values-grid');

  if (missionList) {
    missionList.innerHTML = CORPORATE_PROFILE.mission
      .map(
        (item, idx) => `
        <li class="flex items-start gap-4 py-3.5 border-b border-[#DCE2E8] last:border-b-0">
          <span class="text-xs font-semibold tracking-widest text-[#31577C] pt-1 font-display">0${idx + 1}</span>
          <span class="text-[15px] leading-relaxed text-[#202B38]">${escapeHtml(item)}</span>
        </li>`
      )
      .join('');
  }

  if (valuesGrid) {
    valuesGrid.innerHTML = CORPORATE_PROFILE.values
      .map(
        (val, idx) => `
        <article data-reveal data-delay="${(idx % 3) * 0.08}" class="bg-white border border-[#DCE2E8] p-7 hover:border-[#31577C] transition-colors duration-300">
          <div class="flex items-center justify-between mb-4">
            <span class="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#31577C]">Core Value 0${idx + 1}</span>
            <span class="w-6 h-[1.5px] bg-[#071B35]"></span>
          </div>
          <h4 class="text-lg font-semibold text-[#071B35] mb-2.5">${escapeHtml(val.title)}</h4>
          <p class="text-sm leading-relaxed text-[#526071]">${escapeHtml(val.description)}</p>
        </article>`
      )
      .join('');
  }
}

/* --------------------------------------------------------------------------
   Render: Our Business Portfolio (5 Operating Companies)
   -------------------------------------------------------------------------- */
function renderPortfolioSection() {
  const navPills = document.getElementById('portfolio-quick-nav');
  const container = document.getElementById('portfolio-divisions');
  const footerPortfolioLinks = document.getElementById('footer-portfolio-links');
  const footerOfficialLinks = document.getElementById('footer-official-links');

  if (navPills) {
    navPills.innerHTML = PORTFOLIO_COMPANIES.map(
      (co) => `
        <a href="#division-${escapeHtml(co.id)}"
           class="px-4 py-2.5 text-xs font-medium tracking-wide uppercase border border-[#DCE2E8] bg-white text-[#202B38] hover:border-[#071B35] hover:bg-[#071B35] hover:text-white transition-colors duration-200">
          <span class="text-[#31577C] mr-1.5 font-semibold group-hover:text-white">${escapeHtml(co.number)}</span>
          ${escapeHtml(co.name)}
        </a>`
    ).join('');
  }

  if (container) {
    container.innerHTML = PORTFOLIO_COMPANIES.map((co, index) => {
      const isReversed = index % 2 === 1;
      const capabilitiesHtml = co.capabilities
        .map(
          (cap) => `
          <li class="flex items-start gap-2.5 text-sm text-[#202B38]">
            <svg class="w-4 h-4 text-[#31577C] shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.415 0l-3.2-3.2a1 1 0 111.414-1.42l2.493 2.494 6.494-6.494a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
            <span>${escapeHtml(cap)}</span>
          </li>`
        )
        .join('');

      return `
        <article id="division-${escapeHtml(co.id)}" data-reveal class="portfolio-card bg-white border border-[#DCE2E8] overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-12">
            <!-- Industrial Photography Column -->
            <div class="lg:col-span-5 ${isReversed ? 'lg:order-2' : ''} relative min-h-[290px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden bg-[#071B35]">
              <img
                src="${escapeHtml(co.image)}"
                alt="${escapeHtml(co.imageAlt)}"
                loading="lazy"
                class="portfolio-img w-full h-full object-cover object-center opacity-90"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#071B35]/80 via-[#071B35]/20 to-transparent"></div>
              <div class="absolute top-5 left-5 bg-[#071B35]/95 text-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase border-l-2 border-[#31577C]">
                Company ${escapeHtml(co.number)}
              </div>
              <div class="absolute bottom-5 left-5 right-5 text-white">
                <p class="text-[11px] uppercase tracking-[0.2em] text-slate-300 mb-1">${escapeHtml(co.industry)}</p>
                <p class="font-display text-lg font-semibold tracking-tight">${escapeHtml(co.legalName)}</p>
              </div>
            </div>

            <!-- Editorial Profile & Capabilities Column -->
            <div class="lg:col-span-7 ${isReversed ? 'lg:order-1' : ''} p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#DCE2E8]">
                  <div class="flex items-center gap-3.5">
                    <span class="w-10 h-10 bg-[#071B35] text-white font-display text-sm font-semibold flex items-center justify-center tracking-wider">
                      ${escapeHtml(co.number)}
                    </span>
                    <div>
                      <h3 class="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#071B35]">
                        ${escapeHtml(co.name)}
                      </h3>
                      <p class="text-xs font-medium tracking-wider uppercase text-[#31577C]">
                        ${escapeHtml(co.industry)}
                      </p>
                    </div>
                  </div>
                  <span class="text-xs font-medium text-[#526071] bg-[#F3F5F7] px-3 py-1.5 border border-[#DCE2E8]">
                    ${escapeHtml(co.shortTag)}
                  </span>
                </div>

                <p class="text-base leading-relaxed text-[#202B38] mb-7">
                  ${escapeHtml(co.description)}
                </p>

                <div class="mb-8">
                  <h4 class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#526071] mb-3.5">
                    Core Business Capabilities
                  </h4>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    ${capabilitiesHtml}
                  </ul>
                </div>
              </div>

              <div class="pt-6 border-t border-[#DCE2E8] flex flex-wrap items-center justify-between gap-4">
                <a
                  href="${escapeHtml(co.website)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group inline-flex items-center gap-2.5 bg-[#071B35] hover:bg-[#31577C] text-white text-xs font-semibold uppercase tracking-[0.16em] px-6 py-3.5 transition-colors duration-200"
                >
                  <span>Visit Official Website</span>
                  <svg class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M5 15L15 5M15 5H7M15 5V13" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </a>
                <button
                  type="button"
                  data-inquire-company="${escapeHtml(co.name)}"
                  class="text-xs font-semibold uppercase tracking-[0.14em] text-[#31577C] hover:text-[#071B35] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Partnership Inquiry</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  if (footerPortfolioLinks) {
    footerPortfolioLinks.innerHTML = PORTFOLIO_COMPANIES.map(
      (co) => `
        <li>
          <a href="#division-${escapeHtml(co.id)}" class="text-sm text-slate-300 hover:text-white transition-colors">
            ${escapeHtml(co.name)}
          </a>
        </li>`
    ).join('');
  }

  if (footerOfficialLinks) {
    footerOfficialLinks.innerHTML = PORTFOLIO_COMPANIES.map(
      (co) => `
        <li>
          <a href="${escapeHtml(co.website)}" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors">
            <span>${escapeHtml(co.name)}</span>
            <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M6 14L14 6M14 6H8M14 6V12" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </li>`
    ).join('');
  }

  // Bind "Partnership Inquiry" buttons on subsidiary cards
  document.querySelectorAll('[data-inquire-company]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const company = btn.getAttribute('data-inquire-company');
      scrollToInquiry('Business Partnership', company);
    });
  });
}

/* --------------------------------------------------------------------------
   Render: Corporate Presence Cards & Interactive Map
   -------------------------------------------------------------------------- */
function renderPresenceSection() {
  const cardsContainer = document.getElementById('presence-cards');
  const mapContainer = document.getElementById('presence-map-container');
  let activeTierId = 'jakarta-hq';

  function renderCards() {
    if (!cardsContainer) return;
    cardsContainer.innerHTML = PRESENCE_TIERS.map((tier) => {
      const isActive = tier.id === activeTierId;
      return `
        <button
          type="button"
          data-tier-card="${escapeHtml(tier.id)}"
          class="w-full text-left p-6 border transition-all duration-200 cursor-pointer ${
            isActive
              ? 'bg-white/10 border-white/50 shadow-lg'
              : 'bg-white/[0.03] border-white/10 hover:border-white/30'
          }"
        >
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              ${escapeHtml(tier.badge)}
            </span>
            <span class="text-[11px] text-slate-300">${escapeHtml(tier.regionLabel)}</span>
          </div>
          <h3 class="font-display text-lg font-semibold text-white mb-2">
            ${escapeHtml(tier.title)}
          </h3>
          <p class="text-sm text-slate-300 leading-relaxed mb-3.5">
            ${escapeHtml(tier.summary)}
          </p>
          <div class="flex flex-wrap gap-2">
            ${tier.focus
              .map(
                (f) => `
              <span class="text-[11px] px-2.5 py-1 bg-[#041124]/80 border border-white/15 text-slate-200">
                ${escapeHtml(f)}
              </span>`
              )
              .join('')}
          </div>
        </button>`;
    }).join('');

    cardsContainer.querySelectorAll('[data-tier-card]').forEach((card) => {
      card.addEventListener('click', () => {
        activeTierId = card.getAttribute('data-tier-card');
        renderCards();
      });
    });
  }

  renderCards();
  initPresenceMap(mapContainer, (selectedTierId) => {
    activeTierId = selectedTierId;
    renderCards();
  });
}

/* --------------------------------------------------------------------------
   Render: Corporate Governance & Sustainability
   -------------------------------------------------------------------------- */
function renderGovernanceAndSustainability() {
  const govGrid = document.getElementById('governance-grid');
  const susGrid = document.getElementById('sustainability-grid');

  if (govGrid) {
    govGrid.innerHTML = GOVERNANCE_PILLARS.map(
      (pillar, idx) => `
        <article data-reveal data-delay="${(idx % 3) * 0.08}" class="bg-white border border-[#DCE2E8] p-7 hover:border-[#31577C] transition-colors">
          <div class="flex items-center justify-between mb-5">
            <span class="font-display text-xs font-bold tracking-[0.2em] text-[#31577C]">PILLAR ${escapeHtml(pillar.code)}</span>
            <span class="w-8 h-[1px] bg-[#DCE2E8]"></span>
          </div>
          <h3 class="font-display text-xl font-semibold text-[#071B35] mb-3">${escapeHtml(pillar.title)}</h3>
          <p class="text-sm leading-relaxed text-[#526071]">${escapeHtml(pillar.description)}</p>
        </article>`
    ).join('');
  }

  if (susGrid) {
    susGrid.innerHTML = SUSTAINABILITY_PILLARS.map(
      (item, idx) => `
        <article data-reveal data-delay="${idx * 0.07}" class="border-t-2 border-[#071B35] bg-[#F3F5F7] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#31577C] block mb-2.5">
              ${escapeHtml(item.division)}
            </span>
            <h3 class="font-display text-lg font-bold text-[#071B35] mb-3">
              ${escapeHtml(item.title)}
            </h3>
            <p class="text-sm leading-relaxed text-[#202B38]">
              ${escapeHtml(item.description)}
            </p>
          </div>
        </article>`
    ).join('');
  }
}

/* --------------------------------------------------------------------------
   Render: News & Insights (Filterable Editorial Feed + Reader Modal)
   -------------------------------------------------------------------------- */
function renderInsightsSection() {
  const filtersEl = document.getElementById('insights-filters');
  const gridEl = document.getElementById('insights-grid');
  const modalEl = document.getElementById('insight-modal');
  const modalTitle = document.getElementById('insight-modal-title');
  const modalMeta = document.getElementById('insight-modal-meta');
  const modalBody = document.getElementById('insight-modal-body');
  const modalCloseBtn = document.getElementById('insight-modal-close');

  let activeCategory = 'All';

  function openArticleModal(post) {
    if (!modalEl || !post) return;
    modalMeta.textContent = `${post.category} • ${post.tag} • ${post.readTime}`;
    modalTitle.textContent = post.title;
    modalBody.innerHTML = post.content
      .map((para) => `<p class="text-base leading-relaxed text-[#202B38] mb-4">${escapeHtml(para)}</p>`)
      .join('');
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeArticleModal() {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeArticleModal);
  }
  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeArticleModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modalEl.classList.contains('hidden')) {
        closeArticleModal();
      }
    });
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = INSIGHTS_CATEGORIES.map((cat) => {
      const active = cat === activeCategory;
      return `
        <button
          type="button"
          data-insight-filter="${escapeHtml(cat)}"
          class="px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
            active
              ? 'bg-[#071B35] text-white border-[#071B35]'
              : 'bg-white text-[#202B38] border-[#DCE2E8] hover:border-[#31577C]'
          }"
        >
          ${escapeHtml(cat)}
        </button>`;
    }).join('');

    filtersEl.querySelectorAll('[data-insight-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-insight-filter');
        renderFilters();
        renderPosts();
      });
    });
  }

  function renderPosts() {
    if (!gridEl) return;
    const filtered =
      activeCategory === 'All'
        ? INSIGHTS_POSTS
        : INSIGHTS_POSTS.filter((p) => p.category === activeCategory);

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="md:col-span-3 bg-[#F3F5F7] border border-[#DCE2E8] p-8 sm:p-10 text-center">
          <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#31577C] mb-2">
            Official Corporate Disclosures
          </p>
          <h3 class="font-display text-xl font-semibold text-[#071B35] mb-3">
            No Published Releases in "${escapeHtml(activeCategory)}" Yet
          </h3>
          <p class="text-sm text-[#526071] max-w-2xl mx-auto mb-6">
            Hansai Corp publishes verified group announcements, corporate partnerships, and project updates exclusively upon formal disclosure. Explore our current Industry Insights or contact our corporate communications desk.
          </p>
          <button
            type="button"
            id="reset-insights-filter"
            class="px-5 py-2.5 bg-[#071B35] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#31577C] transition-colors cursor-pointer"
          >
            View All Briefings
          </button>
        </div>`;
      const resetBtn = document.getElementById('reset-insights-filter');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCategory = 'All';
          renderFilters();
          renderPosts();
        });
      }
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (post) => `
        <article class="bg-white border border-[#DCE2E8] p-7 flex flex-col justify-between hover:border-[#31577C] transition-colors">
          <div>
            <div class="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#31577C] mb-4">
              <span>${escapeHtml(post.category)}</span>
              <span class="text-[#526071] font-medium">${escapeHtml(post.readTime)}</span>
            </div>
            <h3 class="font-display text-xl font-bold text-[#071B35] leading-snug mb-3">
              ${escapeHtml(post.title)}
            </h3>
            <p class="text-sm text-[#526071] leading-relaxed mb-6">
              ${escapeHtml(post.summary)}
            </p>
          </div>
          <div class="pt-4 border-t border-[#DCE2E8] flex items-center justify-between">
            <span class="text-xs font-medium text-[#526071]">${escapeHtml(post.tag)}</span>
            <button
              type="button"
              data-read-post="${escapeHtml(post.id)}"
              class="text-xs font-semibold uppercase tracking-wider text-[#071B35] hover:text-[#31577C] transition-colors cursor-pointer"
            >
              Read Briefing &rarr;
            </button>
          </div>
        </article>`
      )
      .join('');

    animateElementIn(gridEl);

    gridEl.querySelectorAll('[data-read-post]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-read-post');
        const post = INSIGHTS_POSTS.find((p) => p.id === id);
        openArticleModal(post);
      });
    });
  }

  renderFilters();
  renderPosts();
}

/* --------------------------------------------------------------------------
   Render: Careers Pathways
   -------------------------------------------------------------------------- */
function renderCareersSection() {
  const container = document.getElementById('careers-pathways');
  if (!container) return;

  container.innerHTML = CAREERS_PATHWAYS.map(
    (track, idx) => `
      <div data-reveal data-delay="${idx * 0.08}" class="bg-white border border-[#DCE2E8] p-6 sm:p-7 hover:border-[#31577C] transition-colors">
        <span class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#31577C] block mb-2">
          ${escapeHtml(track.scope)}
        </span>
        <h3 class="font-display text-lg font-bold text-[#071B35] mb-2">
          ${escapeHtml(track.title)}
        </h3>
        <p class="text-sm text-[#526071] leading-relaxed">
          ${escapeHtml(track.description)}
        </p>
      </div>`
  ).join('');
}

/* --------------------------------------------------------------------------
   Navigation, Scroll-Spy & Mobile Menu
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleScroll() {
    if (header) {
      if (window.scrollY > 28) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Active section highlight
    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.classList.contains('hidden');
      if (isOpen) {
        mobileDrawer.classList.add('hidden');
        mobileToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.classList.remove('hidden');
        mobileToggle.setAttribute('aria-expanded', 'true');
        animateElementIn(mobileDrawer);
      }
    });

    mobileDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileDrawer.classList.add('hidden');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   Contact & Partnership Inquiry Form Handler
   -------------------------------------------------------------------------- */
function scrollToInquiry(inquiryType = 'Business Partnership', subsidiary = '') {
  const contactSec = document.getElementById('contact');
  const typeSelect = document.getElementById('inquiry-type');
  const divisionSelect = document.getElementById('inquiry-division');

  if (typeSelect && inquiryType) {
    typeSelect.value = inquiryType;
  }
  if (divisionSelect && subsidiary) {
    divisionSelect.value = subsidiary;
  }
  if (contactSec) {
    contactSec.scrollIntoView({ behavior: 'smooth' });
  }
}

function initContactForm() {
  const form = document.getElementById('corporate-inquiry-form');
  const successBox = document.getElementById('inquiry-confirmation');
  const summaryEl = document.getElementById('inquiry-summary-text');
  const copyBtn = document.getElementById('copy-inquiry-btn');
  const resetBtn = document.getElementById('reset-inquiry-btn');
  const errorBox = document.getElementById('inquiry-error');

  // Wire header/section CTA buttons that pre-select inquiry intent
  document.querySelectorAll('[data-inquiry-intent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const intent = btn.getAttribute('data-inquiry-intent');
      scrollToInquiry(intent, '');
    });
  });

  if (!form) return;

  let lastSummary = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (errorBox) errorBox.classList.add('hidden');

    const fullName = form.fullName.value.trim();
    const organization = form.organization.value.trim();
    const email = form.email.value.trim();
    const inquiryType = form.inquiryType.value;
    const division = form.division.value;
    const message = form.message.value.trim();

    if (!fullName || !email || !message) {
      if (errorBox) {
        errorBox.textContent = 'Please complete your full name, corporate email, and inquiry details.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      if (errorBox) {
        errorBox.textContent = 'Please provide a valid email address.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    lastSummary = [
      `HANSAI CORP — CORPORATE INQUIRY BRIEF`,
      `Inquiry Category: ${inquiryType}`,
      `Target Entity: ${division}`,
      `Sender Name: ${fullName}`,
      `Organization: ${organization || 'Not specified'}`,
      `Return Email: ${email}`,
      `Message: ${message}`
    ].join('\n');

    if (summaryEl) {
      summaryEl.textContent = lastSummary;
    }

    form.classList.add('hidden');
    if (successBox) {
      successBox.classList.remove('hidden');
      animateElementIn(successBox);
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!lastSummary) return;
      try {
        await navigator.clipboard.writeText(lastSummary);
        copyBtn.textContent = 'Copied to Clipboard';
        setTimeout(() => {
          copyBtn.textContent = 'Copy Inquiry Summary';
        }, 2200);
      } catch {
        copyBtn.textContent = 'Summary Ready Above';
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      if (successBox) successBox.classList.add('hidden');
      form.classList.remove('hidden');
    });
  }
}

/* --------------------------------------------------------------------------
   Initialize Application
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderAboutSection();
  renderPortfolioSection();
  renderPresenceSection();
  renderGovernanceAndSustainability();
  renderInsightsSection();
  renderCareersSection();
  initNavigation();
  initContactForm();
  initAnimations();
});
