document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card').forEach((card) => {
    const openButton = card.querySelector('.card-slider__zoom');
    const slides = card.querySelectorAll('.card-slider__item');
    const slideImages = card.querySelectorAll('.card-slider__image');

    openButton.addEventListener('click', () => {
      const galleryItems = Array.from(slideImages).map(img => ({
        src: img.dataset.src,
        type: 'image',
        caption: img.alt || '',
      }));

      let startIndex = 0;

      slides.forEach((slide, index) => {
        if (slide.classList.contains('swiper-slide-active')) {
          startIndex = index;
        }
      });

      if (swiper) {
        startIndex = swiper.activeIndex;
      }

      Fancybox.show(galleryItems, { startIndex });
    });
  });
});
