document.addEventListener('DOMContentLoaded', () => {
  new HeroCarousel({
    mediaEl: document.querySelector('.hero-media'),
    trackEl: document.getElementById('hero-track'),
    dotsEl: document.getElementById('hero-dots'),
    slides: STORY_SLIDES,
  });

  // Normal teaser cards below T1: plain navigation.
  document.querySelectorAll('.teaser-row').forEach((row) => {
    row.addEventListener('click', () => {
      window.location.href = row.dataset.href || 'article.html';
    });
  });
});
