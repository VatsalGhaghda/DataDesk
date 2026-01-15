import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword  } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
import { getFirestore, doc, setDoc,getDoc } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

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

//Function to login with Email

var login_btn = document.getElementById("login_btn");

login_btn.addEventListener('click', async function () {
    console.log("Button clicked! Event listener is working.");
    
    var email = document.getElementById("mail").value;
    var password = document.getElementById("pass").value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // If user is verified the email or not
        if (user.emailVerified) {

            // Check if the user collection already exists
            const userCollectionRef = doc(db, 'Users', user.uid);
            const docSnapshot = await getDoc(userCollectionRef);

            // If the collection doesn't exist, create a new one
            if (!docSnapshot.exists()) {
                console.log('User collection does not exist!');
                Swal.fire({
                  position: 'center',
                  icon: 'info',
                  title: 'Fill the Information to Continue',
              }).then((result) => {
                  // Check if the user clicked "OK" on the alert
                  if (result.isConfirmed) {
                      console.log('User clicked OK on the warning alert');
                      window.location.href = 'after_login.html';
                  }
              });
            } else {
                console.log('User collection already exists');
                // User is verified, allow them to log in
              console.log("Login Successfully !!");
              Swal.fire({
                  position: 'center',
                  icon: 'success',
                  title: 'Login Succesful',
                  showConfirmButton: false,
                  timer: 2000
              });
              setTimeout(function() {
                window.location.href = 'home.html';
              }, 2000);
            }
        } else {
            // User is not verified, show an alert message
            console.log("Please verify your email address before logging in.");
            Swal.fire({
                position: 'center',
                icon: 'info',
                title: 'Please verify your email address before logging in!!',
            });
        }
    } catch (error) {
        const errorCode = error.code;
        const errorMessage = error.message;
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: errorMessage,
          showConfirmButton: false,
          timer: 2000
      });
    }
});

var passwordField_1 = document.getElementById("pass");
var showPassButton_1 = document.getElementById("showpass_1");
var hidePassButton_1 = document.getElementById("hidepass_1");

showPassButton_1.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField_1.type = "text";
  showPassButton_1.style.display = "none";
  hidePassButton_1.style.display = "block";
});

hidePassButton_1.addEventListener("click", function(event) {
  event.preventDefault();
  passwordField_1.type = "password";
  hidePassButton_1.style.display = "none";
  showPassButton_1.style.display = "block";
});