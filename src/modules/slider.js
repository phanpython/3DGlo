const slider = ({
  slider = ".portfolio-content",
  slide = ".portfolio-item",
  dotsBlock = ".portfolio-dots",
  slideActive = "portfolio-item-active",
  dotActive = "dot-active",
} = {}) => {
  const sliderBlock = document.querySelector(slider);
  if (!sliderBlock) {
    return;
  }

  const slides = sliderBlock.querySelectorAll(slide);
  if (slides.length === 0) {
    return;
  }

  const dotsBlockEl = sliderBlock.querySelector(dotsBlock);

  let dots;
  let currentSlide = 0;
  let interval;
  let timeInterval = 2000;

  const addDots = () => {
    if (!dotsBlockEl) return;

    slides.forEach((slide, index) => {
      const dot = document.createElement("li");
      dot.setAttribute("class", index === 0 ? `dot ${dotActive}` : "dot");
      dotsBlockEl.append(dot);
    });
    dots = dotsBlockEl.querySelectorAll(".dot");
  };

  const prevSlide = (elems, index, strClass) => {
    elems[index].classList.remove(strClass);
  };

  const nextSlide = (elems, index, strClass) => {
    elems[index].classList.add(strClass);
  };

  const autoSlide = () => {
    prevSlide(slides, currentSlide, slideActive);
    prevSlide(dots, currentSlide, dotActive);
    currentSlide++;
    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }
    nextSlide(slides, currentSlide, slideActive);
    nextSlide(dots, currentSlide, dotActive);
  };

  const startSlide = (timer = 1500) => {
    interval = setInterval(autoSlide, timer);
  };

  const stopSlide = () => {
    clearInterval(interval);
  };

  sliderBlock.addEventListener("click", (e) => {
    e.preventDefault();
    if (!e.target.matches(".dot, .portfolio-btn")) {
      return;
    }

    prevSlide(slides, currentSlide, slideActive);
    prevSlide(dots, currentSlide, dotActive);

    if (e.target.matches("#arrow-right")) {
      currentSlide++;
    } else if (e.target.matches("#arrow-left")) {
      currentSlide--;
    } else if (e.target.classList.contains("dot")) {
      dots.forEach((dot, index) => {
        if (e.target === dot) {
          currentSlide = index;
        }
      });
    }

    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }
    if (currentSlide < 0) {
      currentSlide = slides.length - 1;
    }

    nextSlide(slides, currentSlide, slideActive);
    nextSlide(dots, currentSlide, dotActive);
  });

  sliderBlock.addEventListener(
    "mouseenter",
    (e) => {
      if (e.target.matches(".dot, .portfolio-btn")) {
        stopSlide();
      }
    },
    true,
  );

  sliderBlock.addEventListener(
    "mouseleave",
    (e) => {
      if (e.target.matches(".dot, .portfolio-btn")) {
        startSlide(timeInterval);
      }
    },
    true,
  );

  addDots();
  startSlide(timeInterval);
};

export default slider;
