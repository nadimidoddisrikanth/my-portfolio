(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICONS = {
    code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    server: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
    database: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    wrench: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    trophy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    external: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  /* ========================
     Toast Notification
     ======================== */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  /* ========================
     Scroll Progress Bar
     ======================== */
  function setupScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;

    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  /* ========================
     Interactive Hero Terminal
     ======================== */
  function setupHeroTerminal() {
    const tabsContainer = document.getElementById('terminal-tabs');
    const bodyEl = document.getElementById('terminal-body');
    if (!tabsContainer || !bodyEl || !data.terminalTabs.length) return;

    const renderTab = (tabId) => {
      const tab = data.terminalTabs.find((t) => t.id === tabId) || data.terminalTabs[0];
      tabsContainer.querySelectorAll('.terminal-tab').forEach((btn) => {
        const isActive = btn.dataset.tab === tab.id;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      bodyEl.innerHTML = '';
      const cmdLine = document.createElement('div');
      cmdLine.className = 'term-cmd-line';
      cmdLine.textContent = tab.command;
      bodyEl.appendChild(cmdLine);

      tab.lines.forEach((row) => {
        const line = document.createElement('div');
        const k = document.createElement('span');
        k.className = 'term-key';
        k.textContent = `${row.key}: `;
        const v = document.createElement('span');
        v.className = 'term-val';
        v.textContent = row.val;
        line.append(k, v);
        bodyEl.appendChild(line);
      });
    };

    tabsContainer.innerHTML = '';
    data.terminalTabs.forEach((tab, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `terminal-tab${idx === 0 ? ' active' : ''}`;
      btn.dataset.tab = tab.id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.textContent = tab.label;
      btn.addEventListener('click', () => renderTab(tab.id));
      tabsContainer.appendChild(btn);
    });

    renderTab(data.terminalTabs[0].id);
  }

  /* ========================
     Cursor Spotlight Effect
     ======================== */
  function setupSpotlightCards() {
    if (prefersReducedMotion) return;
    document.addEventListener(
      'mousemove',
      (e) => {
        const card = e.target.closest('.glass-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
      },
      { passive: true }
    );
  }

  /* ========================
     Render Skills + Search
     ======================== */
  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = '';
    data.skills.forEach((group) => {
      const card = document.createElement('article');
      card.className = 'glass-card skill-card reveal';
      card.dataset.category = group.filterGroup;

      const head = document.createElement('div');
      head.className = 'skill-card-head';

      const iconWrap = document.createElement('div');
      iconWrap.className = 'skill-icon';
      iconWrap.innerHTML = ICONS[group.icon] || ICONS.code;

      const title = document.createElement('h3');
      title.className = 'skill-cat-title';
      title.textContent = group.category;

      head.append(iconWrap, title);

      const tags = document.createElement('div');
      tags.className = 'skill-tags';

      group.items.forEach((skillName) => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag';
        tag.textContent = skillName;
        tags.appendChild(tag);
      });

      card.append(head, tags);
      grid.appendChild(card);
    });
  }

  function setupSkillSearch() {
    const input = document.getElementById('skill-search-input');
    const bar = document.getElementById('skills-filter-bar');
    if (!input) return;

    const applyFilterAndSearch = () => {
      const q = input.value.trim().toLowerCase();
      const activeBtn = bar?.querySelector('.filter-btn.active');
      const filter = activeBtn?.dataset.filter || 'all';

      document.querySelectorAll('#skills-grid .skill-card').forEach((card) => {
        const catMatch = filter === 'all' || card.dataset.category === filter;
        const tags = Array.from(card.querySelectorAll('.skill-tag'));
        let anyTagMatch = false;

        tags.forEach((tag) => {
          const matches = q.length > 0 && tag.textContent.toLowerCase().includes(q);
          tag.classList.toggle('is-match', matches);
          if (matches) anyTagMatch = true;
        });

        const titleMatch = card.querySelector('.skill-cat-title')?.textContent.toLowerCase().includes(q);
        const searchMatch = q.length === 0 || anyTagMatch || titleMatch;
        const show = catMatch && searchMatch;

        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    };

    input.addEventListener('input', applyFilterAndSearch);
    bar?.addEventListener('click', (e) => {
      if (e.target.closest('.filter-btn')) {
        setTimeout(applyFilterAndSearch, 0);
      }
    });
  }

  /* ========================
     Render Achievements
     ======================== */
  function renderAchievements() {
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;

    grid.innerHTML = '';
    data.achievements.forEach((ach) => {
      const card = document.createElement('article');
      card.className = `achievement-card reveal${ach.variant === 'cyber' ? ' is-cyber' : ''}`;

      const top = document.createElement('div');
      top.className = 'achievement-top';

      const iconBox = document.createElement('div');
      iconBox.className = 'achievement-icon';
      iconBox.innerHTML = ach.variant === 'cyber' ? ICONS.shield : ICONS.trophy;

      const datePill = document.createElement('span');
      datePill.className = 'achievement-date-pill';
      datePill.textContent = ach.date;

      top.append(iconBox, datePill);

      const title = document.createElement('h3');
      title.className = 'achievement-title';
      title.textContent = ach.title;

      const org = document.createElement('p');
      org.className = 'achievement-org';
      org.textContent = ach.org;

      const meta = document.createElement('p');
      meta.className = 'achievement-meta';
      meta.textContent = ach.description;

      card.append(top, title, org, meta);

      const certIdx = data.certificates.findIndex((c) => c.id === ach.certId);
      if (certIdx !== -1) {
        const certBtn = document.createElement('button');
        certBtn.type = 'button';
        certBtn.className = 'achievement-cert-btn';
        certBtn.innerHTML = `${ICONS.eye} <span>View Certificate</span>`;
        certBtn.addEventListener('click', (e) => openCertificateModal(certIdx, e.currentTarget));
        card.appendChild(certBtn);
      }

      grid.appendChild(card);
    });
  }

  /* ========================
     Render Projects
     ======================== */
  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = '';
    data.projects.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'glass-card project-card reveal';
      card.dataset.category = project.filterGroup;

      const top = document.createElement('div');
      top.className = 'project-top';

      const badge = document.createElement('span');
      badge.className = 'project-category';
      badge.textContent = project.category;
      top.appendChild(badge);

      if (project.liveUrl) {
        const liveLink = document.createElement('a');
        liveLink.href = project.liveUrl;
        liveLink.target = '_blank';
        liveLink.rel = 'noopener noreferrer';
        liveLink.className = 'project-live-link';
        liveLink.innerHTML = `<span>Live App</span> ${ICONS.external}`;
        top.appendChild(liveLink);
      }

      const title = document.createElement('h3');
      title.className = 'project-title';
      title.textContent = project.title;

      const desc = document.createElement('p');
      desc.className = 'project-desc';
      desc.textContent = project.description;

      const techRow = document.createElement('div');
      techRow.className = 'project-tech';

      project.tech.forEach((item) => {
        const chip = document.createElement('span');
        chip.className = 'tech-chip';
        chip.textContent = item;
        techRow.appendChild(chip);
      });

      card.append(top, title, desc, techRow);
      grid.appendChild(card);
    });
  }

  /* ========================
     Render Certificates
     ======================== */
  function renderCertificates() {
    const grid = document.getElementById('certs-grid');
    if (!grid) return;

    grid.innerHTML = '';
    data.certificates.forEach((cert, index) => {
      const card = document.createElement('article');
      card.className = 'glass-card cert-card reveal';

      const previewBtn = document.createElement('button');
      previewBtn.type = 'button';
      previewBtn.className = 'cert-preview';
      previewBtn.setAttribute('aria-label', `Preview ${cert.title}`);
      previewBtn.addEventListener('click', (e) => openCertificateModal(index, e.currentTarget));

      if (cert.fileType === 'image') {
        const thumb = document.createElement('img');
        thumb.className = 'cert-preview-img';
        thumb.src = cert.asset;
        thumb.alt = `${cert.title} certificate preview`;
        thumb.loading = 'lazy';
        previewBtn.appendChild(thumb);
      } else {
        const pdfPreview = document.createElement('div');
        pdfPreview.className = 'cert-preview-pdf';
        pdfPreview.innerHTML = `
          <div class="cert-preview-pdf-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </div>
        `;
        const pdfLabel = document.createElement('span');
        pdfLabel.className = 'cert-preview-pdf-label';
        pdfLabel.textContent = cert.issuer;
        pdfPreview.appendChild(pdfLabel);
        previewBtn.appendChild(pdfPreview);
      }

      const overlay = document.createElement('div');
      overlay.className = 'cert-preview-overlay';
      const pill = document.createElement('span');
      pill.className = 'cert-preview-pill';
      pill.textContent = 'Click to Inspect';
      overlay.appendChild(pill);
      previewBtn.appendChild(overlay);

      const head = document.createElement('div');
      head.className = 'cert-head';

      const typeBadge = document.createElement('span');
      typeBadge.className = 'cert-type-badge';
      typeBadge.textContent = cert.fileType === 'pdf' ? 'PDF Credential' : 'Certificate';

      const dateSpan = document.createElement('span');
      dateSpan.className = 'cert-date';
      dateSpan.textContent = cert.dateLabel;

      head.append(typeBadge, dateSpan);

      const title = document.createElement('h3');
      title.className = 'cert-title';
      title.textContent = cert.title;

      const issuer = document.createElement('p');
      issuer.className = 'cert-issuer';
      issuer.textContent = cert.issuer;

      const desc = document.createElement('p');
      desc.className = 'cert-desc';
      desc.textContent = cert.description;

      const actions = document.createElement('div');
      actions.className = 'cert-actions';

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'btn btn-primary cert-view-btn';
      viewBtn.innerHTML = `${ICONS.eye} <span>View Certificate</span>`;
      viewBtn.addEventListener('click', (e) => openCertificateModal(index, e.currentTarget));

      const directLink = document.createElement('a');
      directLink.href = cert.asset;
      directLink.target = '_blank';
      directLink.rel = 'noopener noreferrer';
      directLink.className = 'cert-direct-link';
      directLink.setAttribute('aria-label', `Open ${cert.title} file directly`);
      directLink.title = 'Open file in new tab';
      directLink.innerHTML = ICONS.external;

      actions.append(viewBtn, directLink);
      card.append(previewBtn, head, title, issuer, desc, actions);
      grid.appendChild(card);
    });
  }

  /* ========================
     Filter Bars
     ======================== */
  function setupFilterBar(barId, itemSelector) {
    const bar = document.getElementById(barId);
    if (!bar) return;

    bar.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-btn');
      if (!btn) return;

      const filter = btn.dataset.filter;
      bar.querySelectorAll('.filter-btn').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      document.querySelectorAll(itemSelector).forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
        if (match) item.classList.add('is-visible');
      });
    });
  }

  /* ========================
     Focus Role Rotator
     ======================== */
  function setupFocusRotator() {
    const el = document.getElementById('focus-rotator-text');
    if (!el || !data.focusRoles.length) return;

    let idx = 0;
    el.textContent = data.focusRoles[0];
    if (prefersReducedMotion) return;

    setInterval(() => {
      el.classList.add('is-switching');
      setTimeout(() => {
        idx = (idx + 1) % data.focusRoles.length;
        el.textContent = data.focusRoles[idx];
        el.classList.remove('is-switching');
      }, 220);
    }, 3000);
  }

  /* ========================
     Scroll Reveal & Active Nav
     ======================== */
  function setupScrollReveal() {
    const revealItems = document.querySelectorAll('.reveal');
    if (!revealItems.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  function setupActiveNav() {
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href');
        return id && id.startsWith('#') ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === activeId);
          });
        });
      },
      { rootMargin: '-32% 0px -56% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ========================
     Mobile Drawer
     ======================== */
  const drawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');
  const menuOpenBtn = document.getElementById('mobile-menu-btn');
  const menuCloseBtn = document.getElementById('drawer-close-btn');

  function openDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    menuOpenBtn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
    menuCloseBtn?.focus();
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    menuOpenBtn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }

  function setupMobileDrawer() {
    menuOpenBtn?.addEventListener('click', openDrawer);
    menuCloseBtn?.addEventListener('click', closeDrawer);
    drawerBackdrop?.addEventListener('click', closeDrawer);
    drawer?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ========================
     Certificate Viewer Modal
     ======================== */
  const modalBackdrop = document.getElementById('cert-modal-backdrop');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalMeta = document.getElementById('cert-modal-meta');
  const modalDesc = document.getElementById('cert-modal-desc');
  const modalStage = document.getElementById('cert-viewer-stage');
  const modalOpenAsset = document.getElementById('cert-modal-open-asset');
  const modalCloseBtn = document.getElementById('cert-modal-close');
  const modalPrevBtn = document.getElementById('cert-prev-btn');
  const modalNextBtn = document.getElementById('cert-next-btn');

  let activeCertIndex = 0;
  let lastTriggerEl = null;

  function renderMissingAssetFallback(cert) {
    if (!modalStage) return;
    modalStage.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'cert-viewer-fallback';
    box.innerHTML = `<p style="color:#f8fafc;font-weight:600;">Preview unavailable</p><p style="margin-top:8px;">Open the certificate directly using the button below.</p>`;
    modalStage.appendChild(box);
  }

  function loadCertificateStage(cert) {
    if (!modalStage) return;
    modalStage.innerHTML = '';

    if (cert.fileType === 'image') {
      const img = document.createElement('img');
      img.className = 'cert-viewer-img';
      img.src = cert.asset;
      img.alt = `${cert.title} — ${cert.issuer}`;
      img.addEventListener('error', () => renderMissingAssetFallback(cert));
      modalStage.appendChild(img);
      return;
    }

    const frame = document.createElement('iframe');
    frame.className = 'cert-viewer-pdf';
    frame.src = `${cert.asset}#view=FitH`;
    frame.title = `${cert.title} PDF Preview`;
    modalStage.appendChild(frame);
  }

  function updateModalContent(index) {
    const cert = data.certificates[index];
    if (!cert) return;

    activeCertIndex = index;
    if (modalTitle) modalTitle.textContent = cert.title;
    if (modalMeta) modalMeta.textContent = `${cert.issuer} • ${cert.dateLabel}`;
    if (modalDesc) modalDesc.textContent = cert.description;
    if (modalOpenAsset) modalOpenAsset.href = cert.asset;
    loadCertificateStage(cert);
  }

  function openCertificateModal(index, triggerEl) {
    if (!modalBackdrop) return;
    lastTriggerEl = triggerEl || document.activeElement;
    updateModalContent(index);

    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalCloseBtn?.focus();
  }

  function closeCertificateModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains('open')) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (modalStage) modalStage.innerHTML = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function setupCertificateModal() {
    modalCloseBtn?.addEventListener('click', closeCertificateModal);
    modalBackdrop?.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeCertificateModal();
    });
    modalPrevBtn?.addEventListener('click', () => {
      updateModalContent((activeCertIndex - 1 + data.certificates.length) % data.certificates.length);
    });
    modalNextBtn?.addEventListener('click', () => {
      updateModalContent((activeCertIndex + 1) % data.certificates.length);
    });
  }

  /* ========================
     Command Palette (Ctrl+K)
     ======================== */
  const cmdBackdrop = document.getElementById('cmd-backdrop');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const cmdTrigger = document.getElementById('cmd-trigger-btn');

  const CMD_ITEMS = [
    { label: 'Jump to About & Overview', tag: 'Section', action: () => navigateTo('#about') },
    { label: 'Jump to Education', tag: 'Section', action: () => navigateTo('#education') },
    { label: 'Jump to Technical Skills', tag: 'Section', action: () => navigateTo('#skills') },
    { label: 'Jump to Projects & Achievements', tag: 'Section', action: () => navigateTo('#projects') },
    { label: 'Jump to Certificates', tag: 'Section', action: () => navigateTo('#certificates') },
    { label: 'Jump to My Resume', tag: 'Section', action: () => navigateTo('#resume') },
    { label: 'Jump to Contact', tag: 'Section', action: () => navigateTo('#contact') },
    { label: 'Open Resume PDF in New Tab', tag: 'PDF', action: () => window.open(data.profile.resumePdf, '_blank', 'noopener') },
    { label: 'Open GitHub Profile', tag: 'External', action: () => window.open(data.profile.github, '_blank', 'noopener') },
    { label: 'Open LinkedIn Profile', tag: 'External', action: () => window.open(data.profile.linkedin, '_blank', 'noopener') },
    { label: 'Copy Email Address', tag: 'Action', action: () => copyText(data.profile.email, 'Email copied to clipboard') }
  ];

  function navigateTo(hash) {
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  function openCommandPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add('open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (cmdInput) {
      cmdInput.value = '';
      renderCmdResults('');
      cmdInput.focus();
    }
  }

  function closeCommandPalette() {
    if (!cmdBackdrop || !cmdBackdrop.classList.contains('open')) return;
    cmdBackdrop.classList.remove('open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function renderCmdResults(query) {
    if (!cmdResults) return;
    const q = query.trim().toLowerCase();
    const list = CMD_ITEMS.filter((item) => item.label.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q));
    cmdResults.innerHTML = '';

    list.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item${idx === 0 ? ' active' : ''}`;
      const label = document.createElement('span');
      label.textContent = item.label;
      const tag = document.createElement('span');
      tag.className = 'cmd-item-tag';
      tag.textContent = item.tag;
      btn.append(label, tag);
      btn.addEventListener('click', () => {
        closeCommandPalette();
        item.action();
      });
      cmdResults.appendChild(btn);
    });
  }

  function setupCommandPalette() {
    cmdTrigger?.addEventListener('click', openCommandPalette);
    cmdBackdrop?.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeCommandPalette();
    });
    cmdInput?.addEventListener('input', (e) => renderCmdResults(e.target.value));
    cmdInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = cmdResults?.querySelector('.cmd-item');
        if (first) first.click();
      }
    });
  }

  /* ========================
     Global Keyboard Shortcuts
     ======================== */
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop?.classList.contains('open')) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
      return;
    }

    const modalOpen = modalBackdrop?.classList.contains('open');
    const drawerOpen = drawer?.classList.contains('open');
    const cmdOpen = cmdBackdrop?.classList.contains('open');

    if (e.key === 'Escape') {
      if (cmdOpen) closeCommandPalette();
      if (modalOpen) closeCertificateModal();
      if (drawerOpen) closeDrawer();
    } else if (modalOpen && e.key === 'ArrowLeft') {
      updateModalContent((activeCertIndex - 1 + data.certificates.length) % data.certificates.length);
    } else if (modalOpen && e.key === 'ArrowRight') {
      updateModalContent((activeCertIndex + 1) % data.certificates.length);
    }
  });

  /* ========================
     Clipboard & Contact Form
     ======================== */
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showToast(successMsg);
    } catch {
      showToast(text);
    }
  }

  function setupContactActions() {
    document.getElementById('copy-email-btn')?.addEventListener('click', () => {
      copyText(data.profile.email, 'Email copied to clipboard');
    });

    document.getElementById('copy-phone-btn')?.addEventListener('click', () => {
      copyText(data.profile.phone, 'Phone number copied to clipboard');
    });

    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#sender-name')?.value.trim();
      const senderEmail = form.querySelector('#sender-email')?.value.trim();
      const message = form.querySelector('#sender-message')?.value.trim();

      if (!name || !senderEmail || !message) {
        if (feedback) {
          feedback.style.color = '#f59e0b';
          feedback.textContent = 'Please fill in your name, email, and message.';
        }
        return;
      }

      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;

      if (feedback) {
        feedback.style.color = '#10b981';
        feedback.textContent = 'Opening your email client with your message pre-filled.';
      }
      showToast('Mail draft ready!');
      form.reset();
    });
  }

  /* ========================
     Initialize
     ======================== */
  function init() {
    setupScrollProgress();
    setupHeroTerminal();
    setupSpotlightCards();
    renderSkills();
    setupSkillSearch();
    renderAchievements();
    renderProjects();
    renderCertificates();
    setupFilterBar('skills-filter-bar', '#skills-grid .skill-card');
    setupFilterBar('projects-filter-bar', '#projects-grid .project-card');
    setupFocusRotator();
    setupScrollReveal();
    setupActiveNav();
    setupMobileDrawer();
    setupCertificateModal();
    setupCommandPalette();
    setupContactActions();

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
