/**
 * EFFELIX - OUR WORK (Completed Projects) page behaviour.
 * - Image gallery modal (prev/next, thumbnails, zoom, swipe, keyboard)
 * - Project explanation (case-study) modal
 * - Mobile menu, nav pill (matching index.html)
 *
 * To add a project: add a card to our-work.html and an entry below.
 * Images live in assets/projects/<slug>/ (see the markup for paths).
 * `github` stays null until a public repository URL is confirmed —
 * statuses must never be fabricated. `private: true` renders the
 * "Access Restricted - Client Project" treatment instead of a repo link.
 */
(function () {
  'use strict';

  /* ================= Project data ================= */
  var PROJECTS = {
    'avengers-holidays': {
      title: 'Avengers Holidays',
      categoryLabel: 'Web Development',
      description: 'A travel agency website with tour packages, destination management, enquiries, and an admin portal.',
      tech: ['React', 'Firebase', 'Firestore'],
      private: true,
      github: null,
      overview: 'Avengers Holidays is a travel agency website built to present tour packages and destinations online. Alongside the public-facing website, the project includes an admin portal so the agency team can manage destinations, packages and incoming enquiries from one place.',
      problem: 'Travel businesses typically present packages across scattered channels and handle enquiries manually. Without a structured website and admin workflow, keeping destination and package information up to date — and responding to enquiries consistently — becomes difficult as the catalogue grows.',
      solution: 'A React web application backed by Firebase and Firestore. The public site presents destinations and tour packages, visitors submit enquiries through the website, and a dedicated admin portal gives the agency control over destinations, packages and enquiries.',
      features: [
        'Tour package listings presented on the public website',
        'Destination management through an admin portal',
        'Structured enquiry capture from visitors',
        'Admin dashboard for maintaining packages and destinations',
        'Responsive layout for desktop and mobile visitors'
      ],
      architecture: ['React website (public site + admin portal)', 'Firebase / Firestore', 'Destinations, packages & enquiries'],
      challenges: 'Keeping the public catalogue and the admin-managed data in sync was the central challenge: changes made in the admin portal had to be reflected immediately and consistently on the website. The enquiry flow also needed to be simple enough for casual visitors while producing well-structured records for the agency team.',
      results: 'Delivered a working travel agency website with managed tour packages and destinations, an enquiry channel, and an admin portal for day-to-day content and enquiry handling.',
      images: [
        { src: 'assets/projects/avengers-holidays/cover.png', alt: 'Placeholder for the Avengers Holidays travel website homepage', caption: 'Avengers Holidays — homepage overview (temporary placeholder, replace with the actual screenshot).' },
        { src: 'assets/projects/avengers-holidays/homepage.png', alt: 'Placeholder for the Avengers Holidays homepage and tour package browsing screen', caption: 'Homepage and tour package browsing (temporary placeholder, replace with the actual screenshot).' },
        { src: 'assets/projects/avengers-holidays/admin-dashboard.png', alt: 'Placeholder for the Avengers Holidays admin dashboard', caption: 'Admin dashboard — destination and package management (temporary placeholder, replace with the actual screenshot).' }
      ]
    },
    'dr-screening-ai': {
      title: 'DR-Screening-AI',
      categoryLabel: 'AI / Healthcare',
      description: 'AI-powered diabetic retinopathy screening solution with explainable predictions and a mobile application.',
      tech: ['Python', 'MATLAB', 'Flutter'],
      private: false,
      github: null,
      overview: 'DR-Screening-AI is an AI-powered screening solution for diabetic retinopathy. It analyses retinal images, produces a screening prediction with an explanation of the result, and is delivered through a mobile application built with Flutter.',
      problem: 'Diabetic retinopathy screening depends on specialist review of retinal images. Where specialist capacity is limited, manual grading creates bottlenecks and delays, and a bare prediction without explanation is hard for a clinician or patient to act on with confidence.',
      solution: 'A screening pipeline (Python, with MATLAB-based modelling work) that assesses retinal images and returns an explainable prediction. A Flutter mobile application provides the accessible front end for capturing images and viewing screening results.',
      features: [
        'Retinal image screening with an AI model',
        'Explainable predictions accompanying each result',
        'Mobile application built with Flutter',
        'Screening-result view designed for quick review'
      ],
      architecture: ['Flutter mobile app', 'Retinal image input & preprocessing', 'Python screening model (MATLAB modelling)', 'Explainable result view'],
      challenges: 'Two challenges shaped the design: making the prediction explainable rather than a bare label, and handling retinal images of varying quality through a mobile capture flow. The application had to keep the screening result understandable for non-specialist users without oversimplifying it.',
      results: 'Delivered an end-to-end screening experience — retinal image in, explainable screening result out — across a Python/MATLAB model pipeline and a Flutter mobile application.',
      images: [
        { src: 'assets/projects/dr-screening-ai/cover.png', alt: 'Placeholder for the DR-Screening-AI retinal screening interface', caption: 'DR-Screening-AI — screening interface overview (temporary placeholder, replace with the actual screenshot).' },
        { src: 'assets/projects/dr-screening-ai/mobile-home.png', alt: 'Placeholder for the DR-Screening-AI mobile application home screen', caption: 'Mobile application home screen (temporary placeholder, replace with the actual screenshot).' },
        { src: 'assets/projects/dr-screening-ai/screening-result.png', alt: 'Placeholder for a DR-Screening-AI screening result with explainable prediction', caption: 'Screening result with explainable prediction (temporary placeholder, replace with the actual screenshot).' }
      ]
    },
    'ecommerce-recommendation': {
      title: 'E-commerce Recommendation System',
      categoryLabel: 'AI / E-commerce',
      description: 'An intelligent product recommendation system using image features and similarity search.',
      tech: ['FastAPI', 'React', 'MongoDB', 'PyTorch'],
      private: false,
      github: null,
      overview: 'This project is an intelligent product recommendation system for e-commerce. It uses image features and similarity search (PyTorch) to find visually similar products, served through a FastAPI backend with a React front end and MongoDB product storage.',
      problem: 'Online shoppers often browse visually, and text-only catalogues make it hard to discover products that look or feel similar to one another. Recommendations based purely on metadata miss the visual relationships customers actually respond to.',
      solution: 'Products are represented by image features extracted with PyTorch. When a shopper views a product, a similarity search over those features returns the most similar items, delivered by a FastAPI service to a React storefront backed by MongoDB.',
      features: [
        'Image-feature extraction with PyTorch',
        'Similarity search for product recommendations',
        'FastAPI service layer for recommendation requests',
        'React storefront views for recommended products',
        'Product catalogue stored in MongoDB'
      ],
      architecture: ['Product catalogue (MongoDB)', 'PyTorch image features', 'Similarity search (FastAPI)', 'React recommendation views'],
      challenges: 'Turning raw product images into useful recommendations required a clean feature pipeline: images had to be encoded consistently so that similarity reflected visual relevance. The API contract also had to stay fast and simple enough for the storefront to consume inline with product browsing.',
      results: 'Delivered a recommendation system that surfaces visually similar products from image features, integrated end-to-end across PyTorch, FastAPI, MongoDB and a React interface.',
      images: [
        { src: 'assets/projects/ecommerce-recommendation/cover.png', alt: 'Placeholder for the e-commerce recommendation dashboard', caption: 'E-commerce Recommendation System — overview (temporary placeholder, replace with the actual screenshot).' },
        { src: 'assets/projects/ecommerce-recommendation/recommendations.png', alt: 'Placeholder for recommended products found by image similarity', caption: 'Recommended products from image similarity (temporary placeholder, replace with the actual screenshot).' },
        { src: 'assets/projects/ecommerce-recommendation/product-details.png', alt: 'Placeholder for a recommended product detail view', caption: 'Product detail view (temporary placeholder, replace with the actual screenshot).' }
      ]
    },
    'minerva-website': {
      /* No Minerva source code, screenshots or documentation exist in this
         repository yet, so nothing about Minerva is claimed here. Every
         section below is a clearly identified placeholder to be completed
         from the actual implementation once materials are provided. */
      title: 'Minerva Website',
      categoryLabel: 'Web Development',
      description: 'Web development project delivered by Effelix AI Innovations. Full description to be added once Minerva project materials are provided.',
      tech: [],
      private: false,
      github: null,
      shotsNote: 'Screenshots captured from the live Minerva website.',
      images: [
        { src: 'images/minerva-thumbnail.png', alt: 'Minerva Website homepage hero section', caption: 'Homepage hero — Authentic Flavors from the Heart of Chettinadu.' },
        { src: 'images/minerva-homepage.png', alt: 'Minerva Website full homepage overview', caption: 'Homepage overview — the full page from hero to footer.' },
        { src: 'images/minerva-features.png', alt: 'Minerva Website Signature Dishes menu section', caption: 'Signature Dishes — the menu section of the Minerva website.' },
        { src: 'images/minerva-highlight.png', alt: 'Minerva Website The Art of Chettinad Culinary Mastery heritage section', caption: 'Highlight — The Art of Chettinad Culinary Mastery heritage section.' }
      ],
      customSections: [
        { icon: 'description', title: 'Project Overview', text: 'Documentation pending. No Minerva source code, screenshots or project documentation were found in this repository when this portfolio entry was created, so this case study intentionally makes no claims about the project yet. Once the actual Minerva materials are provided, this section will describe its purpose and business domain from the implementation itself.' },
        { icon: 'problem', title: 'Problem Statement', text: 'To be documented from the actual Minerva implementation once its source code and project materials are available. No problem statement is claimed here in the meantime.' },
        { icon: 'lightbulb', title: 'Solution', text: 'To be documented once the Minerva implementation can be inspected. This section will describe the delivered solution only, based on verified functionality.' },
        { icon: 'checklist', title: 'Key Features', items: ['Feature documentation pending — completed features will be listed here only after verification against the actual Minerva source code and screenshots.'] },
        { icon: 'code', title: 'Technology Stack', type: 'tech' },
        { icon: 'account_tree', title: 'Architecture', type: 'architecture' },
        { icon: 'photo_library', title: 'Project Screenshots', type: 'shots' },
        { icon: 'build', title: 'Development Challenges', text: 'To be documented from the real Minerva implementation once its source material is available.' },
        { icon: 'emoji_events', title: 'Results', text: 'No results are claimed for Minerva yet. Outcomes will be documented only once the project can be verified against its actual implementation.' },
        { icon: 'source', title: 'GitHub Repository', type: 'repo' }
      ]
    },
    'staff-scheduling-app': {
      /* Independent Effelix prototype (apps/staff-scheduling/). Not
         deployed, no customers. Technologies listed are only those the
         prototype actually uses; the React/Node/SQLite stack is proposed
         production architecture, documented as such in the case study. */
      title: 'Staff Scheduling & Workforce Management App',
      categoryLabel: 'Web Application',
      description: 'A mobile-first workforce management platform designed to simplify employee scheduling, availability management, shift coordination and workforce operations.',
      tech: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage API'],
      private: false,
      github: null,
      images: [
        { src: 'assets/projects/staff-scheduling-app/cover.png', alt: 'Staff Scheduling prototype — manager weekly schedule dashboard', caption: 'Prototype screenshot: manager weekly schedule dashboard with demo data (apps/staff-scheduling).' },
        { src: 'assets/projects/staff-scheduling-app/manager-dashboard.png', alt: 'Staff Scheduling prototype — weekly shift assignment grid', caption: 'Prototype screenshot: weekly shift assignment grid and shift definitions.' },
        { src: 'assets/projects/staff-scheduling-app/employee-mobile.png', alt: 'Staff Scheduling prototype — employee mobile dashboard on a phone-width view', caption: 'Prototype screenshot: employee mobile dashboard (phone-width view).' },
        { src: 'assets/projects/staff-scheduling-app/availability-screen.png', alt: 'Staff Scheduling prototype — employee availability management', caption: 'Prototype screenshot: employee availability management.' },
        { src: 'assets/projects/staff-scheduling-app/shift-management.png', alt: 'Staff Scheduling prototype — cover and trade request queue', caption: 'Prototype screenshot: shift cover and trade request queue.' }
      ],
      customSections: [
        { icon: 'description', title: 'Project Overview', text: 'Staff Scheduling & Workforce Management is an independent Effelix prototype for shift-based teams. A manager builds the weekly roster, employees manage availability and coordinate cover or trades from a mobile-first view, and the schedule is published when ready. This prototype was developed independently by Effelix. It is not deployed, has no customers, and uses demo data only.' },
        { icon: 'problem', title: 'Problem Statement', text: 'Teams that roster staff by spreadsheet, paper or chat threads lose time reconciling availability, late changes and cover requests. Without a single shared view, clashes with employee availability are easy to miss, and working-hours totals have to be tallied and checked by hand.' },
        { icon: 'lightbulb', title: 'Proposed Solution', text: 'A web application with two linked views: a manager dashboard for building and publishing the weekly schedule, and an employee dashboard (mobile-first) for availability, cover requests and shift trades. Requests flow into a manager queue, decisions update the roster immediately, and working hours are calculated automatically from shift definitions.' },
        { icon: 'checklist', title: 'System Features', items: [
          'Weekly staff scheduling dashboard (manager grid: employees × Monday–Sunday)',
          'Shift assignment with conflict flagging when an employee is marked unavailable that day',
          'Employee availability management (manager view and employee self-view)',
          'Shift cover requests routed to a manager approval queue',
          'Employee shift trading proposals with manager approval and automatic swap',
          'Employee mobile dashboard (phone-width view of shifts, hours and availability)',
          'Automatic working-hours calculation from shift definitions',
          'Manager and employee role views (demo switch — no authentication in the prototype)',
          'Schedule publishing with Draft/Published status and an in-page notification log',
          'Tips management — not included in this prototype'
        ] },
        { icon: 'dashboard', title: 'Manager Dashboard', text: 'The manager view presents the week as an employee-by-day grid where each cell is a shift selector (Off, Morning, Short, Afternoon, Night). Shift definitions and hours appear in a legend below the grid, assignments that clash with marked unavailability are outlined in red, and a working-hours table summarises shifts and total hours per employee. Pending cover and trade requests appear in a queue with approve/decline actions, and the Publish button moves the schedule from Draft to Published and records a notification.' },
        { icon: 'group', title: 'Employee Dashboard', text: 'The employee view is built around a single employee at a time: a shift list for the week with times and hours, a weekly hours total, personal availability toggles, a “Request cover” action on each scheduled shift, and a trade proposal form (choose a colleague and a day). Requests created here appear immediately in the manager queue, so the coordination loop between employee and manager can be exercised end to end.' },
        { icon: 'smartphone', title: 'Mobile Experience', text: 'The employee dashboard is presented in a phone-width frame and stacks into a single column on small screens, with large tap targets for shifts, availability and requests. The manager grid scrolls horizontally on narrow viewports so every day of the week remains reachable. Portfolio screenshots of the employee view were captured at a phone-width viewport from the running prototype.' },
        { icon: 'storage', title: 'Database Architecture', html: '<p><strong style="color:#fff">Current prototype storage:</strong> a single browser localStorage document (<code>effelix-staff-scheduling-v1</code>) holding employees, weekly schedule assignments, availability flags, cover/trade requests, publish status and notifications. There is no server database in the prototype; state persists locally in the browser and can be reseeded with “Reset demo data”.</p><p style="margin-top:0.7rem"><strong style="color:#fff">Proposed production database (not yet implemented):</strong> a relational store such as SQLite behind a Node.js/Express API, with tables for users and roles, employees, shift definitions, weekly assignments, availability, cover/trade requests and notifications, linked by foreign keys between assignments, employees and requests.</p>' },
        { icon: 'code', title: 'Technology Stack', type: 'tech', extraHtml: '<p style="margin-top:0.8rem">The production stack suggested for this concept — React, TypeScript, Vite and Tailwind CSS on the front end with Node.js, Express and SQLite behind an API — is <strong style="color:#fff">proposed only</strong> and is not used by the current prototype.</p>' },
        { icon: 'build', title: 'Development Challenges', text: 'Keeping one shared state consistent across the manager grid, hours totals, request queue and employee view meant every mutation (assign, publish, approve, decline) had to re-render all dependent panels and persist together. Availability conflict detection, correct cover semantics (reassign) versus trade semantics (swap), and a week grid that stays usable on phone widths without hiding days were the main design problems solved in the prototype.' },
        { icon: 'emoji_events', title: 'Verified Results', text: 'Verified in a browser against the running prototype: changing a shift assignment immediately recalculates weekly hours and persists to localStorage; publishing updates the schedule status and writes a notification; approving a cover request reassigns the shift to the chosen colleague; approving a trade swaps both employees’ shifts; and cover or trade requests created in the employee view appear in the manager queue. The prototype has not been deployed, has no customers or users, and no performance or load testing is claimed.' },
        { icon: 'source', title: 'GitHub Repository', type: 'repo', extraHtml: '<p style="margin-top:0.8rem">The prototype source is included in this repository at <code>apps/staff-scheduling/</code> (<code>index.html</code> plus a README). No public remote repository is linked at this time.</p>' }
      ]
    },
    'abc-app': {
      /* No ABC App source code, screenshots or documentation exist in this
         repository yet, so nothing about ABC App is claimed here. Every
         section below is a clearly identified placeholder to be completed
         from the actual implementation once materials are provided. */
      title: 'ABC App',
      categoryLabel: 'App Development',
      description: 'App development project delivered by Effelix AI Innovations. Full description to be added once ABC App project materials are provided.',
      tech: [],
      private: false,
      github: null,
      images: [
        { src: 'assets/projects/abc-app/cover.png', alt: 'ABC App — temporary screenshot placeholder', caption: 'ABC App — overview (temporary placeholder, replace with the actual screenshot).' },
        { src: 'assets/projects/abc-app/app-screen-01.png', alt: 'ABC App application screen — temporary screenshot placeholder', caption: 'Application screen (temporary placeholder — actual ABC App screenshot to be provided).' },
        { src: 'assets/projects/abc-app/app-screen-02.png', alt: 'ABC App application screen — temporary screenshot placeholder', caption: 'Application screen (temporary placeholder — actual ABC App screenshot to be provided).' }
      ],
      customSections: [
        { icon: 'description', title: 'Project Overview', text: 'Documentation pending. No ABC App source code, screenshots or project documentation were found in this repository when this portfolio entry was created, so this case study intentionally makes no claims about the project yet. Once the actual ABC App materials are provided, this section will describe its purpose and business domain from the implementation itself.' },
        { icon: 'problem', title: 'Problem Statement', text: 'To be documented from the actual ABC App implementation once its source code and project materials are available. No problem statement is claimed here in the meantime.' },
        { icon: 'lightbulb', title: 'Solution', text: 'To be documented once the ABC App implementation can be inspected. This section will describe the delivered solution only, based on verified functionality.' },
        { icon: 'checklist', title: 'Key Features', items: ['Feature documentation pending — completed features will be listed here only after verification against the actual ABC App source code and screenshots.'] },
        { icon: 'code', title: 'Technology Stack', type: 'tech' },
        { icon: 'account_tree', title: 'Architecture', type: 'architecture' },
        { icon: 'photo_library', title: 'Project Screenshots', type: 'shots' },
        { icon: 'build', title: 'Development Challenges', text: 'To be documented from the real ABC App implementation once its source material is available.' },
        { icon: 'emoji_events', title: 'Results', text: 'No results are claimed for ABC App yet. Outcomes will be documented only once the project can be verified against its actual implementation.' },
        { icon: 'source', title: 'GitHub Repository', type: 'repo' }
      ]
    }
  };


  /* ================= Shared modal helpers ================= */
  var lastFocused = null;
  var openBackdrop = null;

  function focusables(container) {
    return Array.prototype.slice.call(container.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }

  function trapTab(e) {
    if (!openBackdrop) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      /* In the Minerva enlarged preview, Escape returns to the 2x2 grid
         instead of closing the whole gallery. */
      if (openBackdrop === galleryBackdrop && galleryState.slug === 'minerva-website' && galleryState.mode === 'single') {
        showGalleryGrid();
        return;
      }
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    var items = focusables(openBackdrop);
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  function openModal(backdrop) {
    lastFocused = document.activeElement;
    openBackdrop = backdrop;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', trapTab, true);
    var closeBtn = backdrop.querySelector('.pf-modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!openBackdrop) return;
    var backdrop = openBackdrop;
    openBackdrop = null;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.removeEventListener('keydown', trapTab, true);
    document.body.style.overflow = '';
    clearUrlParam();
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function setUrlParam(key, value) {
    var url = new URL(window.location.href);
    url.searchParams.set(key, value);
    window.history.replaceState({}, '', url);
  }

  function clearUrlParam() {
    var url = new URL(window.location.href);
    if (url.searchParams.has('project')) url.searchParams.delete('project');
    if (url.searchParams.has('gallery')) url.searchParams.delete('gallery');
    window.history.replaceState({}, '', url);
  }

  /* Preload the four Minerva screenshots at page init so the gallery
     opens instantly. The gallery reuses these exact URLs, so the
     browser cache serves them with no duplicate downloads. */
  var minervaImages = [
    'images/minerva-thumbnail.png',
    'images/minerva-homepage.png',
    'images/minerva-features.png',
    'images/minerva-highlight.png'
  ];
  minervaImages.forEach(function (src) {
    var preloaded = new Image();
    /* Fall back to a root-relative path if the page is served from a
       subfolder while images/ sits at the deployment root. */
    preloaded.onerror = function () {
      this.onerror = null;
      this.src = '/' + src;
    };
    preloaded.src = src;
  });

  /* ================= Gallery modal ================= */
  var galleryBackdrop = document.getElementById('gallery-modal');
  var galleryImg = document.getElementById('gallery-image');
  var galleryTitle = document.getElementById('gallery-title');
  var galleryCaption = document.getElementById('gallery-caption');
  var galleryCounter = document.getElementById('gallery-counter');
  var galleryStage = document.getElementById('gallery-stage');
  var galleryThumbs = document.getElementById('gallery-thumbs');
  var galleryGrid = document.getElementById('gallery-grid');
  var galleryBack = document.getElementById('gallery-back');
  var galleryState = { slug: null, index: 0, mode: 'single' };

  function renderGallery() {
    var project = PROJECTS[galleryState.slug];
    if (!project) return;
    var images = project.images;
    var idx = ((galleryState.index % images.length) + images.length) % images.length;
    galleryState.index = idx;
    var current = images[idx];
    /* Fall back to a root-relative path if the relative one fails
       (page served from a subfolder, images/ at the deployment root). */
    galleryImg.removeAttribute('data-fbk');
    galleryImg.onerror = function () {
      if (!galleryImg.hasAttribute('data-fbk') && current.src.indexOf('images/') === 0) {
        galleryImg.setAttribute('data-fbk', '1');
        galleryImg.src = '/' + current.src;
      }
    };
    galleryImg.src = current.src;
    galleryImg.alt = current.alt;
    galleryStage.classList.remove('is-zoomed');
    galleryTitle.textContent = project.title;
    galleryCaption.textContent = current.caption;
    galleryCounter.textContent = (idx + 1) + ' / ' + images.length;
    Array.prototype.forEach.call(galleryThumbs.children, function (thumb, i) {
      thumb.classList.toggle('is-active', i === idx);
      thumb.setAttribute('aria-current', String(i === idx));
    });
    /* Preload neighbours for snappy navigation. */
    [idx - 1, idx + 1].forEach(function (i) {
      var j = ((i % images.length) + images.length) % images.length;
      var pre = new Image(); pre.src = images[j].src;
    });
  }

  /* Minerva opens in an all-images 2x2 grid; clicking a cell shows the
     enlarged single-image preview (existing renderGallery behaviour). */
  function renderGalleryGrid() {
    var project = PROJECTS[galleryState.slug];
    if (!project) return;
    galleryGrid.innerHTML = '';
    project.images.forEach(function (img, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pf-gallery__grid-item';
      btn.setAttribute('aria-label', 'Enlarge image ' + (i + 1) + ': ' + img.caption);
      var cellImg = document.createElement('img');
      cellImg.onerror = function () {
        this.onerror = null;
        if (img.src.indexOf('images/') === 0) this.src = '/' + img.src;
      };
      cellImg.src = img.src;
      cellImg.alt = img.alt;
      /* The homepage screenshot is a tall full-page capture; centre-crop
         it so its grid cell shows the page body, not a duplicate hero. */
      if (img.src.indexOf('minerva-homepage') !== -1) cellImg.style.objectPosition = 'center center';
      btn.appendChild(cellImg);
      btn.addEventListener('click', function () {
        galleryState.index = i;
        showGalleryPreview();
      });
      galleryGrid.appendChild(btn);
    });
  }

  function showGalleryGrid() {
    var project = PROJECTS[galleryState.slug];
    if (!project) return;
    galleryState.mode = 'grid';
    galleryStage.classList.add('is-grid');
    galleryStage.classList.remove('is-zoomed');
    galleryGrid.classList.add('is-open');
    galleryBack.classList.remove('is-visible');
    galleryThumbs.style.display = 'none';
    galleryTitle.textContent = project.title;
    galleryCaption.textContent = 'All ' + project.images.length + ' screenshots — select an image to enlarge.';
    galleryCounter.textContent = project.images.length + ' screenshots';
  }

  function showGalleryPreview() {
    galleryState.mode = 'single';
    galleryStage.classList.remove('is-grid');
    galleryGrid.classList.remove('is-open');
    galleryThumbs.style.display = '';
    if (galleryState.slug === 'minerva-website') galleryBack.classList.add('is-visible');
    renderGallery();
  }

  function openGallery(slug, index) {
    if (!PROJECTS[slug]) return;
    if (openBackdrop && openBackdrop !== galleryBackdrop) closeModal();
    galleryState.slug = slug;
    galleryState.index = index || 0;
    galleryThumbs.innerHTML = '';
    PROJECTS[slug].images.forEach(function (img, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pf-gallery__thumb';
      btn.setAttribute('aria-label', 'Show image ' + (i + 1) + ': ' + img.caption);
      var thumb = document.createElement('img');
      thumb.onerror = function () {
        this.onerror = null;
        if (img.src.indexOf('images/') === 0) this.src = '/' + img.src;
      };
      thumb.src = img.src;
      thumb.alt = '';
      thumb.loading = 'lazy';
      btn.appendChild(thumb);
      btn.addEventListener('click', function () { galleryState.index = i; renderGallery(); });
      galleryThumbs.appendChild(btn);
    });
    if (slug === 'minerva-website' && !index) {
      renderGalleryGrid();
      showGalleryGrid();
    } else {
      showGalleryPreview();
    }
    openModal(galleryBackdrop);
    setUrlParam('gallery', slug);
  }

  function stepGallery(dir) {
    if (galleryState.mode === 'grid') return;
    galleryState.index += dir;
    renderGallery();
  }

  var prevBtn = document.getElementById('gallery-prev');
  var nextBtn = document.getElementById('gallery-next');
  if (galleryBack) galleryBack.addEventListener('click', showGalleryGrid);
  if (prevBtn) prevBtn.addEventListener('click', function () { stepGallery(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { stepGallery(1); });
  if (galleryImg) galleryImg.addEventListener('click', function () {
    galleryStage.classList.toggle('is-zoomed');
  });

  document.addEventListener('keydown', function (e) {
    if (!openBackdrop || openBackdrop !== galleryBackdrop) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepGallery(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepGallery(1); }
  });

  /* Touch swipe on the gallery stage. */
  var touchStartX = null;
  if (galleryStage) {
    galleryStage.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    galleryStage.addEventListener('touchend', function (e) {
      if (touchStartX === null) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) stepGallery(dx < 0 ? 1 : -1);
      touchStartX = null;
    }, { passive: true });
  }

  /* ================= Case-study (detail) modal ================= */
  var detailBackdrop = document.getElementById('detail-modal');
  var detailBody = document.getElementById('detail-content');

  function sectionHtml(icon, heading, inner) {
    return '<section class="pf-detail__section">' +
      '<h3><span class="material-symbols-outlined" aria-hidden="true">' + icon + '</span>' + heading + '</h3>' +
      inner + '</section>';
  }

  function listHtml(items) {
    return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
  }

  function openDetail(slug) {
    var p = PROJECTS[slug];
    if (!p) return;
    if (openBackdrop && openBackdrop !== detailBackdrop) closeModal();

    var badges = '<span class="pf-badge pf-badge--category" style="position:static">' + p.categoryLabel + '</span>';
    if (p.private) {
      badges += '<span class="pf-badge pf-badge--private" style="position:static">' +
        '<span class="material-symbols-outlined" aria-hidden="true">lock</span>Private Project</span>';
    }
    var techBadges = p.tech && p.tech.length
      ? '<div class="pf-tech-list" style="margin:0">' + p.tech.map(function (t) {
          return '<span class="pf-tech">' + t + '</span>';
        }).join('') + '</div>'
      : '<p>Technology details to be confirmed from the actual project implementation. No technologies are claimed here until they can be verified.</p>';

    var architecture = p.architecture
      ? '<div class="pf-architecture">' + p.architecture.map(function (node, i) {
          return (i ? '<span class="material-symbols-outlined pf-architecture__arrow" aria-hidden="true">arrow_forward</span>' : '') +
            '<span class="pf-architecture__node">' + node + '</span>';
        }).join('') + '</div>'
      : '<p>Architecture to be documented from the actual project implementation once its source material is available.</p>';

    var shots = '<div class="pf-detail__shots">' + p.images.map(function (img, i) {
      return '<button type="button" class="pf-detail__shot" data-shot="' + i + '" aria-label="View image ' +
        (i + 1) + ' in gallery: ' + img.caption + '"><img src="' + img.src + '" alt="' + img.alt +
        '" loading="lazy" onerror="if(!this.dataset.fbk&&this.src.indexOf(\'images/\')>-1){this.dataset.fbk=\'1\';this.src=\'/\'+this.getAttribute(\'src\');}"></button>';
    }).join('') + '</div>' +
      '<p style="margin-top:0.7rem;color:#9ca3af;font-size:0.85rem">Select a screenshot to open it in the gallery. ' +
      (p.shotsNote || '(Temporary placeholders — official screenshots coming soon.)') + '</p>';

    var repo;
    if (p.private) {
      repo = '<div class="pf-private-note"><span class="material-symbols-outlined" aria-hidden="true">lock</span>' +
        '<span><strong>Access Restricted – Client Project.</strong> This is a private client project. ' +
        'Source code, credentials and confidential project data are not published. ' +
        'Only approved screenshots and this non-confidential summary are shown.</span></div>';
    } else if (p.github) {
      repo = '<p><a class="btn-link" style="--btn-link-text:#c4b5fd" href="' + p.github + '" target="_blank" rel="noopener noreferrer">View the GitHub repository</a></p>';
    } else {
      repo = '<div class="pf-repo-note"><span class="material-symbols-outlined" aria-hidden="true">info</span>' +
        '<span>Source repository available on request — <a href="contact.html" style="color:#e8c39a">contact Effelix</a> ' +
        'and we will share access details for this project.</span></div>';
    }

    /* Default 10-section case study; projects may define customSections
       (ordered {icon,title,type|text|items|html}) for a different layout. */
    var sectionList;
    if (p.customSections) {
      sectionList = p.customSections.map(function (s) {
        var inner;
        if (s.type === 'tech') inner = techBadges;
        else if (s.type === 'architecture') inner = architecture;
        else if (s.type === 'shots') inner = shots;
        else if (s.type === 'repo') inner = repo;
        else if (s.items) inner = listHtml(s.items);
        else if (s.html) inner = s.html;
        else inner = '<p>' + s.text + '</p>';
        if (s.type && s.html) inner += s.html;
        if (s.extraHtml) inner += s.extraHtml;
        return { icon: s.icon, title: s.title, inner: inner };
      });
    } else {
      sectionList = [
        { icon: 'description', title: 'Project Overview', inner: '<p>' + p.overview + '</p>' },
        { icon: 'problem', title: 'Problem Statement', inner: '<p>' + p.problem + '</p>' },
        { icon: 'lightbulb', title: 'Proposed Solution', inner: '<p>' + p.solution + '</p>' },
        { icon: 'checklist', title: 'Key Features', inner: listHtml(p.features) },
        { icon: 'code', title: 'Technology Stack', inner: techBadges },
        { icon: 'account_tree', title: 'Project Architecture', inner: architecture },
        { icon: 'build', title: 'Development Challenges', inner: '<p>' + p.challenges + '</p>' },
        { icon: 'emoji_events', title: 'Results and Outcomes', inner: '<p>' + p.results + '</p>' },
        { icon: 'photo_library', title: 'Project Screenshots', inner: shots },
        { icon: 'source', title: 'GitHub Repository', inner: repo }
      ];
    }
    var sectionsHtml = sectionList.map(function (s, i) {
      return sectionHtml(s.icon, (i + 1) + '. ' + s.title, s.inner);
    }).join('');

    detailBody.innerHTML =
      '<div class="pf-detail__head">' +
        '<div class="pf-detail__badges">' + badges + '</div>' +
        '<h2>' + p.title + '</h2><p>' + p.description + '</p>' +
      '</div>' +
      '<div class="pf-detail__body">' + sectionsHtml + '</div>';

    detailBody.querySelectorAll('.pf-detail__shot').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-shot'), 10);
        openGallery(slug, idx);
      });
    });

    openModal(detailBackdrop);
    detailBackdrop.querySelector('.pf-modal').scrollTop = 0;
    setUrlParam('project', slug);
  }

  /* Card + backdrop wiring */
  document.querySelectorAll('[data-action="gallery"]').forEach(function (btn) {
    btn.addEventListener('click', function () { openGallery(btn.getAttribute('data-project'), 0); });
  });
  document.querySelectorAll('[data-action="detail"]').forEach(function (btn) {
    btn.addEventListener('click', function () { openDetail(btn.getAttribute('data-project')); });
  });
  [galleryBackdrop, detailBackdrop].forEach(function (backdrop) {
    if (!backdrop) return;
    backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal(); });
    var closeBtn = backdrop.querySelector('.pf-modal__close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
  });

  /* ================= Header / nav (pattern from index.html) ================= */
  var navPill = document.getElementById('nav-pill');
  var navLinks = document.querySelectorAll('.nav-link');
  var navContainer = navPill ? navPill.parentElement : null;
  var mobileToggle = document.getElementById('mobile-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var menuIcon = document.getElementById('menu-icon');
  var closeIcon = document.getElementById('close-icon');

  function movePill(element) {
    if (!element || !navPill || !navContainer) return;
    var containerRect = navContainer.getBoundingClientRect();
    var rect = element.getBoundingClientRect();
    navPill.style.width = rect.width + 'px';
    navPill.style.transform = 'translate3d(' + (rect.left - containerRect.left) + 'px, -50%, 0)';
    navPill.style.opacity = '1';
  }

  window.addEventListener('load', function () {
    var active = document.querySelector('.nav-link[data-active="true"]');
    if (active) movePill(active);
  });

  navLinks.forEach(function (link) {
    link.addEventListener('mouseenter', function () { movePill(link); });
    link.addEventListener('mouseleave', function () {
      var active = document.querySelector('.nav-link[data-active="true"]');
      if (active) movePill(active);
    });
  });

  window.addEventListener('scroll', function () {
    var header = document.querySelector('header');
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add('cosmic-glow');
      header.style.backgroundColor = 'rgba(17, 20, 21, 0.95)';
    } else {
      header.classList.remove('cosmic-glow');
      header.style.backgroundColor = 'rgba(17, 20, 21, 0.4)';
    }
  }, { passive: true });

  window.addEventListener('resize', function () {
    var active = document.querySelector('.nav-link[data-active="true"]');
    if (active) movePill(active);
    if (window.innerWidth >= 1024 && mobileMenu) {
      mobileMenu.classList.remove('active');
      if (menuIcon) menuIcon.classList.remove('hidden');
      if (closeIcon) closeIcon.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }, { passive: true });

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', function () {
      var isActive = mobileMenu.classList.toggle('active');
      if (menuIcon) menuIcon.classList.toggle('hidden', isActive);
      if (closeIcon) closeIcon.classList.toggle('hidden', !isActive);
      document.body.style.overflow = isActive ? 'hidden' : '';
      mobileToggle.setAttribute('aria-expanded', String(isActive));
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ================= Init ================= */

  /* Project count in the Selected Work intro, derived from the grid. */
  var projectCountEl = document.getElementById('project-count');
  if (projectCountEl) {
    var totalProjects = document.querySelectorAll('#project-grid .pf-card').length;
    projectCountEl.textContent = (totalProjects < 10 ? '0' : '') + totalProjects;
  }

  var params = new URLSearchParams(window.location.search);
  if (params.get('gallery') && PROJECTS[params.get('gallery')]) {
    openGallery(params.get('gallery'), parseInt(params.get('index') || '0', 10) || 0);
  } else if (params.get('project') && PROJECTS[params.get('project')]) {
    openDetail(params.get('project'));
  }
})();
