// specific validation for signup
function validateSignup() {
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;
    
    if (password !== confirm) {
        alert("Passwords do not match!");
        return false;
    }
    alert("Registration Successful!");
    return true;
}

// generic feedback alert
function submitFeedback() {
    alert("Thank you for your feedback! We will improve our services.");
    return true;
}