// ============================================
// FRONTEND JavaScript (login2.js) - FOR LOGIN PAGE
// ============================================

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password i');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    }
}

// Helper function to show error message below input field
function showError(fieldId, message) {
    // Remove any existing error for this field
    clearError(fieldId);

    const field = document.getElementById(fieldId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = 'red';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '5px';
    errorDiv.textContent = message;
    errorDiv.id = `${fieldId}-error`;

    // Add red border to input
    field.style.borderColor = 'red';

    // Insert error message after the input field or password wrapper
    if (fieldId === 'password') {
        field.closest('.password-wrapper').parentElement.appendChild(errorDiv);
    } else {
        field.parentElement.appendChild(errorDiv);
    }
}

// Helper function to clear error message
function clearError(fieldId) {
    const errorDiv = document.getElementById(`${fieldId}-error`);
    if (errorDiv) {
        errorDiv.remove();
    }

    const field = document.getElementById(fieldId);
    if (field) {
        field.style.borderColor = '';
    }
}

// Clear all errors
function clearAllErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.remove());

    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.style.borderColor = '');
}

// Add event listeners to clear errors when user types
document.addEventListener('DOMContentLoaded', () => {
    const inputs = ['email', 'password'];
    inputs.forEach(inputId => {
        const field = document.getElementById(inputId);
        if (field) {
            field.addEventListener('input', () => clearError(inputId));
        }
    });
});

document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    clearAllErrors();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const terms = document.getElementById('terms').checked;

    let hasError = false;

    if (!email) {
        showError('email', 'Email is required');
        hasError = true;
    }

    if (!password) {
        showError('password', 'Password is required');
        hasError = true;
    }

    if (!terms) {
        showError('terms', 'Please agree to Terms & Conditions');
        hasError = true;
    }

    if (hasError) return;

    // 👉 Detect admin or normal user login
    const isAdmin = !email.includes("@");

    const apiUrl = isAdmin
        ? "https://api.xoradiigital.com/api/admin/login"
        : "https://api.xoradiigital.com/api/login";

    const payload = isAdmin
        ? { username: email, password }
        : { email, password };

    try {
        const res = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (!res.ok) {
            showError("email", data.message || "Invalid email or password");
            return;
        }

        // 👉 ADMIN LOGIN
        if (isAdmin) {
            localStorage.setItem("admin_token", data.token);
            alert("Admin Logged In!");
            window.location.href = "/frontend/admin.html";
            return;
        }

        // 👉 USER LOGIN
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "/frontend/index.html";

    } catch (err) {
        console.error(err);
        showError("email", "Network error. Try again.");
    }
});

function signInWithGoogle() {
    alert('Google Sign-In - Implementation pending');
}

function signInWithApple() {
    alert('Apple Sign-In - Implementation pending');
}

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.transition = "0.5s";
    }, 200); // smooth fade

    setTimeout(() => {
        preloader.style.display = "none";
    }, 700); // remove from DOM
});

