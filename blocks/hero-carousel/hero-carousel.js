/**
 * Hero Carousel Block — Full-width premium hero slider for /home-test POC.
 * Features: auto-rotating slides, prev/next arrows, CTA buttons, smooth transitions.
 * Follows EDS block lifecycle.
 *
 * @param {Element} block The hero-carousel block element
 */
export default async function decorate(block) {
  console.log('Hero Carousel Loaded');

  block.textContent = '';

  const section = document.createElement('section');
  section.classList.add('hero-slider');

  section.innerHTML = `
    <!-- Slide 1 -->
    <div class="hero-slide active">
      <img
        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920"
        alt="Tata Harrier EV"
        loading="eager"
      />
      <div class="hero-content">
        <p class="hero-eyebrow">Luxury Performance</p>
        <h1>Tata Harrier EV</h1>
        <p>
          Experience next-generation electric mobility
          with premium comfort and futuristic design.
        </p>
        <a href="#" class="hero-primary-btn">Read More</a>
      </div>
    </div>

    <!-- Slide 2 -->
    <div class="hero-slide">
      <img
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1920"
        alt="Tata Safari"
        loading="lazy"
      />
      <div class="hero-content">
        <p class="hero-eyebrow">Built For Adventure</p>
        <h1>Tata Safari</h1>
        <p>
          Bold engineering crafted for explorers,
          performance lovers and modern families.
        </p>
        <a href="#" class="hero-primary-btn">Explore</a>
      </div>
    </div>

    <!-- Slide 3 -->
    <div class="hero-slide">
      <img
        src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1920"
        alt="Tata Nexon EV"
        loading="lazy"
      />
      <div class="hero-content">
        <p class="hero-eyebrow">Electric Revolution</p>
        <h1>Tata Nexon EV</h1>
        <p>
          India's most loved electric SUV — redefining
          sustainable mobility with style and power.
        </p>
        <a href="#" class="hero-primary-btn">Discover</a>
      </div>
    </div>

    <!-- Navigation Arrows -->
    <button class="hero-nav hero-nav-prev" aria-label="Previous slide">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
    </button>
    <button class="hero-nav hero-nav-next" aria-label="Next slide">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round">
        <polyline points="9 18 15 12 9 6"/>
      </svg>
    </button>

    <!-- Slide Indicators -->
    <div class="hero-indicators"></div>
  `;

  block.append(section);

  // --- Slider Logic (block-scoped) ---

  const slides = block.querySelectorAll('.hero-slide');
  const nextBtn = block.querySelector('.hero-nav-next');
  const prevBtn = block.querySelector('.hero-nav-prev');
  const indicatorsContainer = block.querySelector('.hero-indicators');

  let currentSlide = 0;
  let autoplayInterval;

  // Build indicators
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('hero-indicator');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(i);
      restartAutoplay();
    });
    indicatorsContainer.append(dot);
  });

  const indicators = block.querySelectorAll('.hero-indicator');

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  if (slides.length > 0) {
    startAutoplay();

    nextBtn.addEventListener('click', () => {
      nextSlide();
      restartAutoplay();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      restartAutoplay();
    });

    // Pause on hover for accessibility
    section.addEventListener('mouseenter', stopAutoplay);
    section.addEventListener('mouseleave', startAutoplay);
  }
}
