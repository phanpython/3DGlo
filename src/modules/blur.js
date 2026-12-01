const blur = () => {
  const disallowedChars = {
    text: /[^А-Яа-я- ]/g,
    tel: /[^\d()-]/g,
    message: /[^А-Яа-я- ]/g,
    email: /[^\w@\-.!~*']/g,
  };

  function formatInputValue(input) {
    let value = input.value;
    if (!value) return;

    const ruleType = input.type || "text";
    let regex = disallowedChars[ruleType];
    if (
      input.className == "calc-item calc-square" ||
      input.className == "calc-item calc-count" ||
      input.className == "calc-item calc-day"
    ) {
      regex = /\D+/g;
    }

    if (regex) {
      value = value.replace(regex, "");
    }

    value = value.replace(/\s+/g, " ");
    value = value.replace(/-+/g, "-");

    value = value.replace(/^[\s-]+/g, "");
    value = value.replace(/[\s-]+$/g, "");

    // 4. Для type="text": первая буква каждого слова — заглавная, остальные — строчные
    if (input.type === "text" && value.length > 0) {
      value = value
        .toLowerCase()
        .replace(/(^|[\s-])([а-я])/g, (match, separator, char) => {
          return separator + char.toUpperCase();
        });
    }

    input.value = value;
  }

  const form = document.querySelector("body");

  form.addEventListener(
    "blur",
    (event) => {
      const target = event.target;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        formatInputValue(target);
      }
    },
    true,
  );
};

export default blur;
