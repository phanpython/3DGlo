const calc = () => {
  let calcSquare = document.querySelector(".calc-square");
  let calcCount = document.querySelector(".calc-count");
  let calcDay = document.querySelector(".calc-day");
  const messageInput = document.querySelector(
    'input[placeholder="Ваше сообщение"]',
  );
  const emailInputs = document.querySelectorAll('input[type="email"]');
  const textInputs = document.querySelectorAll('input[type="text"]');
  const telInputs = document.querySelectorAll('input[type="tel"]');

  calcSquare.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D+/g, "");
  });
  calcCount.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D+/g, "");
  });
  calcDay.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D+/g, "");
  });

  telInputs.forEach((telInput) => {
    telInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/[^\d()-]/g, "");
    });
  });

  emailInputs.forEach((emailInput) => {
    emailInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/[^\w@\-.!~*']/g, "");
    });
  });

  messageInput.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[^А-Яа-я- ]/g, "");
  });
  textInputs.forEach((textInput) => {
    textInput.addEventListener("input", (e) => {
      if (
        e.target.className !== "calc-item calc-square" &&
        e.target.className !== "calc-item calc-count" &&
        e.target.className !== "calc-item calc-day"
      ) {
        e.target.value = e.target.value.replace(/[^А-Яа-я- ]/g, "");
      }
    });
  });
};

export default calc;
