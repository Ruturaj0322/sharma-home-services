/**
 * SHARMA HOME SERVICES - MAIN JAVASCRIPT
 * Interactivity, Booking handling, Mobile Navigation, FAQ Accordions
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      
      // Update hamburger icon
      const icon = mobileToggle.querySelector('svg');
      if (icon) {
        if (isOpen) {
          icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>';
        } else {
          icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>';
        }
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('svg');
        if (icon) {
          icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>';
        }
      }
    });
  }

  // 2. Sticky Header Shadow on Scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // 3. FAQ Accordion Handler
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close all others
        faqItems.forEach((other) => other.classList.remove('active'));
        // If it wasn't active, open it
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // 4. Modal Setup
  const modalOverlay = document.getElementById('confirmationModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalSummary = document.getElementById('modalSummary');
  const modalWhatsappLink = document.getElementById('modalWhatsappLink');

  function openConfirmationModal(details) {
    if (modalOverlay) {
      if (modalSummary) {
        modalSummary.innerHTML = `
          <strong>Service:</strong> ${details.service}<br>
          <strong>Name:</strong> ${details.name}<br>
          <strong>Phone:</strong> ${details.phone}<br>
          <strong>Location:</strong> ${details.location}
        `;
      }
      if (modalWhatsappLink) {
        const text = encodeURIComponent(
          `Hello Sharma Home Services, I would like to book a service:\n- Service: ${details.service}\n- Name: ${details.name}\n- Phone: ${details.phone}\n- Area: ${details.location}\n- Notes: ${details.notes || 'Please confirm earliest slot.'}`
        );
        modalWhatsappLink.href = `https://wa.me/919876543210?text=${text}`;
      }
      modalOverlay.classList.add('active');
    }
  }

  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  // 5. Hero Quick Booking Form Handling
  const quickBookingForm = document.getElementById('quickBookingForm');
  if (quickBookingForm) {
    quickBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const service = quickBookingForm.querySelector('[name="service"]')?.value || 'General Home Service';
      const name = quickBookingForm.querySelector('[name="name"]')?.value || 'Customer';
      const phone = quickBookingForm.querySelector('[name="phone"]')?.value || '';
      const location = quickBookingForm.querySelector('[name="location"]')?.value || 'Delhi NCR';

      if (!phone || phone.trim().length < 10) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }

      openConfirmationModal({
        service,
        name,
        phone,
        location,
        notes: 'Requested via Instant Booking Form'
      });

      quickBookingForm.reset();
    });
  }

  // 6. Contact Us Page Detailed Form Handling
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('[name="name"]')?.value || '';
      const phone = contactForm.querySelector('[name="phone"]')?.value || '';
      const email = contactForm.querySelector('[name="email"]')?.value || '';
      const service = contactForm.querySelector('[name="service"]')?.value || 'Inquiry';
      const area = contactForm.querySelector('[name="area"]')?.value || 'Delhi NCR';
      const message = contactForm.querySelector('[name="message"]')?.value || '';

      if (!phone || phone.trim().length < 10) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }

      openConfirmationModal({
        service,
        name,
        phone,
        location: area,
        notes: `${message} (Email: ${email})`
      });

      contactForm.reset();
    });
  }

  // 7. Auto-highlight active link based on current path
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // 8. Service Pre-selection from URL Hash or Query
  const urlParams = new URLSearchParams(window.location.search);
  const requestedService = urlParams.get('service');
  if (requestedService) {
    const serviceSelect = document.querySelector('select[name="service"]');
    if (serviceSelect) {
      serviceSelect.value = requestedService;
    }
  }
});
