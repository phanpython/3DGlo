import { animate } from "./helpers";

const calcPrice = (price = 100) => {
  const calcBlock = document.querySelector(".calc-block");
  let calcSquare = document.querySelector(".calc-square");
  let calcCount = document.querySelector(".calc-count");
  let calcDay = document.querySelector(".calc-day");
  let calcType = document.querySelector(".calc-type");
  let total = document.getElementById("total");

  const countCalc = () => {
    const calcTypeValue = +calcType.options[calcType.selectedIndex].value;
    const calcSquareValue = calcSquare.value;

    let totalValue = 0;
    let calcCountValue = 1;
    let calcDayValue = 1;

    if (calcCount.value > 1) {
      calcCountValue += +calcCount.value / 10;
    }

    if (calcDay.value && calcDay.value < 5) {
      calcDayValue = 2;
    } else if (calcDay.value && calcDay.value < 10) {
      calcDayValue = 1.5;
    }

    if (calcType.value && calcSquare.value) {
      totalValue =
        price * calcSquareValue * calcTypeValue * calcCountValue * calcDayValue;
    } else {
      totalValue = 0;
    }
    if (totalValue > 0) {
      setTimeout(() => {
        animate({
          duration: 1000,
          timing(timeFraction) {
            return timeFraction;
          },
          draw(progress) {
            total.textContent = Math.floor(progress * totalValue);
          },
        });
      }, 250);
    } else {
      total.textContent = totalValue;
    }
  };
  calcBlock.addEventListener("input", (e) => {
    if (
      e.target === calcType ||
      e.target === calcSquare ||
      e.target === calcCount ||
      e.target === calcDay
    ) {
      countCalc();
    }
  });
};

export default calcPrice;
