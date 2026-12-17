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
      shotsNote: 'Screenshots from the live Avengers Holidays website.',
      images: [
        { src: 'images/avengers1.png', alt: 'Avengers Holidays homepage hero with beach sunset and Together We’re Experts headline', caption: 'Homepage hero — Together We’re Experts.' },
        { src: 'images/avengers2.png', alt: 'Avengers Holidays Destinations page showing Ooty, Kodaikanal and Munnar destination cards', caption: 'Destinations page — Ooty, Kodaikanal, Munnar and more.' },
        { src: 'images/avengers3.png', alt: 'Avengers Holidays Packages page showing tour package cards with prices', caption: 'Packages page — tour packages with durations and per-person pricing.' },
        { src: 'images/avengers4.png', alt: 'Avengers Holidays About page — 12 Years of Exploring South India Together', caption: 'About page — 12 years of exploring South India together.' }
      ]
    },
    'dr-screening-ai': {
      title: 'DR-Screening-AI',
      categoryLabel: 'AI / Machine Learning',
      description: 'AI-powered diabetic retinopathy screening solution with explainable predictions and a mobile application.',
      tech: ['Python', 'MATLAB', 'Flutter'],
      private: true,
      github: null,
      overview: 'DR-Screening-AI is an AI-powered screening solution for diabetic retinopathy. It analyses retinal images, produces a screening prediction with an explanation of the result, and is delivered through a mobile application built with Flutter.',
      problem: 'Diabetic retinopathy screening depends on specialist review of retinal images. Where specialist capacity is limited, manual grading creates bottlenecks and delays, and a bare prediction without explanation is hard for a clinician or patient to act on with confidence.',
      solution: 'A screening pipeline (Python, with MATLAB-based modelling work) that assesses retinal images and returns an explainable prediction. A Flutter mobile application provides the accessible front end for capturing images and viewing screening results.',
      features: [
        'Retinal image screening with an AI model',
        'Explainable predictions accompanying each result',
        'Mobile application built with Flutter',
        'Screening-result view designed for quick review',
        'Structured workstation flow: Quality, Retina and Lesions checks, Explainability, Doctor Review and Report steps'
      ],
      architecture: ['Flutter mobile app', 'Retinal image input & preprocessing', 'Python screening model (MATLAB modelling)', 'Explainable result view'],
      challenges: 'Two challenges shaped the design: making the prediction explainable rather than a bare label, and handling retinal images of varying quality through a mobile capture flow. The application had to keep the screening result understandable for non-specialist users without oversimplifying it.',
      results: 'Delivered an end-to-end screening experience — retinal image in, explainable screening result out — across a Python/MATLAB model pipeline and a Flutter mobile application.',
      shotsNote: 'Screenshot of the NETRIKAN-AI workstation from the live DR-Screening-AI application.',
      images: [
        { src: 'images/drai1.png', alt: 'NETRIKAN-AI workstation for retinal image screening with Quality, Retina, Lesions and Explainability steps', caption: 'NETRIKAN-AI workstation — retinal acquisition with Quality, Retina, Lesions and Explainability analysis steps.' }
      ]
    },
    'minerva-website': {
      /* Content below is based on the live Minerva website and its
         screenshots in images/. Technology stack and architecture remain
         marked pending until verified from the project source. */
      title: 'Minerva Website',
      categoryLabel: 'Web Development',
      description: 'A multi-page restaurant website for Minerva Chettinadu Mess, showcasing its authentic Chettinad cuisine, signature dishes, culinary heritage and restaurant information.',
      tech: ['HTML5', 'CSS3'],
      architecture: ['Homepage', 'Menu page', 'Heritage page', 'Contact Us page'],
      private: true,
      github: null,
      shotsNote: 'Screenshots captured from the live Minerva website.',
      images: [
        { src: 'images/minerva-thumbnail.png', alt: 'Minerva Website homepage hero section', caption: 'Homepage hero — Authentic Flavors from the Heart of Chettinadu.' },
        { src: 'images/Screenshot 2026-12-17 062159.png', alt: 'Minerva Website Menu page showing lunch and dinner menus', caption: 'Menu page — Our Authentic Menu with lunch and dinner items.' },
        { src: 'images/Screenshot 2026-12-17 062217.png', alt: 'Minerva Website Heritage page hero — The Soul of Chettinadu Cooking', caption: 'Heritage page — The Soul of Chettinadu Cooking.' },
        { src: 'images/Screenshot 2026-12-17 062238.png', alt: 'Minerva Website Contact Us page with location, map, phone, email and dining hours', caption: 'Contact Us page — location, map, phone, email and dining hours.' }
      ],
      customSections: [
        { icon: 'description', title: 'Project Overview', html: '<p>Minerva Website is a restaurant website developed for Minerva Chettinadu Mess. It serves as the restaurant’s online presence, allowing visitors to explore its food menu, discover its Chettinad culinary heritage and access important restaurant information.</p><p style="margin-top:0.7rem">The website is organized into four main pages: Home, Menu, Heritage and Contact Us, providing visitors with a convenient way to learn about the restaurant and its offerings.</p>' },
        { icon: 'flag', title: 'Website Purpose', html: '<p>The primary purpose of this website is to present Minerva Chettinadu Mess online and help customers:</p><ul style="margin-top:0.6rem"><li>Discover the restaurant and its authentic Chettinad cuisine.</li><li>Explore available lunch and dinner dishes with prices.</li><li>Learn about the restaurant’s culinary heritage.</li><li>Find the restaurant’s location and directions.</li><li>Access phone, email and dining-hour information.</li><li>Navigate to the online ordering option.</li></ul>' },
        { icon: 'restaurant_menu', title: 'Website Pages & Functionality', html: '<p><strong style="color:#fff">Home Page</strong></p><ul style="margin:0.4rem 0 0.9rem"><li>Restaurant introduction and branding.</li><li>Hero section highlighting authentic Chettinad flavours.</li><li>Navigation to the main website sections.</li><li>Order Online entry point.</li></ul><p><strong style="color:#fff">Menu Page</strong></p><ul style="margin:0.4rem 0 0.9rem"><li>Dedicated lunch and dinner menus.</li><li>Food items with descriptions and prices.</li><li>Visual presentation of signature dishes.</li></ul><p><strong style="color:#fff">Heritage Page</strong></p><ul style="margin:0.4rem 0 0.9rem"><li>Story of Chettinad cuisine.</li><li>Restaurant heritage and culinary traditions.</li><li>Supporting food and heritage imagery.</li></ul><p><strong style="color:#fff">Contact Us Page</strong></p><ul style="margin-top:0.4rem"><li>Restaurant address and location.</li><li>Map and directions.</li><li>Phone number and email.</li><li>Dining hours and visitor information.</li></ul>' },
        { icon: 'code', title: 'Technology Stack', type: 'tech' },
        { icon: 'account_tree', title: 'Website Architecture', type: 'architecture' },
        { icon: 'palette', title: 'Design & User Experience', text: 'Restaurant-focused visual identity with food and heritage photography, consistent navigation across pages, clear presentation of menu items and restaurant details, responsive layouts for supported screen sizes, and easy access to restaurant contact and ordering information.' },
        { icon: 'photo_library', title: 'Project Screenshots', type: 'shots' },
        { icon: 'build', title: 'Development Details', text: 'Developed as a static multi-page website using HTML5 and CSS3. Each page has a dedicated purpose while maintaining consistent branding, navigation and visual presentation.' },
        { icon: 'emoji_events', title: 'Project Deliverables', items: [
          'Complete four-page restaurant website',
          'Homepage with restaurant introduction',
          'Dedicated digital menu',
          'Heritage and restaurant information page',
          'Contact page with location and dining details',
          'Online ordering entry point',
          'Responsive website presentation'
        ] },
        { icon: 'source', title: 'GitHub Repository', type: 'repo' }
      ]
    },
    'staff-scheduling-app': {
      /* Staff Scheduling & Workforce Management platform developed and
         hosted by Effelix. Technologies listed are those used by the
         application. */
      title: 'Staff Scheduling & Workforce Management App',
      categoryLabel: 'Web Application',
      description: 'A mobile-first workforce management platform designed to simplify employee scheduling, availability management, shift coordination and workforce operations.',
      tech: ['JavaScript', 'HTML5', 'CSS3'],
      private: true,
      github: null,
      shotsNote: 'Screenshots from the live Staff Scheduling application.',
      images: [
        { src: 'assets/projects/staff-scheduling-app/cover.png', alt: 'Staff Scheduling — manager weekly schedule dashboard', caption: 'Manager weekly schedule dashboard.' },
        { src: 'assets/projects/staff-scheduling-app/manager-dashboard.png', alt: 'Staff Scheduling — weekly shift assignment grid', caption: 'Weekly shift assignment grid and shift definitions.' },
        { src: 'assets/projects/staff-scheduling-app/employee-mobile.png', alt: 'Staff Scheduling — employee mobile dashboard on a phone-width view', caption: 'Employee mobile dashboard (phone-width view).' },
        { src: 'assets/projects/staff-scheduling-app/availability-screen.png', alt: 'Staff Scheduling — employee availability management', caption: 'Employee availability management.' },
        { src: 'assets/projects/staff-scheduling-app/shift-management.png', alt: 'Staff Scheduling — cover and trade request queue', caption: 'Shift cover and trade request queue.' }
      ],
      customSections: [
        { icon: 'description', title: 'Project Overview', text: 'Staff Scheduling & Workforce Management is a workforce management platform developed and hosted by Effelix AI Innovations for shift-based teams. Managers build and publish the weekly roster, employees manage availability and coordinate cover or trades from a mobile-first view, and working hours are calculated automatically.' },
        { icon: 'problem', title: 'Problem Statement', text: 'Teams that roster staff by spreadsheet, paper or chat threads lose time reconciling availability, late changes and cover requests. Without a single shared view, clashes with employee availability are easy to miss, and working-hours totals have to be tallied and checked by hand.' },
        { icon: 'lightbulb', title: 'Solution', text: 'A hosted web application with two linked views: a manager dashboard for building and publishing the weekly schedule, and an employee dashboard (mobile-first) for availability, cover requests and shift trades. Requests flow into a manager queue, decisions update the roster immediately, and working hours are calculated automatically from shift definitions.' },
        { icon: 'checklist', title: 'System Features', items: [
          'Weekly staff scheduling dashboard (manager grid: employees × Monday–Sunday)',
          'Shift assignment with conflict flagging when an employee is marked unavailable that day',
          'Employee availability management (manager view and employee self-view)',
          'Shift cover requests routed to a manager approval queue',
          'Employee shift trading proposals with manager approval and automatic swap',
          'Employee mobile dashboard (phone-width view of shifts, hours and availability)',
          'Automatic working-hours calculation from shift definitions',
          'Manager and employee role views with separate dashboards',
          'Schedule publishing with Draft/Published status and an in-app notification log'
        ] },
        { icon: 'dashboard', title: 'Manager Dashboard', text: 'The manager view presents the week as an employee-by-day grid where each cell is a shift selector (Off, Morning, Short, Afternoon, Night). Shift definitions and hours appear in a legend below the grid, assignments that clash with marked unavailability are outlined in red, and a working-hours table summarises shifts and total hours per employee. Pending cover and trade requests appear in a queue with approve/decline actions, and the Publish button moves the schedule from Draft to Published and records a notification.' },
        { icon: 'group', title: 'Employee Dashboard', text: 'The employee view is built around a single employee at a time: a shift list for the week with times and hours, a weekly hours total, personal availability toggles, a “Request cover” action on each scheduled shift, and a trade proposal form (choose a colleague and a day). Requests created here appear immediately in the manager queue, keeping employee and manager views in sync.' },
        { icon: 'smartphone', title: 'Mobile Experience', text: 'The employee dashboard is presented in a phone-width frame and stacks into a single column on small screens, with large tap targets for shifts, availability and requests. The manager grid scrolls horizontally on narrow viewports so every day of the week remains reachable. The employee experience is designed mobile-first for on-the-go shift management.' },
        { icon: 'storage', title: 'Database Architecture', html: '<p><strong style="color:#fff">Data model:</strong> employees with manager/staff roles, shift definitions, weekly shift assignments, availability records, cover/trade requests, schedule publish status and notifications. Assignments link an employee to a shift definition for a specific day, availability is stored per employee per day, and requests reference the shifts and employees they affect.</p><p style="margin-top:0.7rem"><strong style="color:#fff">Request workflow:</strong> cover and trade requests move through pending, approved and declined states; approving a cover reassigns the shift to the chosen colleague, approving a trade swaps both employees’ shifts, and publishing a schedule records a notification for the team.</p>' },
        { icon: 'code', title: 'Technology Stack', type: 'tech', extraHtml: '<p style="margin-top:0.8rem">Delivered as a hosted web application, accessible to managers and employees from desktop and mobile browsers.</p>' },
        { icon: 'build', title: 'Development Challenges', text: 'Keeping one shared state consistent across the manager grid, hours totals, request queue and employee view meant every mutation (assign, publish, approve, decline) had to update all dependent panels together. Availability conflict detection, correct cover semantics (reassign) versus trade semantics (swap), and a week grid that stays usable on phone widths without hiding days were the main design problems solved during development.' },
        { icon: 'emoji_events', title: 'Results and Outcomes', text: 'Managers can build and publish the weekly roster from one board while employees manage availability and coordinate cover and trades from mobile. Approving a cover request reassigns the shift to the chosen colleague, approving a trade swaps both schedules, publishing updates the roster status and notifies through the in-app log, and working hours stay calculated automatically from shift definitions.' },
        { icon: 'source', title: 'GitHub Repository', type: 'repo' }
      ]
    },
    'wishmeinvites': {
      /* Real screenshots supplied by the project owner live in images/
         (wishme1-3.png). Content below is based only on what those
         screenshots show; no unverified technologies are claimed. */
      title: 'WishMeInvites',
      categoryLabel: 'Web Development',
      description: 'A digital invitation maker for creating invitation cards, videos and websites in Tamil, English and bilingual designs — personalize free templates and share instantly on WhatsApp.',
      tech: ['React', 'Supabase', 'TypeScript'],
      private: true,
      github: null,
      website: 'https://wishmeinvites.com',
      shotsNote: 'Screenshots captured from the live WishMeInvites website.',
      images: [
        { src: 'images/wishme1.png', alt: 'WishMeInvites homepage hero — Beautiful invitations in minutes', caption: 'Homepage hero — beautiful invitations in minutes (digital invitation maker).' },
        { src: 'images/wishme3.png', alt: 'WishMeInvites Wedding Invitation Card Maker templates page', caption: 'Wedding Invitation Card Maker — template category page (40 templates).' },
        { src: 'images/wishme2.png', alt: 'WishMeInvites Contact page with support email and enquiry form', caption: 'Contact page — support email and enquiry form.' }
      ],
      customSections: [
        { icon: 'description', title: 'Project Overview', text: 'WishMeInvites (wishmeinvites.com) is a digital invitation maker website. Its homepage presents invitation cards, video invitations and invitation websites that users can personalize with their own details and share instantly on WhatsApp, in Tamil, English and bilingual designs.' },
        { icon: 'flag', title: 'Objective', text: 'The objective is to let anyone create a polished event invitation in minutes without design tools or printing delays: choose a template, personalize the details, and share it digitally with guests.' },
        { icon: 'checklist', title: 'Key Features', items: [
          'Invitation cards, video invitations and invitation websites from one platform',
          'Tamil, English and bilingual invitation designs',
          'Template categories including a Wedding Invitation Card Maker with 40 wedding templates',
          'Personalization with event details, then instant sharing on WhatsApp or by link',
          'Downloads in JPG / PDF (HD), as highlighted on the homepage',
          'Free templates with premium designs available — pay only for premium',
          'No login required to start creating, as highlighted on the homepage',
          'Contact page with a support email and an enquiry form routed by topic'
        ] },
        { icon: 'palette', title: 'Design', text: 'The interface uses a festive pink-to-orange gradient identity with temple-inspired motifs, bilingual (Tamil + English) typography, large template-card grids, and a mobile share preview showing WhatsApp, download and copy-link actions.' },
        { icon: 'layers', title: 'Development Approach', text: 'The site is organized around a template-first flow: category pages (such as the Wedding Invitation Card Maker) present filterable template galleries, the creation flow personalizes a chosen design with the user’s event details, and finished invitations are shared via WhatsApp or link, or downloaded as JPG/PDF. Navigation separates Home, Invitation Card Templates, Tamil Invitations, Video Invitations, Web Invitations and Contact.' },
        { icon: 'code', title: 'Technology Stack', type: 'tech' },
        { icon: 'photo_library', title: 'Project Screenshots', type: 'shots' },
        { icon: 'source', title: 'GitHub Repository', type: 'repo', extraHtml: '<p style="margin-top:0.8rem">Live website: <a href="https://wishmeinvites.com" target="_blank" rel="noopener noreferrer" style="color:#e8c39a">wishmeinvites.com</a></p>' }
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

  /* Preload the Minerva and Avengers screenshots at page init so their
     galleries open instantly. The gallery reuses these exact URLs, so
     the browser cache serves them with no duplicate downloads. */
  var minervaImages = [
    'images/minerva-thumbnail.png',
    'images/Screenshot 2026-12-17 062159.png',
    'images/Screenshot 2026-12-17 062217.png',
    'images/Screenshot 2026-12-17 062238.png'
  ];
  var avengersImages = [
    'images/avengers1.png',
    'images/avengers2.png',
    'images/avengers3.png',
    'images/avengers4.png'
  ];
  var wishmeImages = [
    'images/wishme1.png',
    'images/wishme2.png',
    'images/wishme3.png'
  ];
  var drImages = [
    'images/drai1.png'
  ];
  function preloadImages(list) {
    list.forEach(function (src) {
      var preloaded = new Image();
      /* Fall back to a root-relative path if the page is served from a
         subfolder while images/ sits at the deployment root. */
      preloaded.onerror = function () {
        this.onerror = null;
        this.src = '/' + src;
      };
      preloaded.src = src;
    });
  }
  preloadImages(minervaImages);
  preloadImages(avengersImages);
  preloadImages(wishmeImages);
  preloadImages(drImages);

  /* ================= Gallery modal ================= */
  var galleryBackdrop = document.getElementById('gallery-modal');
  var galleryImg = document.getElementById('gallery-image');
  var galleryTitle = document.getElementById('gallery-title');
  var galleryCaption = document.getElementById('gallery-caption');
  var galleryCounter = document.getElementById('gallery-counter');
  var galleryStage = document.getElementById('gallery-stage');
  var galleryThumbs = document.getElementById('gallery-thumbs');
  var gallerySpinner = document.getElementById('gallery-spinner');
  var galleryState = { slug: null, index: 0 };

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
    /* Spinner only while this image is genuinely still loading
       (preloaded/cached images are complete immediately). */
    if (gallerySpinner) {
      gallerySpinner.classList.toggle('is-visible', !(galleryImg.complete && galleryImg.naturalWidth > 0));
    }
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
    renderGallery();
    openModal(galleryBackdrop);
    setUrlParam('gallery', slug);
  }

  function stepGallery(dir) {
    galleryState.index += dir;
    renderGallery();
  }

  var prevBtn = document.getElementById('gallery-prev');
  var nextBtn = document.getElementById('gallery-next');
  if (galleryImg && gallerySpinner) {
    galleryImg.addEventListener('load', function () { gallerySpinner.classList.remove('is-visible'); });
  }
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
