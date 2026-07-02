// Inline swipe carousel for the T1 hero image — never opens/enlarges, always sits
// in its normal feed position. Behaves like an Instagram multi-photo post: only a
// horizontal drag changes the slide, a tap does nothing, vertical drag scrolls the
// page as usual.
class HeroCarousel {
  constructor({ mediaEl, trackEl, dotsEl, slides }) {
    this.media = mediaEl;
    this.track = trackEl;
    this.dotsEl = dotsEl;
    this.slides = slides;
    this.activeIndex = 0;
    this.dots = [];
    this.pointerState = null;

    this._buildSlides();
    this._buildDots();
    this._bindEvents();
  }

  _buildSlides() {
    this.slides.forEach((slide) => {
      const el = document.createElement('div');
      el.className = 'hero-slide' + (slide.isCta ? ' hero-slide--cta' : '');

      if (slide.isCta) {
        el.innerHTML = `
          <div class="hero-slide__cta">
            <span class="hero-slide__label">${slide.label}</span>
            <p class="hero-slide__cta-title">${slide.ctaTitle}</p>
            <a class="hero-cta-button" href="${slide.url}" target="_blank" rel="noopener">Ganzen Artikel lesen</a>
          </div>`;
      } else {
        el.innerHTML = `
          <img class="hero-slide__image" src="${slide.image}" alt="${slide.text}">
          <div class="hero-slide__scrim"></div>
          <div class="hero-slide__caption">
            <span class="hero-slide__label">${slide.label}</span>
            <p class="hero-slide__text">${slide.text}</p>
          </div>`;
      }
      this.track.appendChild(el);
    });
  }

  _buildDots() {
    this.slides.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'hero-dot' + (i === 0 ? ' is-active' : '');
      this.dotsEl.appendChild(dot);
      this.dots.push(dot);
    });
  }

  _updateDots() {
    this.dots.forEach((dot, i) => dot.classList.toggle('is-active', i === this.activeIndex));
  }

  goTo(index, animated = true) {
    this.activeIndex = Math.max(0, Math.min(index, this.slides.length - 1));
    this.track.classList.toggle('is-dragging', !animated);
    this.track.style.transform = `translateX(${-this.activeIndex * 100}%)`;
    this._updateDots();
  }

  _dragBaseX() {
    return -this.activeIndex * this.media.clientWidth;
  }

  _bindEvents() {
    this.media.addEventListener('pointerdown', this._onPointerDown.bind(this));
    this.media.addEventListener('pointermove', this._onPointerMove.bind(this));
    this.media.addEventListener('pointerup', this._onPointerUp.bind(this));
    this.media.addEventListener('pointercancel', this._onPointerCancel.bind(this));
  }

  _onPointerDown(e) {
    this.pointerState = { startX: e.clientX, startY: e.clientY, axis: null, pointerId: e.pointerId };
  }

  _onPointerMove(e) {
    const st = this.pointerState;
    if (!st) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (st.axis === null && Math.hypot(dx, dy) > 10) {
      st.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y';
      if (st.axis === 'x') {
        try {
          this.media.setPointerCapture(st.pointerId);
        } catch (err) {
          /* ignore */
        }
        this.track.classList.add('is-dragging');
      } else {
        this.pointerState = null; // vertical intent: hand off to the native feed scroll
        return;
      }
    }

    if (st.axis === 'x') {
      e.preventDefault();
      this.track.style.transform = `translateX(${this._dragBaseX() + dx}px)`;
    }
  }

  _onPointerUp(e) {
    const st = this.pointerState;
    if (!st) return;
    try {
      this.media.releasePointerCapture(st.pointerId);
    } catch (err) {
      /* ignore */
    }
    this.track.classList.remove('is-dragging');

    if (st.axis === 'x') {
      const dx = e.clientX - st.startX;
      const width = this.media.clientWidth;
      if (Math.abs(dx) > Math.max(50, width * 0.15)) {
        this.goTo(this.activeIndex + (dx < 0 ? 1 : -1));
      } else {
        this.goTo(this.activeIndex); // snap back, movement was below the commit threshold
      }
    }
    this.pointerState = null;
  }

  _onPointerCancel() {
    if (this.pointerState && this.pointerState.axis === 'x') {
      this.track.classList.remove('is-dragging');
      this.goTo(this.activeIndex);
    }
    this.pointerState = null;
  }
}
