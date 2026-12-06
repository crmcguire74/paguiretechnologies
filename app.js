/**
 * PaGuire Technologies LLC: Pure Vanilla JavaScript (Zero Frameworks)
 * Handles navigation state, Thrive architecture tabs, real client-side Web Crypto
 * SHA-256 hashing, portfolio platform filtering, lightbox inspection, contact
 * mailto brief drafting, and compositor-only vertical scroll parallax.
 */

const THRIVE_LAYERS = {
  indexeddb: {
    title: 'Local-first browser matter storage',
    mechanism: 'Browser-resident IndexedDB object stores',
    detail:
      'Sensitive financial records, parsed statement tables, and matter timelines remain inside the user device instead of sitting in a multi-tenant cloud database. Counsel and litigants retain direct custody of every case file.',
    standard: 'Client-resident persistence · Zero mandatory cloud warehouse',
  },
  sha256: {
    title: 'Tamper-evident .thrive case files',
    mechanism: 'Web Crypto API SHA-256 digest verification',
    detail:
      'Every exported .thrive case archive is fingerprinted with a SHA-256 cryptographic hash so forensic accountants, opposing counsel, and litigants can verify that statements and timelines have not been altered.',
    standard: 'FIPS 180-4 SHA-256 · Portable .thrive archive format',
  },
  aes256: {
    title: 'Authenticated encryption for backups',
    mechanism: 'AES-256-GCM authenticated cipher',
    detail:
      'Case backups and portable matter transfers are sealed with AES-256-GCM authenticated encryption, binding confidentiality and tamper detection together before any archive is unlocked.',
    standard: 'NIST SP 800-38D · Authenticated 256-bit encryption',
  },
  'ai-parsing': {
    title: 'Forensic extraction and asset tracing',
    mechanism: 'Structured normalization across filings',
    detail:
      'Extracts and reconciles bank statements, credit cards, tax returns, financial affidavits, court orders, Cash App logs, and business ledgers to flag missing months, balance gaps, undisclosed transfers, and income variances.',
    standard: 'Multi-account tie-outs · Discovery & settlement modeling',
  },
};

const LIGHTBOX_CATALOG = {
  'thrive-financial': {
    name: 'Thrive Financial',
    domain: 'Forensic financial discovery',
    platform: 'Web application',
    url: 'https://thrivefinancial.app',
    ctaLabel: 'Open thrivefinancial.app',
    ctaVariant: 'btn-gold',
    imageSrc: '/assets/brand/thrive_financial_screen.webp',
    imageAlt:
      'Thrive Financial forensic financial analysis dashboard displaying transaction variance analysis, linked evidence, and case timeline',
  },
  'modus-ai': {
    name: 'Modus AI',
    domain: 'Spatial AI architectural design',
    platform: 'iOS application',
    url: 'https://apps.apple.com/us/app/modus-ai-interior-design-app/id6757023994',
    ctaLabel: 'Open App Store',
    ctaVariant: 'btn-sapphire',
    imageSrc: '/assets/brand/modus_ai_screen.webp',
    imageAlt:
      'Modus AI interior design application showing before-and-after living room architectural visualization and real paint color controls',
  },
  'thrive-incident-logger': {
    name: 'Thrive Incident Logger',
    domain: 'Encrypted audit timeline',
    platform: 'iOS application',
    url: 'https://apps.apple.com/us/app/incidentlog/id6756827780',
    ctaLabel: 'Open App Store',
    ctaVariant: 'btn-sapphire',
    imageSrc: '/assets/brand/thrive_incident_logger_screen.webp',
    imageAlt:
      'Thrive Incident Logger iOS mobile interface displaying quick incident logging, structured categories, and timestamped evidence history',
  },
  nexora: {
    name: 'Nexora',
    domain: 'Precision vector engineering',
    platform: 'Web workspace',
    url: 'https://nexora.paguire.com',
    ctaLabel: 'Open nexora.paguire.com',
    ctaVariant: 'btn-sapphire',
    imageSrc: '/assets/brand/nexora_screen.webp',
    imageAlt:
      'Nexora visual workspace showing sequence diagrams, system topology networks, and architectural floorplans in a precision vector canvas',
  },
  'tron-engaged': {
    name: 'Tron Engaged',
    domain: 'Interactive 3D spatial arena',
    platform: 'WebXR and Web',
    url: 'https://tronengaged.paguire.com/',
    ctaLabel: 'Open tronengaged.paguire.com',
    ctaVariant: 'btn-sapphire',
    imageSrc: '/assets/brand/tron_engaged_screen.webp',
    imageAlt:
      'Tron Engaged 3D WebXR light-cycle arena rendered with electric cyan and amber luminous trails inside a dark cybernetic stadium',
  },
};

