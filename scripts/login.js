import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD-crZ0BjyaHZfGzNvZYuKwZCUBD-fhoEE",
  authDomain: "educheck-a2858.firebaseapp.com",
  projectId: "educheck-a2858",
  storageBucket: "educheck-a2858.firebasestorage.app",
  messagingSenderId: "662764243769",
  appId: "1:662764243769:web:4eed6efde37d5d9e87f6e8",
  measurementId: "G-QQS0735CZR"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const remember = document.getElementById("remember");
const togglePassword = document.getElementById("togglePassword");
const loginMessage = document.getElementById("loginMessage");

window.addEventListener("DOMContentLoaded", () => {
  const savedEmail = localStorage.getItem("educheck_email");
  if (savedEmail) {
    email.value = savedEmail;
    remember.checked = true;
  }
});

togglePassword.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";
    togglePassword.textContent = "🙈";
  } else {
    password.type = "password";
    togglePassword.textContent = "👁";
  }
});

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showError(input, message) {
  input.classList.add("input-error");
  let error = input.parentElement.querySelector(".error-message");
  if (!error) {
    error = document.createElement("small");
    error.className = "error-message";
    input.parentElement.appendChild(error);
  }
  error.textContent = message;
}

function clearError(input) {
  input.classList.remove("input-error");
  const error = input.parentElement.querySelector(".error-message");
  if (error) error.remove();
}

function clearLoginMessage() {
  if (!loginMessage) return;
  loginMessage.textContent = "";
  loginMessage.classList.remove("error", "success", "visible");
}

function showLoginMessage(type, message) {
  if (!loginMessage) return;
  loginMessage.textContent = message;
  loginMessage.classList.remove("error", "success");
  loginMessage.classList.add(type, "visible");
}

function validateForm() {
  let valid = true;
  clearError(email);
  clearError(password);
  clearLoginMessage();

  if (email.value.trim() === "") {
    showError(email, "Ingrese su correo electrónico.");
    valid = false;
  } else if (!isValidEmail(email.value.trim())) {
    showError(email, "Correo electrónico inválido.");
    valid = false;
  }

  if (password.value.trim() === "") {
    showError(password, "Ingrese su contraseña.");
    valid = false;
  } else if (password.value.length < 8) {
    showError(password, "Debe contener mínimo 8 caracteres.");
    valid = false;
  }

  return valid;
}

loginForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!validateForm()) return;

  const submitBtn = loginForm.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.textContent : "Iniciar sesión";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Ingresando...";
  }

  const emailVal = email.value.trim();
  const passwordVal = password.value;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, emailVal, passwordVal);
    const user = userCredential.user;

    const userDocRef = doc(db, "users", user.uid);
    const userDocSnap = await getDoc(userDocRef);

    if (remember.checked) {
      localStorage.setItem("educheck_email", emailVal);
    } else {
      localStorage.removeItem("educheck_email");
    }

    if (userDocSnap.exists()) {
      console.log("Datos del usuario:", userDocSnap.data());
    }

    loginForm.reset();
    window.location.href = "dashboard.html";

  } catch (error) {
    console.error("Error durante el inicio de sesión:", error);

    if (error.code === "auth/user-not-found" || error.code === "auth/invalid-credential") {
      showError(password, "Correo o contraseña incorrectos.");
    } else if (error.code === "auth/wrong-password") {
      showError(password, "Contraseña incorrecta.");
    } else if (error.code === "auth/invalid-email") {
      showError(email, "Correo electrónico inválido.");
    } else {
      showLoginMessage("error", "Hubo un error al iniciar sesión: " + error.message);
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  }
});

[email, password].forEach(input => {
  input.addEventListener("input", () => clearError(input));
});