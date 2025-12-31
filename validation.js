// TOAST

let toastTimeout;

function showToast() {
  const toast = document.getElementById("toast");
  const overlay = document.getElementById("toast-overlay");

  if (toastTimeout) {
    clearTimeout(toastTimeout);
    toast.classList.remove("visible");
    toast.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    overlay.classList.remove("visible");
  }

  toast.removeAttribute("aria-hidden");
  toast.classList.add("visible");
  document.body.classList.add("no-scroll");
  overlay.classList.add("visible");

  toastTimeout = setTimeout(() => {
    toast.setAttribute("aria-hidden", "true");
    toast.classList.remove("visible");
    document.body.classList.remove("no-scroll");
    overlay.classList.remove("visible");
    toastTimeout = null;
  }, 4000);
}

// DATE INPUT + VALIDATION

const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const dateErrorEl = document.getElementById("date-error");

function padNumber(value, length = 2) {
  return String(value).padStart(length, "0");
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getMaxDay(month, year) {
  switch (month) {
    case 2:
      return isLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}

function validateDate(day, month, year) {
  const today = new Date();
  const currentYear = today.getFullYear();

  if (
    day == null ||
    month == null ||
    year == null ||
    day === 0 ||
    month === 0 ||
    year === 0
  ) {
    return { valid: false, message: "" };
  }

  if (month < 1 || month > 12) {
    return { valid: false, message: "Please enter a valid date" };
  }

  if (
    year < currentYear ||
    year > currentYear + 10 ||
    String(year).length !== 4
  ) {
    return { valid: false, message: "Please enter a valid date" };
  }

  if (day < 1 || day > getMaxDay(month, year)) {
    return { valid: false, message: "Please enter a valid date" };
  }

  const inputDate = new Date(year, month - 1, day);
  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  if (inputDate < todayStart) {
    return { valid: false, message: "Please enter a valid date" };
  }

  return { valid: true, message: "" };
}

function getCombinedDate(day, month, year) {
  return `${year}-${padNumber(month)}-${padNumber(day)}`;
}

function getWeekday(day, month, year) {
  const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const date = new Date(year, month - 1, day);
  return weekdays[date.getDay()];
}

function validateDateRequest() {
  const day = parseInt(dayInput.value, 10);
  const month = parseInt(monthInput.value, 10);
  const year = parseInt(yearInput.value, 10);

  const validation = validateDate(day, month, year);

  return {
    valid: validation.valid,
    message: validation.message,
    combinedDate: validation.valid ? getCombinedDate(day, month, year) : null,
    weekday: validation.valid ? getWeekday(day, month, year) : null,
  };
}

// INPUT HANDLERS

function handleInput(e) {
  const input = e.target;

  input.value = input.value.replace(/\D/g, "");
  const val = parseInt(input.value, 10);

  if (input.value.length === 2) {
    if (input === monthInput) {
      dayInput.focus();
    } else if (input === dayInput) {
      yearInput.focus();
    }
  }

  liveValidateDate();
}

function handleKeyDown(e) {
  const input = e.target;

  if (e.key === "Backspace" && input.value.length === 0) {
    if (input === dayInput) monthInput.focus();
    if (input === yearInput) dayInput.focus();
  }
}

function handleBlur(e) {
  const input = e.target;

  if (input.value.length === 1) {
    input.value = padNumber(input.value);
  }

  input.classList.remove("input-error");
  input.removeAttribute("aria-invalid");

  const day = parseInt(dayInput.value, 10);
  const month = parseInt(monthInput.value, 10);
  const year = parseInt(yearInput.value, 10);
  const validation = validateDate(day, month, year);

  if (!validation.valid) {
    dateLabelGroup.classList.add("fieldset-error");
    dateGroupEl.textContent = validation.message;
  } else {
    dateLabelGroup.classList.remove("fieldset-error");
    dateGroupEl.textContent = "";
  }
}

function liveValidateDate() {
  const day = parseInt(dayInput.value, 10);
  const month = parseInt(monthInput.value, 10);
  const year = parseInt(yearInput.value, 10);

  let message = "";

  if (monthInput.value && (month < 1 || month > 12)) {
    message = "Please enter a valid date";
  } else if (
    yearInput.value &&
    (year < new Date().getFullYear() ||
      year > new Date().getFullYear() + 10 ||
      String(year).length !== 4)
  ) {
    message = "Please enter a valid date";
  } else if (
    dayInput.value &&
    day > 0 &&
    monthInput.value &&
    day > getMaxDay(month, year)
  ) {
    message = "Please enter a valid date";
  }

  dateGroupEl.textContent = message;

  return message === "";
}

[dayInput, monthInput, yearInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
    liveValidateDate();
  });

  input.addEventListener("blur", () => {
    if (input.value.length === 1) input.value = padNumber(input.value);
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
    liveValidateDate();
  });
});

