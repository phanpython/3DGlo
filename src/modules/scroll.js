const scroll = () => {
  const menu = document.querySelector("menu");
  const menuLinks = menu.querySelectorAll('a[href*="#"]');
  console.log(menuLinks);
  const firstScreenLink = document.querySelector('main>a[href*="#"]');
  console.log(firstScreenLink);

  let scrollSmooth = (link) => {
    const targetId = link.getAttribute("href").substring(1);
    console.log(targetId);

    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  firstScreenLink.addEventListener("click", (event) => {
    event.preventDefault();
    scrollSmooth(firstScreenLink);
  });
  menuLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      scrollSmooth(link);
    });
  });
};

export default scroll;
