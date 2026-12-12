document.addEventListener('DOMContentLoaded', () => {
  // --- Auto-Sliding Solution & Process Carousels ---
  const setupAutoCarousel = (container, selector, intervalMs) => {
    if (!container) return;
    const items = Array.from(container.querySelectorAll(selector));
    if (items.length < 2) return;

    let index = 0;
    let timer = null;

    const stepSize = () => {
      const first = items[0];
      if (!first) return 0;
      const gap = parseFloat(getComputedStyle(container).gap) || 0;
      return first.getBoundingRect ? 0 : first.getBoundingClientRect().width + gap;
    };

    const goNext = () => {
      if (container.scrollWidth <= container.clientWidth) return;
      index += 1;
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 8) {
        index = 0;
      }
      container.scrollTo({ left: index * stepSize(), behavior: 'smooth' });
    };

    const start = () => {
      if (!timer) timer = window.setInterval(goNext, intervalMs);
    };
    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };

    container.addEventListener('mouseenter', stop);
    container.addEventListener('mouseleave', start);
    container.addEventListener('focusin', stop);
    container.addEventListener('focusout', start);
    start();
  };

  setupAutoCarousel(document.querySelector('.services-u-grid'), '.service-card', 3600);
  setupAutoCarousel(document.querySelector('.process-pipeline'), '.process-step-card', 4200);
  setupAutoCarousel(document.querySelector('.process-framework-container'), '.process-framework-card', 4500);

  // --- Navbar Scroll Effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Menu Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // --- Smooth Scroll Active Link Highlighting ---
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    try {
      let current = '';
      const scrollPos = window.scrollY || window.pageYOffset || 0;
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollPos >= (sectionTop - 150)) {
          current = section.getAttribute('id') || '';
        }
      });

      navItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href');
        if (href && href.startsWith('#') && href.slice(1) === current) {
          item.classList.add('active');
        }
      });
    } catch (e) {
      console.error(e);
    }
  });

  // --- Live Search & Category Filter for Services (U-Shaped Stage) ---
  const searchInput = document.getElementById('service-search');
  const servicesStage = document.getElementById('services-u-stage');
  const serviceCards = document.querySelectorAll('.services-u-grid .service-card, .services-grid .service-card');
  const filterBtns = document.querySelectorAll('.service-filter-btn');
  const serviceSearchEmpty = document.getElementById('service-search-empty');
  let activeCategory = 'all';

  function applyServiceFilters() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const isFiltered = activeCategory !== 'all' || query.length > 0;
    if (servicesStage) {
      servicesStage.classList.toggle('is-filtered', isFiltered);
    }

    let visibleCount = 0;
    serviceCards.forEach(card => {
      const titleEl = card.querySelector('h3');
      const descEl = card.querySelector('p');
      const cardCategory = card.getAttribute('data-category') || '';
      const title = titleEl ? titleEl.textContent.toLowerCase() : '';
      const desc = descEl ? descEl.textContent.toLowerCase() : '';

      const matchesSearch = !query || title.includes(query) || desc.includes(query);
      const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;

      if (matchesSearch && matchesCategory) {
        card.style.display = 'flex';
        card.style.opacity = '1';
        card.classList.add('is-visible');
        visibleCount++;
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
      }
    });

    if (serviceSearchEmpty) {
      serviceSearchEmpty.classList.toggle('visible', visibleCount === 0);
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyServiceFilters);
  }

  if (filterBtns) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-filter') || 'all';
        applyServiceFilters();
      });
    });
  }

  // --- Interactive Showcase Mockup Tabs ---
  const tabDevice = document.getElementById('tab-mockup-device');
  const tabDashboard = document.getElementById('tab-mockup-dashboard');
  const mockupImg = document.getElementById('mockup-display-img');

  if (tabDevice && tabDashboard && mockupImg) {
    tabDevice.addEventListener('click', () => {
      tabDevice.classList.add('active');
      tabDashboard.classList.remove('active');
      mockupImg.style.opacity = '0';
      setTimeout(() => {
        mockupImg.src = 'assets/mockup.jpg';
        mockupImg.alt = 'Responsive device view mockups';
        mockupImg.style.opacity = '1';
      }, 150);
    });

    tabDashboard.addEventListener('click', () => {
      tabDashboard.classList.add('active');
      tabDevice.classList.remove('active');
      mockupImg.style.opacity = '0';
      setTimeout(() => {
        mockupImg.src = 'assets/dashboard_mockup.jpg';
        mockupImg.alt = '3D Holographic Analytics Dashboard';
        mockupImg.style.opacity = '1';
      }, 150);
    });
  }

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(other => other.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // --- Pill Checkboxes & Radio Listeners ---
  document.querySelectorAll('.pill-check-label').forEach(label => {
    label.addEventListener('click', (e) => {
      const radio = label.querySelector('input[type="radio"]');
      if (radio) {
        radio.checked = true;
        const parentGroup = label.closest('.pill-radio-group');
        if (parentGroup) {
          parentGroup.querySelectorAll('.pill-check-label').forEach(l => l.classList.remove('selected'));
        }
        label.classList.add('selected');
      } else {
        const checkbox = label.querySelector('input[type="checkbox"]');
        if (checkbox) {
          setTimeout(() => {
            if (checkbox.checked) {
              label.classList.add('selected');
            } else {
              label.classList.remove('selected');
            }
          }, 10);
        }
      }
    });
  });

  // --- Form Submission & Booking Modal ---
  const bookingForm = document.getElementById('booking-form');
  const successModal = document.getElementById('success-modal');
  const closeModalBtn = document.getElementById('close-modal');
  
  if (bookingForm && successModal) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get values
      const name = document.getElementById('client-name') ? document.getElementById('client-name').value : 'Client';
      const email = document.getElementById('client-email') ? document.getElementById('client-email').value : '';
      const phone = document.getElementById('client-phone') ? document.getElementById('client-phone').value : '';
      const company = document.getElementById('client-company') ? document.getElementById('client-company').value : '';
      const social = document.getElementById('client-social') ? document.getElementById('client-social').value : '';
      const notes = document.getElementById('client-notes') ? document.getElementById('client-notes').value : '';
      
      // Get service
      let servicesStr = '';
      const serviceSelect = document.getElementById('client-service');
      if (serviceSelect && serviceSelect.value) {
        servicesStr = serviceSelect.value;
      } else {
        const checkedServices = [];
        document.querySelectorAll('input[name="services"]:checked').forEach(cb => {
          checkedServices.push(cb.value);
        });
        servicesStr = checkedServices.length > 0 ? checkedServices.join(', ') : 'Custom Project';
      }
      
      // Get budget
      let budgetVal = '';
      const budgetSelect = document.getElementById('client-budget');
      if (budgetSelect && budgetSelect.value) {
        budgetVal = budgetSelect.value;
      } else {
        const checkedBudget = document.querySelector('input[name="budget"]:checked');
        budgetVal = checkedBudget ? checkedBudget.value : '₹35K – ₹50K';
      }
      
      // Generate Booking ID
      const bookingId = 'ZYLO-' + Math.floor(100000 + Math.random() * 900000);
      
      // Populate receipt
      if (document.getElementById('receipt-id')) document.getElementById('receipt-id').textContent = bookingId;
      if (document.getElementById('receipt-name')) document.getElementById('receipt-name').textContent = name + (company ? ` (${company})` : '');
      if (document.getElementById('receipt-service')) document.getElementById('receipt-service').textContent = servicesStr;
      if (document.getElementById('receipt-price')) document.getElementById('receipt-price').textContent = budgetVal;
      
      // Save to localStorage
      const bookingData = {
        bookingId,
        name: name + (company ? ` (${company})` : ''),
        email,
        phone: phone + (social ? ` | ${social}` : ''),
        service: servicesStr,
        price: budgetVal,
        advance: '₹15,000',
        remaining: '₹20,000',
        notes: notes,
        status: 'Pending',
        timestamp: new Date().toISOString()
      };
      
      let currentBookings = [];
      try {
        currentBookings = JSON.parse(localStorage.getItem('zylo_bookings')) || [];
        if (!Array.isArray(currentBookings)) currentBookings = [];
      } catch (err) {
        currentBookings = [];
      }
      currentBookings.push(bookingData);
      localStorage.setItem('zylo_bookings', JSON.stringify(currentBookings));
      
      // Show Modal
      successModal.classList.add('active');
      
      // Reset Form
      bookingForm.reset();
    });
  }
  
  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
    });
    
    // Close modal on click outside content
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('active');
      }
    });
  }

  // --- Scroll Animations (Intersection Observer + 360° Choreography) ---
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fadeElements = document.querySelectorAll('.fade-in');
  const revealElements = document.querySelectorAll('.reveal-u, .reveal-zigzag-left, .reveal-zigzag-right, .reveal-collage');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observerOptions = {
      root: null,
      threshold: 0.08,
      rootMargin: '0px 0px -35px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear', 'is-visible');
          entry.target.classList.remove('is-exited');
          if (!entry.target.classList.contains('service-card')) {
            obs.unobserve(entry.target);
          }
        } else if (entry.target.classList.contains('service-card') && entry.boundingClientRect.bottom < 60) {
          entry.target.classList.add('is-exited');
        } else if (entry.target.classList.contains('service-card')) {
          entry.target.classList.remove('is-exited');
        }
      });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
    revealElements.forEach(el => observer.observe(el));

    // Ensure anything already above or inside initial viewport is visible right away
    requestAnimationFrame(() => {
      const vh = window.innerHeight || 800;
      document.querySelectorAll('.fade-in, .reveal-u, .reveal-zigzag-left, .reveal-zigzag-right, .reveal-collage').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          el.classList.add('appear', 'is-visible');
        }
      });
    });
  } else {
    fadeElements.forEach(el => el.classList.add('appear'));
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // --- Top Scroll Progress Bar & Subtle U-Curve Scroll Parallax ---
  const progressFill = document.getElementById('zylo-scroll-progress-fill');
  let scrollRafPending = false;

  function updateScrollEffects() {
    scrollRafPending = false;
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressFill) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressFill.style.width = pct.toFixed(2) + '%';
    }

    if (!prefersReducedMotion && servicesStage && !servicesStage.classList.contains('is-filtered') && window.innerWidth >= 1025) {
      const rect = servicesStage.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom > 0 && rect.top < vh) {
        const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh));
        servicesStage.querySelectorAll('.service-card[data-u-slot]').forEach(card => {
          const slot = parseInt(card.getAttribute('data-u-slot') || '1', 10);
          const isOuter = slot === 1 || slot === 4 || slot === 5 || slot === 8;
          const depth = isOuter ? -16 : 16;
          card.style.setProperty('--u-parallax', (progress * depth).toFixed(1) + 'px');
        });
      }
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }, { passive: true });
  updateScrollEffects();

  // --- Staff Portal Login & Dashboard Logic ---
  const staffPortalTrigger = document.getElementById('staff-portal-trigger');
  const staffPortalDrawerTrigger = document.getElementById('staff-portal-drawer-trigger');
  const staffLoginModal = document.getElementById('staff-login-modal');
  const closeStaffLogin = document.getElementById('close-staff-login');
  const staffLoginForm = document.getElementById('staff-login-form');
  const loginErrorMsg = document.getElementById('login-error-msg');
  
  const staffDashboardModal = document.getElementById('staff-dashboard-modal');
  const closeStaffDashboard = document.getElementById('close-staff-dashboard');
  const staffLogoutBtn = document.getElementById('staff-logout-btn');
  const bookingsListBody = document.getElementById('bookings-list-body');
  const noBookingsMsg = document.getElementById('no-bookings-msg');

  // Open login modal
  const openLogin = (e) => {
    e.preventDefault();
    if (loginErrorMsg) {
      loginErrorMsg.style.display = 'none';
    }
    if (staffLoginModal) {
      staffLoginModal.classList.add('active');
    }
    
    // Auto-close hamburger menu on mobile
    if (menuToggle && navLinks) {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }
  };

  if (staffPortalTrigger && staffLoginModal) {
    staffPortalTrigger.addEventListener('click', openLogin);
  }
  if (staffPortalDrawerTrigger && staffLoginModal) {
    staffPortalDrawerTrigger.addEventListener('click', openLogin);
  }

  // Close login modal
  if (closeStaffLogin && staffLoginModal) {
    closeStaffLogin.addEventListener('click', () => {
      staffLoginModal.classList.remove('active');
    });
  }

  // Perform Login
  if (staffLoginForm) {
    staffLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('staff-email').value.trim();
      const password = document.getElementById('staff-password').value;

      if ((email === 'supportzylo.digital@gmail.com' || email === 'info@zylo.digital') && password === 'zylo@123@') {
        // Success
        staffLoginModal.classList.remove('active');
        staffLoginForm.reset();
        loginErrorMsg.style.display = 'none';
        
        // Open Dashboard & render
        renderStaffBookings();
        staffDashboardModal.classList.add('active');
      } else {
        // Fail
        loginErrorMsg.style.display = 'block';
      }
    });
  }

  // Render bookings in table
  function renderStaffBookings() {
    if (!bookingsListBody) return;
    
    let bookings = [];
    try {
      bookings = JSON.parse(localStorage.getItem('zylo_bookings')) || [];
      if (!Array.isArray(bookings)) bookings = [];
    } catch (err) {
      bookings = [];
    }
    // Update metrics cards
    const metricTotal = document.getElementById('metric-total-bookings');
    const metricConfirmed = document.getElementById('metric-confirmed-bookings');
    if (metricTotal) {
      metricTotal.textContent = bookings.length;
    }
    if (metricConfirmed) {
      const confirmedCount = bookings.filter(b => b.status === 'Confirmed').length;
      metricConfirmed.textContent = confirmedCount;
    }

    bookingsListBody.innerHTML = '';

    if (bookings.length === 0) {
      document.getElementById('staff-bookings-table').style.display = 'none';
      noBookingsMsg.style.display = 'block';
    } else {
      document.getElementById('staff-bookings-table').style.display = 'table';
      noBookingsMsg.style.display = 'none';

      bookings.forEach((booking, index) => {
        const row = document.createElement('tr');
        
        // Format timestamp
        const dateObj = new Date(booking.timestamp);
        const formattedDate = dateObj.toLocaleDateString() + ' ' + dateObj.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        // Status tag
        const isConfirmed = booking.status === 'Confirmed';
        const statusBadge = isConfirmed 
          ? `<span style="background: rgba(34, 197, 94, 0.15); color: #22c55e; border: 1px solid rgba(34, 197, 94, 0.3); padding: 0.25rem 0.6rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700; display: inline-block;">Confirmed</span>`
          : `<span style="background: rgba(234, 179, 8, 0.15); color: #eab308; border: 1px solid rgba(234, 179, 8, 0.3); padding: 0.25rem 0.6rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700; display: inline-block;">Pending</span>`;

        // Action buttons
        const confirmBtnHTML = isConfirmed 
          ? `<button class="btn-confirm" disabled style="background: rgba(255, 255, 255, 0.03); color: rgba(255, 255, 255, 0.2); border: 1px solid rgba(255, 255, 255, 0.05); padding: 0.45rem 0.9rem; border-radius: 6px; font-size: 0.8rem; font-weight: 600; cursor: not-allowed; margin-right: 0.5rem;">Confirmed</button>`
          : `<button class="btn-confirm" data-index="${index}" style="background: rgba(34, 197, 94, 0.1); color: #22c55e; border: 1px solid rgba(34, 197, 94, 0.25); padding: 0.45rem 0.9rem; border-radius: 6px; font-size: 0.8rem; font-weight: 600; cursor: pointer; margin-right: 0.5rem; transition: all 0.2s ease;" onmouseover="this.style.background='#22c55e'; this.style.color='#000'; this.style.boxShadow='0 0 10px rgba(34,197,94,0.4)';" onmouseout="this.style.background='rgba(34, 197, 94, 0.1)'; this.style.color='#22c55e'; this.style.boxShadow='none';">Confirm</button>`;

        row.innerHTML = `
          <td style="padding: 1rem; font-weight:700; color:var(--primary);">${booking.bookingId}</td>
          <td style="padding: 1rem; color:#fff;">${booking.name}</td>
          <td style="padding: 1rem; line-height:1.4;">
            <span style="color:#fff;">${booking.email}</span><br>
            <span style="color:var(--text-muted); font-size:0.8rem;">${booking.phone}</span>
          </td>
          <td style="padding: 1rem; color:#fff;">${booking.service}</td>
          <td style="padding: 1rem;">${statusBadge}</td>
          <td style="padding: 1rem; color:var(--text-muted);">${formattedDate}</td>
          <td style="padding: 1rem; text-align:center;">
            ${confirmBtnHTML}
            <button class="btn-delete" data-index="${index}">Delete</button>
          </td>
        `;
        bookingsListBody.appendChild(row);
      });

      // Add delete handlers
      const deleteButtons = bookingsListBody.querySelectorAll('.btn-delete');
      deleteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
          const idx = e.target.getAttribute('data-index');
          deleteBooking(idx);
        });
      });

      // Add confirm handlers
      const confirmButtons = bookingsListBody.querySelectorAll('.btn-confirm');
      confirmButtons.forEach(btn => {
        if (!btn.disabled) {
          btn.addEventListener('click', (e) => {
            const idx = e.target.getAttribute('data-index');
            confirmBooking(idx);
          });
        }
      });
    }
  }

  // Confirm booking function
  function confirmBooking(idx) {
    let bookings = [];
    try {
      bookings = JSON.parse(localStorage.getItem('zylo_bookings')) || [];
      if (!Array.isArray(bookings)) bookings = [];
    } catch (err) {
      bookings = [];
    }
    
    if (bookings[idx]) {
      bookings[idx].status = 'Confirmed';
    }
    localStorage.setItem('zylo_bookings', JSON.stringify(bookings));
    renderStaffBookings();
  }

  // Delete booking function
  function deleteBooking(idx) {
    let bookings = [];
    try {
      bookings = JSON.parse(localStorage.getItem('zylo_bookings')) || [];
      if (!Array.isArray(bookings)) bookings = [];
    } catch (err) {
      bookings = [];
    }
    bookings.splice(idx, 1);
    localStorage.setItem('zylo_bookings', JSON.stringify(bookings));
    renderStaffBookings();
  }

  // Close Dashboard
  if (closeStaffDashboard && staffDashboardModal) {
    closeStaffDashboard.addEventListener('click', () => {
      staffDashboardModal.classList.remove('active');
    });
  }

  // Sign out Dashboard
  if (staffLogoutBtn && staffDashboardModal) {
    staffLogoutBtn.addEventListener('click', () => {
      staffDashboardModal.classList.remove('active');
    });
  }

  // Close modals on clicking outside content
  if (staffLoginModal) {
    staffLoginModal.addEventListener('click', (e) => {
      if (e.target === staffLoginModal) {
        staffLoginModal.classList.remove('active');
      }
    });
  }
  if (staffDashboardModal) {
    staffDashboardModal.addEventListener('click', (e) => {
      if (e.target === staffDashboardModal) {
        staffDashboardModal.classList.remove('active');
      }
    });
  }

  // --- Automatic Theme Accent Color Cycle ---
  const colors = [
    { primary: '#84cc16', glow: 'rgba(132, 204, 22, 0.15)', glowStrong: 'rgba(132, 204, 22, 0.4)', glowBorder: 'rgba(132, 204, 22, 0.3)' }, // Lime Green
    { primary: '#06b6d4', glow: 'rgba(6, 182, 212, 0.15)', glowStrong: 'rgba(6, 182, 212, 0.4)', glowBorder: 'rgba(6, 182, 212, 0.3)' }, // Cyan
    { primary: '#d946ef', glow: 'rgba(217, 70, 239, 0.15)', glowStrong: 'rgba(217, 70, 239, 0.4)', glowBorder: 'rgba(217, 70, 239, 0.3)' }, // Magenta/Purple
    { primary: '#f43f5e', glow: 'rgba(244, 63, 94, 0.15)',  glowStrong: 'rgba(244, 63, 94, 0.4)',  glowBorder: 'rgba(244, 63, 94, 0.3)' },  // Rose
    { primary: '#3b82f6', glow: 'rgba(59, 130, 246, 0.15)', glowStrong: 'rgba(59, 130, 246, 0.4)', glowBorder: 'rgba(59, 130, 246, 0.3)' }  // Blue
  ];
  
  let colorIndex = 0;
  setInterval(() => {
    colorIndex = (colorIndex + 1) % colors.length;
    const nextColor = colors[colorIndex];
    document.documentElement.style.setProperty('--primary', nextColor.primary);
    document.documentElement.style.setProperty('--primary-glow', nextColor.glow);
    document.documentElement.style.setProperty('--primary-glow-strong', nextColor.glowStrong);
    document.documentElement.style.setProperty('--border-glow', nextColor.glowBorder);
  }, 4000); // changes color every 4 seconds

  // --- Live Brand Reach Counter (CounterAPI Dev) ---
  const baselineViews = 2480;
  const reachCountEl = document.getElementById('site-reach-count');
  const metricViewsEl = document.getElementById('metric-site-views');

  function updateViewsUI(views) {
    const formatted = Number(views).toLocaleString();
    if (reachCountEl) {
      reachCountEl.textContent = formatted;
    }
    if (metricViewsEl) {
      metricViewsEl.textContent = formatted;
    }
  }

  // Fallback views simulation in case CounterAPI is blocked or offline
  function fallbackViews() {
    let localHits = parseInt(localStorage.getItem('zylo_simulated_hits') || '0');
    // Increment on first page load per session
    if (!sessionStorage.getItem('zylo_session_viewed')) {
      localHits += 1;
      localStorage.setItem('zylo_simulated_hits', localHits.toString());
      sessionStorage.setItem('zylo_session_viewed', 'true');
    }
    updateViewsUI(baselineViews + localHits);
  }

  // Hit the counter API
  try {
    fetch('https://api.counterapi.dev/v1/zylo_digital_agency/visits/up')
      .then(response => {
        if (!response.ok) throw new Error('API request failed');
        return response.json();
      })
      .then(data => {
        if (data && typeof data.count === 'number') {
          updateViewsUI(baselineViews + data.count);
        } else {
          fallbackViews();
        }
      })
      .catch(err => {
        console.warn('CounterAPI unreachable, using local session counter:', err);
        fallbackViews();
      });
  } catch (err) {
    fallbackViews();
  }

  // --- Pricing View Switcher & Pre-fill Functions ---
  window.switchHomePricing = function(type) {
    const pkgView = document.getElementById('home-pricing-packages');
    const alacarteView = document.getElementById('home-pricing-alacarte');
    const pkgTab = document.getElementById('home-pkg-tab');
    const alacarteTab = document.getElementById('home-alacarte-tab');

    if (type === 'packages') {
      if (pkgView) pkgView.style.display = 'block';
      if (alacarteView) alacarteView.style.display = 'none';
      if (pkgTab) pkgTab.classList.add('active');
      if (alacarteTab) alacarteTab.classList.remove('active');
    } else {
      if (pkgView) pkgView.style.display = 'none';
      if (alacarteView) alacarteView.style.display = 'block';
      if (pkgTab) pkgTab.classList.remove('active');
      if (alacarteTab) alacarteTab.classList.add('active');
    }
  };

  window.selectPackage = function(pkgName, budgetVal) {
    const notesField = document.getElementById('client-notes');
    if (notesField) {
      notesField.value = `Inquiry for ${pkgName}. ` + (notesField.value || '');
    }
    const serviceSelect = document.getElementById('client-service');
    if (serviceSelect) {
      serviceSelect.value = 'Complete Package';
    }
    const budgetSelect = document.getElementById('client-budget');
    if (budgetSelect) {
      if (budgetVal && budgetVal.includes('35,000')) {
        budgetSelect.value = '₹15K – ₹35K';
      } else if (budgetVal && budgetVal.includes('45,000')) {
        budgetSelect.value = '₹35K – ₹50K';
      } else if (budgetVal && budgetVal.includes('50,000')) {
        budgetSelect.value = '₹50K – ₹1L';
      }
    }
    const radios = document.querySelectorAll('input[name="budget"]');
    radios.forEach(r => {
      if (r.value === budgetVal || (r.value.includes('35,000') && budgetVal.includes('35,000'))) {
        r.checked = true;
        const label = r.closest('.pill-check-label');
        if (label && label.closest('.pill-radio-group')) {
          label.closest('.pill-radio-group').querySelectorAll('.pill-check-label').forEach(l => l.classList.remove('selected'));
          label.classList.add('selected');
        }
      }
    });
  };

  window.selectServiceItem = function(serviceName, budgetVal) {
    const notesField = document.getElementById('client-notes');
    if (notesField) {
      notesField.value = `Selected Service: ${serviceName}. ` + (notesField.value || '');
    }
    const serviceSelect = document.getElementById('client-service');
    if (serviceSelect) {
      const sLower = serviceName.toLowerCase();
      if (sLower.includes('website') || sLower.includes('landing') || sLower.includes('e-commerce')) serviceSelect.value = 'Website';
      else if (sLower.includes('ui/ux') || sLower.includes('app')) serviceSelect.value = 'UI/UX';
      else if (sLower.includes('logo') || sLower.includes('brand') || sLower.includes('motion')) serviceSelect.value = 'Branding / Logo';
      else if (sLower.includes('ai photoshoot') || sLower.includes('ai product') || sLower.includes('ai fashion')) serviceSelect.value = 'AI Photoshoot';
      else if (sLower.includes('cgi') || sLower.includes('3d')) serviceSelect.value = 'CGI / 3D';
      else if (sLower.includes('video') || sLower.includes('reels')) serviceSelect.value = 'Video / Reels';
      else if (sLower.includes('photographer') || sLower.includes('model shoot') || sLower.includes('real photoshoot')) serviceSelect.value = 'Real Model Photoshoot';
      else if (sLower.includes('google ads')) serviceSelect.value = 'Google Ads';
      else if (sLower.includes('meta ads')) serviceSelect.value = 'Meta Ads';
      else if (sLower.includes('instagram')) serviceSelect.value = 'Instagram Management';
      else if (sLower.includes('automation') || sLower.includes('bot')) serviceSelect.value = 'AI Automation';
      else serviceSelect.value = 'Other';
    }
    const budgetSelect = document.getElementById('client-budget');
    if (budgetSelect && budgetVal) {
      if (budgetVal.includes('15') || budgetVal.includes('15K')) budgetSelect.value = '₹15K – ₹35K';
      else if (budgetVal.includes('35') || budgetVal.includes('35K')) budgetSelect.value = '₹35K – ₹50K';
      else if (budgetVal.includes('50') || budgetVal.includes('50K')) budgetSelect.value = '₹50K – ₹1L';
    }
    document.querySelectorAll('input[name="services"]').forEach(cb => {
      if (serviceName.toLowerCase().includes(cb.value.toLowerCase())) {
        cb.checked = true;
        const label = cb.closest('.pill-check-label');
        if (label) label.classList.add('selected');
      }
    });
  };

  // Cookie Consent Banner Initialization
  const cookieBanner = document.getElementById('cookie-consent-banner');
  const acceptCookiesBtn = document.getElementById('accept-cookies-btn');
  const declineCookiesBtn = document.getElementById('decline-cookies-btn');

  if (cookieBanner) {
    const consent = localStorage.getItem('zylo_cookie_consent');
    if (!consent) {
      setTimeout(() => {
        cookieBanner.classList.add('show');
      }, 1200);
    }

    if (acceptCookiesBtn) {
      acceptCookiesBtn.addEventListener('click', () => {
        localStorage.setItem('zylo_cookie_consent', 'all');
        cookieBanner.classList.remove('show');
      });
    }

    if (declineCookiesBtn) {
      declineCookiesBtn.addEventListener('click', () => {
        localStorage.setItem('zylo_cookie_consent', 'essential');
        cookieBanner.classList.remove('show');
      });
    }
  }

  // Hero Video Autoplay Assurance
  const heroVideo = document.querySelector('.hero-image video');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    const tryPlay = () => {
      const p = heroVideo.play();
      if (p !== undefined) {
        p.catch(() => {
          const unlock = () => {
            heroVideo.play().catch(() => {});
          };
          document.addEventListener('click', unlock, { once: true });
          document.addEventListener('touchstart', unlock, { once: true });
        });
      }
    };
    tryPlay();
  }

  // --- Pre-fill Contact Form if Arriving From Pricing Subpage ---
  const pendingPkg = localStorage.getItem('selected_package');
  const pendingRate = localStorage.getItem('selected_service_rate');
  if (pendingPkg && document.getElementById('booking-form')) {
    window.selectPackage(pendingPkg, pendingPkg);
    localStorage.removeItem('selected_package');
  } else if (pendingRate && document.getElementById('booking-form')) {
    window.selectServiceItem(pendingRate, pendingRate);
    localStorage.removeItem('selected_service_rate');
  }

  // --- Shared Modal Open / Close & Body Scroll Lock ---
  function openZyloModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('active');
    document.body.classList.add('zylo-modal-open');
  }

  function closeZyloModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('active');
    if (!document.querySelector('.zylo-modal-overlay.active, .modal-overlay.active')) {
      document.body.classList.remove('zylo-modal-open');
    }
  }

  document.querySelectorAll('.zylo-modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeZyloModal(overlay);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.zylo-modal-overlay.active').forEach(closeZyloModal);
    }
  });

  // --- Who We Work With — Interactive U-Pattern Nodes ---
  const industryNodes = document.querySelectorAll('.u-industry-node');
  const whoTitle = document.getElementById('who-u-selected-title');
  const whoDesc = document.getElementById('who-u-selected-desc');
  const whoBtn = document.getElementById('who-u-inquire-btn');
  const whoCenterpiece = document.getElementById('who-u-centerpiece');

  const industryNarratives = {
    'Fashion & Apparel': 'Tailored websites, AI + real-model lookbooks, CGI reels, and Meta/Google ad funnels built for Fashion & Apparel brands.',
    'E-commerce': 'High-converting online storefronts, scalable 200+ product AI catalog photography, and ROAS-focused paid acquisition.',
    'D2C Brands': 'End-to-end brand identity, thumb-stopping CGI/video ads, and conversion architecture built to scale D2C sales.',
    'Beauty & Cosmetics': 'Luxury product CGI visualisation, AI & studio shoots, and high-retention Instagram Reels + Meta ad campaigns.',
    'Jewellery': 'Precision product aesthetics, macro-grade visual direction, high-trust web storefronts, and targeted buyer campaigns.',
    'Food & Hospitality': 'Appetizing visual reels, modern booking/menu websites, local discovery ads, and cohesive social storytelling.',
    'Real Estate': 'Lead-generating property landing pages, 3D/CGI architectural visuals, Google/Meta lead ads, and AI calling automation.',
    'Professional Services': 'Authoritative brand positioning, fast conversion websites, SEO foundations, and automated appointment booking.',
    'Startups': 'Rapid 14-day launch websites, complete Digital Growth packages (₹15,000 advance), and investor-ready brand identity.',
    'Local Businesses': 'Turnkey digital presence, WhatsApp inquiry triggers, local Google visibility, and transparent milestone pricing.',
    'Growing Enterprises': 'Integrated strategy across Web, UI/UX, AI Automation, CGI content, and full-funnel multi-channel growth.'
  };

  if (industryNodes.length && whoTitle && whoDesc && whoBtn) {
    industryNodes.forEach(node => {
      node.addEventListener('click', () => {
        const name = node.getAttribute('data-industry') || node.textContent.trim();
        industryNodes.forEach(n => n.classList.remove('active'));
        node.classList.add('active');
        whoTitle.textContent = name;
        whoDesc.textContent = industryNarratives[name] || `Integrated web, AI creative, video, and performance marketing built for ${name}.`;
        whoBtn.textContent = `Build for ${name} →`;
        whoBtn.setAttribute('onclick', `selectServiceItem('${name.replace(/'/g, "\\'")} Brand Solution', '₹35,000 Standard')`);
        if (whoCenterpiece) {
          whoCenterpiece.classList.add('has-selection');
        }
      });
    });
  }

  // --- Interactive Service Detail Modal Data & Triggers ---
  const serviceDetailsData = {
    'website-dev': {
      badge: 'Pillar 01 • Web & Digital',
      title: 'Website Design & Development',
      desc: 'Modern, responsive, conversion-focused websites and digital experiences built for fast loading, brand prestige, and seamless client acquisition across all devices.',
      rate: 'Basic Website: ₹15,000 | Highly Professional Website: ₹35,000+ (or included in Growth Packages)',
      fit: 'Startups, D2C, E-commerce, Fashion & Service Brands',
      items: [
        'Website Design & Custom Development',
        'High-Converting Landing Pages',
        'Responsive Mobile-First Architecture',
        'E-commerce Websites & Shopify Stores',
        'Core Web Vitals Speed Optimization (300ms target)',
        'WhatsApp, Contact Enquiry & CRM Integrations'
      ],
      selectLabel: 'Website Design & Development',
      budgetHint: '₹35,000 Standard',
      pageLink: 'services.html#web-digital'
    },
    'ui-ux': {
      badge: 'Pillar 01 • Product UX',
      title: 'UI/UX Design',
      desc: 'Intuitive digital experiences and user journeys designed around customers, user psychology, wireframes, and clear conversion goals.',
      rate: 'Custom Quote (Tailored to screen count & product complexity)',
      fit: 'SaaS, FinTech Apps, E-commerce & Custom Portals',
      items: [
        'User Journey Mapping & UX Research',
        'Interactive Wireframes & Prototypes',
        'Custom Design Systems & Component Kits',
        'Figma Source Deliverables',
        'Conversion Funnel UX Optimization',
        'Mobile & Desktop Adaptive Layouts'
      ],
      selectLabel: 'UI/UX Design',
      budgetHint: '₹25K–₹50K',
      pageLink: 'services.html#web-digital'
    },
    'branding-logo': {
      badge: 'Pillar 02 • Visual Identity',
      title: 'Branding & Logo Design',
      desc: 'Distinctive visual identities, logo motion animations, typography kits, and brand guidelines that create a consistent, recognizable presence.',
      rate: 'Logo Motion Animation from ₹1,000 | Complete Brand Identity: Custom Quote',
      fit: 'New Launches, Rebrands, Fashion & Luxury Labels',
      items: [
        'Brand Strategy & Visual Positioning',
        'Custom Logo Design & Typography Systems',
        'Brand Guidelines & Color Palettes',
        'Logo Motion Animation & Social Intros',
        'Motion Graphics & Campaign Assets',
        'Packaging, Print & Digital Collateral'
      ],
      selectLabel: 'Branding & Logo Design',
      budgetHint: '₹25K–₹50K',
      pageLink: 'services.html#branding'
    },
    'ai-creative': {
      badge: 'Pillar 03 • AI Studio',
      title: 'AI Creative & AI Photoshoots',
      desc: 'Hyper-realistic AI photoshoots for fashion, bridal, apparel, and products—delivering studio visuals at scalable volume and speed.',
      rate: '₹50 / final photo (up to 200 products) | ₹35 / final photo (200+ bulk) | Included in Packages',
      fit: 'E-commerce Catalogs, Apparel, Beauty & D2C Brands',
      items: [
        'AI Photoshoots for up to 200 Products',
        'AI Fashion, Bridal & Model Content',
        'Virtual Studio Backgrounds & Compositions',
        'Product Photography with Custom Lighting',
        'Short-Form AI Video & Model Motion Clips',
        'High-Resolution Export & Basic Retouching'
      ],
      selectLabel: 'AI Photoshoot (Up to 200 Products)',
      budgetHint: '₹25K–₹50K',
      pageLink: 'services.html#ai-creative'
    },
    'cgi-3d': {
      badge: 'Pillar 04 • CGI & 3D',
      title: 'CGI & 3D Content',
      desc: 'Cinematic 3D product visualizations, surreal CGI viral ads, and motion scenes engineered to stop the scroll across social feeds.',
      rate: 'Included in Premium Brand Growth (₹45,000) or Custom Quote',
      fit: 'Product Launches, D2C, Luxury & Viral Social Campaigns',
      items: [
        'CGI Product Advertisement Videos',
        'Photorealistic 3D Product Visualisation',
        '3D Packaging & Unboxing Animations',
        'Surreal Social Media FOOH Concepts',
        'Interactive 3D Web & Motion Assets',
        'Cinematic Camera Movements & Texturing'
      ],
      selectLabel: 'CGI & 3D Content',
      budgetHint: '₹35,000 Standard',
      pageLink: 'services.html#cgi-3d'
    },
    'video-production': {
      badge: 'Pillar 06 • 4K Production',
      title: 'Video Production & Editing',
      desc: 'High-energy short-form Reels, product showcase videos, YouTube cuts, brand films, and commercial ads engineered for attention and conversion.',
      rate: 'Short (0–30s): ₹1,000/video | Mid (30s–5m): ₹1,500/video | Long (5–20m): ₹2,500/video',
      fit: 'Social Media Brands, Creators, Coaches & E-commerce',
      items: [
        'Viral Instagram Reels & Short-Form Formats (9:16)',
        'Product Showcase Videos & Brand Commercials',
        'YouTube, Podcast & Corporate Video Editing',
        'Dynamic Captions, Transitions & Sound Design',
        'Hook Optimization & Content Strategy',
        'Campaign-Ready Multi-Ratio Exports'
      ],
      selectLabel: 'Video Production & Editing',
      budgetHint: '₹25K–₹50K',
      pageLink: 'services.html#video'
    },
    'real-photoshoot': {
      badge: 'Pillar 05 • Studio Production',
      title: 'Real Model & Product Photoshoots',
      desc: 'Professional on-location and studio photoshoots featuring real models, fashion garments, jewelry, and physical products with full creative direction.',
      rate: 'Photographer + Shoot + Editing: ₹15,000 (External venue/model costs separate unless in Premium package)',
      fit: 'Bridal Couture, Fashion Designers, Jewellery & Lifestyle',
      items: [
        'Real Model & Fashion Designer Shoots',
        'Bridal & Heavy Occasion Wear Campaigns',
        'E-commerce Product Catalog Photography',
        'Lifestyle & Editorial Creative Shoots',
        'Studio Lighting, Retouching & Color Grading',
        'Shoot at Client Venue or Agreed Location'
      ],
      selectLabel: 'Photographer + Shoot + Editing',
      budgetHint: '₹25K–₹50K',
      pageLink: 'services.html#photography'
    },
    'performance-ads': {
      badge: 'Pillar 07 • Performance Ads',
      title: 'Google Ads & Meta Ads',
      desc: 'Data-driven advertising campaigns across Google and Meta (Instagram & Facebook) focused on qualified traffic, lead generation, and profitable sales.',
      rate: 'Ads Management: ₹15,000 / month (Ad spend paid directly by client) or Package Included',
      fit: 'Lead-Gen Businesses, E-commerce, Local & Global Brands',
      items: [
        'Google Search, Display & Performance Max Ads',
        'Meta (Instagram & Facebook) Ad Campaigns',
        'Audience Research & Pixel/Tracking Setup',
        'A/B Split Testing for Ad Creatives & Copy',
        'Funnel Optimization & Retargeting Architecture',
        'Continuous Monitoring & ROAS Reporting'
      ],
      selectLabel: 'Google & Meta Ads Management',
      budgetHint: '₹25K–₹50K',
      pageLink: 'services.html#marketing'
    },
    'ai-automation': {
      badge: 'Pillar 08 • AI Automation',
      title: 'AI Automation & Calling Agents',
      desc: 'AI voice calling agents, intelligent chat automations, calendar booking bots, and CRM workflows that qualify leads 24/7.',
      rate: 'AI Calling Agent + Appointment Booking: ₹50,000',
      fit: 'High-Volume Lead Teams, Real Estate, Clinics & Agencies',
      items: [
        'AI Voice Calling Agents for Lead Qualification',
        'Automated Appointment Booking & Calendar Sync',
        '24/7 AI Customer Support Chatbots',
        'WhatsApp Business API Workflows',
        'CRM & Zapier/Make Pipeline Integration',
        'Custom FAQ & Inbound Triage Automation'
      ],
      selectLabel: 'AI Calling Agent + Appointment Booking',
      budgetHint: '₹50K–₹1L',
      pageLink: 'services.html#ai-automation'
    }
  };

  const serviceModal = document.getElementById('service-detail-modal');
  const closeServiceModalBtn = document.getElementById('close-service-modal');
  const serviceModalInquireBtn = document.getElementById('service-modal-inquire');
  let activeServiceKey = null;

  function openServiceModal(serviceId) {
    const data = serviceDetailsData[serviceId];
    if (!data || !serviceModal) return;
    activeServiceKey = serviceId;

    const badgeEl = document.getElementById('service-modal-badge');
    const titleEl = document.getElementById('service-modal-title');
    const descEl = document.getElementById('service-modal-desc');
    const rateEl = document.getElementById('service-modal-rate');
    const fitEl = document.getElementById('service-modal-fit');
    const listEl = document.getElementById('service-modal-list');
    const linkEl = document.getElementById('service-modal-link');

    if (badgeEl) badgeEl.textContent = data.badge;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (rateEl) rateEl.textContent = data.rate;
    if (fitEl) fitEl.textContent = data.fit;
    if (linkEl && window.location.pathname.includes('services.html')) {
      linkEl.setAttribute('href', 'pricing.html');
      linkEl.textContent = 'View Pricing & Packages';
    } else if (linkEl) {
      linkEl.setAttribute('href', data.pageLink);
      linkEl.textContent = 'Full Service Page';
    }
    if (listEl) {
      listEl.innerHTML = data.items.map(item => `<li>${item}</li>`).join('');
    }
    openZyloModal(serviceModal);
  }

  document.querySelectorAll('[data-service-id]').forEach(card => {
    const trigger = (e) => {
      if (e.target.closest('a, button:not(.pkg-inspect-btn)')) return;
      const id = card.getAttribute('data-service-id');
      openServiceModal(id);
    };
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openServiceModal(card.getAttribute('data-service-id'));
      }
    });
  });

  if (closeServiceModalBtn && serviceModal) {
    closeServiceModalBtn.addEventListener('click', () => closeZyloModal(serviceModal));
  }

  if (serviceModalInquireBtn && serviceModal) {
    serviceModalInquireBtn.addEventListener('click', () => {
      const data = serviceDetailsData[activeServiceKey];
      closeZyloModal(serviceModal);
      if (!data) return;
      if (document.getElementById('booking-form')) {
        window.selectServiceItem(data.selectLabel, data.budgetHint);
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        localStorage.setItem('selected_service_rate', data.selectLabel);
        window.location.href = 'index.html#contact';
      }
    });
  }

  // --- Interactive Package Detail Modal Data & Triggers ---
  const packagesData = {
    'digital-growth': {
      badge: '01 • Digital Growth Package',
      title: 'Digital Growth Package',
      price: '₹35,000',
      subtitle: 'Website + AI Content + Social Media + Advertising',
      desc: 'A complete digital package for startups and growing businesses looking to build their online presence and start generating customers.',
      payment: '₹15,000 Advance at project confirmation · ₹20,000 Balance after 30 days',
      duration: '30-Day Growth Cycle (Rapid website launch ~14 days; balance milestone at day 30)',
      revisions: '[Owner Placeholder: Exact revision rounds to be confirmed in project quotation]',
      continuation: '₹20,000 / month optional Digital Growth Continuation after Month 1',
      placeholderNote: 'Owner Note: Exact website page count, revision rounds, and custom milestone dates outside the 30-day cycle can be customized before kickoff.',
      deliverables: [
        'Website: Professional business / brand website, responsive mobile layout, WhatsApp & enquiry trigger, basic on-page SEO metadata',
        'AI Photoshoot: Up to 200 products with product-focused AI visuals, creative backgrounds & basic retouching',
        'Video Content: 15 AI / edited short-form Reels in social-ready 9:16 format with creative hooks',
        'Instagram Management: Handling, content strategy & planning + 10 Social Posts + 10 Carousel Posts',
        'Google + Meta Ads: Campaign setup, audience targeting, optimisation & performance monitoring'
      ],
      additional: 'Best For: Startups, E-commerce, D2C, Local Businesses & Growing Brands. Note: External ad spend, paid software/plugins, models, studios & travel are not included unless specified.',
      selectArg1: 'Digital Growth Package (₹35,000)',
      selectArg2: '₹35,000 Standard',
      storageLabel: 'Digital Growth Package - ₹35,000'
    },
    'premium-brand-growth': {
      badge: '02 • Premium Brand Growth',
      title: 'Premium Brand Growth',
      price: '₹45,000',
      subtitle: 'Website + AI + CGI + Social Media + Ads + Real Model Content',
      desc: 'A complete premium package combining digital presence, AI creative production, CGI content, social media, paid advertising and real-model content.',
      payment: '₹20,000 Advance at project confirmation · ₹25,000 Balance after 30 days',
      duration: '30-Day Full Production & Growth Cycle (Website + Shoot + CGI + Ads rollout)',
      revisions: '[Owner Placeholder: Exact revision rounds to be confirmed in project quotation]',
      continuation: '₹25,000 / month optional Premium Brand Continuation after Month 1',
      placeholderNote: 'Owner Note: Exact shoot venue logistics, model casting fees (if external), and revision limits are finalized with the client prior to kickoff.',
      deliverables: [
        'Website: Professional business / brand website, responsive design, WhatsApp & enquiry integration, basic on-page SEO metadata',
        'AI Photoshoot: Up to 100 products with creative AI compositions, basic retouching & high-res delivery',
        'CGI Video Content: 15 CGI product-focused 3D concept videos, short-form viral formats & motion graphics',
        'Instagram Management: Handling, content strategy & planning + 10 Social Posts + 10 Carousel Posts',
        'Google + Meta Ads: Full setup, audience targeting strategy, optimisation & monitoring',
        'Real Model Content: 5 real model product/fashion shoots with creative direction at client venue or agreed location'
      ],
      additional: 'Best For: Fashion, Apparel, Beauty, Lifestyle, E-commerce, D2C & Product Brands. Note: Paid ad spend and external studio/travel expenses are separate unless specified.',
      selectArg1: 'Premium Brand Growth Package (₹45,000)',
      selectArg2: '₹50K–₹1L',
      storageLabel: 'Premium Brand Growth Package - ₹45,000'
    }
  };

  const pkgModal = document.getElementById('package-detail-modal');
  const closePkgModalBtn = document.getElementById('close-package-modal');
  const pkgBookBtn = document.getElementById('pkg-modal-book-btn');
  let activePkgKey = null;

  function openPackageModal(pkgId) {
    const pkg = packagesData[pkgId];
    if (!pkg || !pkgModal) return;
    activePkgKey = pkgId;

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    set('pkg-modal-badge', pkg.badge);
    set('pkg-modal-title', pkg.title);
    set('pkg-modal-price', pkg.price);
    set('pkg-modal-subtitle', pkg.subtitle);
    set('pkg-modal-desc', pkg.desc);
    set('pkg-modal-payment', pkg.payment);
    set('pkg-modal-duration', pkg.duration);
    set('pkg-modal-revisions', pkg.revisions);
    set('pkg-modal-continuation', pkg.continuation);
    set('pkg-modal-placeholder-note', pkg.placeholderNote);
    set('pkg-modal-additional', pkg.additional);

    const listEl = document.getElementById('pkg-modal-deliverables');
    if (listEl) {
      listEl.innerHTML = pkg.deliverables.map(item => `<li>${item}</li>`).join('');
    }
    openZyloModal(pkgModal);
  }

  document.querySelectorAll('[data-package-id]').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openPackageModal(card.getAttribute('data-package-id'));
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPackageModal(card.getAttribute('data-package-id'));
      }
    });
  });

  document.querySelectorAll('[data-package-trigger]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openPackageModal(btn.getAttribute('data-package-trigger'));
    });
  });

  if (closePkgModalBtn && pkgModal) {
    closePkgModalBtn.addEventListener('click', () => closeZyloModal(pkgModal));
  }

  if (pkgBookBtn && pkgModal) {
    pkgBookBtn.addEventListener('click', () => {
      const pkg = packagesData[activePkgKey];
      closeZyloModal(pkgModal);
      if (!pkg) return;
      if (document.getElementById('booking-form')) {
        window.selectPackage(pkg.selectArg1, pkg.selectArg2);
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        localStorage.setItem('selected_package', pkg.storageLabel);
        window.location.href = 'index.html#contact';
      }
    });
  }

  // --- Interactive Team Member Profile Modal Data & Triggers ---
  const teamMembersData = {
    bhanu: {
      name: 'Bhanu Prakash Bhatt',
      role: 'Founder & CEO',
      badge: '01 • Executive Leadership',
      photo: 'assets/coo.jpg',
      bio: 'Bhanu leads Zylo Digital’s overall business vision, operations, marketing direction, and growth strategy.',
      responsibilities: [
        'Business & company strategy',
        'Operations oversight',
        'Marketing direction',
        'Google & Meta Ads strategy',
        'AI content & creative strategy',
        'Reels and short-form content direction',
        'AI video & CGI video production',
        'Final business and strategic decisions'
      ]
    },
    manish: {
      name: 'Manish Gola',
      role: 'Co-Founder & CTO',
      badge: '02 • Technology Leadership',
      photo: 'assets/cto.png',
      bio: 'Manish leads Zylo Digital’s technology and digital product development, ensuring that every website and digital experience is technically strong, functional, and user-friendly.',
      responsibilities: [
        'Website design & development',
        'UI/UX design',
        'Website testing & quality assurance',
        'Technical architecture',
        'Website performance',
        'Integrations & technical implementation',
        'IT systems and technology decisions'
      ]
    },
    kumkum: {
      name: 'Kumkum',
      role: 'Head of Technology & AI Automation',
      badge: '03 • Creative Tech & AI',
      photo: 'assets/kumkum.jpg',
      bio: 'Kumkum works across website design, visual technology, logo motion, and AI-powered automation solutions.',
      responsibilities: [
        'Website design support',
        'Logo motion & animation',
        'AI automation',
        'Automation workflows',
        'Creative technology implementation',
        'Technical creative solutions'
      ]
    },
    sonakshi: {
      name: 'Sonakshi Singh',
      role: 'Chief Legal & Compliance Advisor',
      badge: '04 • Legal & Compliance',
      photo: 'assets/sonakshi.jpg',
      bio: 'Sonakshi supports Zylo Digital’s leadership with legal, compliance, documentation, and risk-related decisions.',
      responsibilities: [
        'Legal guidance',
        'Terms & conditions',
        'Privacy and compliance documentation',
        'Contract / agreement review',
        'Risk assessment',
        'Business decisions from a legal perspective',
        'Advising management on what is legally appropriate'
      ]
    },
    harsh: {
      name: 'Harsh Shukla',
      role: 'Head of Operations & Sales',
      badge: '05 • Operations & Growth',
      photo: 'assets/harsh.jpg',
      bio: 'Harsh manages client acquisition and sales operations, from understanding a prospect’s business challenges to identifying the right Zylo solution.',
      responsibilities: [
        'Client outreach',
        'Lead generation',
        'Understanding client pain points',
        'Requirement discovery',
        'Solution mapping',
        'Sales strategy',
        'Client acquisition',
        'Building valuable client relationships',
        'Revenue-focused opportunities'
      ]
    },
    dhiraj: {
      name: 'Dhiraj Singh Kaira',
      role: 'Head of Marketing & Client Solutions',
      badge: '06 • Marketing & Client Solutions',
      photo: 'assets/dhiraj.jpg',
      bio: 'Dhiraj works directly with clients to understand their requirements and convert them into clear project proposals and quotations.',
      responsibilities: [
        'Client meetings & visits',
        'Requirement understanding',
        'Project discussions',
        'Service recommendations',
        'Quotation preparation',
        'Proposal presentation',
        'Client coordination',
        'Marketing support'
      ]
    }
  };

  const teamModal = document.getElementById('team-profile-modal');
  const closeTeamModalBtn = document.getElementById('close-team-modal');
  const teamContactBtn = document.getElementById('team-modal-contact-btn');
  let activeTeamMember = null;

  function openTeamModal(memberId) {
    const m = teamMembersData[memberId];
    if (!m || !teamModal) return;
    activeTeamMember = m;

    const imgEl = document.getElementById('team-modal-img');
    const badgeEl = document.getElementById('team-modal-badge');
    const nameEl = document.getElementById('team-modal-name');
    const roleEl = document.getElementById('team-modal-role');
    const bioEl = document.getElementById('team-modal-bio');
    const respEl = document.getElementById('team-modal-responsibilities');
    const socialsEl = document.getElementById('team-modal-socials');

    if (imgEl) {
      imgEl.src = m.photo;
      imgEl.alt = `${m.name} — ${m.role}`;
    }
    if (badgeEl) badgeEl.textContent = m.badge;
    if (nameEl) nameEl.textContent = m.name;
    if (roleEl) roleEl.textContent = m.role;
    if (bioEl) bioEl.textContent = m.bio;
    if (respEl) {
      respEl.innerHTML = m.responsibilities.map(r => `<li>${r}</li>`).join('');
    }
    if (socialsEl) {
      socialsEl.innerHTML = `
        <a href="mailto:supportzylo.digital@gmail.com" class="team-social-chip">✉ Email Zylo Desk</a>
        <a href="https://chat.whatsapp.com/LmsbxYjfmTfBS5mzSGJ30m" target="_blank" rel="noopener noreferrer" class="team-social-chip">💬 WhatsApp</a>
        <a href="https://www.instagram.com/zylodigital.in?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" class="team-social-chip">📸 Instagram</a>
        <a href="https://www.facebook.com/share/19brAuToth/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" class="team-social-chip">✦ Facebook</a>
      `;
    }
    openZyloModal(teamModal);
  }

  document.querySelectorAll('[data-team-id]').forEach(card => {
    const id = card.getAttribute('data-team-id');
    card.addEventListener('click', () => openTeamModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openTeamModal(id);
      }
    });
  });

  if (closeTeamModalBtn && teamModal) {
    closeTeamModalBtn.addEventListener('click', () => closeZyloModal(teamModal));
  }

  if (teamContactBtn && teamModal) {
    teamContactBtn.addEventListener('click', () => {
      closeZyloModal(teamModal);
      const label = activeTeamMember ? `Consultation request regarding ${activeTeamMember.name} (${activeTeamMember.role})` : 'Team Consultation';
      if (document.getElementById('booking-form')) {
        const notesField = document.getElementById('client-notes');
        if (notesField) notesField.value = label + '. ';
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        localStorage.setItem('selected_service_rate', label);
        window.location.href = 'contact.html';
      }
    });
  }

  // --- Interactive Entry Intent Popup ("What brings you here?") ---
  const entryModal = document.getElementById('entry-intent-modal');
  const closeEntryBtn = document.getElementById('close-entry-modal');
  const dismissEntryBtn = document.getElementById('dismiss-entry-modal');
  const reopenEntryBtn = document.getElementById('reopen-entry-popup');
  const entryChoicesWrap = document.getElementById('entry-intent-choices');
  const partnershipView = document.getElementById('entry-partnership-view');
  const partnershipBackBtn = document.getElementById('entry-partnership-back');
  const partnershipForm = document.getElementById('partnership-inquiry-form');
  const partnershipSuccess = document.getElementById('partnership-success-state');
  const closePartnerSuccessBtn = document.getElementById('close-partner-success');

  function resetEntryPopupView() {
    if (entryChoicesWrap) entryChoicesWrap.style.display = 'block';
    if (partnershipView) partnershipView.style.display = 'none';
    if (partnershipForm) {
      partnershipForm.style.display = 'block';
      partnershipForm.reset();
    }
    if (partnershipSuccess) partnershipSuccess.style.display = 'none';
  }

  function showEntryPopup() {
    if (!entryModal) return;
    resetEntryPopupView();
    openZyloModal(entryModal);
    try {
      sessionStorage.setItem('zylo_entry_popup_seen', 'true');
    } catch (err) {}
  }

  if (entryModal) {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('zylo_entry_popup_seen') === 'true';
    } catch (err) {}

    if (!alreadySeen && !window.location.hash) {
      setTimeout(() => {
        // Avoid opening over another active modal
        if (!document.querySelector('.zylo-modal-overlay.active, .modal-overlay.active')) {
          showEntryPopup();
        }
      }, 850);
    }

    if (closeEntryBtn) {
      closeEntryBtn.addEventListener('click', () => closeZyloModal(entryModal));
    }
    if (dismissEntryBtn) {
      dismissEntryBtn.addEventListener('click', () => closeZyloModal(entryModal));
    }
    if (reopenEntryBtn) {
      reopenEntryBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showEntryPopup();
      });
    }

    document.querySelectorAll('[data-entry-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-entry-choice');
        if (choice === 'services') {
          closeZyloModal(entryModal);
          const servicesTarget = document.getElementById('services') || document.getElementById('pricing');
          if (servicesTarget) {
            servicesTarget.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.location.href = 'services.html';
          }
        } else if (choice === 'join') {
          closeZyloModal(entryModal);
          window.location.href = 'careers.html#apply';
        } else if (choice === 'partnership') {
          if (entryChoicesWrap) entryChoicesWrap.style.display = 'none';
          if (partnershipView) partnershipView.style.display = 'block';
        }
      });
    });

    if (partnershipBackBtn) {
      partnershipBackBtn.addEventListener('click', () => {
        if (partnershipView) partnershipView.style.display = 'none';
        if (entryChoicesWrap) entryChoicesWrap.style.display = 'block';
      });
    }

    if (partnershipForm) {
      partnershipForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const partnerName = document.getElementById('partner-name')?.value.trim() || 'Partner';
        const partnerCompany = document.getElementById('partner-company')?.value.trim() || '';
        const partnerEmail = document.getElementById('partner-email')?.value.trim() || '';
        const partnerPhone = document.getElementById('partner-phone')?.value.trim() || '';
        const partnerType = document.getElementById('partner-type')?.value || 'Strategic Partnership';
        const partnerNotes = document.getElementById('partner-notes')?.value.trim() || '';
        const refId = 'ZYLO-PART-' + Math.floor(100000 + Math.random() * 900000);

        // Save to dedicated partnerships list AND bookings list for Staff Dashboard visibility
        try {
          const partners = JSON.parse(localStorage.getItem('zylo_partnerships') || '[]');
          partners.push({
            refId,
            name: partnerName,
            company: partnerCompany,
            email: partnerEmail,
            phone: partnerPhone,
            type: partnerType,
            notes: partnerNotes,
            timestamp: new Date().toISOString()
          });
          localStorage.setItem('zylo_partnerships', JSON.stringify(partners));

          const bookings = JSON.parse(localStorage.getItem('zylo_bookings') || '[]');
          if (Array.isArray(bookings)) {
            bookings.push({
              bookingId: refId,
              name: partnerName + (partnerCompany ? ` (${partnerCompany})` : ''),
              email: partnerEmail,
              phone: partnerPhone,
              service: `Partnership: ${partnerType}`,
              price: 'Partnership Inquiry',
              notes: partnerNotes,
              status: 'Pending',
              timestamp: new Date().toISOString()
            });
            localStorage.setItem('zylo_bookings', JSON.stringify(bookings));
          }
        } catch (err) {}

        const refEl = document.getElementById('partner-ref-id');
        if (refEl) refEl.textContent = refId;
        partnershipForm.style.display = 'none';
        if (partnershipSuccess) partnershipSuccess.style.display = 'block';
      });
    }

    if (closePartnerSuccessBtn) {
      closePartnerSuccessBtn.addEventListener('click', () => closeZyloModal(entryModal));
    }
  }
});

