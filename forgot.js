import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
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
  const auth = getAuth(app);
  const db = getFirestore(app);

//EventListener
var frgt_btn = document.querySelector('#frgt_btn');
frgt_btn.addEventListener('click',function(){
    var frgt_email = document.querySelector('#frgt_mail').value;
    //Function 
    sendPasswordResetEmail(auth, frgt_email)
  .then(() => {
    console.log("Reset Password Email Sent!");
    Swal.fire({
      position: 'center',
      icon: 'success',
      title: 'Reset Password Email Sent!',
      showConfirmButton: false,
      timer: 1500
    })
    setTimeout(function () {
      window.location.href = 'login.html';
  }, 1500);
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
});

//back_to_login
var back_log_scrn = document.querySelector('#back_login');
back_log_scrn.addEventListener('click', function(){
    window.location.href = "login.html";
});