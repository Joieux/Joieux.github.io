/**
 * Joyce Anita Johnson — Practitioner Portfolio Controller (v3)
 * Zero-build vanilla JS hydrating all 8 keys of window.PORTFOLIO_DATA (./data.js):
 * caseStudies, frameworks, coreAreas, certifications, volunteering, experience, education, impactStats
 */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA || {};
  const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // DOM Helpers
  // ---------------------------------------------------------------------------
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function formatCaseIndex(rawIndex, fallbackPos) {
    if (!rawIndex) return 'CS-0' + (fallbackPos + 1);
    const str = String(rawIndex).trim();
    return /^CS-/i.test(str) ? str.toUpperCase() : 'CS-' + str.padStart(2, '0');
  }

  function createArrowSpan() {
    const span = el('span', 'arrow-ext', '\u2197');
    span.setAttribute('aria-hidden', 'true');
    return span;
  }

  function appendTags(container, tags, max) {
    if (!Array.isArray(tags)) return;
    const list = typeof max === 'number' ? tags.slice(0, max) : tags;
    list.forEach((tag) => {
      container.appendChild(el('span', 'mono-tag', tag));
    });
  }

  // ---------------------------------------------------------------------------
  // Toast Feedback
  // ---------------------------------------------------------------------------
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  // ---------------------------------------------------------------------------
  // 1. Theme Toggle (Light / Dark with localStorage persistence)
  // ---------------------------------------------------------------------------
  function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    function getCurrentTheme() {
      const explicit = document.documentElement.getAttribute('data-theme');
      if (explicit === 'light' || explicit === 'dark') return explicit;
      return mq.matches ? 'dark' : 'light';
    }

    function syncButton() {
      const current = getCurrentTheme();
      const next = current === 'dark' ? 'light' : 'dark';
      toggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      toggle.setAttribute('title', 'Switch to ' + next + ' theme');
      toggle.setAttribute('aria-pressed', String(current === 'dark'));
    }

    toggle.addEventListener('click', () => {
      const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* Ignore storage restrictions */
      }
      syncButton();
      showToast('Switched to ' + next + ' mode');
    });

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncButton);
    }

    syncButton();
  }

  // ---------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  function initMobileNav() {
    const btn = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-nav');
    if (!btn || !drawer) return;

    function closeDrawer() {
      drawer.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Open navigation menu');
    }

    function openDrawer() {
      drawer.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('aria-label', 'Close navigation menu');
    }

    btn.addEventListener('click', () => {
      if (drawer.hidden) openDrawer();
      else closeDrawer();
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        btn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Portrait Pointer-Tilt & Interactive Card Spotlight Sheen
  // ---------------------------------------------------------------------------
  function initPointerPolish() {
    if (REDUCE_MOTION) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const portrait = document.getElementById('portrait-card');
    if (portrait) {
      portrait.addEventListener('pointermove', (e) => {
        const rect = portrait.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        portrait.style.setProperty('--tilt-x', (-py * 5).toFixed(2) + 'deg');
        portrait.style.setProperty('--tilt-y', (px * 5.5).toFixed(2) + 'deg');
      });

      portrait.addEventListener('pointerleave', () => {
        portrait.style.setProperty('--tilt-x', '0deg');
        portrait.style.setProperty('--tilt-y', '0deg');
      });
    }

    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', Math.round(e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', Math.round(e.clientY - rect.top) + 'px');
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Animated Executive Impact Bar (Hydration + Count-Up)
  // ---------------------------------------------------------------------------
  function initImpactStats() {
    const bar = document.getElementById('impact-bar');
    if (!bar) return;

    const stats = Array.isArray(DATA.impactStats) && DATA.impactStats.length > 0
      ? DATA.impactStats
      : null;

    if (stats) {
      bar.textContent = '';
      stats.forEach((stat) => {
        const item = el('div', 'impact-stat');
        const formatted = (stat.prefix || '') + Number(stat.value).toLocaleString('en-US') + (stat.suffix || '');
        const numEl = el('span', 'impact-stat__num', formatted);
        numEl.dataset.countTarget = String(stat.value);
        numEl.dataset.prefix = stat.prefix || '';
        numEl.dataset.suffix = stat.suffix || '';
        item.appendChild(numEl);
        item.appendChild(el('span', 'impact-stat__label', stat.label));
        if (stat.detail) item.appendChild(el('span', 'impact-stat__detail', stat.detail));
        bar.appendChild(item);
      });
    }

    if (REDUCE_MOTION || typeof window.IntersectionObserver !== 'function') return;

    const numEls = Array.from(bar.querySelectorAll('[data-count-target]'));
    if (!numEls.length) return;

    let animated = false;

    function animateNumbers() {
      if (animated) return;
      animated = true;
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        numEls.forEach((node) => {
          const target = Number(node.dataset.countTarget || 0);
          const current = Math.round(target * eased);
          node.textContent = (node.dataset.prefix || '') + current.toLocaleString('en-US') + (node.dataset.suffix || '');
        });
        if (progress < 1) window.requestAnimationFrame(tick);
      }

      window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNumbers();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(bar);
  }

  // ---------------------------------------------------------------------------
  // 5. 4 Governance & AI Flagship Case Studies + Native <dialog> Modal
  // ---------------------------------------------------------------------------
  function initCaseStudies() {
    const studies = Array.isArray(DATA.caseStudies) && DATA.caseStudies.length > 0
      ? DATA.caseStudies
      : [];

    const leadContainer = document.getElementById('case-study-lead');
    const gridContainer = document.getElementById('case-studies-grid');

    if (studies.length > 0 && leadContainer && gridContainer) {
      const lead = studies[0];
      leadContainer.textContent = '';

      const leadArticle = el('article', 'case-lead spotlight-card');
      const leadMain = el('div', 'case-lead__main');

      const leadMeta = el('div', 'case-meta-row');
      leadMeta.appendChild(el('span', 'case-id', formatCaseIndex(lead.index, 0)));
      const leadStatus = el('span', 'status-pill');
      const dot = el('span', 'status-dot');
      dot.setAttribute('aria-hidden', 'true');
      leadStatus.appendChild(dot);
      leadStatus.appendChild(document.createTextNode(lead.status || 'Live Demo on Walkthrough'));
      leadMeta.appendChild(leadStatus);
      leadMain.appendChild(leadMeta);

      leadMain.appendChild(el('h3', 'case-lead__title', lead.title));
      if (lead.subtitle) leadMain.appendChild(el('p', 'case-lead__subtitle', lead.subtitle));
      leadMain.appendChild(el('p', '', lead.summary));

      const leadTags = el('div', 'tag-row');
      appendTags(leadTags, lead.frameworks, 6);
      leadMain.appendChild(leadTags);

      const leadActions = el('div', 'case-lead__actions');
      if (lead.liveUrl) {
        const demoLink = el('a', 'btn btn--primary');
        demoLink.href = lead.liveUrl;
        demoLink.target = '_blank';
        demoLink.rel = 'noopener noreferrer';
        demoLink.appendChild(document.createTextNode((lead.liveLabel || 'Launch Live Demo') + ' '));
        demoLink.appendChild(createArrowSpan());
        leadActions.appendChild(demoLink);
      }
      const leadReadBtn = el(
        'button',
        lead.liveUrl ? 'btn btn--secondary' : 'btn btn--primary',
        'Inspect Case Study \u2192'
      );
      leadReadBtn.type = 'button';
      leadReadBtn.dataset.openCase = lead.id;
      leadActions.appendChild(leadReadBtn);
      leadMain.appendChild(leadActions);

      const specPanel = el('div', 'case-spec-panel');
      specPanel.appendChild(el('p', 'case-spec-panel__heading', 'System Specification & Proof'));

      if (Array.isArray(lead.metrics) && lead.metrics.length > 0) {
        const mGrid = el('div', 'metrics-grid');
        lead.metrics.slice(0, 4).forEach((m) => {
          const box = el('div', 'metric-box');
          box.appendChild(el('span', 'metric-box__val', m.value));
          box.appendChild(el('span', 'metric-box__label', m.label));
          mGrid.appendChild(box);
        });
        specPanel.appendChild(mGrid);
      }

      if (lead.role || lead.repoVisibility) {
        const metaNote = el('p', 'case-spec-panel__note');
        metaNote.appendChild(el('strong', '', 'Role: '));
        metaNote.appendChild(document.createTextNode(lead.role || 'Creator & Lead Architect'));
        if (lead.repoVisibility) {
          metaNote.appendChild(document.createTextNode(' · ' + lead.repoVisibility));
        }
        specPanel.appendChild(metaNote);
      }

      leadArticle.appendChild(leadMain);
      leadArticle.appendChild(specPanel);
      leadContainer.appendChild(leadArticle);

      gridContainer.textContent = '';
      studies.slice(1).forEach((study, offset) => {
        const card = el('article', 'case-card spotlight-card');

        const meta = el('div', 'case-meta-row');
        meta.appendChild(el('span', 'case-id', formatCaseIndex(study.index, offset + 1)));
        const pillClass = offset === 0 ? 'status-pill status-pill--warm' : 'status-pill status-pill--navy';
        meta.appendChild(el('span', pillClass, study.status || 'Case Study'));
        card.appendChild(meta);

        card.appendChild(el('h3', 'case-card__title', study.title));
        if (study.subtitle) card.appendChild(el('p', 'case-card__subtitle', study.subtitle));
        card.appendChild(el('p', 'case-card__summary', study.summary));

        if (Array.isArray(study.metrics) && study.metrics.length > 0) {
          const mRow = el('div', 'case-card__metrics');
          study.metrics.slice(0, 4).forEach((m) => {
            const item = el('div', 'case-card__metric');
            item.appendChild(el('span', 'case-card__metric-label', m.label));
            item.appendChild(el('span', 'case-card__metric-val', m.value));
            mRow.appendChild(item);
          });
          card.appendChild(mRow);
        }

        const tags = el('div', 'tag-row');
        appendTags(tags, study.frameworks, 4);
        card.appendChild(tags);

        const footer = el('div', 'case-card__footer');
        const readBtn = el('button', 'btn btn--secondary btn--sm', 'Read Case Study');
        readBtn.type = 'button';
        readBtn.dataset.openCase = study.id;
        footer.appendChild(readBtn);
        card.appendChild(footer);

        gridContainer.appendChild(card);
      });
    }

    // Native <dialog> Modal Controller
    const dialog = document.getElementById('case-study-dialog');
    if (!dialog) return;

    const modalIndex = document.getElementById('modal-index');
    const modalStatus = document.getElementById('modal-status');
    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const modalBody = document.getElementById('modal-body');
    const modalRole = document.getElementById('modal-role');
    const modalVisibility = document.getElementById('modal-visibility');
    const modalMetrics = document.getElementById('modal-metrics');
    const modalProblem = document.getElementById('modal-problem');
    const modalApproach = document.getElementById('modal-approach');
    const modalDeliverables = document.getElementById('modal-deliverables');
    const modalOutcome = document.getElementById('modal-outcome');
    const modalFrameworks = document.getElementById('modal-frameworks');
    const modalLiveLink = document.getElementById('modal-live-link');
    const modalWalkthroughLink = document.getElementById('modal-walkthrough-link');
    const btnCloseTop = document.getElementById('modal-close-top');
    const btnCloseBottom = document.getElementById('modal-close-bottom');
    const btnPrev = document.getElementById('modal-prev');
    const btnNext = document.getElementById('modal-next');

    let currentIdx = 0;
    let lastTrigger = null;

    function fillList(listEl, content) {
      listEl.textContent = '';
      const arr = Array.isArray(content) ? content : (content ? [content] : []);
      arr.forEach((item) => {
        listEl.appendChild(el('li', '', item));
      });
    }

    function populateModal(idx) {
      if (!studies.length) return;
      currentIdx = (idx + studies.length) % studies.length;
      const study = studies[currentIdx];

      modalIndex.textContent = formatCaseIndex(study.index, currentIdx);
      modalStatus.textContent = study.status || 'Case Study';
      modalStatus.className = study.liveUrl ? 'status-pill' : 'status-pill status-pill--navy';

      modalTitle.textContent = study.title || '';
      modalSubtitle.textContent = study.subtitle || '';
      modalRole.textContent = study.role || 'AI Governance & Security Lead';
      modalVisibility.textContent = study.repoVisibility || 'Private Repository — Architecture Summary';

      modalMetrics.textContent = '';
      if (Array.isArray(study.metrics) && study.metrics.length > 0) {
        modalMetrics.hidden = false;
        study.metrics.forEach((m) => {
          const box = el('div', 'metric-box');
          box.appendChild(el('span', 'metric-box__val', m.value));
          box.appendChild(el('span', 'metric-box__label', m.label));
          modalMetrics.appendChild(box);
        });
      } else {
        modalMetrics.hidden = true;
      }

      const sections = study.sections || {};
      modalProblem.textContent = sections.problem || study.summary || '';
      fillList(modalApproach, sections.approach);
      fillList(modalDeliverables, sections.controlsAndDeliverables);
      modalOutcome.textContent = sections.outcome || '';

      modalFrameworks.textContent = '';
      appendTags(modalFrameworks, study.frameworks);

      if (study.liveUrl) {
        modalLiveLink.href = study.liveUrl;
        modalLiveLink.textContent = '';
        modalLiveLink.appendChild(document.createTextNode((study.liveLabel || 'Launch Live Demo') + ' '));
        modalLiveLink.appendChild(createArrowSpan());
        modalLiveLink.hidden = false;
      } else {
        modalLiveLink.hidden = true;
      }

      const subject = encodeURIComponent('Walkthrough Request: ' + study.title);
      modalWalkthroughLink.href = 'mailto:joyce@joyceanitajohnson.com?subject=' + subject;

      if (modalBody) modalBody.scrollTop = 0;
    }

    function openCaseById(caseId, trigger) {
      if (!studies.length) return;
      const idx = studies.findIndex((s) => s.id === caseId);
      if (idx === -1) return;
      lastTrigger = trigger || document.activeElement;
      populateModal(idx);
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
        dialog.classList.add('is-fallback-open');
      }
      if (btnCloseTop && typeof btnCloseTop.focus === 'function') {
        btnCloseTop.focus();
      }
    }

    function closeModal() {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else if (dialog.hasAttribute('open')) {
        dialog.removeAttribute('open');
        dialog.classList.remove('is-fallback-open');
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
          lastTrigger.focus();
        }
        lastTrigger = null;
      }
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && dialog.classList.contains('is-fallback-open')) {
        closeModal();
      }
    });

    document.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-open-case]');
      if (!btn) return;
      openCaseById(btn.dataset.openCase, btn);
    });

    btnCloseTop.addEventListener('click', closeModal);
    btnCloseBottom.addEventListener('click', closeModal);
    btnPrev.addEventListener('click', () => populateModal(currentIdx - 1));
    btnNext.addEventListener('click', () => populateModal(currentIdx + 1));

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeModal();
    });

    dialog.addEventListener('close', () => {
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    });
  }

  // ---------------------------------------------------------------------------
  // 6. Frameworks Matrix (Hydration + Flush-Left Filter)
  // ---------------------------------------------------------------------------
  function initFrameworks() {
    const grid = document.getElementById('frameworks-grid');
    const countEl = document.getElementById('frameworks-count');
    const filterGroup = document.querySelector('[data-filter-group="frameworks"]');
    if (!grid) return;

    const items = Array.isArray(DATA.frameworks) && DATA.frameworks.length > 0
      ? DATA.frameworks
      : null;

    function renderFrameworks(category) {
      if (!items) return;
      const filtered = category === 'all'
        ? items
        : items.filter((fw) => fw.category === category);

      grid.textContent = '';
      filtered.forEach((fw) => {
        const card = el('article', 'framework-tile');
        card.dataset.category = fw.category || 'ai';

        const top = el('div', 'framework-tile__top');
        top.appendChild(el('span', 'framework-tile__name', fw.name));
        const catClass = fw.category === 'grc'
          ? 'framework-tile__cat framework-tile__cat--grc'
          : 'framework-tile__cat';
        top.appendChild(el('span', catClass, fw.categoryLabel || (fw.category === 'grc' ? 'GRC' : 'AI Gov')));
        card.appendChild(top);

        if (fw.scope) card.appendChild(el('p', 'framework-tile__scope', fw.scope));
        if (fw.appliedIn) card.appendChild(el('p', 'framework-tile__applied', fw.appliedIn));
        grid.appendChild(card);
      });

      if (countEl) {
        const label = category === 'all'
          ? 'core frameworks applied across live platforms and assessments'
          : category === 'ai'
            ? 'AI governance & AI security standards'
            : 'security, cloud & clinical GRC frameworks';
        countEl.textContent = 'Showing ' + filtered.length + ' ' + label;
      }
    }

    if (filterGroup) {
      const pills = Array.from(filterGroup.querySelectorAll('.filter-pill'));
      pills.forEach((pill) => {
        pill.addEventListener('click', () => {
          const filter = pill.dataset.filter || 'all';
          pills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
          renderFrameworks(filter);
        });
      });
    }

    if (items) renderFrameworks('all');
  }

  // ---------------------------------------------------------------------------
  // 7. Certifications (SANS / GIAC Prominent) & Separate Volunteering
  // ---------------------------------------------------------------------------
  function initCertificationsAndVolunteering() {
    const grid = document.getElementById('certifications-grid');
    const countEl = document.getElementById('certs-count');
    const filterGroup = document.querySelector('[data-filter-group="certifications"]');
    const certs = Array.isArray(DATA.certifications) && DATA.certifications.length > 0
      ? DATA.certifications
      : null;

    function renderCerts(category) {
      if (!grid || !certs) return;
      const filtered = category === 'all'
        ? certs
        : certs.filter((c) => c.category === category);

      grid.textContent = '';
      filtered.forEach((c) => {
        const card = el('article', 'cert-card spotlight-card');
        card.dataset.category = c.category || 'security';
        card.dataset.featured = String(Boolean(c.featured));

        const head = el('div', 'cert-card__head');
        head.appendChild(el('span', 'cert-card__code', c.code));
        head.appendChild(el('span', 'cert-card__issuer', c.issuer));
        card.appendChild(head);

        card.appendChild(el('h3', 'cert-card__title', c.title));
        if (c.status) {
          card.appendChild(el('span', 'cert-card__status', c.status));
        }
        if (c.note) card.appendChild(el('p', 'cert-card__note', c.note));
        grid.appendChild(card);
      });

      if (countEl) {
        const suffix = category === 'all'
          ? 'verified & in-progress certifications'
          : category === 'sans'
            ? 'SANS / GIAC certifications'
            : category === 'ai'
              ? 'AI governance & safety certifications'
              : 'security certifications';
        countEl.textContent = 'Showing ' + filtered.length + ' ' + suffix;
      }
    }

    if (filterGroup) {
      const pills = Array.from(filterGroup.querySelectorAll('.filter-pill'));
      pills.forEach((pill) => {
        pill.addEventListener('click', () => {
          const filter = pill.dataset.filter || 'all';
          pills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
          renderCerts(filter);
        });
      });
    }

    if (certs) renderCerts('all');

    // Dedicated Cyber Community Volunteering (DEF CON & Black Hat — NO years)
    const volGrid = document.getElementById('volunteering-grid');
    const volItems = Array.isArray(DATA.volunteering) && DATA.volunteering.length > 0
      ? DATA.volunteering
      : null;

    if (volGrid && volItems) {
      volGrid.textContent = '';
      volItems.forEach((item) => {
        const card = el('article', 'volunteer-card spotlight-card');
        card.appendChild(el('h4', 'volunteer-card__org', item.organization));
        card.appendChild(el('span', 'volunteer-card__role', item.role));
        if (item.focus) card.appendChild(el('p', 'volunteer-card__focus', item.focus));
        volGrid.appendChild(card);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 8. Experience Timeline & Education
  // ---------------------------------------------------------------------------
  function initExperienceAndEducation() {
    const timelineEl = document.getElementById('experience-timeline');
    const exp = Array.isArray(DATA.experience) && DATA.experience.length > 0
      ? DATA.experience
      : null;

    if (timelineEl && exp) {
      timelineEl.textContent = '';
      exp.forEach((item, idx) => {
        const li = el('li', 'timeline-item');

        const top = el('div', 'timeline-item__top');
        top.appendChild(el('span', 'timeline-item__period', item.period));
        if (item.location) top.appendChild(el('span', 'timeline-item__loc', item.location));
        li.appendChild(top);

        li.appendChild(el('h4', 'timeline-item__role', item.role));
        li.appendChild(el('p', 'timeline-item__org', item.org));
        li.appendChild(el('p', 'timeline-item__summary', item.summary));

        if (Array.isArray(item.badges) && item.badges.length > 0) {
          const tags = el('div', 'tag-row');
          appendTags(tags, item.badges, 5);
          li.appendChild(tags);
        }

        if (Array.isArray(item.highlights) && item.highlights.length > 0) {
          const defaultOpen = idx === 0 || idx === 2;
          const detailsId = 'exp-details-' + item.id;
          const toggleBtn = el(
            'button',
            'timeline-toggle',
            defaultOpen
              ? 'Hide key impact highlights \u2212'
              : 'Show key impact highlights (' + item.highlights.length + ') +'
          );
          toggleBtn.type = 'button';
          toggleBtn.setAttribute('aria-expanded', String(defaultOpen));
          toggleBtn.setAttribute('aria-controls', detailsId);

          const ul = el('ul', 'deliverables-list timeline-highlights');
          ul.id = detailsId;
          ul.hidden = !defaultOpen;
          item.highlights.forEach((h) => ul.appendChild(el('li', '', h)));

          toggleBtn.addEventListener('click', () => {
            const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
            const next = !expanded;
            toggleBtn.setAttribute('aria-expanded', String(next));
            ul.hidden = !next;
            toggleBtn.textContent = next
              ? 'Hide key impact highlights \u2212'
              : 'Show key impact highlights (' + item.highlights.length + ') +';
          });

          li.appendChild(toggleBtn);
          li.appendChild(ul);
        }

        timelineEl.appendChild(li);
      });
    }

    const eduList = document.getElementById('education-list');
    const edu = Array.isArray(DATA.education) && DATA.education.length > 0
      ? DATA.education
      : null;

    if (eduList && edu) {
      eduList.textContent = '';
      edu.forEach((e) => {
        const li = el('li', 'edu-item');
        if (e.period && String(e.period).trim()) {
          li.appendChild(el('span', 'edu-item__period', e.period));
        }
        li.appendChild(el('span', 'edu-item__school', e.school));
        li.appendChild(el('span', 'edu-item__cred', e.credential));
        eduList.appendChild(li);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 9. 8 Core Areas of Focus & AI Governance Tooling Hydration
  // ---------------------------------------------------------------------------
  function initCoreAreas() {
    const grid = document.getElementById('core-areas-grid');
    if (!grid || !Array.isArray(DATA.coreAreas) || DATA.coreAreas.length === 0) return;

    grid.textContent = '';
    DATA.coreAreas.forEach((item) => {
      const card = el('article', 'core-area-card');
      card.appendChild(el('h4', 'core-area-card__title', item.area));
      card.appendChild(el('p', 'core-area-card__focus', item.focus));
      grid.appendChild(card);
    });
  }

  function initTooling() {
    const list = document.getElementById('tooling-list');
    if (!list || !Array.isArray(DATA.tooling) || DATA.tooling.length === 0) return;

    list.textContent = '';
    DATA.tooling.forEach((tool) => {
      const card = el('article', 'tooling-card');
      const head = el('div', 'tooling-card__head');
      head.appendChild(el('h4', 'tooling-card__name', tool.name));
      if (tool.category) head.appendChild(el('span', 'tooling-card__cat', tool.category));
      card.appendChild(head);
      if (tool.focus) card.appendChild(el('p', 'tooling-card__focus', tool.focus));
      list.appendChild(card);
    });
  }

  // ---------------------------------------------------------------------------
  // 10. One-Click Email Copy + Print Overview + Scroll Reveals
  // ---------------------------------------------------------------------------
  function copyTextFallback(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      const originalLabel = btn.textContent;
      let resetTimer = null;

      btn.addEventListener('click', async () => {
        const email = btn.dataset.copyEmail;
        if (!email) return;

        let copied = false;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          try {
            await navigator.clipboard.writeText(email);
            copied = true;
          } catch (e) {
            copied = copyTextFallback(email);
          }
        } else {
          copied = copyTextFallback(email);
        }

        if (copied) {
          btn.textContent = 'Copied!';
          showToast('Copied ' + email + ' to clipboard');
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            btn.textContent = originalLabel;
          }, 2200);
        } else {
          showToast('Please copy manually: ' + email);
        }
      });
    });
  }

  function initPrintButtons() {
    const triggers = document.querySelectorAll('#print-overview-btn, [data-print-trigger]');
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => window.print());
    });
  }

  function initScrollReveals() {
    if (REDUCE_MOTION || typeof window.IntersectionObserver !== 'function') return;

    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!nodes.length) return;

    document.documentElement.classList.add('js-reveal-ready');

    const viewportLimit = (window.innerHeight || 800) + 100;
    const pending = [];

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= viewportLimit) {
        node.classList.add('is-visible');
      } else {
        pending.push(node);
      }
    });

    if (!pending.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 800) + 100) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px 100px 0px', threshold: 0 }
    );

    pending.forEach((node) => observer.observe(node));

    // Failsafe: never leave any stacked mobile section stuck at opacity: 0
    window.setTimeout(() => {
      pending.forEach((node) => node.classList.add('is-visible'));
      observer.disconnect();
    }, 800);
  }

  // ---------------------------------------------------------------------------
  // Bootstrap (isolated so a single module error never blocks rendering)
  // ---------------------------------------------------------------------------
  function init() {
    const tasks = [
      initThemeToggle,
      initMobileNav,
      initPointerPolish,
      initImpactStats,
      initCaseStudies,
      initFrameworks,
      initCertificationsAndVolunteering,
      initExperienceAndEducation,
      initCoreAreas,
      initTooling,
      initCopyButtons,
      initPrintButtons,
      initScrollReveals
    ];

    tasks.forEach((fn) => {
      try {
        fn();
      } catch (err) {
        if (window.console && typeof window.console.error === 'function') {
          window.console.error('Portfolio init error in ' + fn.name + ':', err);
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
