function startRotator(rotator) {
  const slides = Array.from(rotator.querySelectorAll('.rotator__case'));
  if (!slides.length) {
    return;
  }

  let index = Math.max(0, slides.findIndex((slide) => slide.classList.contains('rotator__case_active')));

  function showSlide() {
    const slide = slides[index];
    slide.classList.add('rotator__case_active');
    slide.style.color = slide.dataset.color || '';

    if (slides.length > 1) {
      const delay = Number(slide.dataset.speed);
      setTimeout(() => {
        slide.classList.remove('rotator__case_active');
        index = (index + 1) % slides.length;
        showSlide();
      }, delay > 0 ? delay : 1000);
    }
  }

  showSlide();
}

document.querySelectorAll('.rotator').forEach(startRotator);
