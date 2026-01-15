// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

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

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

// Function to Signup and send Verification Mail
const btn = document.getElementById("logbtn");

btn.addEventListener("click", function() {
    var email = document.getElementById("mail").value;
    var password = document.getElementById("passkey").value;
    var confirmPassword = document.getElementById("passkey2").value;

   // Check if password and confirm password match
if (isStrongPassword(password)) {
    if (password === confirmPassword) {
        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                sendEmailVerification(auth.currentUser)
                    .then(function() {
                        console.log("Verification Mail Sent !!");
                        setTimeout(function() {
                            Swal.fire({
                                position: 'center',
                                icon: 'success',
                                title: 'Verification Mail Sent !!',
                                showConfirmButton: false,
                                timer: 1500
                            });
                        }, 1500);

                        setTimeout(function() {
                            window.location.href = 'login.html';
                        }, 3000);
                    });
                // Signed up 
                const user = userCredential.user;
                console.log("User Register Successfully !!");
                Swal.fire({
                    position: 'center',
                    icon: 'success',
                    title: 'User Register Successfully !!',
                    showConfirmButton: false,
                    timer: 1500
                });
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: errorMessage,
                    showConfirmButton: false,
                    timer: 2000
                });
            });
    } else {
        // Display message if password and confirm password do not match
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Password and Confirm Password do not match!',
            showConfirmButton: false,
            timer: 2000
        });
    }
} else {
    console.log("Enter Valid Password !");
}
});




// Function to show and hide password
var passwordField = document.getElementById("passkey");
var showPassButton = document.getElementById("showpass");
var hidePassButton = document.getElementById("hidepass");

showPassButton.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField.type = "text";
  showPassButton.style.display = "none";
  hidePassButton.style.display = "block";
});

hidePassButton.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField.type = "password";
  hidePassButton.style.display = "none";
  showPassButton.style.display = "block";
});

var passwordField2 = document.getElementById("passkey2");
var showPassButton2 = document.getElementById("showpass2");
var hidePassButton2 = document.getElementById("hidepass2");

showPassButton2.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField2.type = "text";
  showPassButton2.style.display = "none";
  hidePassButton2.style.display = "block";
});

hidePassButton2.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField2.type = "password";
  hidePassButton2.style.display = "none";
  showPassButton2.style.display = "block";
});

