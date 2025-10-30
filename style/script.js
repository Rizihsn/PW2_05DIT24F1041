// script.js
// Name: Bloom College Registration Form Script
// This script handles input events and validation for the registration form.

document.addEventListener("DOMContentLoaded", () => {

  // Get form elements
  const studentName = document.getElementById("studentName");
  const fatherName = document.getElementById("fatherName");
  const motherName = document.getElementById("motherName");

  const email = document.getElementById("email");
  const emailHelp = document.getElementById("emailHelp");

  const tel = document.getElementById("tel");
  const telError = document.getElementById("telError");

  const form = document.getElementById("regForm");

  // (i) onBlur -> Validate phone number
  tel.addEventListener("blur", () => {
    const digits = tel.value.replace(/\D/g, "");
    if (digits.length < 7) {
      tel.classList.add("is-invalid");
      telError.classList.remove("visually-hidden");
    } else {
      tel.classList.remove("is-invalid");
      telError.classList.add("visually-hidden");
    }
  });

  // (ii) onFocus -> Show helper text for email
  email.addEventListener("focus", () => {
    emailHelp.classList.remove("visually-hidden");
  });
  email.addEventListener("blur", () => {
    emailHelp.classList.add("visually-hidden");
  });

  // (iii) onChange -> Convert names to uppercase
  [studentName, fatherName, motherName].forEach(input => {
    input.addEventListener("change", function () {
      this.value = this.value.toUpperCase();
    });
  });

  // (iv) onSubmit -> Show Bootstrap modal (success message)
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop page reload
    const successModal = new bootstrap.Modal(document.getElementById("successModal"));
    successModal.show();
  });

});