[dayInput, monthInput, yearInput].forEach((input) => {
  input.addEventListener("input", handleInput);
});

// NUMBER OF PEOPLE INPUT CUSTOMISATION

const peopleInput = document.getElementById("people");
const display = document.querySelector(".people-display");
const minusBtn = document.querySelector(".people-btn.minus");
const plusBtn = document.querySelector(".people-btn.plus");

const min = 1;
const max = 20;

function updateDisplay() {
  const value = parseInt(peopleInput.value, 10);
  display.textContent = value === 1 ? "1 person" : `${value} people`;
}

function changeValue(amount) {
  let current = parseInt(peopleInput.value, 10);

  current = Math.min(max, Math.max(min, current + amount));

  peopleInput.value = current;
  updateDisplay();
}

minusBtn.addEventListener("click", () => changeValue(-1));
plusBtn.addEventListener("click", () => changeValue(1));

updateDisplay();

// TIME FIELD

const ampmDropdown = document.querySelector(".ampm-dropdown");
const ampmToggle = document.getElementById("ampmToggle");
const ampmLabel = document.getElementById("ampmLabel");
const ampmOptions = document.querySelector(".ampm-options");
const optionItems = ampmOptions.querySelectorAll("[role='option']");
const hoursInput = document.getElementById("hours");
const minutesInput = document.getElementById("minutes");
const ampmValue = document.getElementById("ampmValue");

function toggleApmDropdown() {
  const expanded = ampmDropdown.getAttribute("aria-expanded") === "true";
  ampmDropdown.setAttribute("aria-expanded", !expanded);
  ampmOptions.hidden = expanded;
}

function closeApmDropdown() {
  ampmDropdown.setAttribute("aria-expanded", "false");
  ampmOptions.hidden = true;
}

function selectApm(value) {
  ampmLabel.textContent = value;
  ampmValue.value = value;

  optionItems.forEach((opt) => {
    const isSelected = opt.dataset.value === value;
    opt.setAttribute("aria-selected", isSelected);

    const checkIcon = opt.querySelector(".check");
    if (checkIcon) {
      checkIcon.style.visibility = isSelected ? "visible" : "hidden";
    }
  });

  closeApmDropdown();
}

ampmToggle.addEventListener("click", () => {
  toggleApmDropdown();
});

optionItems.forEach((opt) => {
  opt.addEventListener("click", () => {
    selectApm(opt.dataset.value);
  });
});

document.addEventListener("click", (e) => {
  if (!ampmDropdown.contains(e.target)) {
    closeApmDropdown();
  }
});

ampmToggle.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleApmDropdown();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    ampmDropdown.setAttribute("aria-expanded", "true");
    ampmOptions.hidden = false;
    optionItems[0].focus();
  }
});

