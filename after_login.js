import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged  } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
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

// The recommended way to get the current user is by setting an observer on the Auth object  
onAuthStateChanged(auth, (user) => {
    if (user) {
      console.log(user)
    //   getuserInfo(user.uid)
    //   getuserDetails(user.uid)
    } else {
    //   getuserInfo(null)
    }
});

//Function to Login user using and Email and Password after entering FirstName and LastName
const btn = document.getElementById("log_btn");

btn.addEventListener("click", async function () {
    var fname = document.getElementById("fname").value;
    var lname = document.getElementById("lname").value;

     // Validate first name and last name
     if (!fname || !lname) {
      // Display an error message or handle the validation failure as needed
      console.log("Please enter both first name and last name.");
      Swal.fire({
        position: 'center',
        icon: 'warning',
        title: 'Please enter both First Name and Last Name',
    });
      return;
  }

    // Signed up 
    const user = auth.currentUser;
    user.displayName = fname + ' ' + lname;

    try {
        await addUserData(user);
        console.log("Data Added To Database Successfully !!");
        Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'Login Successful',
            showConfirmButton: false,
            timer: 2000
        });

        setTimeout(function() {
            window.location.href = 'home.html';
          }, 2000);
    } catch (error) {
        console.log("Error Occurred storing Data in Database: " + error);
        Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Something went wrong!',
              showConfirmButton: false,
              timer: 2000
          });
    }

    async function addUserData(user) {
    return setDoc(doc(db, "Users", user.uid), {
        UID: user.uid,
        email: user.email,
        name: user.displayName,
        ProfileURL: user.photoURL,
        FirstName: user.displayName.split(' ')[0] || null,
        LastName: user.displayName.split(' ')[1] || null
    });
  }
});


