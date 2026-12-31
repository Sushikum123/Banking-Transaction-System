// Registration Form
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.style.color = "red";
            message.innerText = "Passwords do not match!";
            return;
        }

        if (phone.length !== 10 || !/^\d{10}$/.test(phone)) {
            message.style.color = "red";
            message.innerText = "Enter a valid 10 digit phone number!";
            return;
        }

        message.style.color = "green";
        message.innerText = "Registration form validated successfully!";

        registerForm.reset();

    });

}


// Login Form
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        if (email === "" || password === "") {

            message.style.color = "red";
            message.innerText = "Please fill all fields!";

            return;
        }

        message.style.color = "#d97706";
        message.innerText = "Form validated. Connect the backend to verify your account.";

    });

}