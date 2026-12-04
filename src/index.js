import menu from "./modules/menu";
import timer from "./modules/timer";
import modal from "./modules/modal";
import scroll from "./modules/scroll";
import calc from "./modules/calc";
import blur from "./modules/blur";
import tabs from "./modules/tabs";
import slider from "./modules/slider";
import sliderCarousel from "./modules/sliderCarousel";
import calcPrice from "./modules/calcPrice";

timer("30 December 2026");
menu();
modal();
scroll();
calc();
blur();
tabs();
slider({
  slider: ".portfolio-content",
  slide: ".portfolio-item",
  dotsBlock: ".portfolio-dots",
  slideActive: "portfolio-item-active",
  dotActive: "dot-active",
});
sliderCarousel();
calcPrice(100);
