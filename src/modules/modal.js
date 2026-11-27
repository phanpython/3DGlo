const modal = () => {
  const modal = document.querySelector(".popup");
  const buttons = document.querySelectorAll(".popup-btn");
  const closeBtn = modal.querySelector(".popup-close");
  const popupContent = modal.querySelector(".popup-content");
  let animationId = null;
  let count = 0;
  const animateModal = () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }

    const step = () => {
      count++;
      popupContent.style.top = count + "%";
      if (count < 25) {
        animationId = requestAnimationFrame(step);
      } else {
        animationId = null;
      }
    };

    animationId = requestAnimationFrame(step);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isMobile = () => window.innerWidth < 768;
      modal.style.display = "block";
      if (!isMobile()) {
        count = -10;
        animateModal();
      }
    });
  });
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
};

export default modal;
