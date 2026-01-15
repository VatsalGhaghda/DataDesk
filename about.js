// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut,onAuthStateChanged, deleteUser } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
import { getFirestore, doc, getDoc, deleteDoc, setDoc} from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";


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
const user = auth.currentUser;

auth.languageCode = 'en'
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' }); // Used to select different google account 


//GOOGLE AUTHENTICATION STARTS HERE

window.onload = function() {
    // Your code to be executed when the page loads
    console.log("Page has loaded.");
    if (user) {
      // console.log(user)
    } else 
    {
        

        
    }
};

// The recommended way to get the current user is by setting an observer on the Auth object  
onAuthStateChanged(auth, (user) => {
    if (user) {
        // console.log(user)
    } else {
        const imageTitleH3 = document.querySelectorAll('.image-title h3');
        imageTitleH3.forEach(element => {
            element.style.fontSize = '1.2rem';
            element.style.color = '#fff';
            element.style.position = 'relative';
            element.style.width = '168px';
            element.style.textAlign = 'center';
            element.style.opacity = '1';
            element.style.transition = 'opacity 0.3s ease-in-out';
            element.style.background = 'rgba(0, 0, 0, 0.7)';
            element.style.borderRadius = '0 0 8px 8px';
            element.style.bottom = '147.5px';
            element.style.right = '8px';
            element.style.padding = '1rem';
            element.style.transition = 'color 0.3s ease-in-out';

            element.parentElement.parentElement.addEventListener('mouseover', function() {
                element.style.color = '#42a5f5';
            });
            element.parentElement.parentElement.addEventListener('mouseout', function() {
                element.style.color = '#fff';
            });
        });
    }
});

