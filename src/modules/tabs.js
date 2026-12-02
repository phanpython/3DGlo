const tabs = () => {
  const tabContent = document.querySelectorAll(".service-tab");
  const tabs = document.querySelectorAll(".service-header-tab");
  const tabPanel = document.querySelector(".service-header");

  tabPanel.addEventListener("click", (e) => {
    if (e.target.closest(".service-header-tab")) {
      const tabBtn = e.target.closest(".service-header-tab");
      tabs.forEach((tab, index) => {
        if (tab === tabBtn) {
          tab.classList.add("active");
          tabContent[index].classList.remove("d-none");
        } else {
          tab.classList.remove("active");
          tabContent[index].classList.add("d-none");
        }
      });
    }
    console.log(e.target);
  });
};
export default tabs;