function initHeaderNavigation() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-navigation');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const navTargets = Array.from(document.querySelectorAll('[data-nav-target]'));
  const sectionIds = ['thrive', 'portfolio', 'philosophy', 'contact'];

  let clickLockUntil = 0;

  function setMenuOpen(isOpen) {
    if (!header || !toggleBtn || !drawer) return;
    header.classList.toggle('is-menu-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu',
    );
    drawer.hidden = !isOpen;
    if (iconOpen) iconOpen.hidden = isOpen;
    if (iconClose) iconClose.hidden = !isOpen;
  }

  function setActiveSection(sectionId) {
    navLinks.forEach((link) => {
      const active = link.dataset.navLink === sectionId;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function syncFromHash() {
    const hashId = window.location.hash.replace('#', '');
    if (sectionIds.includes(hashId)) {
      setActiveSection(hashId);
    } else if (hashId === '' || hashId === 'top') {
      setActiveSection('');
    }
  }

  function syncFromScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }

    if (Date.now() < clickLockUntil) return;

    if (y < 220) {
      setActiveSection('');
      return;
    }

    const nearBottom =
      window.innerHeight + y >= document.documentElement.scrollHeight - 48;
    if (nearBottom) {
      setActiveSection('contact');
      return;
    }

    const probeLine = y + 180;
    let current = '';
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= probeLine) {
        current = id;
      }
    }
    setActiveSection(current);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      clickLockUntil = Date.now() + 750;
      setActiveSection(link.dataset.navLink || '');
      setMenuOpen(false);
    });
  });

  navTargets.forEach((target) => {
    target.addEventListener('click', () => {
      clickLockUntil = Date.now() + 750;
      setActiveSection(target.dataset.navTarget || '');
      setMenuOpen(false);
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });
  }

  window.addEventListener('scroll', syncFromScroll, {passive: true});
  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  syncFromHash();
  syncFromScroll();
}

function initThriveTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-thrive-tab]'));
  const panel = document.getElementById('thrive-panel-active');
  const titleEl = document.getElementById('thrive-layer-title');
  const mechanismEl = document.getElementById('thrive-layer-mechanism');
  const detailEl = document.getElementById('thrive-layer-detail');
  const standardEl = document.getElementById('thrive-layer-standard');

  if (!tabs.length || !panel || !titleEl || !mechanismEl || !detailEl || !standardEl) {
    return;
  }

  function activateTab(tab) {
    const key = tab.dataset.thriveTab;
    const layer = THRIVE_LAYERS[key];
    if (!layer) return;

    tabs.forEach((btn) => {
      const selected = btn === tab;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
    });

    panel.setAttribute('aria-labelledby', tab.id);
    titleEl.textContent = layer.title;
    mechanismEl.textContent = layer.mechanism;
    detailEl.textContent = layer.detail;
    standardEl.textContent = layer.standard;
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex]);
      }
    });
  });
}

