(function () {
  /* =====================================================================
     0. ALWAYS START FROM HERO ON RELOAD & SMOOTH ANCHOR LINKS
     ===================================================================== */
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
  window.addEventListener('beforeunload', () => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* =====================================================================
     1. INTERACTIVE MODALS
     ===================================================================== */
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const VIBE_SAMPLES = {
    'Coffee & Conversations': [
      { title: 'Sunday Matcha & Sketchbook Session', meta: 'Tomorrow · 10:30 AM · Public Café · 2 of 4 spots left' },
      { title: 'Espresso & Book Swap Meetup', meta: 'Saturday · 4:00 PM · Downtown Roastery · 1 of 5 spots left' }
    ],
    'Outdoor Adventures': [
      { title: 'Golden Hour Ridge Trail Hike', meta: 'Tomorrow · 5:15 PM · West Trailhead · 2 of 6 spots left' },
      { title: 'Morning Kayak & River Walk', meta: 'Sunday · 8:30 AM · City Boathouse · 3 of 5 spots left' }
    ],
    'Art & Culture': [
      { title: 'Contemporary Sculpture Wing Tour', meta: 'Saturday · 2:00 PM · Modern Art Museum · 2 of 6 spots left' },
      { title: 'Indie Film Screening & Q&A', meta: 'Friday · 7:30 PM · Historic Theater · 1 of 4 spots left' }
    ],
    'Food & Dining': [
      { title: 'Night Market Street Tacos Crawl', meta: 'Friday · 6:45 PM · Central Plaza · 2 of 6 spots left' },
      { title: 'Wood-Fired Pizza & Gelato Walk', meta: 'Sunday · 6:00 PM · Little Italy · 3 of 5 spots left' }
    ],
    'Music & Events': [
      { title: 'Rooftop Acoustic Vinyl Night', meta: 'Saturday · 8:00 PM · Loft Commons · 2 of 6 spots left' },
      { title: 'Live Jazz Quartet Open Set', meta: 'Thursday · 7:30 PM · Blue Note Lounge · 1 of 4 spots left' }
    ],
    'Games & Hobbies': [
      { title: 'Catan & Strategy Board Game Night', meta: 'Saturday · 6:30 PM · Meeple Café · 2 of 5 spots left' },
      { title: '35mm Street Photo Walk', meta: 'Sunday · 3:30 PM · Old Town Arch · 2 of 4 spots left' }
    ]
  };

  function openModal(html) {
    modalBody.innerHTML = html;
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderSignupModal() {
    openModal(`
      <div class="modal-eyebrow">JOIN PLUSONE</div>
      <h3 class="modal-title" id="modalTitle">Find your<br />PlusOne<span class="dot-pink">.</span></h3>
      <p class="modal-desc">
        Step outside with vetted micro-groups of 4–6 people at public venues near you.
      </p>
      <form class="modal-form" id="signupForm">
        <div class="modal-field">
          <label for="signupName">Your name</label>
          <input id="signupName" type="text" placeholder="Alex Rivera" required />
        </div>
        <div class="modal-field">
          <label for="signupEmail">Email address</label>
          <input id="signupEmail" type="email" placeholder="you@example.com" required />
        </div>
        <div class="modal-field">
          <label for="signupVibe">Pick your favorite vibe</label>
          <select id="signupVibe">
            <option>Coffee & Conversations</option>
            <option>Outdoor Adventures</option>
            <option>Art & Culture</option>
            <option>Food & Dining</option>
            <option>Music & Events</option>
            <option>Games & Hobbies</option>
          </select>
        </div>
        <button type="submit" class="btn btn-pink-pill btn-full">Join the waitlist <span class="arrow">↗</span></button>
      </form>
    `);

    document.getElementById('signupForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('signupName').value.trim();
      const vibe = document.getElementById('signupVibe').value;
      modalBody.innerHTML = `
        <div class="modal-eyebrow">YOU'RE IN</div>
        <h3 class="modal-title" id="modalTitle">See you<br />out there<span class="dot-pink">.</span></h3>
        <div class="modal-success">
          Welcome, <strong>${escapeHtml(name)}</strong>! We saved your spot for upcoming <strong>${escapeHtml(vibe)}</strong> plans near you.
        </div>
      `;
    });
  }

  function renderCreateModal() {
    openModal(`
      <div class="modal-eyebrow">05 / BE THE PLUSONE</div>
      <h3 class="modal-title" id="modalTitle">Create a<br />Plan<span class="dot-pink">.</span></h3>
      <p class="modal-desc">
        Got an activity in mind? Host a micro-group at a public spot and approve who joins.
      </p>
      <form class="modal-form" id="createForm">
        <div class="modal-field">
          <label for="planTitle">Activity title</label>
          <input id="planTitle" type="text" placeholder="Saturday Morning Espresso & Book Walk" required />
        </div>
        <div class="modal-field">
          <label for="planVenue">Public venue</label>
          <input id="planVenue" type="text" placeholder="Summer Moon Coffee, Downtown" required />
        </div>
        <div class="modal-field">
          <label for="planSize">Group size (4–6 max)</label>
          <select id="planSize">
            <option value="4">4 people</option>
            <option value="5" selected>5 people</option>
            <option value="6">6 people</option>
          </select>
        </div>
        <button type="submit" class="btn btn-black-pill btn-full">Publish plan <span class="arrow">↗</span></button>
      </form>
    `);

    document.getElementById('createForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const title = document.getElementById('planTitle').value.trim();
      const venue = document.getElementById('planVenue').value.trim();
      modalBody.innerHTML = `
        <div class="modal-eyebrow">PLAN PUBLISHED</div>
        <h3 class="modal-title" id="modalTitle">Make it<br />happen<span class="dot-pink">.</span></h3>
        <div class="modal-success">
          <strong>${escapeHtml(title)}</strong> at <strong>${escapeHtml(venue)}</strong> is ready to welcome new faces.
        </div>
      `;
    });
  }

  function renderGuidelinesModal() {
    openModal(`
      <div class="modal-eyebrow">04 / GOOD VIBES. SAFE SPACES.</div>
      <h3 class="modal-title" id="modalTitle">Safety<br />Guidelines<span class="dot-pink">.</span></h3>
      <div class="modal-list">
        <div class="modal-list-item">
          <strong>01 · Public places only</strong>
          <span>Every PlusOne meetup takes place in an open, verified public venue like cafés, museums, parks, or restaurants.</span>
        </div>
        <div class="modal-list-item">
          <strong>02 · Your people. Your choice.</strong>
          <span>Hosts review join requests before sharing exact table spots or opening the group chat.</span>
        </div>
        <div class="modal-list-item">
          <strong>03 · Privacy comes first</strong>
          <span>Phone numbers and exact locations stay hidden until you choose to connect.</span>
        </div>
      </div>
      <button class="btn btn-pink-pill btn-full" id="guidelinesDoneBtn">Got it <span class="arrow">↗</span></button>
    `);

    document.getElementById('guidelinesDoneBtn').addEventListener('click', closeModal);
  }

  function renderVibeModal(vibeName) {
    const items = VIBE_SAMPLES[vibeName] || [];
    const listHtml = items
      .map(
        (item) => `
          <div class="modal-list-item">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.meta)}</span>
          </div>
        `
      )
      .join('');

    openModal(`
      <div class="modal-eyebrow">03 / FIND YOUR VIBE</div>
      <h3 class="modal-title" id="modalTitle">${escapeHtml(vibeName)}<span class="dot-pink">.</span></h3>
      <p class="modal-desc">Live 48-hour micro-plans open for requests right now:</p>
      <div class="modal-list">${listHtml}</div>
      <button class="btn btn-lime-pill btn-full" id="vibeJoinBtn">Request a Spot <span class="arrow">↗</span></button>
    `);

    document.getElementById('vibeJoinBtn').addEventListener('click', renderSignupModal);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  document.querySelectorAll('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      const type = el.getAttribute('data-open-modal');
      if (type === 'signup') renderSignupModal();
      else if (type === 'create') renderCreateModal();
      else if (type === 'guidelines') renderGuidelinesModal();
    });
  });

  document.querySelectorAll('.vibe-card[data-vibe]').forEach((card) => {
    card.addEventListener('click', () => {
      renderVibeModal(card.getAttribute('data-vibe'));
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
      closeModal();
    }
  });

  /* =====================================================================
     2. GSAP + SCROLLTRIGGER + FRAMER-STYLE SPRING MOTION ARCHITECTURE
     ===================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.getElementById('scrollProgressBar');

  // Lightweight fallback progress bar if GSAP isn't loaded
  function updateProgressFallback() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }

  if (prefersReducedMotion || typeof window.gsap === 'undefined') {
    window.addEventListener('scroll', updateProgressFallback, { passive: true });
    updateProgressFallback();
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  document.documentElement.classList.add('has-gsap');
  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  // A. Global Scroll Progress Bar (1:1 GPU scrubbed)
  if (progressBar && ScrollTrigger) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
      }
    });
  }

  // B. Hero Entrance Choreography (Lightweight GPU-only entrance)
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .from('.top-nav', { y: -16, opacity: 0, duration: 0.5 })
    .from('.hero-title', { y: 40, opacity: 0, duration: 0.7 }, '-=0.3')
    .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.55 }, '-=0.45')
    .from('.hero-actions .btn', {
      y: 16,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'back.out(1.4)',
      clearProps: 'transform'
    }, '-=0.35')
    .from('.hero-photo-frame', {
      y: 28,
      opacity: 0,
      duration: 0.75,
      clearProps: 'y,opacity'
    }, '-=0.35');

  // C. ScrollTrigger Full-Screen Hero Image Expansion (100% GPU Transform — Zero Lag)
  if (ScrollTrigger) {
    const heroZoomStage = document.getElementById('heroZoomStage');
    const heroPhotoFrame = document.getElementById('heroPhotoFrame');
    const heroPhotoImg = heroPhotoFrame ? heroPhotoFrame.querySelector('.photo-img') : null;

    if (heroZoomStage && heroPhotoFrame) {
      const heroZoomTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroZoomStage,
          start: 'top top',
          end: '+=55%',
          pin: true,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true
        }
      });

      heroZoomTl.to(heroPhotoFrame, {
        scale: 1,
        borderRadius: 0,
        ease: 'none'
      }, 0);

      if (heroPhotoImg) {
        heroZoomTl.fromTo(
          heroPhotoImg,
          { scale: 1.05 },
          { scale: 1, ease: 'none', immediateRender: false },
          0
        );
      }
    }

    // Parallax on other wide editorial photographs (Sections 05 & 06)
    gsap.utils.toArray('.wide-photo-frame .photo-img').forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -4, scale: 1.06 },
        {
          yPercent: 4,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    // Ensure accurate pin offsets once fonts & images finish settling
    window.addEventListener('load', () => {
      if (!window.location.hash) {
        window.scrollTo(0, 0);
      }
      ScrollTrigger.refresh();
    });

    // D. Section Editorial Headings & Copy Reveals
    gsap.utils.toArray('.band:not(.hero-band)').forEach((band) => {
      const eyebrow = band.querySelector('.eyebrow');
      const heading = band.querySelector('.section-heading');
      const copy = band.querySelector('.section-copy, .footer-subtext');
      const bottomRow = band.querySelector('.section-bottom-row, .full-cta-wrap, .chapter-actions');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: band,
          start: 'top 76%',
          once: true
        }
      });

      if (eyebrow) {
        tl.from(eyebrow, { x: -18, opacity: 0, duration: 0.55, ease: 'power3.out' });
      }
      if (heading) {
        tl.from(heading, { y: 54, opacity: 0, duration: 0.9, ease: 'power4.out' }, '-=0.35');
      }
      if (copy) {
        tl.from(copy, { y: 24, opacity: 0, duration: 0.65, ease: 'power3.out' }, '-=0.5');
      }
      if (bottomRow) {
        tl.from(bottomRow, { y: 24, opacity: 0, duration: 0.65, ease: 'power3.out' }, '-=0.3');
      }
    });

    // E. Section 01: Two-Column Story Photo Reveal
    gsap.from('.photo-caption-card', {
      y: 44,
      opacity: 0,
      scale: 0.96,
      duration: 0.85,
      stagger: 0.16,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.two-col-photos',
        start: 'top 78%',
        once: true
      }
    });

    // F. Sections 02 & 04: Numbered Pillars (Icon pop + Number count-up + Hairline draw)
    gsap.utils.toArray('.three-col-steps').forEach((grid) => {
      const items = grid.querySelectorAll('.step-item');
      items.forEach((item, idx) => {
        const icon = item.querySelector('.step-icon');
        const numEl = item.querySelector('.step-number');
        const rule = item.querySelector('.step-rule');
        const title = item.querySelector('.step-title');
        const desc = item.querySelector('.step-desc');
        const targetVal = numEl ? parseInt(numEl.textContent, 10) : idx + 1;

        const stepTl = gsap.timeline({
          scrollTrigger: {
            trigger: grid,
            start: 'top 78%',
            once: true
          },
          delay: idx * 0.14
        });

        if (icon) {
          stepTl.from(icon, { scale: 0.5, rotation: -14, opacity: 0, duration: 0.65, ease: 'back.out(1.8)' });
        }
        if (numEl) {
          const counter = { val: 0 };
          stepTl.from(numEl, { y: 20, opacity: 0, duration: 0.45, ease: 'power3.out' }, '-=0.4');
          stepTl.to(
            counter,
            {
              val: targetVal,
              duration: 0.7,
              ease: 'power2.out',
              onUpdate: () => {
                numEl.textContent = String(Math.round(counter.val)).padStart(2, '0');
              }
            },
            '<'
          );
        }
        if (rule) {
          stepTl.from(
            rule,
            { scaleX: 0, transformOrigin: 'left center', duration: 0.65, ease: 'power3.inOut' },
            '-=0.45'
          );
        }
        if (title) {
          stepTl.from(title, { y: 22, opacity: 0, duration: 0.55, ease: 'power3.out' }, '-=0.35');
        }
        if (desc) {
          stepTl.from(desc, { y: 16, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.35');
        }
      });
    });

    // G. Section 03: 3x2 Vibe Grid Staggered Spring Cards
    gsap.from('.vibe-card', {
      y: 48,
      opacity: 0,
      scale: 0.94,
      duration: 0.75,
      stagger: { amount: 0.45, from: 'start' },
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.vibe-grid',
        start: 'top 80%',
        once: true
      }
    });

    // H. Section 05: Be The PlusOne Host Steps
    gsap.from('.host-step', {
      y: 34,
      opacity: 0,
      duration: 0.7,
      stagger: 0.14,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.three-col-host',
        start: 'top 82%',
        once: true
      }
    });

    // I. Section 06: Signature Tagline Reveal
    gsap.from('.chapter-signature', {
      x: -24,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.chapter-signature',
        start: 'top 90%',
        once: true
      }
    });

    // J. Section 08: Footer Hairlines + Link Columns + Giant Wordmark Finale
    gsap.utils.toArray('.footer-divider').forEach((divider) => {
      gsap.from(divider, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: divider,
          start: 'top 90%',
          once: true
        }
      });
    });

    gsap.from('.footer-col', {
      y: 28,
      opacity: 0,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.footer-links-grid',
        start: 'top 86%',
        once: true
      }
    });

    const footerBrandTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.footer-giant-wordmark',
        start: 'top 88%',
        once: true
      }
    });

    footerBrandTl
      .from('.footer-wordmark-text', {
        y: 80,
        opacity: 0,
        duration: 1.0,
        ease: 'power4.out'
      })
      .from('.footer-square-dot', {
        scale: 0,
        rotation: 90,
        duration: 0.75,
        ease: 'elastic.out(1, 0.45)'
      }, '-=0.45');
  }

  // K. Framer-Motion-Style Magnetic Spring Pull on Pill Buttons (Desktop pointers)
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.btn').forEach((btn) => {
      const quickX = gsap.quickTo(btn, 'x', { duration: 0.3, ease: 'power3.out' });
      const quickY = gsap.quickTo(btn, 'y', { duration: 0.3, ease: 'power3.out' });

      btn.addEventListener('mouseenter', () => {
        gsap.to(btn, { scale: 1.025, duration: 0.28, ease: 'back.out(2)' });
      });

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        quickX(relX * 0.14);
        quickY(relY * 0.22);
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.65,
          ease: 'elastic.out(1, 0.42)'
        });
      });

      btn.addEventListener('mousedown', () => {
        gsap.to(btn, { scale: 0.96, duration: 0.12, ease: 'power2.out' });
      });

      btn.addEventListener('mouseup', () => {
        gsap.to(btn, { scale: 1.025, duration: 0.25, ease: 'back.out(2)' });
      });
    });
  }
})();
