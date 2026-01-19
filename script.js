const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  validateText("name");
  validateEmail("email");
  validateSelect("subject");
  validateText("message");
  validateCheckbox("consent");
});

function validateText(id) {
  const input = document.getElementById(id);
  const error = input.nextElementSibling;

  if (input.value.trim() === "") {
    showError(input, error);
  } else {
    hideError(input, error);
  }
}

function validateEmail(id) {
  const input = document.getElementById(id);
  const error = input.nextElementSibling;

  if (input.value.trim() === "" || !input.value.includes("@")) {
    showError(input, error);
  } else {
    hideError(input, error);
  }
}

function validateSelect(id) {
  const select = document.getElementById(id);
  const error = select.nextElementSibling;

  if (select.value === "") {
    showError(select, error);
  } else {
    hideError(select, error);
  }
}

function validateCheckbox(id) {
  const checkbox = document.getElementById(id);
  const error = checkbox.parentElement.querySelector(".error");

  if (!checkbox.checked) {
    showError(checkbox, error);
  } else {
    hideError(checkbox, error);
  }
}

function showError(input, error) {
  error.style.display = "block";
  input.classList.add("error-border");
  input.setAttribute("aria-invalid", "true");
}

function hideError(input, error) {
  error.style.display = "none";
  input.classList.remove("error-border");
  input.setAttribute("aria-invalid", "false");
}
