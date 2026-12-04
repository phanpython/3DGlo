import { animate } from "./helpers";

const modal = () => {
  const modal = document.querySelector(".popup");
  const buttons = document.querySelectorAll(".popup-btn");
  const popupContent = modal.querySelector(".popup-content");

  modal.addEventListener("click", (e) => {
    if (
      !e.target.closest(".popup-content") ||
      e.target.classList.contains("popup-close")
    ) {
      modal.style.display = "none";
    }
    // console.log(e.target.closest(".popup-content"));
  });

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isMobile = () => window.innerWidth < 768;
      if (!isMobile()) {
        setTimeout(() => {
          modal.style.display = "block";
          animate({
            duration: 1000,
            timing(timeFraction) {
              return timeFraction;
            },
            draw(progress) {
              popupContent.style.top = 35 * progress + "%";
              popupContent.style.left = 35 * progress + "%";

              popupContent.style.opacity = progress;
            },
          });
        }, 250);
      }
    });
  });
};

export default modal;
