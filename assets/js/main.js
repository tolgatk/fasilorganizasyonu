document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('yil');
  if (yearEl) yearEl.textContent = '2020';

  // Dark Mode Toggle
  const themeToggle = document.querySelector('.theme-toggle');
  const html = document.documentElement;
  
  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', currentTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      
      // Update toggle button icon
      updateThemeIcon(newTheme);
    });
    
    // Set initial icon
    updateThemeIcon(currentTheme);
  }
  
  function updateThemeIcon(theme) {
    const sunIcon = themeToggle.querySelector('.sun-icon');
    const moonIcon = themeToggle.querySelector('.moon-icon');
    
    if (theme === 'dark') {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    } else {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    }
  }

  // Mobile navigation - IMPROVED
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('ana-nav');
  const body = document.body;
  
  if (navToggle && nav) {
    let isMenuOpen = false;
    
    // Create mobile menu overlay
    const overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    overlay.style.pointerEvents = 'none';
    document.body.appendChild(overlay);
    
    // Toggle mobile menu
    navToggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      console.log('Toggle clicked, current state:', isMenuOpen); // Debug
      
      if (isMenuOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (isMenuOpen && !nav.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });
    
    // Close mobile menu when clicking on overlay
    overlay.addEventListener('click', (e) => {
      if (isMenuOpen && e.target === overlay) {
        closeMobileMenu();
      }
    });

    // Close mobile menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMobileMenu();
      }
    });

    // Close mobile menu when clicking on a link
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (isMenuOpen) {
          closeMobileMenu();
        }
      });
    });

    function openMobileMenu() {
      console.log('Opening mobile menu'); // Debug
      isMenuOpen = true;
      nav.setAttribute('data-open', 'true');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.classList.add('active');
      body.classList.add('menu-open');
      body.style.overflow = 'hidden';
      
      // Show overlay
      overlay.classList.add('active');
      
      // Debug: Check menu state after opening
      setTimeout(() => {
        console.log('Menu data-open:', nav.getAttribute('data-open'));
        console.log('Menu right style:', nav.style.right);
        console.log('Menu computed right:', window.getComputedStyle(nav).right);
        console.log('Menu links:', nav.querySelectorAll('a').length);
        nav.querySelectorAll('a').forEach((link, index) => {
          console.log(`Link ${index}:`, link.textContent, 'Color:', window.getComputedStyle(link).color);
        });
      }, 100);
    }

    function closeMobileMenu() {
      console.log('Closing mobile menu'); // Debug
      isMenuOpen = false;
      nav.setAttribute('data-open', 'false');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
      body.classList.remove('menu-open');
      body.style.overflow = '';
      
      // Hide overlay
      overlay.classList.remove('active');
    }

    // Close menu on window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        closeMobileMenu();
      }
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        
        // Close mobile menu if open
        if (nav && nav.getAttribute('data-open') === 'true') {
          closeMobileMenu();
        }
        
        // Smooth scroll to target
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Intersection Observer for animations
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }) : null;

  // Add reveal animation to elements
  const revealElements = document.querySelectorAll('.card, .about-box, .service, .contact-card, .contact-form, .hero-media img, .gallery img');
  revealElements.forEach(el => {
    el.classList.add('reveal');
    if (io) io.observe(el);
  });

  // Add animation styles
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal.in {
      opacity: 1;
      transform: translateY(0);
    }
    
    /* Mobile menu toggle animation */
    .nav-toggle.active .bar:nth-child(1) {
      transform: rotate(45deg) translate(5px, 5px);
    }
    .nav-toggle.active .bar:nth-child(2) {
      opacity: 0;
    }
    .nav-toggle.active .bar:nth-child(3) {
      transform: rotate(-45deg) translate(7px, -6px);
    }
    
    /* Prevent body scroll when menu is open */
    body.menu-open {
      overflow: hidden;
      position: fixed;
      width: 100%;
    }
  `;
  document.head.appendChild(style);

  // Lightbox functionality
  const lightboxLinks = document.querySelectorAll('[data-lightbox]');
  if (lightboxLinks.length) {
    const overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Görsel büyütme');
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.9);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 16px;
      cursor: pointer;
    `;
    
    const img = document.createElement('img');
    img.style.cssText = `
      max-width: 95%;
      max-height: 90%;
      object-fit: contain;
      border-radius: 8px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    `;
    img.alt = '';
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '✕';
    closeBtn.style.cssText = `
      position: absolute;
      top: 20px;
      right: 20px;
      background: rgba(255,255,255,0.2);
      border: none;
      color: white;
      font-size: 24px;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s ease;
    `;
    closeBtn.addEventListener('mouseenter', () => {
      closeBtn.style.backgroundColor = 'rgba(255,255,255,0.3)';
    });
    closeBtn.addEventListener('mouseleave', () => {
      closeBtn.style.backgroundColor = 'rgba(255,255,255,0.2)';
    });
    
    overlay.appendChild(img);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);
    
    const close = () => { 
      overlay.style.display = 'none'; 
      img.src = ''; 
      body.style.overflow = '';
    };
    
    const open = (src) => {
      img.src = src;
      overlay.style.display = 'flex';
      body.style.overflow = 'hidden';
    };
    
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    closeBtn.addEventListener('click', close);
    
    document.addEventListener('keydown', ev => { 
      if (ev.key === 'Escape') close(); 
    });
    
    lightboxLinks.forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const href = a.getAttribute('href');
        if (!href) return;
        open(href);
      });
    });
  }

  // Form enhancements
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      // Add floating label effect
      if (input.value) {
        input.classList.add('has-value');
      }
      
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
        if (input.value) {
          input.classList.add('has-value');
        } else {
          input.classList.remove('has-value');
        }
      });
      
      input.addEventListener('input', () => {
        if (input.value) {
          input.classList.add('has-value');
        } else {
          input.classList.remove('has-value');
        }
      });
    });
  }

  // Performance optimization: Lazy load images
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  // Touch-friendly improvements
  if ('ontouchstart' in window) {
    // Add touch feedback to buttons
    document.querySelectorAll('.btn, .card, .about-box').forEach(el => {
      el.addEventListener('touchstart', () => {
        el.style.transform = 'scale(0.98)';
      });
      
      el.addEventListener('touchend', () => {
        el.style.transform = '';
      });
    });
  }

  // Prevent zoom on double tap (iOS)
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, false);

  // Add loading states
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function() {
      if (this.type === 'submit') {
        const originalText = this.textContent;
        this.textContent = 'Gönderiliyor...';
        this.disabled = true;
        
        // Reset after 3 seconds (for demo purposes)
        setTimeout(() => {
          this.textContent = originalText;
          this.disabled = false;
        }, 3000);
      }
    });
  });
});


