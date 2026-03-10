const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  effect: 'slide',
  initialSlide: 0,
  loop: true,
  slidesPerView: 1,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    renderBullet: function(index, className) {
      return `<button class="${className} card-pagination__button" type="button" aria-label="Слайд ${index + 1}."></button>`;
    }
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  breakpoints: {
    768: {
      autoplay: false,
    },
  }
});
