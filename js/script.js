/* ==========================================================================
   Rajoriya Residency — Interactive JavaScript
   Features:
   1. Sticky Header Scroll Shadow + Mobile Hamburger Menu
   2. Hero Rotating Typewriter Tagline (Module 7.5.2 pattern)
   3. Hero Quick-Booking Strip -> Direct WhatsApp Link
   4. Photo Gallery Fullscreen Lightbox Modal (Click + Next/Prev + Esc key)
   5. Scroll-Reveal Animations (IntersectionObserver)
   6. FAQ Accordion Toggle
   7. Rooms Category Filter & Live Stay Tariff Estimator
   8. Contact Booking Inquiry Form Validation & WhatsApp Handoff
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '919644120414';

  // 1. Sticky Header Elevation & Mobile Menu Toggle
  const siteHeader = document.querySelector('.site-header');
  const menuToggle = document.querySelector('#menuToggle');
  const navLinks = document.querySelector('#navLinks');

  window.addEventListener('scroll', () => {
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', window.scrollY > 20);
    }
  });

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Hero Rotating Typewriter Tagline (Module 7.5.2 inspired)
  const heroTypedEl = document.querySelector('#heroTyped');
  if (heroTypedEl) {
    const phrases = [
      'Just 500 Meters from Shri Mahakaleshwar Temple',
      '6 Clean AC Rooms (₹2,000) & 1 Non-AC Room (₹1,500)',
      'Hot Water, Room Service & 24×7 Power Backup',
      'Instant Online & WhatsApp Booking Available'
    ];
    let phraseIdx = 0;
    let charIdx = 0;

    function typeChars() {
      const current = phrases[phraseIdx];
      if (charIdx < current.length) {
        heroTypedEl.textContent += current[charIdx];
        charIdx++;
        setTimeout(typeChars, 55);
      } else {
        setTimeout(eraseChars, 2200);
      }
    }

    function eraseChars() {
      if (charIdx > 0) {
        heroTypedEl.textContent = heroTypedEl.textContent.slice(0, -1);
        charIdx--;
        setTimeout(eraseChars, 22);
      } else {
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(typeChars, 350);
      }
    }

    heroTypedEl.textContent = '';
    typeChars();
  }

  // 3. Hero Quick-Booking Bar -> Instant WhatsApp Booking
  const quickBookForm = document.querySelector('#quickBookForm');
  if (quickBookForm) {
    quickBookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dateVal = document.querySelector('#qbDate').value || 'Flexible Dates';
      const roomVal = document.querySelector('#qbRoom').value;
      const nightsVal = document.querySelector('#qbNights').value || '1';

      const msg =
        `Namaste Rajoriya Residency! I would like to check availability:\n` +
        `Check-in Date: ${dateVal}\n` +
        `Room Type: ${roomVal}\n` +
        `Nights: ${nightsVal}`;

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  // 4. Scroll-Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 5. Interactive Photo Gallery Lightbox
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.querySelector('#lightbox');
  const lightboxImg = document.querySelector('#lightboxImg');
  const lightboxCaption = document.querySelector('#lightboxCaption');
  const lightboxClose = document.querySelector('#lightboxClose');
  const lightboxPrev = document.querySelector('#lightboxPrev');
  const lightboxNext = document.querySelector('#lightboxNext');

  let currentImgIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !galleryItems[index]) return;
    currentImgIndex = index;
    const item = galleryItems[index];
    const img = item.querySelector('img');
    const title = item.getAttribute('data-caption') || img.alt;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = title;
    lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    if (lightbox) lightbox.classList.add('hidden');
  }

  if (galleryItems.length > 0 && lightbox) {
    galleryItems.forEach((item, idx) => {
      item.addEventListener('click', () => openLightbox(idx));
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => {
        openLightbox((currentImgIndex - 1 + galleryItems.length) % galleryItems.length);
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => {
        openLightbox((currentImgIndex + 1) % galleryItems.length);
      });
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') openLightbox((currentImgIndex + 1) % galleryItems.length);
      if (e.key === 'ArrowLeft') openLightbox((currentImgIndex - 1 + galleryItems.length) % galleryItems.length);
    });
  }

  // 6. FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const parentItem = btn.closest('.faq-item');
      const isAlreadyOpen = parentItem.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((item) => item.classList.remove('open'));
      if (!isAlreadyOpen) {
        parentItem.classList.add('open');
      }
    });
  });

  // 7. Rooms Page — Filter Buttons (All / AC / Non-AC)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const roomCards = document.querySelectorAll('.room-card[data-category]');

  if (filterButtons.length > 0 && roomCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedCategory = btn.getAttribute('data-filter');
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        roomCards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          if (selectedCategory === 'all' || cardCategory === selectedCategory) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // 8. Rooms Page — Interactive Stay Tariff Estimator
  const calcRoomType = document.querySelector('#calcRoomType');
  const calcRooms = document.querySelector('#calcRooms');
  const calcNights = document.querySelector('#calcNights');
  const calcTotalEl = document.querySelector('#calcTotal');
  const calcBreakdownEl = document.querySelector('#calcBreakdown');
  const calcMaxNote = document.querySelector('#calcMaxNote');
  const calcWhatsappBtn = document.querySelector('#calcWhatsappBtn');

  const roomRates = {
    ac: { label: 'AC Room', rate: 2000, maxRooms: 6 },
    nonac: { label: 'Non-AC Room', rate: 1500, maxRooms: 1 }
  };

  function updateStayEstimate() {
    if (!calcRoomType || !calcRooms || !calcNights) return;

    const typeKey = calcRoomType.value;
    const roomInfo = roomRates[typeKey];

    calcRooms.max = String(roomInfo.maxRooms);
    let roomsCount = parseInt(calcRooms.value, 10);
    if (isNaN(roomsCount) || roomsCount < 1) roomsCount = 1;
    if (roomsCount > roomInfo.maxRooms) {
      roomsCount = roomInfo.maxRooms;
      calcRooms.value = String(roomsCount);
    }

    let nightsCount = parseInt(calcNights.value, 10);
    if (isNaN(nightsCount) || nightsCount < 1) nightsCount = 1;
    if (nightsCount > 30) {
      nightsCount = 30;
      calcNights.value = '30';
    }

    const totalAmount = roomInfo.rate * roomsCount * nightsCount;

    if (calcMaxNote) {
      calcMaxNote.textContent = `Available inventory: ${roomInfo.maxRooms} ${roomInfo.label}${roomInfo.maxRooms > 1 ? 's' : ''}`;
    }

    if (calcTotalEl) {
      calcTotalEl.textContent = `₹${totalAmount.toLocaleString('en-IN')}`;
    }

    if (calcBreakdownEl) {
      calcBreakdownEl.textContent = `${roomsCount} ${roomInfo.label}${roomsCount > 1 ? 's' : ''} × ${nightsCount} Night${nightsCount > 1 ? 's' : ''} @ ₹${roomInfo.rate.toLocaleString('en-IN')}/night (Check-in 10:00 AM, Check-out 9:00 AM).`;
    }

    if (calcWhatsappBtn) {
      const msg = `Namaste Rajoriya Residency! I would like to book ${roomsCount} ${roomInfo.label}(s) for ${nightsCount} night(s). Estimated tariff: Rs. ${totalAmount}. Please confirm availability.`;
      calcWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  }

  if (calcRoomType && calcRooms && calcNights) {
    calcRoomType.addEventListener('change', updateStayEstimate);
    calcRooms.addEventListener('input', updateStayEstimate);
    calcNights.addEventListener('input', updateStayEstimate);
    updateStayEstimate();
  }

  // 9. Contact Page — Booking Inquiry Form Validation & WhatsApp Handoff
  const bookingForm = document.querySelector('#bookingForm');
  const formFeedback = document.querySelector('#formFeedback');
  const formWhatsappLink = document.querySelector('#formWhatsappLink');

  if (bookingForm && formFeedback) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const guestName = document.querySelector('#guestName').value.trim();
      const guestPhone = document.querySelector('#guestPhone').value.trim();
      const checkInDate = document.querySelector('#checkInDate').value;
      const roomChoice = document.querySelector('#roomChoice').value;
      const nights = document.querySelector('#stayNights').value;
      const guests = document.querySelector('#guestCount').value;
      const notes = document.querySelector('#guestNotes').value.trim();

      const phoneDigits = guestPhone.replace(/\D/g, '');
      if (guestName.length < 2) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please enter a valid full name (at least 2 characters).';
        formFeedback.classList.remove('hidden');
        return;
      }

      if (phoneDigits.length < 10) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please enter a valid 10-digit mobile number.';
        formFeedback.classList.remove('hidden');
        return;
      }

      if (!checkInDate) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please select your expected check-in date.';
        formFeedback.classList.remove('hidden');
        return;
      }

      const summaryMessage =
        `Namaste Rajoriya Residency! Booking Inquiry:\n` +
        `Name: ${guestName}\n` +
        `Phone: ${guestPhone}\n` +
        `Check-in Date: ${checkInDate}\n` +
        `Room Type: ${roomChoice}\n` +
        `Nights: ${nights} | Guests: ${guests}` +
        (notes ? `\nSpecial Request: ${notes}` : '');

      formFeedback.className = 'form-feedback success';
      formFeedback.textContent = `Thank you, ${guestName}! Your booking inquiry for ${roomChoice} (${nights} night(s), Check-in: ${checkInDate}) is ready. Tap the button below to confirm directly on WhatsApp or call +91 96441 20414.`;
      formFeedback.classList.remove('hidden');

      if (formWhatsappLink) {
        formWhatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryMessage)}`;
        formWhatsappLink.classList.remove('hidden');
      }
    });
  }
});
