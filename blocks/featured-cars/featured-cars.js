/**
 * Featured Cars Block — Horizontal card carousel for /home-test POC.
 * Features: 6 car cards, 3 visible on desktop, navigation arrows, responsive.
 * Follows EDS block lifecycle.
 *
 * @param {Element} block The featured-cars block element
 */
export default async function decorate(block) {
  console.log('Featured Cars Loaded');

  block.textContent = '';

  const cars = [
    {
      name: 'Tata Nexon',
      desc: 'Premium compact SUV with intelligent safety and 5-star Global NCAP rating.',
      img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
    },
    {
      name: 'Tata Harrier',
      desc: 'Luxury SUV engineered for road dominance and commanding presence.',
      img: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=800',
    },
    {
      name: 'Tata Safari',
      desc: 'Spacious premium SUV experience built for families and adventure.',
      img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=800',
    },
    {
      name: 'Tata Punch',
      desc: 'Urban micro-SUV with bold personality and agile performance.',
      img: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=800',
    },
    {
      name: 'Tata Curvv',
      desc: 'Coupe SUV with futuristic design language and innovation.',
      img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800',
    },
    {
      name: 'Tata Altroz',
      desc: 'Premium hatchback with refined performance and elegant interiors.',
      img: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?q=80&w=800',
    },
  ];

  // Build card HTML
  const cardsHTML = cars.map((car) => `
    <div class="fc-car-card">
      <img src="${car.img}" alt="${car.name}" loading="lazy" />
      <div class="fc-card-content">
        <h3>${car.name}</h3>
        <p>${car.desc}</p>
        <a href="#" class="fc-card-link">Learn More →</a>
      </div>
    </div>
  `).join('');

  const section = document.createElement('section');
  section.classList.add('fc-section');

  section.innerHTML = `
    <div class="fc-container">
      <div class="fc-section-heading">
        <h2>Featured Vehicles</h2>
        <p>Crafted for premium driving, luxury and intelligent performance.</p>
      </div>

      <div class="fc-carousel-wrapper">
        <!-- Prev -->
        <button class="fc-carousel-btn fc-carousel-prev" aria-label="Previous">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        <!-- Track -->
        <div class="fc-track-container">
          <div class="fc-track">
            ${cardsHTML}
          </div>
        </div>

        <!-- Next -->
        <button class="fc-carousel-btn fc-carousel-next" aria-label="Next">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  block.append(section);

  // --- Carousel Logic (block-scoped) ---

  const track = block.querySelector('.fc-track');
  const cardEls = block.querySelectorAll('.fc-car-card');
  const nextBtn = block.querySelector('.fc-carousel-next');
  const prevBtn = block.querySelector('.fc-carousel-prev');

  let index = 0;
  const gap = 24;

  function getVisibleCards() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
  }

  function updateCarousel() {
    if (!track || cardEls.length === 0) return;
    const cardWidth = cardEls[0].offsetWidth + gap;
    track.style.transform = `translateX(-${index * cardWidth}px)`;

    // Update button states
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index >= cardEls.length - getVisibleCards();
    prevBtn.style.opacity = prevBtn.disabled ? '0.3' : '1';
    nextBtn.style.opacity = nextBtn.disabled ? '0.3' : '1';
  }

  nextBtn.addEventListener('click', () => {
    const maxIndex = cardEls.length - getVisibleCards();
    if (index < maxIndex) {
      index += 1;
      updateCarousel();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (index > 0) {
      index -= 1;
      updateCarousel();
    }
  });

  window.addEventListener('resize', () => {
    const maxIndex = cardEls.length - getVisibleCards();
    if (index > maxIndex) index = Math.max(0, maxIndex);
    updateCarousel();
  });

  // Initial state
  updateCarousel();
}
