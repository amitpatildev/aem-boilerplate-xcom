/**
 * Promo Video Block — YouTube embed with viewport auto-play for /home-test POC.
 * Features: IntersectionObserver-triggered autoplay, responsive iframe.
 * Follows EDS block lifecycle.
 *
 * @param {Element} block The promo-video block element
 */
export default async function decorate(block) {
  console.log('Promo Video Loaded');

  block.textContent = '';

  const section = document.createElement('section');
  section.classList.add('pv-section');

  section.innerHTML = `
    <div class="pv-container">
      <div class="pv-section-heading">
        <h2>Experience Tata Motors</h2>
        <p>Watch innovation in motion.</p>
      </div>
      <div class="pv-video-wrapper">
        <iframe
          id="pv-promo-video"
          src="https://www.youtube.com/embed/IUN664s7N-c?enablejsapi=1&mute=1"
          title="Tata Motors Promo Video"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  `;

  block.append(section);

  // --- Auto-play on viewport entry (block-scoped) ---

  const iframe = block.querySelector('#pv-promo-video');
  let videoPlayed = false;

  if (iframe) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !videoPlayed) {
            const currentSrc = iframe.getAttribute('src');
            iframe.setAttribute('src', `${currentSrc}&autoplay=1`);
            videoPlayed = true;
            videoObserver.unobserve(iframe);
          }
        });
      },
      { threshold: 0.5 },
    );

    videoObserver.observe(iframe);
  }
}