/* ==========================================================================
   Zylo Digital - 3D Interactive Fibonacci Particle Sphere & Rainbow Graphics
   ========================================================================== */
(function () {
  'use strict';

  function initOrb() {
    if (window.__zyloOrbInitialized) return;
    window.__zyloOrbInitialized = true;

    let canvas = document.getElementById('particle-orb-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'particle-orb-canvas';
      canvas.className = 'particle-orb-canvas';
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    }
    window.addEventListener('resize', resize, { passive: true });
    resize();

    const getRadius = () => {
      const minDim = Math.min(width, height);
      return width > 900 ? minDim * 0.28 : minDim * 0.35;
    };
    let SPHERE_RADIUS = getRadius();
    window.addEventListener('resize', () => {
      SPHERE_RADIUS = getRadius();
    }, { passive: true });

    // 1. Fibonacci Sphere Particles (340 points)
    const NUM_SPHERE = 340;
    const phi = Math.PI * (3 - Math.sqrt(5)); // ~2.39996323 rad
    const sphereParticles = [];

    for (let i = 0; i < NUM_SPHERE; i++) {
      const y = 1 - (i / (NUM_SPHERE - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      sphereParticles.push({
        x: x,
        y: y,
        z: z,
        baseSize: Math.random() * 2.5 + 1.4,
        hueOffset: (i / NUM_SPHERE) * 120,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.025,
      });
    }

    // 2. Concentric Gyro / Planetary Orbital Rings (140 particles)
    const ringParticles = [];
    const HALF_RINGS = 70;

    // Ring 1: Inclined at ~32 degrees
    for (let i = 0; i < HALF_RINGS; i++) {
      const angle = (i / HALF_RINGS) * Math.PI * 2;
      ringParticles.push({
        ringId: 1,
        angle: angle,
        rMult: 1.38 + Math.sin(i * 3) * 0.06,
        tiltX: 0.55,
        tiltY: 0.2,
        size: Math.random() * 2.6 + 1.6,
        hueOffset: (i / HALF_RINGS) * 90,
      });
    }

    // Ring 2: Polar inclination at -65 degrees
    for (let i = 0; i < HALF_RINGS; i++) {
      const angle = (i / HALF_RINGS) * Math.PI * 2;
      ringParticles.push({
        ringId: 2,
        angle: angle,
        rMult: 1.68 + Math.cos(i * 2) * 0.08,
        tiltX: -1.15,
        tiltY: 0.45,
        size: Math.random() * 2.2 + 1.3,
        hueOffset: 140 + (i / HALF_RINGS) * 100,
      });
    }

    // 3. Floating Ambient Rainbow Micro-Dust (60 particles)
    const ambientDust = [];
    const NUM_DUST = 60;
    for (let i = 0; i < NUM_DUST; i++) {
      ambientDust.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5 - 0.2,
        size: Math.random() * 2.2 + 1.0,
        alpha: Math.random() * 0.5 + 0.2,
        hueOffset: Math.random() * 360,
      });
    }

    // 4. Interactive Mouse Parallax & Physics
    let rotX = 0.2;
    let rotY = 0.35;
    let targetRotX = 0.2;
    let targetRotY = 0.35;
    let mouseX = width / 2;
    let mouseY = height / 2;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const normX = (e.clientX / width - 0.5) * 2;
      const normY = (e.clientY / height - 0.5) * 2;
      targetRotY = normX * 0.95;
      targetRotX = -normY * 0.75;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        const normX = (t.clientX / width - 0.5) * 2;
        const normY = (t.clientY / height - 0.5) * 2;
        targetRotY = normX * 0.95;
        targetRotX = -normY * 0.75;
      }
    }, { passive: true });

    // 5. Scroll-Driven Rainbow Hue Transition
    let currentScrollY = window.scrollY || 0;
    let targetScrollY = window.scrollY || 0;
    let scrollSpeed = 0;
    const baseHue = 84;

    window.addEventListener('scroll', () => {
      targetScrollY = window.scrollY || 0;
    }, { passive: true });

    function rotatePoint3D(x, y, z, rx, ry) {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      return { x: x1, y: y2, z: z2 };
    }

    // 6. High-Performance Render Loop (60 FPS)
    let frame = 0;
    const FOV = 680;

    function render() {
      requestAnimationFrame(render);
      frame++;

      scrollSpeed = (targetScrollY - currentScrollY) * 0.08;
      currentScrollY += scrollSpeed;

      const rainbowHue = (baseHue + currentScrollY * 0.28 + frame * 0.15) % 360;

      if (frame % 3 === 0) {
        document.documentElement.style.setProperty('--rainbow-hue', rainbowHue.toFixed(1));
      }

      rotX += (targetRotX - rotX) * 0.045 + 0.001;
      rotY += (targetRotY - rotY) * 0.045 + 0.0035;

      ctx.clearRect(0, 0, width, height);

      const isDesktop = width > 900;
      const heroX = isDesktop ? width * 0.58 : width * 0.5;
      const heroY = isDesktop ? Math.min(height * 0.46, 440) : height * 0.42;

      const centerX = heroX + Math.sin(frame * 0.008) * 16;
      const centerY = heroY - currentScrollY * 0.22 + Math.cos(frame * 0.01) * 12;

      const scrollProgress = Math.min(1, currentScrollY / 1400);
      const dynamicScale = Math.max(0.65, 1 - scrollProgress * 0.32);

      // Core Nebula Aura
      const auraRadius = SPHERE_RADIUS * 1.65 * dynamicScale;
      const auraGradient = ctx.createRadialGradient(
        centerX, centerY, SPHERE_RADIUS * 0.1 * dynamicScale,
        centerX, centerY, auraRadius
      );
      auraGradient.addColorStop(0, `hsla(${rainbowHue}, 100%, 65%, 0.25)`);
      auraGradient.addColorStop(0.35, `hsla(${(rainbowHue + 45) % 360}, 95%, 55%, 0.12)`);
      auraGradient.addColorStop(0.7, `hsla(${(rainbowHue + 90) % 360}, 90%, 45%, 0.04)`);
      auraGradient.addColorStop(1, 'transparent');

      ctx.fillStyle = auraGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, auraRadius, 0, Math.PI * 2);
      ctx.fill();

      // Project Fibonacci Sphere Particles
      const projectedSphere = [];
      for (let i = 0; i < NUM_SPHERE; i++) {
        const p = sphereParticles[i];
        p.pulsePhase += p.pulseSpeed;
        const breathing = Math.sin(p.pulsePhase) * 6;
        const currentR = SPHERE_RADIUS + breathing;

        const px = p.x * currentR;
        const py = p.y * currentR;
        const pz = p.z * currentR;

        const rot = rotatePoint3D(px, py, pz, rotX, rotY);
        const scale = FOV / (FOV + rot.z);

        projectedSphere.push({
          x2d: centerX + rot.x * scale * dynamicScale,
          y2d: centerY + rot.y * scale * dynamicScale,
          z: rot.z,
          size: p.baseSize * scale * dynamicScale,
          hue: (rainbowHue + p.hueOffset) % 360,
        });
      }

      // Project Concentric Gyro / Planetary Orbital Rings
      const projectedRings = [];
      const ringSpeed1 = frame * 0.009;
      const ringSpeed2 = -frame * 0.007;

      for (let i = 0; i < ringParticles.length; i++) {
        const rp = ringParticles[i];
        const curAngle = rp.angle + (rp.ringId === 1 ? ringSpeed1 : ringSpeed2);
        const r = SPHERE_RADIUS * rp.rMult;

        let rx = Math.cos(curAngle) * r;
        let rz = Math.sin(curAngle) * r;
        let ry = 0;

        if (rp.ringId === 1) {
          ry = rz * Math.sin(rp.tiltX);
          rz = rz * Math.cos(rp.tiltX);
        } else {
          ry = rx * Math.sin(rp.tiltX);
          rx = rx * Math.cos(rp.tiltX);
        }

        const rot = rotatePoint3D(rx, ry, rz, rotX, rotY);
        const scale = FOV / (FOV + rot.z);

        projectedRings.push({
          x2d: centerX + rot.x * scale * dynamicScale,
          y2d: centerY + rot.y * scale * dynamicScale,
          z: rot.z,
          size: rp.size * scale * dynamicScale,
          hue: (rainbowHue + rp.hueOffset) % 360,
        });
      }

      const all3D = [...projectedSphere, ...projectedRings];
      all3D.sort((a, b) => b.z - a.z);

      // Constellation / Neural Lines
      ctx.lineWidth = 0.9;
      for (let i = 0; i < projectedSphere.length; i++) {
        const p1 = projectedSphere[i];
        if (p1.z > 30) continue;

        let connections = 0;
        for (let j = i + 1; j < projectedSphere.length; j++) {
          const p2 = projectedSphere[j];
          if (p2.z > 30) continue;

          const dx = p1.x2d - p2.x2d;
          const dy = p1.y2d - p2.y2d;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 52 * dynamicScale && connections < 2) {
            connections++;
            const lineAlpha = (1 - dist / (52 * dynamicScale)) * 0.35;
            ctx.strokeStyle = `hsla(${p1.hue}, 95%, 65%, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x2d, p1.y2d);
            ctx.lineTo(p2.x2d, p2.y2d);
            ctx.stroke();
          }
        }
      }

      // Draw 3D Particles with Depth Glow
      for (let i = 0; i < all3D.length; i++) {
        const p = all3D[i];
        const depthNorm = (p.z + SPHERE_RADIUS * 1.7) / (SPHERE_RADIUS * 3.4);
        const alpha = Math.max(0.18, Math.min(0.98, 1 - depthNorm * 0.68));

        ctx.beginPath();
        ctx.arc(p.x2d, p.y2d, Math.max(0.8, p.size), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${alpha})`;
        ctx.fill();

        if (p.z < -SPHERE_RADIUS * 0.2) {
          ctx.beginPath();
          ctx.arc(p.x2d, p.y2d, p.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 100%, 75%, ${alpha * 0.28})`;
          ctx.fill();
        }
      }

      // Ambient Floating Rainbow Micro-Dust
      for (let i = 0; i < ambientDust.length; i++) {
        const dust = ambientDust[i];
        dust.x += dust.vx;
        dust.y += dust.vy - scrollSpeed * 0.08;

        if (dust.x < 0) dust.x = width;
        if (dust.x > width) dust.x = 0;
        if (dust.y < 0) dust.y = height;
        if (dust.y > height) dust.y = 0;

        const dustHue = (rainbowHue + dust.hueOffset) % 360;
        ctx.beginPath();
        ctx.arc(dust.x, dust.y, dust.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${dustHue}, 95%, 72%, ${dust.alpha})`;
        ctx.fill();
      }
    }

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOrb);
  } else {
    initOrb();
  }
})();

