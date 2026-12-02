/**
 * Neurolinx Hero Page Interactive Behaviors
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Elements
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navItems = document.querySelectorAll('.nav-item, .mobile-nav-item');

  // Toggle mobile navigation
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        mobileMenu.classList.remove('open');
        mobileToggle.classList.remove('is-active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileMenu.classList.add('open');
        mobileToggle.classList.add('is-active');
        mobileToggle.setAttribute('aria-expanded', 'true');
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
        mobileToggle.classList.remove('is-active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active navigation link highlighting across separate pages and Company (#footer)
  const getPageTopicKey = () => {
    const path = (window.location.pathname || '').toLowerCase();
    if (path.endsWith('/what-we-build') || path.endsWith('/what-we-build.html')) return 'what we build';
    if (path.endsWith('/build-with-us') || path.endsWith('/build-with-us.html')) return 'build with us';
    if (path.endsWith('/our-work') || path.endsWith('/our-work.html')) return 'our work';
    if (path.endsWith('/whats-next') || path.endsWith('/whats-next.html')) return 'what next';
    return 'home';
  };

  const pageTopicKey = getPageTopicKey();
  let navLockUntil = 0;

  const setActiveNavTopic = (topicKey) => {
    navItems.forEach((el) => {
      const isMatch = el.textContent.trim().toLowerCase() === topicKey;
      el.classList.toggle('active', isMatch);
      if (isMatch) {
        el.setAttribute('aria-current', topicKey === pageTopicKey ? 'page' : 'location');
      } else {
        el.removeAttribute('aria-current');
      }
    });
  };

  const syncNavFromScroll = () => {
    if (Date.now() < navLockUntil) return;
    const footerEl = document.getElementById('footer');
    if (footerEl) {
      const rect = footerEl.getBoundingClientRect();
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (rect.top <= window.innerHeight * 0.45 || atBottom) {
        setActiveNavTopic('company');
        return;
      }
    }
    setActiveNavTopic(pageTopicKey);
  };

  setActiveNavTopic(window.location.hash === '#footer' ? 'company' : pageTopicKey);

  let scrollSyncTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollSyncTicking) return;
    scrollSyncTicking = true;
    requestAnimationFrame(() => {
      scrollSyncTicking = false;
      syncNavFromScroll();
    });
  }, { passive: true });

  window.addEventListener('hashchange', () => {
    setActiveNavTopic(window.location.hash === '#footer' ? 'company' : pageTopicKey);
  });

  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      const text = item.textContent.trim().toLowerCase();
      navLockUntil = Date.now() + 900;
      setActiveNavTopic(text);

      // Close mobile menu if open
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        mobileToggle.classList.remove('is-active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // ==========================================================================
  // Shared SVG, Media Placeholder, Badge & Content Sync Helpers
  // ==========================================================================
  const STATUS_VARIANT_MAP = {
    'Available Product': 'wwb-status-badge--available',
    'Completed Custom Project': 'wwb-status-badge--project',
    'Engineering Capability': 'wwb-status-badge--capability',
    Planned: 'wn-status-badge--planned',
    'In Development': 'wn-status-badge--development',
    Pilot: 'wn-status-badge--pilot',
    Launched: 'wn-status-badge--launched',
  };

  const createSvgEl = (tag, attrs = {}) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([key, val]) => el.setAttribute(key, val));
    return el;
  };

  const createArrowSvg = (size = 16) => {
    const arrow = createSvgEl('svg', {
      width: String(size),
      height: String(size),
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2.2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
    });
    arrow.appendChild(createSvgEl('line', { x1: '5', y1: '12', x2: '19', y2: '12' }));
    arrow.appendChild(createSvgEl('polyline', { points: '12 5 19 12 12 19' }));
    return arrow;
  };

  const createPlaceholderIcon = (kind) => {
    const svg = createSvgEl('svg', {
      class: 'wwb-placeholder-icon',
      width: '32',
      height: '32',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.6',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
    });

    if (kind === 'application') {
      svg.appendChild(createSvgEl('rect', { x: '2', y: '3', width: '20', height: '14', rx: '2' }));
      svg.appendChild(createSvgEl('line', { x1: '8', y1: '21', x2: '16', y2: '21' }));
      svg.appendChild(createSvgEl('line', { x1: '12', y1: '17', x2: '12', y2: '21' }));
    } else {
      svg.appendChild(createSvgEl('rect', { x: '3', y: '3', width: '18', height: '18', rx: '2' }));
      svg.appendChild(createSvgEl('circle', { cx: '8.5', cy: '8.5', r: '1.5' }));
      svg.appendChild(createSvgEl('polyline', { points: '21 15 16 10 5 21' }));
    }
    return svg;
  };

  const mountPlaceholder = (frame, image, fallbackKind) => {
    frame.classList.remove('has-image');
    frame.replaceChildren();
    const wrap = document.createElement('div');
    wrap.className = 'wwb-media-placeholder';
    wrap.appendChild(createPlaceholderIcon(fallbackKind));

    const caption = document.createElement('span');
    caption.className = 'wwb-placeholder-label';
    caption.textContent = (image && image.placeholderLabel) || 'Product image to be added';
    wrap.appendChild(caption);

    frame.appendChild(wrap);
  };

  const createMediaFrame = (image, fallbackAlt, fallbackKind, frameClass = 'wwb-card-media') => {
    const frame = document.createElement('div');
    frame.className = frameClass;
    const src = image && typeof image.src === 'string' ? image.src.trim() : '';

    if (!src) {
      mountPlaceholder(frame, image, fallbackKind);
      return frame;
    }

    frame.classList.add('has-image');
    const img = document.createElement('img');
    img.className = 'wwb-card-img';
    img.src = src;
    img.alt = (image && image.alt) || fallbackAlt;
    img.loading = 'lazy';
    img.addEventListener('error', () => mountPlaceholder(frame, image, fallbackKind));
    frame.appendChild(img);
    return frame;
  };

  const createStatusBadge = (statusText, allowedList = null) => {
    const normalized = typeof statusText === 'string' ? statusText.trim() : '';
    if (!normalized) return null;
    if (Array.isArray(allowedList) && !allowedList.includes(normalized)) return null;
    const variant = STATUS_VARIANT_MAP[normalized];
    if (!variant) return null;

    const row = document.createElement('div');
    row.className = 'wwb-status-row';

    const badge = document.createElement('span');
    badge.className = `wwb-status-badge ${variant}`;

    const dot = document.createElement('span');
    dot.className = 'wwb-status-dot';
    dot.setAttribute('aria-hidden', 'true');

    badge.appendChild(dot);
    badge.appendChild(document.createTextNode(normalized));
    row.appendChild(badge);
    return row;
  };

  const syncSplitHeading = (el, prefix, highlight) => {
    if (!el || (!prefix && !highlight)) return;
    el.textContent = '';
    if (prefix) el.appendChild(document.createTextNode(prefix));
    if (highlight) {
      const span = document.createElement('span');
      span.className = 'highlight-red';
      span.textContent = highlight;
      el.appendChild(span);
    }
  };

  const syncParagraphs = (container, paragraphs) => {
    if (!container || !Array.isArray(paragraphs) || paragraphs.length === 0) return;
    container.replaceChildren(
      ...paragraphs.map((text) => {
        const p = document.createElement('p');
        p.className = 'subpage-lead';
        p.textContent = text;
        return p;
      })
    );
  };

  const syncCtaLink = (anchorEl, ctaData) => {
    if (!anchorEl || !ctaData) return;
    const href = typeof ctaData.href === 'string' ? ctaData.href.trim() : '';
    if (!href) {
      anchorEl.hidden = true;
      return;
    }
    anchorEl.hidden = false;
    anchorEl.href = href;
    const primary = anchorEl.querySelector('[data-cta-primary]');
    const secondary = anchorEl.querySelector('[data-cta-secondary]');
    if (primary && ctaData.label) primary.textContent = ctaData.label;
    if (secondary && ctaData.label) secondary.textContent = ctaData.label;
  };

  // ==========================================================================
  // What We Build Catalog Renderer (Routes Enquiries to Build With Us)
  // ==========================================================================
  const catalogRoot = document.getElementById('wwbCategoriesRoot');
  const data = window.WHAT_WE_BUILD_DATA;

  if (catalogRoot && data) {
    const createActionLink = (item, prefillTopic) => {
      const hasDetailUrl = Boolean(item.actionHref && item.actionHref.trim());
      const label = hasDetailUrl
        ? (item.actionLabel || 'View Details')
        : (item.actionLabel || 'Discuss Your Requirement');

      const link = document.createElement('a');
      link.className = 'wwb-card-action';
      link.textContent = label;

      if (hasDetailUrl) {
        link.href = item.actionHref.trim();
      } else {
        link.href = `/build-with-us?topic=${encodeURIComponent(prefillTopic)}#enquiry`;
        link.dataset.enquiryTopic = prefillTopic;
      }

      link.appendChild(createArrowSvg(16));
      return link;
    };

    const createItemCard = (item, category) => {
      const card = document.createElement('article');
      card.className = 'wwb-item-card';
      if (item.id) card.id = item.id;

      card.appendChild(createMediaFrame(item.image, item.name, category.placeholderKind));

      const body = document.createElement('div');
      body.className = 'wwb-card-body';

      const statusBadge = createStatusBadge(item.status);
      if (statusBadge) body.appendChild(statusBadge);

      const title = document.createElement('h3');
      title.className = 'wwb-card-title';
      title.textContent = item.name;
      body.appendChild(title);

      const desc = document.createElement('p');
      desc.className = 'wwb-card-desc';
      desc.textContent = item.description;
      body.appendChild(desc);

      const footer = document.createElement('div');
      footer.className = 'wwb-card-footer';
      const topicValue = `${category.title} — ${item.name}`;
      footer.appendChild(createActionLink(item, topicValue));
      body.appendChild(footer);

      card.appendChild(body);
      return card;
    };

    const createCategoryFeatureBanner = (category) => {
      const feature = category.categoryFeature;
      const banner = document.createElement('div');
      banner.className = 'wwb-feature-banner';

      banner.appendChild(createMediaFrame(feature.image, feature.name || category.title, category.placeholderKind));

      const content = document.createElement('div');
      content.className = 'wwb-feature-content';

      const statusBadge = createStatusBadge(feature.status);
      if (statusBadge) content.appendChild(statusBadge);

      const title = document.createElement('h3');
      title.className = 'wwb-card-title';
      title.textContent = feature.name || category.title;
      content.appendChild(title);

      const desc = document.createElement('p');
      desc.className = 'wwb-card-desc';
      desc.textContent = feature.description;
      content.appendChild(desc);

      const actionWrap = document.createElement('div');
      actionWrap.className = 'wwb-card-footer';
      actionWrap.style.width = '100%';
      actionWrap.appendChild(createActionLink(feature, category.title));
      content.appendChild(actionWrap);

      banner.appendChild(content);
      return banner;
    };

    // Populate Intro + Category Quick Nav + 6 Category Sections
    const introHeadingEl = document.getElementById('wwbPageTitle');
    const introDescEl = document.getElementById('wwbPageDesc');
    const categoryNavEl = document.getElementById('wwbCategoryNav');

    if (data.intro) {
      if (introHeadingEl) {
        introHeadingEl.textContent = '';
        introHeadingEl.appendChild(document.createTextNode(data.intro.headingPrefix || ''));
        const redSpan = document.createElement('span');
        redSpan.className = 'highlight-red';
        redSpan.textContent = data.intro.headingHighlight || '';
        introHeadingEl.appendChild(redSpan);
      }
      if (introDescEl) introDescEl.textContent = data.intro.description;
    }

    data.categories.forEach((category) => {
      if (categoryNavEl) {
        const pill = document.createElement('a');
        pill.href = `#${category.id}`;
        pill.className = 'wwb-cat-pill';
        pill.textContent = category.title;
        categoryNavEl.appendChild(pill);
      }

      const section = document.createElement('section');
      section.className = 'wwb-category-section';
      section.id = category.id;
      section.setAttribute('aria-labelledby', `${category.id}-heading`);

      const header = document.createElement('div');
      header.className = 'wwb-category-header';

      const h2 = document.createElement('h2');
      h2.className = 'wwb-category-heading';
      h2.id = `${category.id}-heading`;
      h2.textContent = category.title;
      header.appendChild(h2);

      const introP = document.createElement('p');
      introP.className = 'wwb-category-intro';
      introP.textContent = category.description;
      header.appendChild(introP);

      section.appendChild(header);

      if (category.categoryFeature) {
        section.appendChild(createCategoryFeatureBanner(category));
      }

      if (Array.isArray(category.items) && category.items.length > 0) {
        const grid = document.createElement('div');
        grid.className = 'wwb-cards-grid';
        category.items.forEach((item) => grid.appendChild(createItemCard(item, category)));
        section.appendChild(grid);
      }

      catalogRoot.appendChild(section);
    });
  }

  // ==========================================================================
  // Dedicated Top-Nav Pages: Build With Us, Our Work, What's Next
  // ==========================================================================
  const sectionsData = window.NEUROLINX_SECTIONS_DATA;

  const createServiceLineIcon = (iconKind) => {
    const svg = createSvgEl('svg', {
      class: 'bwu-service-icon',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.75',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
    });

    if (iconKind === 'embedded') {
      svg.appendChild(createSvgEl('rect', { x: '6', y: '6', width: '12', height: '12', rx: '2' }));
      svg.appendChild(createSvgEl('rect', { x: '9.5', y: '9.5', width: '5', height: '5', rx: '0.7' }));
      svg.appendChild(createSvgEl('path', { d: 'M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4' }));
    } else if (iconKind === 'connectivity') {
      svg.appendChild(createSvgEl('circle', { cx: '5', cy: '6', r: '2.2' }));
      svg.appendChild(createSvgEl('circle', { cx: '19', cy: '6', r: '2.2' }));
      svg.appendChild(createSvgEl('circle', { cx: '5', cy: '18', r: '2.2' }));
      svg.appendChild(createSvgEl('circle', { cx: '19', cy: '18', r: '2.2' }));
      svg.appendChild(createSvgEl('circle', { cx: '12', cy: '12', r: '2.5' }));
      svg.appendChild(createSvgEl('path', { d: 'M6.8 7.5l3.5 2.8M17.2 7.5l-3.5 2.8M6.8 16.5l3.5-2.8M17.2 16.5l-3.5-2.8' }));
    } else if (iconKind === 'dashboards') {
      svg.appendChild(createSvgEl('rect', { x: '3', y: '4', width: '18', height: '16', rx: '2.2' }));
      svg.appendChild(createSvgEl('line', { x1: '3', y1: '9', x2: '21', y2: '9' }));
      svg.appendChild(createSvgEl('path', { d: 'M8 16v-3M12 16v-5M16 16v-2' }));
    } else {
      svg.appendChild(createSvgEl('rect', { x: '3', y: '4', width: '13', height: '12', rx: '1.8' }));
      svg.appendChild(createSvgEl('rect', { x: '15', y: '8', width: '6', height: '12', rx: '1.5' }));
      svg.appendChild(createSvgEl('path', { d: 'M7 20h4M17.5 17.5h1' }));
    }
    return svg;
  };

  const createInitiativeDiagram = (kind) => {
    const svg = createSvgEl('svg', {
      class: 'wn-abstract-svg',
      viewBox: '0 0 280 116',
      fill: 'none',
      'aria-hidden': 'true',
    });

    if (kind === 'ai') {
      // Restrained neural signal graph
      const paths = [
        'M38 30 L108 58 L178 30 L242 58',
        'M38 86 L108 58 L178 86 L242 58',
        'M38 58 L108 58 M108 58 L178 30 M108 58 L178 86',
      ];
      paths.forEach((d) => {
        svg.appendChild(createSvgEl('path', { d, stroke: 'rgba(17,17,20,0.22)', 'stroke-width': '1.4' }));
      });
      [
        [38, 30], [38, 58], [38, 86],
        [178, 30], [178, 86],
      ].forEach(([cx, cy]) => {
        svg.appendChild(createSvgEl('circle', { cx, cy, r: '4.5', fill: '#ffffff', stroke: 'rgba(17,17,20,0.45)', 'stroke-width': '1.5' }));
      });
      [[108, 58], [242, 58]].forEach(([cx, cy]) => {
        svg.appendChild(createSvgEl('circle', { cx, cy, r: '6', fill: '#fdf3f0', stroke: '#c8370b', 'stroke-width': '1.7' }));
      });
    } else if (kind === 'robotics') {
      // Abstract kinematic axis & feedback loop line diagram
      svg.appendChild(createSvgEl('line', { x1: '36', y1: '96', x2: '154', y2: '96', stroke: 'rgba(17,17,20,0.25)', 'stroke-width': '1.5' }));
      svg.appendChild(createSvgEl('path', { d: 'M68 96 L92 50 L152 34 L182 54', stroke: 'rgba(17,17,20,0.68)', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      svg.appendChild(createSvgEl('path', { d: 'M176 46 L192 52 M176 62 L192 56', stroke: '#c8370b', 'stroke-width': '1.7', 'stroke-linecap': 'round' }));
      svg.appendChild(createSvgEl('circle', { cx: '68', cy: '96', r: '5', fill: '#ffffff', stroke: 'rgba(17,17,20,0.55)', 'stroke-width': '1.6' }));
      svg.appendChild(createSvgEl('circle', { cx: '92', cy: '50', r: '5.5', fill: '#fdf3f0', stroke: '#c8370b', 'stroke-width': '1.7' }));
      svg.appendChild(createSvgEl('circle', { cx: '152', cy: '34', r: '4.5', fill: '#ffffff', stroke: 'rgba(17,17,20,0.55)', 'stroke-width': '1.6' }));
      svg.appendChild(createSvgEl('path', { d: 'M208 26 H244 V90 H208', stroke: 'rgba(200,55,11,0.38)', 'stroke-width': '1.4', 'stroke-dasharray': '4 3' }));
      svg.appendChild(createSvgEl('rect', { x: '202', y: '48', width: '48', height: '20', rx: '4', fill: '#ffffff', stroke: 'rgba(17,17,20,0.28)', 'stroke-width': '1.3' }));
    } else {
      // Chip-design logic architecture diagram (die routing blocks, clearly chip design only)
      svg.appendChild(createSvgEl('rect', { x: '92', y: '20', width: '96', height: '76', rx: '6', fill: '#ffffff', stroke: 'rgba(17,17,20,0.58)', 'stroke-width': '1.6' }));
      svg.appendChild(createSvgEl('rect', { x: '106', y: '34', width: '32', height: '22', rx: '2', fill: '#fdf3f0', stroke: '#c8370b', 'stroke-width': '1.4' }));
      svg.appendChild(createSvgEl('rect', { x: '144', y: '34', width: '30', height: '22', rx: '2', fill: '#f5f5f7', stroke: 'rgba(17,17,20,0.28)', 'stroke-width': '1.3' }));
      svg.appendChild(createSvgEl('rect', { x: '106', y: '62', width: '68', height: '20', rx: '2', fill: '#f5f5f7', stroke: 'rgba(17,17,20,0.28)', 'stroke-width': '1.3' }));
      [34, 48, 62, 76].forEach((y) => {
        svg.appendChild(createSvgEl('line', { x1: '72', y1: String(y), x2: '92', y2: String(y), stroke: 'rgba(17,17,20,0.35)', 'stroke-width': '1.4' }));
        svg.appendChild(createSvgEl('line', { x1: '188', y1: String(y), x2: '208', y2: String(y), stroke: 'rgba(17,17,20,0.35)', 'stroke-width': '1.4' }));
      });
    }
    return svg;
  };

  if (sectionsData) {
    // 1. Build With Us page renderer
    const bwuRoot = document.getElementById('bwuServicesRoot');
    if (bwuRoot && sectionsData.buildWithUs) {
      const bwu = sectionsData.buildWithUs;
      syncSplitHeading(document.getElementById('bwuHeading'), bwu.headingPrefix, bwu.headingHighlight);
      syncParagraphs(document.getElementById('bwuIntroGroup'), bwu.paragraphs);
      syncCtaLink(document.getElementById('bwuPrimaryCta'), bwu.cta);

      const cards = (bwu.services || []).map((service) => {
        const hasHref = Boolean(service.href && service.href.trim());
        const card = document.createElement(hasHref ? 'a' : 'article');
        card.className = hasHref ? 'bwu-service-card bwu-service-card--link' : 'bwu-service-card';
        if (hasHref) card.href = service.href.trim();
        if (service.id) card.id = service.id;

        const iconWrap = document.createElement('span');
        iconWrap.className = 'bwu-service-icon-wrap';
        iconWrap.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(createServiceLineIcon(service.icon));
        card.appendChild(iconWrap);

        const title = document.createElement('h2');
        title.className = 'bwu-card-title';
        title.textContent = service.title;
        card.appendChild(title);

        const desc = document.createElement('p');
        desc.className = 'bwu-card-desc';
        desc.textContent = service.description;
        card.appendChild(desc);

        return card;
      });
      bwuRoot.replaceChildren(...cards);
    }

    // 2. Our Work page renderer
    const owRoot = document.getElementById('ourWorkProjectsRoot');
    if (owRoot && sectionsData.ourWork) {
      const ow = sectionsData.ourWork;
      syncSplitHeading(document.getElementById('owHeading'), ow.headingPrefix, ow.headingHighlight);
      const owDescEl = document.getElementById('owDescription');
      if (owDescEl && ow.description) owDescEl.textContent = ow.description;
      syncCtaLink(document.getElementById('owPrimaryCta'), ow.cta);

      const projectCards = (ow.projects || []).map((project) => {
        const card = document.createElement('article');
        card.className = 'ow-project-card';
        if (project.id) card.id = project.id;

        card.appendChild(
          createMediaFrame(
            project.image,
            project.title,
            project.placeholderKind || 'project',
            'wwb-card-media ow-project-media'
          )
        );

        const body = document.createElement('div');
        body.className = 'ow-project-body';

        const title = document.createElement('h2');
        title.className = 'ow-project-title';
        title.textContent = project.title;
        body.appendChild(title);

        const desc = document.createElement('p');
        desc.className = 'ow-project-desc';
        desc.textContent = project.description;
        body.appendChild(desc);

        const detailHref = typeof project.detailHref === 'string' ? project.detailHref.trim() : '';
        if (detailHref) {
          const footer = document.createElement('div');
          footer.className = 'wwb-card-footer ow-project-footer';
          const link = document.createElement('a');
          link.className = 'wwb-card-action';
          link.href = detailHref;
          link.textContent = project.detailLabel || 'View Project';
          link.appendChild(createArrowSvg(16));
          footer.appendChild(link);
          body.appendChild(footer);
        }

        card.appendChild(body);
        return card;
      });
      owRoot.replaceChildren(...projectCards);
    }

    // 3. What's Next page renderer
    const wnRoot = document.getElementById('whatsNextInitiativesRoot');
    if (wnRoot && sectionsData.whatsNext) {
      const wn = sectionsData.whatsNext;
      syncSplitHeading(document.getElementById('wnHeading'), wn.headingPrefix, wn.headingHighlight);
      syncParagraphs(document.getElementById('wnIntroGroup'), wn.paragraphs);
      syncCtaLink(document.getElementById('wnPrimaryCta'), wn.cta);

      const allowedStatuses = Array.isArray(wn.allowedStatuses)
        ? wn.allowedStatuses
        : ['Planned', 'In Development', 'Pilot', 'Launched'];

      const initiativeCards = (wn.initiatives || []).map((item) => {
        const card = document.createElement('article');
        card.className = 'wn-initiative-card';
        if (item.id) card.id = item.id;

        const visual = document.createElement('div');
        visual.className = 'wn-illustration-box';
        visual.setAttribute('aria-hidden', 'true');
        visual.appendChild(createInitiativeDiagram(item.illustration));
        card.appendChild(visual);

        const body = document.createElement('div');
        body.className = 'wn-card-body';

        const statusBadge = createStatusBadge(item.status, allowedStatuses);
        if (statusBadge) body.appendChild(statusBadge);

        const title = document.createElement('h2');
        title.className = 'wn-card-title';
        title.textContent = item.title;
        body.appendChild(title);

        const desc = document.createElement('p');
        desc.className = 'wn-card-desc';
        desc.textContent = item.description;
        body.appendChild(desc);

        card.appendChild(body);
        return card;
      });
      wnRoot.replaceChildren(...initiativeCards);
    }
  }

  // ==========================================================================
  // Standalone Prefilled Enquiry Section Controller (Hosted on Build With Us)
  // ==========================================================================
  const enquirySection = document.getElementById('enquiry');
  const enquiryForm = document.getElementById('wwbEnquiryForm');
  const topicSelect = document.getElementById('wwbEnquiryTopic');

  if (enquirySection && enquiryForm) {
    const statusEl = document.getElementById('wwbEnquiryStatus');
    const copyBtn = document.getElementById('wwbCopyEnquiryBtn');
    const notesInputEl = document.getElementById('wwbEnquiryNotes');
    const targetEmail = (data && data.enquiry && data.enquiry.targetEmail) || 'support@neurolinx.in';

    if (topicSelect) {
      const defaultOpt = document.createElement('option');
      defaultOpt.value = 'General Requirement';
      defaultOpt.textContent = 'General Requirement';
      topicSelect.appendChild(defaultOpt);

      if (sectionsData && sectionsData.buildWithUs) {
        const bwuGroup = document.createElement('optgroup');
        bwuGroup.label = 'Build With Us';

        const customOpt = document.createElement('option');
        customOpt.value = 'Build With Us — Custom Engineering Project';
        customOpt.textContent = 'Custom Engineering Project';
        bwuGroup.appendChild(customOpt);

        (sectionsData.buildWithUs.services || []).forEach((service) => {
          const svcOpt = document.createElement('option');
          svcOpt.value = `Build With Us — ${service.title}`;
          svcOpt.textContent = service.title;
          bwuGroup.appendChild(svcOpt);
        });
        topicSelect.appendChild(bwuGroup);
      }

      if (data && Array.isArray(data.categories)) {
        data.categories.forEach((category) => {
          const group = document.createElement('optgroup');
          group.label = category.title;

          const catOpt = document.createElement('option');
          catOpt.value = category.title;
          catOpt.textContent = `${category.title} (Category Enquiry)`;
          group.appendChild(catOpt);

          (category.items || []).forEach((item) => {
            const itemOpt = document.createElement('option');
            itemOpt.value = `${category.title} — ${item.name}`;
            itemOpt.textContent = item.name;
            group.appendChild(itemOpt);
          });
          topicSelect.appendChild(group);
        });
      }
    }

    const prefillEnquiry = (topicValue, focusField = true) => {
      if (!topicSelect || !topicValue) return;

      const matched = Array.from(topicSelect.options).some(opt => opt.value === topicValue);
      if (!matched) {
        const extra = document.createElement('option');
        extra.value = topicValue;
        extra.textContent = topicValue;
        topicSelect.appendChild(extra);
      }
      topicSelect.value = topicValue;

      if (notesInputEl && (!notesInputEl.value.trim() || notesInputEl.dataset.autoPrefilled === 'true')) {
        notesInputEl.value = `We would like to discuss requirements regarding ${topicValue}.`;
        notesInputEl.dataset.autoPrefilled = 'true';
      }
      if (statusEl) {
        statusEl.textContent = `Enquiry prefilled for: ${topicValue}`;
      }
      if (focusField) {
        setTimeout(() => topicSelect.focus({ preventScroll: true }), 150);
      }
    };

    if (notesInputEl) {
      notesInputEl.addEventListener('input', () => {
        delete notesInputEl.dataset.autoPrefilled;
      });
    }

    const initialTopic = new URLSearchParams(window.location.search).get('topic');
    if (initialTopic) {
      prefillEnquiry(initialTopic, false);
    }

    const bwuPrimaryCta = document.getElementById('bwuPrimaryCta');
    if (bwuPrimaryCta) {
      bwuPrimaryCta.addEventListener('click', (event) => {
        const hrefTopic = (() => {
          try {
            return new URL(bwuPrimaryCta.href, window.location.href).searchParams.get('topic');
          } catch {
            return null;
          }
        })();
        const chosenTopic = hrefTopic || 'Build With Us — Custom Engineering Project';
        event.preventDefault();
        prefillEnquiry(chosenTopic, true);
        enquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', `?topic=${encodeURIComponent(chosenTopic)}#enquiry`);
        }
      });
    }

    const buildEnquirySummary = () => {
      const topic = topicSelect?.value || 'General Requirement';
      const name = document.getElementById('wwbEnquiryName')?.value.trim() || '';
      const contact = document.getElementById('wwbEnquiryContact')?.value.trim() || '';
      const notes = notesInputEl?.value.trim() || '';

      const subject = `Requirement Enquiry: ${topic}`;
      const bodyLines = [
        'Hello Neurolinx Team,',
        '',
        `Topic: ${topic}`,
        name ? `Name: ${name}` : null,
        contact ? `Contact: ${contact}` : null,
        notes ? `\nRequirement Details:\n${notes}` : null,
      ].filter(line => line !== null);

      return { topic, subject, body: bodyLines.join('\n') };
    };

    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const { topic, subject, body } = buildEnquirySummary();
      const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (statusEl) {
        statusEl.textContent = `Prepared enquiry email to ${targetEmail} for "${topic}".`;
      }
      window.location.href = mailtoUrl;
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const { subject, body } = buildEnquirySummary();
        const fullText = `To: ${targetEmail}\nSubject: ${subject}\n\n${body}`;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(fullText);
            if (statusEl) statusEl.textContent = `Copied enquiry details for ${targetEmail}.`;
          } else if (statusEl) {
            statusEl.textContent = `Please send your enquiry to ${targetEmail}.`;
          }
        } catch {
          if (statusEl) statusEl.textContent = `Please email your requirement directly to ${targetEmail}.`;
        }
      });
    }
  }
});

const solutionCarousel = document.querySelector('.solution-product-carousel');
if (solutionCarousel) {
  const dots = solutionCarousel.querySelector('.solution-product-dots');
  const controls = Array.from(dots.querySelectorAll('button[aria-controls]'));
  const slides = controls.map((button) => document.getElementById(button.getAttribute('aria-controls')));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const slideDelay = 4000;
  let activeIndex = 0;
  let visible = false;
  let timer;

  const showSolution = (index) => {
    activeIndex = index;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === index;
      slide.hidden = !active;
      if (active) controls[slideIndex].setAttribute('aria-current', 'true');
      else controls[slideIndex].removeAttribute('aria-current');
    });
  };

  const scheduleSolution = () => {
    window.clearTimeout(timer);
    if (reducedMotion.matches || !visible || document.hidden || solutionCarousel.matches(':hover, :focus-within')) return;
    timer = window.setTimeout(() => {
      showSolution((activeIndex + 1) % slides.length);
      scheduleSolution();
    }, slideDelay);
  };

  dots.hidden = false;
  controls.forEach((button, index) => button.addEventListener('click', () => {
    showSolution(index);
    scheduleSolution();
  }));
  reducedMotion.addEventListener('change', scheduleSolution);
  document.addEventListener('visibilitychange', scheduleSolution);
  ['pointerenter', 'pointerleave', 'focusin'].forEach((event) => solutionCarousel.addEventListener(event, scheduleSolution));
  solutionCarousel.addEventListener('focusout', () => window.setTimeout(scheduleSolution, 0));
  const solutionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    scheduleSolution();
  });
  solutionObserver.observe(solutionCarousel);
}

const productCard = document.querySelector('.what-we-build-heading-card');
if (productCard) {
  const slides = [...productCard.querySelectorAll('[data-product-slide]')];
  const slideControl = productCard.querySelector('.what-we-build-slide-control');
  let currentSlide = 0;

  if (slides.length > 1 && slideControl) {
    const arrow = slideControl.querySelector('.what-we-build-slide-arrow');
    const labels = ['touch panels', 'energy modules', 'curtain module', 'water level controller'];
    slideControl.hidden = false;

    slideControl.addEventListener('click', () => {
      slides[currentSlide].hidden = true;
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].hidden = false;
      const nextSlide = (currentSlide + 1) % slides.length;
      slideControl.setAttribute('aria-label', 'Swipe to see products: show ' + labels[nextSlide]);
      arrow.textContent = nextSlide === 0 ? '←' : '→';
    });
  }
}

const energyPhoneToggle = document.querySelector('[data-energy-phone]');
if (energyPhoneToggle) {
  const phone = document.getElementById(energyPhoneToggle.getAttribute('aria-controls'));
  const screens = [...phone.querySelectorAll('[data-energy-screen]')];
  const phaseButtons = [...phone.querySelectorAll('[data-energy-phase]')];

  energyPhoneToggle.addEventListener('click', () => {
    const pickedUp = phone.hidden;
    phone.hidden = !pickedUp;
    energyPhoneToggle.setAttribute('aria-expanded', String(pickedUp));
    energyPhoneToggle.textContent = pickedUp ? 'Put down phone' : 'Pick up phone';
  });

  phaseButtons.forEach((button) => button.addEventListener('click', () => {
    const phase = button.dataset.energyPhase;
    screens.forEach((screen) => { screen.hidden = screen.dataset.energyScreen !== phase; });
    phaseButtons.forEach((control) => control.setAttribute('aria-pressed', String(control === button)));
  }));
}

document.querySelectorAll('[data-curtain-module]').forEach((module) => {
  const bindSetting = (selector, className, selectedValue) => {
    const controls = [...module.querySelectorAll(selector)];
    const update = (value) => {
      controls.forEach((control) => { control.value = value; });
      module.classList.toggle(className, value === selectedValue);
    };
    controls.forEach((control) => control.addEventListener('change', () => update(control.value)));
    update(controls[0].value);
  };
  bindSetting('[data-curtain-model]', 'is-retrofit', 'retrofit');
  bindSetting('[data-curtain-opening]', 'is-split', 'split');
  const buttons = [...module.querySelectorAll('[data-curtain-action]')];
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      module.classList.toggle('is-open', button.dataset.curtainAction === 'open');
      buttons.forEach((control) => control.setAttribute('aria-pressed', String(control.dataset.curtainAction === button.dataset.curtainAction)));
    });
  });
  const accessories = [...module.querySelectorAll('[data-curtain-accessory]')].map((button) => ({
    button,
    device: document.getElementById(button.getAttribute('aria-controls')),
  }));
  const mainControls = module.querySelector('[data-curtain-main-controls]');
  accessories.forEach(({ button, device }) => {
    button.addEventListener('click', () => {
      const pickedUp = device.hidden;
      mainControls.hidden = pickedUp;
      accessories.forEach(({ button: control, device: accessory }) => {
        const active = pickedUp && control === button;
        accessory.hidden = !active;
        control.setAttribute('aria-expanded', String(active));
        control.textContent = (active ? 'Put down ' : 'Pick up ') + control.dataset.curtainAccessory;
      });
    });
  });
});

document.querySelectorAll('[data-product-view]').forEach((view) => {
  const model = document.createElement('div');
  model.className = 'product-model';
  model.setAttribute('aria-hidden', 'true');
  const isWaterController = view.classList.contains('product-view-water');
  const isModule = view.matches('.product-view-single-phase, .product-view-three-phase');
  for (const face of ['front', 'back', 'left', 'right', 'top', 'bottom']) {
    const surface = document.createElement('div');
    surface.className = 'product-face product-face-' + face;
    if (face === 'front' && isWaterController) {
      surface.innerHTML = `<svg class="water-controller-trim" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M14 5 H261 Q270 5 274 12 L279 21 Q282 26 290 26 H295 Q305 26 305 36 V185 Q305 195 295 195 H49 Q40 195 36 188 L31 180 Q28 175 21 175 H15 Q5 175 5 165 V15 Q5 5 14 5 Z" />
      </svg>
      <div class="water-controller-print">
        <header><strong>Water Level Controller</strong><span>Automatic tank refill and overflow control</span></header>
        <div class="water-controller-status">
          <span data-light="red">Power</span><span data-light="orange">Motor ON</span>
          <span data-light="green">Tank Low</span><span data-light="yellow">Sump Low</span>
        </div>
        <div class="water-controller-tanks">
          <div>
            <svg viewBox="0 0 60 72" aria-hidden="true">
              <path d="M9 9v38h42V9 M15 12v29h29V12 M20 8v24h8 M36 16v9h7 M17 48v13 M30 48v13 M43 48v13"/>
              <circle cx="17" cy="65" r="2"/><circle cx="30" cy="65" r="2"/><circle cx="43" cy="65" r="2"/>
            </svg>
            Sump
          </div>
          <div>
            <svg viewBox="0 0 60 72" aria-hidden="true">
              <path d="M9 4v43h42V4 M15 8v33h29V8 M21 6v29h8 M36 11v13h7 M17 48v13 M30 48v13 M43 48v13"/>
              <circle cx="17" cy="65" r="2"/><circle cx="30" cy="65" r="2"/><circle cx="43" cy="65" r="2"/>
            </svg>
            Overhead tank
          </div>
        </div>
        <div class="water-controller-mode">
          <div class="water-controller-rocker"><span>Ⅰ</span><span>○</span><span>Ⅱ</span></div>
          <div class="water-controller-mode-labels">
            <span>Auto Mode</span><i class="water-mode-led-auto"></i>
            <span>Power Off</span><i class="water-mode-led-manual"></i><span>Manual Mode</span>
          </div>
        </div>
      </div>
      <div class="water-controller-terminals">
        <div class="water-terminal-group"><span class="water-terminal-group-name">Underground sump</span><span class="water-terminal-position"><span class="water-pin-label">C</span><span class="module-terminal"></span></span><span class="water-terminal-position"><span class="water-pin-label">BS</span><span class="module-terminal"></span></span><span class="water-terminal-position"><span class="water-pin-label">C</span><span class="module-terminal"></span></span><span class="water-terminal-position"><span class="water-pin-label">TS</span><span class="module-terminal"></span></span></div>
        <div class="water-terminal-group"><span class="water-terminal-group-name">Overhead tank</span><span class="water-terminal-position"><span class="water-pin-label">C</span><span class="module-terminal"></span></span><span class="water-terminal-position"><span class="water-pin-label">BS</span><span class="module-terminal"></span></span><span class="water-terminal-position"><span class="water-pin-label">C</span><span class="module-terminal"></span></span><span class="water-terminal-position"><span class="water-pin-label">TS</span><span class="module-terminal"></span></span></div>
        <div class="water-terminal-group"><span class="water-terminal-position"><span class="water-pin-label">N</span><span class="module-terminal"></span></span><span class="water-terminal-position"><span class="water-pin-label">P</span><span class="module-terminal"></span></span><span class="water-terminal-position"><span class="water-pin-label">L</span><span class="module-terminal"></span></span></div>
      </div>`;
    }
    if (face === 'bottom' && isWaterController) {
      surface.innerHTML = '<div class="water-controller-wire-entry"><div class="water-terminal-group"><span></span><span></span><span></span><span></span></div><div class="water-terminal-group"><span></span><span></span><span></span><span></span></div><div class="water-terminal-group"><span></span><span></span><span></span></div></div>';
    }
    if (face === 'front' && isModule) {
      const print = document.createElement('span');
      print.className = 'module-face-print';
      print.textContent = view.getAttribute('aria-label');
      const indicators = document.createElement('div');
      indicators.className = 'module-leds';
      for (const [name, color] of [['Power', 'red'], ['Alert', 'yellow'], ['Internet stable', 'blue']]) {
        const indicator = document.createElement('span');
        indicator.dataset.color = color;
        indicator.textContent = name;
        indicators.append(indicator);
      }
      surface.append(print, indicators);
    }
    if (isModule && (face === 'top' || face === 'bottom')) {
      const wireEntry = document.createElement('div');
      wireEntry.className = 'module-wire-entry';
      const terminalCount = view.classList.contains('product-view-three-phase') ? 4 : 2;
      for (let position = 0; position < terminalCount; position++) {
        wireEntry.append(document.createElement('span'));
      }
      surface.append(wireEntry);
    }
    if (face === 'back' && (isModule || isWaterController)) {
      for (let corner = 0; corner < 4; corner++) {
        const screw = document.createElement('span');
        screw.className = 'module-case-screw';
        surface.append(screw);
      }
    }
    if (face === 'back' && isModule) {
      const threePhase = view.classList.contains('product-view-three-phase');
      const pins = threePhase ? ['R', 'Y', 'B', 'N'] : ['L', 'N'];
      for (const label of ['IN', 'OUT']) {
        const bank = document.createElement('div');
        bank.className = 'module-terminal-bank';
        bank.dataset.label = label;
        for (const pin of pins) {
          const terminal = document.createElement('span');
          terminal.className = 'module-terminal';
          terminal.dataset.pin = pin;
          bank.append(terminal);
        }
        surface.append(bank);
      }
    }
    model.append(surface);
  }
  view.append(model);
  view.tabIndex = 0;
  view.setAttribute('role', 'group');
  view.setAttribute('aria-label', view.getAttribute('aria-label') + '. Drag or use arrow keys to rotate. Home resets the view.');

  let yaw = 18;
  let pitch = -12;
  let drag;
  let rotationFrame;
  function rotate(nextPitch, nextYaw) {
    pitch = nextPitch;
    yaw = nextYaw;
    if (rotationFrame !== undefined) return;
    rotationFrame = requestAnimationFrame(() => {
      rotationFrame = undefined;
      if (!view.getClientRects().length) return;
      model.style.transform = 'rotateX(' + pitch + 'deg) rotateY(' + yaw + 'deg)';
    });
  }

  view.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, pitch, yaw };
    view.setPointerCapture(event.pointerId);
  });
  view.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;
    rotate(drag.pitch - (event.clientY - drag.y) * 0.8, drag.yaw + (event.clientX - drag.x) * 0.8);
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    view.addEventListener(event, ({ pointerId }) => {
      if (drag?.id === pointerId) drag = undefined;
    });
  }

  const directions = { ArrowUp: [15, 0], ArrowDown: [-15, 0], ArrowLeft: [0, -15], ArrowRight: [0, 15] };
  view.addEventListener('keydown', (event) => {
    const direction = directions[event.key];
    if (!direction && event.key !== 'Home') return;
    event.preventDefault();
    if (direction) rotate(pitch + direction[0], yaw + direction[1]);
    else rotate(-12, 18);
  });
});


document.querySelectorAll('.home-work-carousel').forEach((carousel) => {
  const track = carousel.querySelector('.home-work-track');
  const cards = Array.from(track.children);
  const controls = carousel.querySelector('.home-work-controls');
  const narrow = window.matchMedia('(max-width: 680px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let hovered = false;
  let visible = false;
  let timer;

  function advance(direction) {
    const cardsPerPage = narrow.matches ? 1 : 2;
    const stride = cards[cardsPerPage].offsetLeft - cards[0].offsetLeft;
    const pageCount = Math.ceil(cards.length / cardsPerPage);
    const currentPage = Math.round(track.scrollLeft / stride);
    const nextPage = (currentPage + direction + pageCount) % pageCount;
    track.scrollTo({
      left: cards[nextPage * cardsPerPage].offsetLeft - cards[0].offsetLeft,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  }

  function restartTimer() {
    window.clearInterval(timer);
    if (reducedMotion.matches || hovered || !visible || document.hidden) return;
    timer = window.setInterval(() => {
      if (!carousel.matches(':focus-within')) advance(1);
    }, 2000);
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    restartTimer();
  });
  observer.observe(track);
  document.addEventListener('visibilitychange', restartTimer);
  carousel.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    restartTimer();
  });
  carousel.addEventListener('pointerleave', () => {
    hovered = false;
    restartTimer();
  });
  controls.querySelectorAll('[data-work-step]').forEach((button) => {
    button.addEventListener('click', () => {
      advance(Number(button.dataset.workStep));
      restartTimer();
    });
  });
  reducedMotion.addEventListener('change', restartTimer);
  controls.hidden = false;
});
