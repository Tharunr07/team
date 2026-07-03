/**
 * EFFELIX AI INNOVATIONS - Navigation Component
 * Premium glass morphism navigation with scroll effects
 */

(function() {
  'use strict';

  // ==========================================
  // DOM ELEMENTS
  // ==========================================
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav__toggle');
  const mobileMenu = document.querySelector('.nav__mobile-menu');
  const mobileLinks = document.querySelectorAll('.nav__mobile-link');
  const body = document.body;

  // ==========================================
  // STATE
  // ==========================================
  let isMenuOpen = false;
  let lastScrollY = 0;
  let scrollTicking = false;
  const SCROLL_THRESHOLD = 40;

  // ==========================================
  // SCROLL BEHAVIOR
  // ==========================================
  
  /**
   * Handle scroll event with throttling
   * Adds glass effect after scrolling past threshold
   */
  function handleScroll() {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > SCROLL_THRESHOLD) {
          nav.classList.add('nav--scrolled');
        } else {
          nav.classList.remove('nav--scrolled');
        }
        
        lastScrollY = currentScrollY;
        scrollTicking = false;
      });
      
      scrollTicking = true;
    }
  }

  /**
   * Optimized scroll listener
   * Uses passive option for better performance
   */
  function initScrollListener() {
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check initial scroll position
    handleScroll();
  }

  // ==========================================
  // MOBILE MENU
  // ==========================================

  /**
   * Open mobile menu
   */
  function openMenu() {
    isMenuOpen = true;
    
    // Update ARIA attributes
    navToggle.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    
    // Add active classes
    navToggle.classList.add('nav__toggle--active');
    mobileMenu.classList.add('nav__mobile-menu--open');
    
    // Lock body scroll
    body.classList.add('body--menu-open');
    
    // Focus first menu item
    const firstLink = mobileMenu.querySelector('.nav__mobile-link');
    if (firstLink) {
      setTimeout(() => firstLink.focus(), 100);
    }
    
    // Trap focus
    document.addEventListener('keydown', trapFocus);
  }

  /**
   * Close mobile menu
   */
  function closeMenu() {
    isMenuOpen = false;
    
    // Update ARIA attributes
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    
    // Remove active classes
    navToggle.classList.remove('nav__toggle--active');
    mobileMenu.classList.remove('nav__mobile-menu--open');
    
    // Unlock body scroll
    body.classList.remove('body--menu-open');
    
    // Return focus to toggle button
    navToggle.focus();
    
    // Remove focus trap listener
    document.removeEventListener('keydown', trapFocus);
  }

  /**
   * Toggle mobile menu
   */
  function toggleMenu() {
    if (isMenuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  /**
   * Close menu when clicking a link
   */
  function handleMenuLinkClick() {
    if (isMenuOpen) {
      closeMenu();
    }
  }

  /**
   * Trap focus within mobile menu
   */
  function trapFocus(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu();
      return;
    }

    if (e.key !== 'Tab') return;

    const focusableElements = mobileMenu.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }

  /**
   * Close menu when clicking outside
   */
  function handleClickOutside(e) {
    if (isMenuOpen && !nav.contains(e.target)) {
      closeMenu();
    }
  }

  // ==========================================
  // EVENT LISTENERS
  // ==========================================

  /**
   * Initialize all event listeners
   */
  function initEventListeners() {
    // Mobile menu toggle
    if (navToggle) {
      navToggle.addEventListener('click', toggleMenu);
    }

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
      link.addEventListener('click', handleMenuLinkClick);
    });

    // Close menu when clicking outside
    document.addEventListener('click', handleClickOutside);

    // Handle escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMenu();
      }
    });

    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        // Close mobile menu on desktop resize
        if (window.innerWidth > 768 && isMenuOpen) {
          closeMenu();
        }
      }, 250);
    }, { passive: true });
  }

  // ==========================================
  // ACTIVE PAGE DETECTION
  // ==========================================

  /**
   * Set active link based on current URL
   */
  function setActiveLink() {
    const currentPath = window.location.pathname;
    const allLinks = document.querySelectorAll('.nav__link, .nav__mobile-link');
    
    allLinks.forEach(link => {
      const href = link.getAttribute('href');
      
      // Remove active class from all links
      link.classList.remove('nav__link--active', 'nav__mobile-link--active');
      link.removeAttribute('aria-current');
      
      // Add active class to matching link
      if (href === currentPath || (href === '/' && currentPath === '/index.html')) {
        link.classList.add('nav__link--active', 'nav__mobile-link--active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // ==========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ==========================================

  /**
   * Handle smooth scrolling for anchor links
   */
  function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          e.preventDefault();
          
          const navHeight = nav.offsetHeight;
          const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ==========================================
  // KEYBOARD NAVIGATION
  // ==========================================

  /**
   * Enhance keyboard navigation for desktop menu
   */
  function initKeyboardNavigation() {
    const menuItems = document.querySelectorAll('.nav__item');
    
    menuItems.forEach((item, index) => {
      const link = item.querySelector('.nav__link');
      
      if (!link) return;
      
      link.addEventListener('keydown', (e) => {
        const items = Array.from(menuItems);
        const currentIndex = items.indexOf(item);
        
        let newIndex;
        
        switch (e.key) {
          case 'ArrowRight':
            e.preventDefault();
            newIndex = (currentIndex + 1) % items.length;
            items[newIndex].querySelector('.nav__link').focus();
            break;
            
          case 'ArrowLeft':
            e.preventDefault();
            newIndex = (currentIndex - 1 + items.length) % items.length;
            items[newIndex].querySelector('.nav__link').focus();
            break;
            
          case 'Home':
            e.preventDefault();
            items[0].querySelector('.nav__link').focus();
            break;
            
          case 'End':
            e.preventDefault();
            items[items.length - 1].querySelector('.nav__link').focus();
            break;
        }
      });
    });
  }

  // ==========================================
  // PERFORMANCE OPTIMIZATION
  // ==========================================

  /**
   * Debounce function for performance
   */
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Throttle function for scroll events
   */
  function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // ==========================================
  // INITIALIZATION
  // ==========================================

  /**
   * Initialize navigation component
   */
  function init() {
    // Check if navigation exists
    if (!nav) {
      console.warn('Navigation element not found');
      return;
    }

    // Initialize all features
    initScrollListener();
    initEventListeners();
    setActiveLink();
    initSmoothScroll();
    initKeyboardNavigation();

    // Log initialization
    console.log('✅ Navigation initialized');
  }

  // ==========================================
  // START
  // ==========================================

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ==========================================
  // PUBLIC API (for testing)
  // ==========================================
  window.Navigation = {
    open: openMenu,
    close: closeMenu,
    toggle: toggleMenu,
    isOpen: () => isMenuOpen
  };

})();