async function computeSha256Hex(buffer) {
  const digest = await window.crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

function initSha256Workbench() {
  const textInput = document.getElementById('local-hash-input');
  const fileInput = document.getElementById('local-hash-file');
  const errorEl = document.getElementById('hash-error');
  const outputBox = document.getElementById('hash-output-box');
  const outputLabel = document.getElementById('hash-output-label');
  const outputValue = document.getElementById('hash-output-value');

  if (!textInput || !fileInput || !errorEl || !outputBox || !outputLabel || !outputValue) {
    return;
  }

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = !message;
  }

  function showDigest(label, hex) {
    outputLabel.textContent = label;
    outputValue.textContent = hex;
    outputBox.hidden = !hex;
  }

  textInput.addEventListener('input', async () => {
    const value = textInput.value;
    showError('');

    if (!value.trim()) {
      showDigest('', '');
      return;
    }

    if (!window.crypto || !window.crypto.subtle) {
      showError('Browser Web Crypto API is unavailable in this context.');
      return;
    }

    try {
      const encoded = new TextEncoder().encode(value);
      const hex = await computeSha256Hex(encoded.buffer);
      showDigest('Local SHA-256 digest (computed in browser memory)', hex);
    } catch {
      showError('Unable to compute SHA-256 digest in this browser context.');
    }
  });

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    showError('');
    if (!file) return;

    if (!window.crypto || !window.crypto.subtle) {
      showError('Browser Web Crypto API is unavailable in this context.');
      return;
    }

    try {
      textInput.value = '';
      outputLabel.textContent = 'Computing SHA-256 digest locally...';
      outputBox.hidden = false;
      const buffer = await file.arrayBuffer();
      const hex = await computeSha256Hex(buffer);
      showDigest(
        `Local SHA-256 digest for ${file.name} (${file.size.toLocaleString()} bytes)`,
        hex,
      );
    } catch {
      showError('Unable to read and hash the selected local file.');
    }
  });
}

function initPortfolioFilter() {
  const buttons = Array.from(document.querySelectorAll('[data-platform-filter]'));
  const rows = Array.from(document.querySelectorAll('.portfolio-row'));
  if (!buttons.length || !rows.length) return;

  function applyFilter(filterKey) {
    buttons.forEach((btn) => {
      const active = btn.dataset.platformFilter === filterKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    let visibleIndex = 0;
    rows.forEach((row) => {
      const matches = filterKey === 'all' || row.dataset.platform === filterKey;
      row.hidden = !matches;

      if (matches) {
        const imageOnLeft = visibleIndex % 2 === 1;
        const media = row.querySelector('.edge-media');
        const img = row.querySelector('.edge-media-img');
        const copy = row.querySelector('.edge-copy-col');

        if (media) {
          media.classList.toggle('edge-media-left', imageOnLeft);
          media.classList.toggle('edge-media-right', !imageOnLeft);
          media.classList.toggle('lg-edge-fade-from-right', imageOnLeft);
          media.classList.toggle('lg-edge-fade-from-left', !imageOnLeft);
        }

        if (img) {
          img.classList.toggle('edge-media-img-right', imageOnLeft);
          img.classList.toggle('edge-media-img-left', !imageOnLeft);
        }

        if (copy) {
          copy.classList.toggle('edge-copy-right', imageOnLeft);
          copy.classList.toggle('edge-copy-left', !imageOnLeft);
        }

        visibleIndex += 1;
      }
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.platformFilter || 'all');
    });
  });
}

