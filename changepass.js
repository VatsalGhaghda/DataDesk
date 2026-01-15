import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, reauthenticateWithCredential, updatePassword, EmailAuthProvider } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDjG7yjukbvjGz108wo-nP8mttUWlbSS-M",
  authDomain: "fir-login-8f075.firebaseapp.com",
  projectId: "fir-login-8f075",
  storageBucket: "fir-login-8f075.appspot.com",
  messagingSenderId: "801929303923",
  appId: "1:801929303923:web:33f8e0f4bec69e01f7d706"
};

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

 // Function to validate new password
function validateNewPassword(password) {
    // Regular expressions to match each individual criteria
    const lowercaseRegex = /[a-z]/;
    const uppercaseRegex = /[A-Z]/;
    const digitRegex = /\d/;
    const specialCharRegex = /[!@#$%^&*]/;

    // Array to store individual messages
    const messages = [];

    // Check minimum length
    if (password.length < 8) {
        messages.push("Password must be at least 8 characters long");
    }

    // Check each condition individually
    if (!lowercaseRegex.test(password)) {
        messages.push("Must include at least one lowercase letter");
    }
    if (!uppercaseRegex.test(password)) {
        messages.push("Must include at least one uppercase letter");
    }
    if (!digitRegex.test(password)) {
        messages.push("Must include at least one digit");
    }
    if (!specialCharRegex.test(password)) {
        messages.push("Must include at least one special character (!@#$%^&*)");
    }

    return messages; // Return array of messages
}

// Function to update password with verification
async function updatePasswordWithVerification(currentPassword, newPassword) {
    try {
        // Re-authenticate the current user with their current credentials
        const user = auth.currentUser;
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);

        // Check if the new password is not null
        if (!newPassword) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'New password cannot be empty!',
                showConfirmButton: false,
                timer: 2000
            });
            return;
        }

        // Validate the new password
        const validationMessages = validateNewPassword(newPassword);
        if (validationMessages.length > 0) {
            // Display error messages for each condition not satisfied
            validationMessages.forEach(message => {
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: message,
                    showConfirmButton: false,
                    timer: 2000 
                });
            });
            return;
        }

        // If all conditions are met, update the user's password
        await updatePassword(user, newPassword);

        // Password update successful
        console.log("Password updated successfully!");
        Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'Password Updated Successfully',
            showConfirmButton: false,
            timer: 2000
        });

        // Redirect to home.html after successful password update
        setTimeout(function () {
            window.location.href = 'home.html';
        }, 2000);
    } catch (error) {
        // An error occurred while updating password or re-authenticating
        const errorMessage = error.message;
        console.error("Error updating password:", errorMessage);
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: errorMessage,
            showConfirmButton: false,
            timer: 2000
        });
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const changepass_btn = document.getElementById("changepass_btn");
    const back_home_btn = document.getElementById("back_home");

    changepass_btn.addEventListener('click', async function () {
        var currentPassword = document.getElementById("current_password").value;
        var newPassword = document.getElementById("new_password").value;

        // Call the function to update password with verification
        await updatePasswordWithVerification(currentPassword, newPassword);
    });

    back_home_btn.addEventListener('click', function () {
        window.location.href = 'home.html';
    });
});

var passwordField3 = document.getElementById("current_password");
var showPassButton3 = document.getElementById("showpass3");
var hidePassButton3 = document.getElementById("hidepass3");

showPassButton3.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField3.type = "text";
  showPassButton3.style.display = "none";
  hidePassButton3.style.display = "block";
});

hidePassButton3.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField3.type = "password";
  hidePassButton3.style.display = "none";
  showPassButton3.style.display = "block";
});

var passwordField4 = document.getElementById("new_password");
var showPassButton4 = document.getElementById("showpass4");
var hidePassButton4 = document.getElementById("hidepass4");

showPassButton4.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField4.type = "text";
  showPassButton4.style.display = "none";
  hidePassButton4.style.display = "block";
});

hidePassButton4.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField4.type = "password";
  hidePassButton4.style.display = "none";
  showPassButton4.style.display = "block";
});