optionItems.forEach((opt, index) => {
  opt.setAttribute("tabindex", "-1");

  opt.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectApm(opt.dataset.value);
      ampmToggle.focus();
    }

    if (e.key === "Escape") {
      closeApmDropdown();
      ampmToggle.focus();
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = optionItems[index + 1] || optionItems[0];
      next.focus();
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev =
        optionItems[index - 1] || optionItems[optionItems.length - 1];
      prev.focus();
    }
  });
});

function getSelectedWeekday() {
  const d = dayInput.value.padStart(2, "0");
  const m = monthInput.value.padStart(2, "0");
  const y = yearInput.value;

  if (d.length !== 2 || m.length !== 2 || y.length !== 4) return null;

  const date = new Date(`${y}-${m}-${d}`);
  return isNaN(date) ? null : date.getDay();
}

function getOpeningHours(weekday) {
  const isWeekend = weekday === 0 || weekday === 6;

  if (isWeekend) {
    return {
      open: 9 * 60,
      close: 23 * 60 + 30,
      last: 23 * 60 + 30 - 45,
    };
  }

  return {
    open: 9 * 60,
    close: 22 * 60,
    last: 22 * 60 - 45,
  };
}

function validateTimeRequest() {
  const weekday = getSelectedWeekday();
  if (weekday === null) {
    return { valid: false, message: "Please select a valid date first" };
  }

  const hours = parseInt(hoursInput.value, 10);
  const minutes = parseInt(minutesInput.value, 10);
  const ampm = ampmValue.value;

  if (!hoursInput.value || !minutesInput.value || !ampm) {
    return { valid: false, message: "This field is required" };
  }

  let h = hours % 12;
  if (ampm === "PM") h += 12;
  const totalMinutes = h * 60 + minutes;

  const { open, last, close } = getOpeningHours(weekday);

  if (totalMinutes < open) {
    return {
      valid: false,
      message: "Please check opening hours",
    };
  }

  if (totalMinutes >= close) {
    return {
      valid: false,
      message: "Please check opening hours",
    };
  }

  if (totalMinutes > last) {
    return {
      valid: false,
      message: "Last reservation is 45 minutes before closing time",
    };
  }

  return { valid: true, message: "" };
}

function liveValidateTime() {
  const result = validateTimeRequest();

  if (
    !hoursInput.value ||
    !minutesInput.value ||
    !ampmValue.value ||
    getSelectedWeekday() === null
  ) {
    timeErrorEl.textContent = "";
    return;
  }

  if (!result.valid) {
    console.log(result.message);
  }
}

function setupTimeField(input, max, nextField) {
  input.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "");

    if (e.target.value.length === 2) {
      const val = parseInt(e.target.value, 10);
      if (val > max) e.target.value = max.toString().padStart(2, "0");
      if (nextField) nextField.focus();
    }

    liveValidateTime();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && e.target.value.length === 0 && nextField) {
      nextField.focus();
    }
  });

  input.addEventListener("blur", () => {
    if (input.value.length === 1) {
      input.value = input.value.padStart(2, "0");
    }
    liveValidateTime();
  });
}

setupTimeField(hoursInput, 12, minutesInput);
setupTimeField(minutesInput, 59, null);

ampmValue.addEventListener("change", validateTimeRequest);

// RESERVATION FORM //

const form = document.getElementById("reservationForm");

// CLEAR ERRORS ON INPUT

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const partyInput = document.getElementById("people");
const dateLabelGroup = document.querySelector(".date-label-group");
const dateGroupEl = document.getElementById("date-error");

nameInput.addEventListener("input", () => {
  const nameEl = document.getElementById("name-error");

  nameInput.classList.remove("input-error");
  nameInput.removeAttribute("aria-invalid");
  nameEl.textContent = "";
});

emailInput.addEventListener("input", () => {
  const emailEl = document.getElementById("email-error");

  emailInput.classList.remove("input-error");
  emailInput.removeAttribute("aria-invalid");
  emailEl.textContent = "";
});

partyInput.addEventListener("input", () => {
  const errorEl = document.getElementById("people-error");
  partyInput.classList.remove("input-error");
  partyInput.removeAttribute("aria-invalid");
  errorEl.textContent = "";
});

