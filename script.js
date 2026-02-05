const password = document.getElementById("password");
const strength = document.getElementById("strength");
const message = document.getElementById("message");
const crackTime = document.getElementById("crackTime");

const lengthRule = document.getElementById("length");
const numberRule = document.getElementById("number");
const specialRule = document.getElementById("special");

const toggleEye = document.getElementById("toggleEye");
const darkToggle = document.getElementById("darkToggle");

toggleEye.onclick = () => {
  if (password.type === "password") {
    password.type = "text";
    toggleEye.textContent = "🙈";
  } else {
    password.type = "password";
    toggleEye.textContent = "👁";
  }
};

darkToggle.onchange = () => {
  document.body.classList.toggle("dark");
};

password.addEventListener("input", () => {
  const value = password.value;
  let score = 0;

  if (value.length >= 8) {
    score++;
    lengthRule.style.color = "green";
  } else lengthRule.style.color = "red";

  if (/\d/.test(value)) {
    score++;
    numberRule.style.color = "green";
  } else numberRule.style.color = "red";

  if (/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
    score++;
    specialRule.style.color = "green";
  } else specialRule.style.color = "red";

  updateStrength(score);
  estimateCrackTime(value);
});

function updateStrength(score) {
  if (score === 1) {
    strength.style.width = "33%";
    strength.style.background = "red";
    message.textContent = "Weak ❌";
  } 
  else if (score === 2) {
    strength.style.width = "66%";
    strength.style.background = "orange";
    message.textContent = "Medium ⚠️";
  } 
  else if (score === 3) {
    strength.style.width = "100%";
    strength.style.background = "green";
    message.textContent = "Strong ✅";
  } 
  else {
    strength.style.width = "0%";
    message.textContent = "";
    crackTime.textContent = "";
  }
}

function estimateCrackTime(pwd) {
  if (pwd.length === 0) return;

  let guesses = Math.pow(94, pwd.length);
  let seconds = guesses / 1e9; // 1 billion guesses/sec

  if (seconds < 60) crackTime.textContent = "Crack time: seconds ⚡";
  else if (seconds < 3600) crackTime.textContent = "Crack time: minutes ⏳";
  else if (seconds < 86400) crackTime.textContent = "Crack time: hours ⌛";
  else if (seconds < 31536000) crackTime.textContent = "Crack time: days 📆";
  else crackTime.textContent = "Crack time: years 🔐";
}
