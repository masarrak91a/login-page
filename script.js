document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const rememberCheckbox = document.getElementById('remember');

    // Load saved username if "Remember me" was checked
    if (localStorage.getItem('rememberUsername') === 'true') {
        usernameInput.value = localStorage.getItem('savedUsername') || '';
        rememberCheckbox.checked = true;
    }

    // Form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        if (validateForm()) {
            // Simulate login (in real app, this would send to server)
            simulateLogin();
        }
    });

    // Real-time validation
    usernameInput.addEventListener('blur', validateUsername);
    passwordInput.addEventListener('blur', validatePassword);
});

function validateForm() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    let isValid = true;

    if (!validateUsername()) {
        isValid = false;
    }

    if (!validatePassword()) {
        isValid = false;
    }

    return isValid;
}

function validateUsername() {
    const username = document.getElementById('username').value.trim();
    const usernameError = document.getElementById('usernameError');
    const usernameInput = document.getElementById('username');

    if (username === '') {
        usernameError.textContent = 'Username is required';
        usernameInput.classList.add('error-input');
        return false;
    } else if (username.length < 3) {
        usernameError.textContent = 'Username must be at least 3 characters';
        usernameInput.classList.add('error-input');
        return false;
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        usernameError.textContent = 'Username can only contain letters, numbers, and underscores';
        usernameInput.classList.add('error-input');
        return false;
    } else {
        usernameError.textContent = '';
        usernameInput.classList.remove('error-input');
        return true;
    }
}

function validatePassword() {
    const password = document.getElementById('password').value;
    const passwordError = document.getElementById('passwordError');
    const passwordInput = document.getElementById('password');

    if (password === '') {
        passwordError.textContent = 'Password is required';
        passwordInput.classList.add('error-input');
        return false;
    } else if (password.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordInput.classList.add('error-input');
        return false;
    } else {
        passwordError.textContent = '';
        passwordInput.classList.remove('error-input');
        return true;
    }
}

function clearErrors() {
    document.getElementById('usernameError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    document.getElementById('formError').textContent = '';
    document.getElementById('username').classList.remove('error-input');
    document.getElementById('password').classList.remove('error-input');
}

function simulateLogin() {
    const username = document.getElementById('username').value.trim();
    const remember = document.getElementById('remember').checked;
    const loginForm = document.getElementById('loginForm');
    const formError = document.getElementById('formError');
    const loginBox = document.querySelector('.login-box');
    
    // Save username if "Remember me" is checked
    if (remember) {
        localStorage.setItem('rememberUsername', 'true');
        localStorage.setItem('savedUsername', username);
    } else {
        localStorage.removeItem('rememberUsername');
        localStorage.removeItem('savedUsername');
    }

    // Disable button during login
    const btnLogin = document.querySelector('.btn-login');
    btnLogin.disabled = true;
    btnLogin.textContent = 'Logging in...';

    // Simulate server delay
    setTimeout(() => {
        btnLogin.disabled = false;
        btnLogin.textContent = 'Login';

        // Simple validation: demo login (in real app, verify against server)
        if (username && document.getElementById('password').value) {
            // Show success message
            const successDiv = document.createElement('div');
            successDiv.className = 'success';
            successDiv.textContent = `Welcome, ${username}! Login successful.`;
            loginBox.insertBefore(successDiv, loginForm);

            // Reset form
            loginForm.reset();

            // Redirect after 2 seconds (demo)
            setTimeout(() => {
                alert('In a real application, you would be redirected to the dashboard.');
                successDiv.remove();
            }, 2000);
        } else {
            formError.textContent = 'Invalid credentials. Please try again.';
        }
    }, 1000);
}