[dayInput, monthInput, yearInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
    dateLabelGroup.classList.remove("fieldset-error");
    dateGroupEl.textContent = "";
  });
});

const timeErrorEl = document.getElementById("time-error");
const timeLabelGroup = document.querySelector(".time-label-group");

[hoursInput, minutesInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
    timeErrorEl.textContent = "";
    timeLabelGroup.classList.remove("fieldset-error");
  });
});

ampmToggle.addEventListener("click", () => {
  timeErrorEl.textContent = "";
  timeLabelGroup.classList.remove("fieldset-error");
});

// VALIDATORS

function validateName(value) {
  if (!value.trim()) return "This field is required";
  if (/[\d!@#$%^&*()_=+{}[\]<>?/\\|]/.test(value))
    return "Please enter a valid name";
  return "";
}

function validateEmail(value) {
  if (!value.trim()) return "This field is required";

  const pattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (/\.\./.test(value)) {
    return "Please enter a valid email address";
  }

  const domain = value.split("@")[1];

  if (/^-|-$/.test(domain)) {
    return "Please enter a valid email address";
  }

  if (!pattern.test(value)) {
    return "Please enter a valid email address";
  }

  return "";
}

function validatePeople(value) {
  const num = parseInt(value, 10);
  if (isNaN(num)) return "Please enter a valid number of people";
  if (num < 1 || num > 20) return "Number of people must be between 1 and 20";
  return "";
}

const validators = {
  name: validateName,
  email: validateEmail,
  people: validatePeople,
};

// SUBMISSION HANDLING
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  let isValid = true;

  for (const [field, validator] of Object.entries(validators)) {
    const errorMessage = validator(data[field]);
    const errorSpan = document.getElementById(`${field}-error`);
    const inputError = document.getElementById(field);

    if (errorMessage) {
      isValid = false;
      errorSpan.textContent = errorMessage;
      inputError.setAttribute("aria-invalid", "true");
      inputError.classList.add("input-error");
    } else {
      errorSpan.textContent = "";
    }
  }

  // DATE VALIDATION
  const dateValidation = validateDateRequest();
  const dateErrorEl = document.getElementById("date-error");
  const dateLabelGroup = document.querySelector(".date-label-group");

  if (!dateValidation.valid) {
    isValid = false;

    dateErrorEl.textContent = dateValidation.message;
    dateErrorEl.classList.add("error-message");

    [dayInput, monthInput, yearInput].forEach((input) => {
      input.classList.add("input-error");
      input.setAttribute("aria-invalid", "true");
    });

    dateLabelGroup.classList.add("fieldset-error");
  } else {
    dateErrorEl.textContent = "";
    dateErrorEl.classList.remove("error-message");

    [dayInput, monthInput, yearInput].forEach((input) => {
      input.classList.remove("input-error");
      input.removeAttribute("aria-invalid");
    });

    dateLabelGroup.classList.remove("fieldset-error");
  }

  // TIME VALIDATION
  const timeValidation = validateTimeRequest();
  const timeLabelGroup = document.querySelector(".time-label-group");
  const timeErrorEl = document.getElementById("time-error");

  if (!timeValidation.valid) {
    isValid = false;
    timeErrorEl.textContent = timeValidation.message;
    timeLabelGroup.classList.add("fieldset-error");

    [hoursInput, minutesInput].forEach((el) => {
      el.classList.add("input-error");
      el.setAttribute("aria-invalid", "true");
    });
  } else {
    timeErrorEl.textContent = "";
    timeLabelGroup.classList.remove("fieldset-error");

    [hoursInput, minutesInput].forEach((el) => {
      el.classList.remove("input-error");
      el.removeAttribute("aria-invalid");
    });
  }

  if (isValid) {
    console.log("form submitted", data);
    form.reset();
    showToast();
  }
});
