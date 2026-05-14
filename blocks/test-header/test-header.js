/**
 * Test Header Block — Custom header for /home-test POC page.
 * Follows EDS block lifecycle (export default decorate function).
 * Content inspired by /tata/ prototype header design.
 *
 * @param {Element} block The test-header block element
 */
export default async function decorate(block) {
  console.log('Test Header Loaded');

  block.textContent = '';

  const header = document.createElement('header');
  header.classList.add('test-site-header');

  header.innerHTML = `
    <div class="test-header-container">

      <!-- Logo -->
      <div class="test-header-logo">
        <a href="/home-test" aria-label="Home">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg"
            alt="Tata Motors"
            width="90"
            height="auto"
            loading="eager"
          />
        </a>
      </div>

      <!-- Navigation -->
      <nav class="test-header-nav" aria-label="Main navigation">
        <a href="#">SUVs</a>
        <a href="#">Electric</a>
        <a href="#">Luxury</a>
        <a href="#">Commercial</a>
        <a href="#">Offers</a>
      </nav>

      <!-- Actions -->
      <div class="test-header-actions">

        <!-- Search -->
        <div class="test-search-wrapper">
          <button class="test-search-btn" aria-label="Search">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
          <input
            type="text"
            class="test-search-input"
            placeholder="Search vehicles"
            aria-label="Search vehicles"
          />
        </div>

        <!-- Account -->
        <div class="test-account-dropdown">
          <button class="test-avatar-btn" aria-label="Account">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </button>
          <div class="test-account-menu">
            <a href="#">My Account</a>
            <a href="#">Orders</a>
            <a href="#">Wishlist</a>
            <a href="#">Logout</a>
          </div>
        </div>

      </div>

    </div>
  `;

  block.append(header);

  // --- Interactive behaviour ---

  // Search toggle
  const searchBtn = block.querySelector('.test-search-btn');
  const searchWrapper = block.querySelector('.test-search-wrapper');
  if (searchBtn && searchWrapper) {
    searchBtn.addEventListener('click', () => {
      searchWrapper.classList.toggle('active');
      const input = searchWrapper.querySelector('.test-search-input');
      if (searchWrapper.classList.contains('active') && input) {
        input.focus();
      }
    });
  }

  // Account dropdown toggle
  const avatarBtn = block.querySelector('.test-avatar-btn');
  const accountDropdown = block.querySelector('.test-account-dropdown');
  if (avatarBtn && accountDropdown) {
    avatarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      accountDropdown.classList.toggle('active');
    });

    document.addEventListener('click', (event) => {
      if (!accountDropdown.contains(event.target)) {
        accountDropdown.classList.remove('active');
      }
    });
  }

  // Shadow on scroll
  window.addEventListener('scroll', () => {
    const headerEl = block.querySelector('.test-site-header');
    if (!headerEl) return;
    headerEl.style.boxShadow = window.scrollY > 20
      ? '0 10px 30px rgba(0,0,0,0.25)'
      : 'none';
  });
}