function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const dialog = document.getElementById('lightbox-dialog');
  const closeBtn = document.getElementById('lightbox-close');
  const titleEl = document.getElementById('lightbox-title');
  const metaEl = document.getElementById('lightbox-meta');
  const ctaLink = document.getElementById('lightbox-cta');
  const ctaLabel = document.getElementById('lightbox-cta-label');
  const imgEl = document.getElementById('lightbox-img');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));

  if (!modal || !dialog || !closeBtn || !titleEl || !metaEl || !ctaLink || !ctaLabel || !imgEl) {
    return;
  }

  let lastTrigger = null;

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  function openModal(productId, triggerEl) {
    const item = LIGHTBOX_CATALOG[productId];
    if (!item) return;

    lastTrigger = triggerEl;
    titleEl.textContent = item.name;
    metaEl.textContent = `${item.domain} · ${item.platform}`;
    ctaLink.setAttribute('href', item.url);
    ctaLink.classList.remove('btn-sapphire', 'btn-gold');
    ctaLink.classList.add(item.ctaVariant);
    ctaLabel.textContent = item.ctaLabel;
    imgEl.setAttribute('src', item.imageSrc);
    imgEl.setAttribute('alt', item.imageAlt);

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal(trigger.dataset.lightboxTrigger, trigger);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (!dialog.contains(event.target)) {
      closeModal();
    }
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const topicSelect = document.getElementById('contact-topic');
  const messageInput = document.getElementById('contact-message');
  const errorEl = document.getElementById('contact-error');
  const preparedBox = document.getElementById('contact-prepared');
  const copyBtn = document.getElementById('copy-brief-btn');
  const copyLabel = document.getElementById('copy-brief-label');
  const iconCopy = document.getElementById('icon-copy');
  const iconCheck = document.getElementById('icon-check');

  if (!form || !nameInput || !emailInput || !topicSelect || !messageInput || !errorEl || !preparedBox) {
    return;
  }

  let preparedBrief = '';

  function setCopiedState(copied) {
    if (copyLabel) {
      copyLabel.textContent = copied ? 'Brief copied' : 'Copy inquiry text';
    }
    if (iconCopy) iconCopy.hidden = copied;
    if (iconCheck) iconCheck.hidden = !copied;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    errorEl.textContent = '';
    setCopiedState(false);

    const trimmedName = nameInput.value.trim();
    const trimmedEmail = emailInput.value.trim();
    const trimmedMessage = messageInput.value.trim();
    const topic = topicSelect.value;

    if (!trimmedName) {
      errorEl.textContent = 'Please enter your name.';
      errorEl.hidden = false;
      nameInput.focus();
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      errorEl.textContent = 'Please enter a valid work or personal email address.';
      errorEl.hidden = false;
      emailInput.focus();
      return;
    }

    if (trimmedMessage.length < 10) {
      errorEl.textContent =
        'Please include a brief summary of your inquiry (at least 10 characters).';
      errorEl.hidden = false;
      messageInput.focus();
      return;
    }

    preparedBrief = [
      'To: PaGuire Technologies LLC (https://paguiretechnologies.com)',
      `From: ${trimmedName} <${trimmedEmail}>`,
      `Topic: ${topic}`,
      '',
      trimmedMessage,
    ].join('\n');

    preparedBox.hidden = false;

    const subject = encodeURIComponent(
      `[PaGuire Technologies] ${topic} (${trimmedName})`,
    );
    const body = encodeURIComponent(preparedBrief);
    window.location.href = `mailto:inquiries@paguiretechnologies.com?subject=${subject}&body=${body}`;
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!preparedBrief || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(preparedBrief);
        setCopiedState(true);
      } catch {
        setCopiedState(false);
      }
    });
  }
}

function initScrollParallax() {
  const nodes = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!nodes.length) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.matches) return;

  let rafId = 0;

  function updateParallax() {
    rafId = 0;
    const vh = window.innerHeight || 900;

    for (const node of nodes) {
      const mode = node.dataset.parallax;
      const amplitude = Number(node.dataset.parallaxAmp) || 24;
      const scale = Number(node.dataset.parallaxScale) || 1;

      let offset = 0;
      if (mode === 'hero') {
        const clampedScroll = Math.min(window.scrollY, vh * 1.4);
        offset = (clampedScroll / Math.max(vh, 1)) * amplitude;
      } else {
        const anchor = node.parentElement || node;
        const rect = anchor.getBoundingClientRect();
        const totalSpan = vh * 0.5 + rect.height * 0.5;
        const normalized =
          totalSpan > 0
            ? Math.max(
                -1,
                Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / totalSpan),
              )
            : 0;
        offset = -normalized * amplitude;
      }

      node.style.transform =
        scale !== 1
          ? `translate3d(0, ${offset.toFixed(2)}px, 0) scale(${scale})`
          : `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    }
  }

  function schedule() {
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateParallax);
    }
  }

  updateParallax();
  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', schedule, {passive: true});
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderNavigation();
  initThriveTabs();
  initSha256Workbench();
  initPortfolioFilter();
  initLightbox();
  initContactForm();
  initScrollParallax();
});
