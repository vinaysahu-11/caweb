document.addEventListener('DOMContentLoaded', function () {
  const pageLoader = document.getElementById('pageLoader');
  if (pageLoader) {
    window.addEventListener('load', function () {
      pageLoader.classList.add('hidden');
      setTimeout(() => pageLoader.remove(), 600);
    });
  }

  const navToggle = document.getElementById('navToggle');
  const navbar = document.getElementById('navbar');
  if (navToggle && navbar) {
    navToggle.addEventListener('click', () => {
      navbar.classList.toggle('active');
      navToggle.classList.toggle('open');
    });
  }

  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const button = item.querySelector('button');
    if (!button) return;
    button.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', isOpen);
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          const otherButton = other.querySelector('button');
          if (otherButton) otherButton.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });

  const videoButtons = document.querySelectorAll('.video-play');
  const videoModal = document.getElementById('videoModal');
  const videoFrame = document.getElementById('videoFrame');
  const modalClose = document.getElementById('modalClose');

  videoButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const src = button.dataset.video;
      if (!videoModal || !videoFrame || !src) return;
      videoFrame.innerHTML = `<iframe src="${src}?autoplay=1&rel=0" title="Video player" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
      videoModal.classList.add('active');
      videoModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeVideoModal);
  }

  if (videoModal) {
    videoModal.addEventListener('click', (event) => {
      if (event.target === videoModal) closeVideoModal();
    });
  }

  function closeVideoModal() {
    if (!videoModal || !videoFrame) return;
    videoModal.classList.remove('active');
    videoModal.setAttribute('aria-hidden', 'true');
    videoFrame.innerHTML = '';
  }

  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 900, once: true, offset: 120 });
  }

  if (typeof gsap !== 'undefined') {
    gsap.from('header', { opacity: 0, y: -24, duration: 1, ease: 'power3.out' });
    gsap.from('.hero-content h1', { opacity: 0, y: 36, duration: 1, delay: 0.2, ease: 'power3.out' });
    gsap.from('.hero-content p', { opacity: 0, y: 24, duration: 1, delay: 0.3, ease: 'power3.out' });
    gsap.from('.hero-actions .btn', { opacity: 0, y: 28, duration: 1, delay: 0.4, stagger: 0.12, ease: 'power3.out' });
  }

  const swiperContainers = document.querySelectorAll('.swiper');
  swiperContainers.forEach((container) => {
    if (typeof Swiper === 'undefined') return;
    new Swiper(container, {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 24,
      pagination: { el: '.swiper-pagination', clickable: true },
      autoplay: { delay: 5000, disableOnInteraction: false },
      speed: 900,
    });
  });

  const counters = document.querySelectorAll('.counter');
  counters.forEach((counter) => {
    const value = parseInt(counter.dataset.target, 10);
    if (Number.isNaN(value)) return;
    counter.textContent = '0';
    let start = 0;
    const duration = 1600;
    const stepTime = Math.max(Math.floor(duration / value), 20);
    const increment = Math.max(1, Math.ceil(value / (duration / stepTime)));

    function update() {
      start += increment;
      counter.textContent = start >= value ? `${value}+` : start;
      if (start < value) {
        requestAnimationFrame(update);
      }
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          update();
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(counter);
  });
});
