const timer = (deadline) => {
  const timerHours = document.querySelector("#timer-hours");
  const timerMinutes = document.querySelector("#timer-minutes");
  const timerSeconds = document.querySelector("#timer-seconds");

  const createTimerDaysElem = () => {
    let timerDays = document.createElement("span");
    let colon = document.createElement("span");
    colon.textContent = ":";
    timerDays.setAttribute("id", "timer-days");
    timerHours.before(timerDays);
    timerHours.before(colon);
  };

  const getTimeRemaining = (deadline) => {
    let dateStop = new Date(deadline).getTime();
    let dateNow = new Date().getTime();

    let timeRemaining = (dateStop - dateNow) / 1000;
    let days = Math.floor(timeRemaining / 60 / 60 / 24);
    let hours = Math.floor((timeRemaining / 60 / 60) % 24);
    let minutes = Math.floor((timeRemaining / 60) % 60);
    let seconds = Math.floor(timeRemaining % 60);
    return { timeRemaining, days, hours, minutes, seconds };
  };
  const updateClock = () => {
    let timerDays = document.querySelector("#timer-days");
    let getTime = getTimeRemaining(deadline);
    timerDays.textContent = getTime.days.toString().padStart(2, "0");
    timerHours.textContent = getTime.hours.toString().padStart(2, "0");
    timerMinutes.textContent = getTime.minutes.toString().padStart(2, "0");
    timerSeconds.textContent = getTime.seconds.toString().padStart(2, "0");
    if (getTime.timeRemaining <= 0) {
      clearInterval(intervalClockId);
      timerDays.textContent = "00";
      timerHours.textContent = "00";
      timerMinutes.textContent = "00";
      timerSeconds.textContent = "00";
    }
  };
  // updateClock();
  // countTimer("30 November 2026");
  createTimerDaysElem();
  let intervalClockId = setInterval(updateClock, 1000);
};

export default timer;
