// Contact button action in Coach profile card
const contactBtn = document.getElementById("contact-coach-btn");
const contactInfo = document.getElementById("coach-contact-info");

contactBtn.addEventListener("click", function () {
  contactInfo.textContent = "Contact Coach Tariq at kampusfit@example.edu";
});

// Field-level validation rules
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const activityInput = document.getElementById("activity");

const nameRegex = /^[A-Za-z\s]{2,}$/;
const emailRegex = /^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const phoneRegex = /^[0-9]{10,12}$/;

function isFieldValid(field) {
  const val = field.value.trim();
  if (val === "") return false;

  if (field === fullNameInput) return nameRegex.test(val);
  if (field === emailInput) return emailRegex.test(val);
  if (field === phoneInput) return phoneRegex.test(val);
  if (field === activityInput) return val !== "";

  return field.checkValidity();
}

// Progress bar updates by 25% per valid field (4 fields total)
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const progressStatus = document.getElementById("form-status-text");
const membershipForm = document.getElementById("membership-form");
const submitMsg = document.getElementById("form-submit-msg");

function updateFormProgress() {
  submitMsg.textContent = "";
  submitMsg.classList.remove("error-text");
  let validCount = 0;

  trackedFields.forEach(function (field) {
    if (isFieldValid(field)) {
      validCount++;
    }
  });

  const percentage = validCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressStatus.textContent = "Ready to submit!";
  } else {
    progressStatus.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!nameRegex.test(fullNameInput.value.trim())) {
    submitMsg.classList.add("error-text");
    submitMsg.textContent = "Please enter a valid name using letters only.";
    return;
  }

  if (!emailRegex.test(emailInput.value.trim())) {
    submitMsg.classList.add("error-text");
    submitMsg.textContent = "Please enter a valid email address (for example: name@gmail.com).";
    return;
  }

  if (!phoneRegex.test(phoneInput.value.trim())) {
    submitMsg.classList.add("error-text");
    submitMsg.textContent = "Please enter a 10 to 12 digit phone number.";
    return;
  }

  if (activityInput.value.trim() === "") {
    submitMsg.classList.add("error-text");
    submitMsg.textContent = "Please select a preferred activity.";
    return;
  }

  const memberName = fullNameInput.value.trim();
  const chosenActivity = activityInput.value;

  membershipForm.reset();
  updateFormProgress();
  submitMsg.classList.remove("error-text");
  submitMsg.textContent =
    "Thank you, " + memberName + "! Your registration for " + chosenActivity + " is confirmed.";
});
