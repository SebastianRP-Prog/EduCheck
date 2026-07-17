import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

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

const form = document.getElementById("registerForm");
const fullName = document.getElementById("name");
const email = document.getElementById("email");
const institution = document.getElementById("institution");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");
const formMessage = document.getElementById("formMessage");
const togglePassword = document.getElementById("togglePassword");

function toggleInput(input, button) {
  if (input.type === "password") {
    input.type = "text";
    button.textContent = "🙈";
  } else {
    input.type = "password";
    button.textContent = "👁";
  }
}

if (togglePassword) {
  togglePassword.addEventListener("click", () => toggleInput(password, togglePassword));
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showError(input, message) {
  input.classList.add("input-error");
  let small = input.parentElement.querySelector(".error-message");
  if (!small) {
    small = document.createElement("small");
    small.className = "error-message";
    input.parentElement.appendChild(small);
  }
  small.textContent = message;
}

function clearError(input) {
  input.classList.remove("input-error");
  const small = input.parentElement.querySelector(".error-message");
  if (small) small.remove();
}

function clearAllErrors() {
  [fullName, email, institution, password, confirmPassword].forEach(clearError);
}

function validateForm() {
  clearAllErrors();
  if (formMessage) {
    formMessage.textContent = "";
    formMessage.classList.remove("error", "success", "visible");
  }
  let valid = true;

  if (fullName.value.trim() === "") {
    showError(fullName, "Ingrese su nombre completo.");
    valid = false;
  }

  if (email.value.trim() === "") {
    showError(email, "Ingrese un correo.");
    valid = false;
  } else if (!isValidEmail(email.value)) {
    showError(email, "Correo electrónico inválido.");
    valid = false;
  }

  if (institution.value.trim() === "") {
    showError(institution, "Ingrese la institución.");
    valid = false;
  }

  if (password.value.length < 8) {
    showError(password, "Debe contener al menos 8 caracteres.");
    valid = false;
  }

  if (confirmPassword.value !== password.value) {
    showError(confirmPassword, "Las contraseñas no coinciden.");
    valid = false;
  }

  if (!terms.checked) {
    if (formMessage) {
      formMessage.textContent = "Debes aceptar los términos y condiciones.";
      formMessage.classList.add("error", "visible");
    }
    valid = false;
  }

  return valid;
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!validateForm()) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.textContent : "Crear cuenta";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Registrando...";
  }

  const emailVal = email.value.trim();
  const passwordVal = password.value;
  const nameVal = fullName.value.trim();
  const institutionVal = institution.value.trim();

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, emailVal, passwordVal);
    const user = userCredential.user;

    console.log('Auth: createUserWithEmailAndPassword succeeded for', user.uid);

    // Ensure the user's ID token is ready before writing to Firestore.
    try {
      const idToken = await user.getIdToken();
      console.log('Auth: obtained ID token (length):', idToken ? idToken.length : 0);
    } catch (tokenErr) {
      console.warn('Auth: getIdToken failed (continuing):', tokenErr);
    }

    await setDoc(doc(db, "users", user.uid), {
      fullName: nameVal,
      email: emailVal,
      institution: institutionVal,
      createdAt: new Date().toISOString(),
      role: "student"
    });

    console.log('Firestore: setDoc succeeded for', user.uid);

    if (formMessage) {
      formMessage.textContent = "Registro realizado correctamente.";
      formMessage.classList.remove("error");
      formMessage.classList.add("success");
    }

    form.reset();
    // Restaurar el estado del botón antes de redirigir
    if (submitBtn) {
      console.log('Restoring submit button before redirect');
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }

    // Redirigir al dashboard dentro de la carpeta views
    console.log('Redirecting to dashboard.html');
    window.location.href = "dashboard.html";

  } catch (error) {
    console.error("Error durante el registro:", error);

    if (error.code === "auth/email-already-in-use") {
      showError(email, "Este correo ya se encuentra registrado.");
    } else if (error.code === "auth/weak-password") {
      showError(password, "La contraseña es demasiado débil.");
    } else if (error.code === "auth/invalid-email") {
      showError(email, "Correo electrónico inválido.");
    } else {
      if (formMessage) {
        formMessage.textContent = "Hubo un error al registrar el usuario: " + error.message;
        formMessage.classList.remove("success");
        formMessage.classList.add("error");
      }
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  }
});

[fullName, email, institution, password, confirmPassword].forEach(input => {
  input.addEventListener("input", () => clearError(input));
});