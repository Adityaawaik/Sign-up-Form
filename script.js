const form = document.querySelector("form");
const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");
const email = document.querySelector("#email-address");
const phoneNumber = document.querySelector("#phone-number");
const password = document.querySelector("#user-password");
const confirmPassword = document.querySelector("#user-confirm-password");
const isAllFiledFilled = document.querySelector(".condition");
const passwordChecker = document.querySelector(".password-checker");
const passwordMatched = document.querySelector(".password-matched");
const submit = document.querySelector("#submit");
const formContent = document.querySelector(".content2");
const accountCreatedPage = document.querySelector(".account-created-removal");
const userName = document.querySelector(".userName");
const seePassword = document.querySelector(".eye-logo");
const seeConfirmPassword = document.querySelector(".eye-logo-confirm-password");
const randomNumber = parseInt(Math.random() * 1000);
const eyeLogo = document.querySelector(".fa-eye-slash");
const eyeLogo2 = document.querySelector(
  ".eye-logo-confirm-password .fa-eye-slash"
);

password.addEventListener("input", (e) => {
  const value = e.target.value;
  isPasswordStrong(value, passwordChecker);
});

seePassword.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";
    password.value = password.value;
    eyeLogo.className = "fa-solid fa-eye";
  } else {
    password.type = "password";
    eyeLogo.className = "fa-solid fa-eye-slash";
  }
});

seeConfirmPassword.addEventListener("click", () => {
  if (confirmPassword.type === "password") {
    confirmPassword.type = "type";
    confirmPassword.value = confirmPassword.value;
    eyeLogo2.className = "fa-solid fa-eye";
  } else {
    confirmPassword.type = "password";
    eyeLogo2.className = "fa-solid fa-eye-slash";
  }
});

confirmPassword.addEventListener("input", (e) => {
  isPasswordStrong(e.target.value, passwordChecker);
});

password.addEventListener("input", checkPasswords);
confirmPassword.addEventListener("input", checkPasswords);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    firstName.value !== "" &&
    lastName.value !== "" &&
    email.value !== "" &&
    phoneNumber.value !== "" &&
    password.value !== "" &&
    confirmPassword.value !== ""
  ) {
    isAllFiledFilled.innerHTML = "All fields are filled";
  } else {
    isAllFiledFilled.innerHTML = "Please fill all the fields";
  }
});

submit.addEventListener("click", () => {
  if (
    firstName.value !== "" &&
    lastName.value !== "" &&
    email.value !== "" &&
    phoneNumber.value !== "" &&
    password.value !== "" &&
    confirmPassword.value !== "" &&
    password.value === confirmPassword.value
  ) {
    formContent.classList.add("content2removal");
    accountCreatedPage.classList.add("account-created");
    userName.innerHTML = `Your User Name :  ${firstName.value}${lastName.value}${randomNumber} `;
    userName.style.fontWeight = "bolder";
  } else {
    isAllFiledFilled.innerHTML = "Please fill all the fields";
  }
});

function isPasswordStrong(password, passwordText) {
  const lowerCaseAlphabets = "abcdefghijklmnopqrstuvwxyz";
  const upperCaseAlphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const specialSign = "!@#$&*";

  let hasLowerCaseLetters = false;
  let hasUpperCaseLetters = false;
  let hasNumbers = false;
  let hasSpecialSign = false;

  for (const char of password) {
    if (lowerCaseAlphabets.includes(char)) {
      hasLowerCaseLetters = true;
    } else if (upperCaseAlphabets.includes(char)) {
      hasUpperCaseLetters = true;
    } else if (numbers.includes(char)) {
      hasNumbers = true;
    } else if (specialSign.includes(char)) {
      hasSpecialSign = true;
    }
  }
  if (
    password.length >= 8 &&
    hasLowerCaseLetters === true &&
    hasUpperCaseLetters === true &&
    hasNumbers === true &&
    hasSpecialSign === true
  ) {
    passwordText.innerHTML = " STRONG PASSWORD";
  } else {
    passwordText.innerHTML = "NOTE : WEAK PASSWORD";
  }
}

function checkPasswords() {
  if (
    password.value === confirmPassword.value &&
    password.value !== "" &&
    confirmPassword.value !== ""
  ) {
    passwordMatched.innerHTML = " Password Matched";
  } else {
    passwordMatched.innerHTML = " Password does not Match";
  }
}
