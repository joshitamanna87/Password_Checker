
// Get HTML Elements

const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const strengthFill = document.getElementById("strengthFill");

const strengthText = document.getElementById("strengthText");

// Get Requirement Elements

const lengthCheck = document.getElementById("length");

const uppercaseCheck = document.getElementById("uppercase");

const lowercaseCheck = document.getElementById("lowercase");

const numberCheck = document.getElementById("number");

const specialCheck = document.getElementById("special");

// Show / Hide Password

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";

        togglePassword.textContent = "Show";

    }

});

// Check Password Strength

password.addEventListener("input", function () {

    const value = password.value;

    let score = 0;

    // Check Password Length

    const hasLength = value.length >= 8;

    // Check Uppercase Letter

    const hasUppercase = /[A-Z]/.test(value);

    // Check Lowercase Letter

    const hasLowercase = /[a-z]/.test(value);

    // Check Number

    const hasNumber = /[0-9]/.test(value);

    // Check Special Character

    const hasSpecial = /[^A-Za-z0-9]/.test(value);

    // Update Checklist

    updateCheck(lengthCheck, hasLength, "At least 8 characters");

    updateCheck(uppercaseCheck, hasUppercase, "One uppercase letter");

    updateCheck(lowercaseCheck, hasLowercase, "One lowercase letter");

    updateCheck(numberCheck, hasNumber, "One number");

    updateCheck(specialCheck, hasSpecial, "One special character");

    // Calculate Score

    if (hasLength) score++;

    if (hasUppercase) score++;

    if (hasLowercase) score++;

    if (hasNumber) score++;

    if (hasSpecial) score++;

    // Display Strength

    if (value.length === 0) {

        strengthText.textContent = "Enter Password";

        strengthFill.style.width = "0%";

        strengthFill.style.background = "#888";

    }

    else if (score <= 2) {

        strengthText.textContent = "Weak Password";

        strengthFill.style.width = "25%";

        strengthFill.style.background = "#ff4d4d";

    }

    else if (score === 3) {

        strengthText.textContent = "Medium Password";

        strengthFill.style.width = "50%";

        strengthFill.style.background = "#ffa500";

    }

    else if (score === 4) {

        strengthText.textContent = "Strong Password";

        strengthFill.style.width = "75%";

        strengthFill.style.background = "#35b8e8";

    }

    else {

        strengthText.textContent = "Very Strong Password";

        strengthFill.style.width = "100%";

        strengthFill.style.background = "#22c55e";

    }

});

// Update Checklist Function

function updateCheck(element, condition, message) {

    if (condition) {

        element.textContent = "✓ " + message;

        element.style.color = "#22c55e";

    } else {

        element.textContent = "✗ " + message;

        element.style.color = "#aabbd0";

    }

}