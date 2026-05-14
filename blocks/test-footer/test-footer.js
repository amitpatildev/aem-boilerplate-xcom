/**
 * Test Footer Block — Custom footer for /home-test POC page.
 * Follows EDS block lifecycle (export default decorate function).
 * Content inspired by /tata/ prototype footer design.
 *
 * @param {Element} block The test-footer block element
 */
export default async function decorate(block) {
  console.log('Test Footer Loaded');

  block.textContent = '';

  const footer = document.createElement('footer');
  footer.classList.add('test-site-footer');

  footer.innerHTML = `
    <div class="test-footer-container">
      <div class="test-footer-grid">

        <!-- Brand -->
        <div class="test-footer-brand">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg"
            alt="Tata Motors"
            class="test-footer-logo"
            width="90"
            loading="lazy"
          />
          <p>
            Premium automotive experiences crafted
            for innovation and performance.
          </p>
          <div class="test-social-icons">
            <a href="#" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="#" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
            </a>
          </div>
        </div>

        <!-- Company Links -->
        <div class="test-footer-links">
          <h3>Company</h3>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Investors</a>
          <a href="#">Media</a>
        </div>

        <!-- Support Links -->
        <div class="test-footer-links">
          <h3>Support</h3>
          <a href="#">Contact</a>
          <a href="#">Dealers</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>

        <!-- Newsletter -->
        <div class="test-footer-newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe for latest launches and offers.</p>
          <form class="test-newsletter-form" onsubmit="return false;">
            <input type="email" placeholder="Your email" aria-label="Email for newsletter" />
            <button type="submit">Subscribe</button>
          </form>
        </div>

      </div>

      <!-- Copyright -->
      <div class="test-footer-bottom">
        &copy; 2026 Tata Motors Inspired Demo Experience.
      </div>
    </div>
  `;

  block.append(footer);
}
