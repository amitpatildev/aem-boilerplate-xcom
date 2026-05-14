/* =========================
   SEARCH EXPAND
========================= */

const searchBtn = document.querySelector('.search-btn');
const searchWrapper = document.querySelector('.search-wrapper');

if (searchBtn && searchWrapper) {
  searchBtn.addEventListener('click', () => {
    searchWrapper.classList.toggle('active');
  });
}

/* =========================
   ACCOUNT DROPDOWN
========================= */

const accountDropdown = document.querySelector('.account-dropdown');
const avatarBtn = document.querySelector('.avatar-btn');

if (avatarBtn && accountDropdown) {
  avatarBtn.addEventListener('click', () => {
    accountDropdown.classList.toggle('active');
  });

  document.addEventListener('click', (event) => {
    const isInside = accountDropdown.contains(event.target);

    if (!isInside) {
      accountDropdown.classList.remove('active');
    }
  });
}

/* =========================
   HERO SLIDER
========================= */

const heroSlides = document.querySelectorAll('.hero-slide');
const nextHeroBtn = document.querySelector('.hero-nav.next');
const prevHeroBtn = document.querySelector('.hero-nav.prev');

let currentHeroSlide = 0;
let heroInterval;

function showHeroSlide(index) {
  heroSlides.forEach((slide) => {
    slide.classList.remove('active');
  });

  heroSlides[index].classList.add('active');
}

function nextHeroSlide() {
  currentHeroSlide =
    (currentHeroSlide + 1) % heroSlides.length;

  showHeroSlide(currentHeroSlide);
}

function prevHeroSlide() {
  currentHeroSlide =
    (currentHeroSlide - 1 + heroSlides.length) %
    heroSlides.length;

  showHeroSlide(currentHeroSlide);
}

function startHeroAutoplay() {
  heroInterval = setInterval(() => {
    nextHeroSlide();
  }, 5000);
}

function stopHeroAutoplay() {
  clearInterval(heroInterval);
}

if (heroSlides.length > 0) {

  showHeroSlide(currentHeroSlide);

  startHeroAutoplay();

  if (nextHeroBtn) {
    nextHeroBtn.addEventListener('click', () => {
      stopHeroAutoplay();
      nextHeroSlide();
      startHeroAutoplay();
    });
  }

  if (prevHeroBtn) {
    prevHeroBtn.addEventListener('click', () => {
      stopHeroAutoplay();
      prevHeroSlide();
      startHeroAutoplay();
    });
  }
}

/* =========================
   VEHICLE CAROUSEL
========================= */

const carouselTrack = document.querySelector('.carousel-track');
const carCards = document.querySelectorAll('.car-card');

const nextCarouselBtn =
  document.querySelector('.carousel-next');

const prevCarouselBtn =
  document.querySelector('.carousel-prev');

let carouselIndex = 0;
const cardsVisibleDesktop = 3;

function getCardsVisible() {
  return window.innerWidth <= 992 ? 1 : cardsVisibleDesktop;
}

function updateCarousel() {

  if (!carouselTrack || carCards.length === 0) {
    return;
  }

  const cardWidth =
    carCards[0].offsetWidth + 24;

  carouselTrack.style.transform =
    `translateX(-${carouselIndex * cardWidth}px)`;
}

function moveCarouselNext() {

  const cardsVisible = getCardsVisible();

  if (
    carouselIndex <
    carCards.length - cardsVisible
  ) {
    carouselIndex++;
    updateCarousel();
  }
}

function moveCarouselPrev() {

  if (carouselIndex > 0) {
    carouselIndex--;
    updateCarousel();
  }
}

if (nextCarouselBtn) {
  nextCarouselBtn.addEventListener(
    'click',
    moveCarouselNext
  );
}

if (prevCarouselBtn) {
  prevCarouselBtn.addEventListener(
    'click',
    moveCarouselPrev
  );
}

window.addEventListener('resize', () => {

  const cardsVisible = getCardsVisible();

  if (
    carouselIndex >
    carCards.length - cardsVisible
  ) {
    carouselIndex =
      carCards.length - cardsVisible;
  }

  if (carouselIndex < 0) {
    carouselIndex = 0;
  }

  updateCarousel();
});

/* =========================
   IMAGE GRID ANIMATION
========================= */

const gridItems =
  document.querySelectorAll('.grid-item');

const gridObserver = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        gridObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

gridItems.forEach((item) => {
  gridObserver.observe(item);
});

/* =========================
   VIDEO AUTOPLAY
========================= */

const videoIframe =
  document.querySelector('#promoVideo');

let videoPlayed = false;

if (videoIframe) {

  const videoObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (
          entry.isIntersecting &&
          !videoPlayed
        ) {

          const currentSrc =
            videoIframe.getAttribute('src');

          videoIframe.setAttribute(
            'src',
            `${currentSrc}&autoplay=1`
          );

          videoPlayed = true;
        }
      });
    },
    {
      threshold: 0.6,
    }
  );

  videoObserver.observe(videoIframe);
}

/* =========================
   HEADER SHADOW ON SCROLL
========================= */

const header =
  document.querySelector('.site-header');

window.addEventListener('scroll', () => {

  if (!header) {
    return;
  }

  if (window.scrollY > 20) {

    header.style.boxShadow =
      '0 10px 30px rgba(0,0,0,0.25)';

  } else {

    header.style.boxShadow = 'none';
  }
});

/* =========================
   CTA BUTTON HOVER EFFECT
========================= */

const primaryButtons =
  document.querySelectorAll('.primary-btn');

primaryButtons.forEach((button) => {

  button.addEventListener('mouseenter', () => {
    button.style.transform =
      'translateY(-4px)';
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform =
      'translateY(0)';
  });
});

/* =========================
   SMOOTH INITIAL LOAD
========================= */

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

/* =========================
   DEBUG LOG
========================= */

console.log(
  'Premium Automotive Homepage Initialized'
);