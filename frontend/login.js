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
    const inputs = ['firstName', 'lastName', 'email', 'password'];
    inputs.forEach(inputId => {
        const field = document.getElementById(inputId);
        if (field) {
            field.addEventListener('input', () => clearError(inputId));
        }
    });
});

document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear all previous errors
    clearAllErrors();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const terms = document.getElementById('terms').checked;

    if (!terms) {
        showError('terms', 'Please agree to Terms & Conditions');
        return;
    }

    // Check if this is registration page (has firstName and lastName fields)
    const firstNameField = document.getElementById('firstName');
    const lastNameField = document.getElementById('lastName');

    let apiEndpoint, requestBody;

    if (firstNameField && lastNameField) {
        // Registration page - validate all fields
        const firstName = firstNameField.value.trim();
        const lastName = lastNameField.value.trim();

        let hasError = false;

        if (!firstName) {
            showError('firstName', 'First name is required');
            hasError = true;
        }

        if (!lastName) {
            showError('lastName', 'Last name is required');
            hasError = true;
        }

        if (!email) {
            showError('email', 'Email is required');
            hasError = true;
        }

        if (!password) {
            showError('password', 'Password is required');
            hasError = true;
        } else if (password.length < 6) {
            showError('password', 'Password must be at least 6 characters');
            hasError = true;
        }

        if (hasError) return;

        apiEndpoint = 'https://api.xoradiigital.com/api/register';
        requestBody = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: password
        };
    } else {
        // Login page
        let hasError = false;

        if (!email) {
            showError('email', 'Email is required');
            hasError = true;
        }

        if (!password) {
            showError('password', 'Password is required');
            hasError = true;
        }

        if (hasError) return;

        apiEndpoint = 'https://api.xoradiigital.com/api/login';
        requestBody = {
            email: email,
            password: password
        };
    }

    try {
        const response = await fetch(apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        const data = await response.json();

        if (response.ok) {
            // Success
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            if (firstNameField && lastNameField) {
                alert('Registration successful! Welcome to Xora!');
            } else {
                alert('Login successful!');
            }

            window.location.href = '/frontend/index.html';
        } else {
            // Handle specific errors
            if (data.message.toLowerCase().includes('email')) {
                showError('email', data.message);
            } else if (data.message.toLowerCase().includes('password')) {
                showError('password', data.message);
            } else if (data.message.toLowerCase().includes('invalid')) {
                // For "Invalid email or password" type errors
                showError('email', data.message);
                showError('password', data.message);
            } else {
                // Generic error
                showError('email', data.message);
            }
        }
    } catch (error) {
        console.error('Error:', error);
        showError('email', 'An error occurred. Please try again.');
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
