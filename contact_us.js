import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged  } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc,getDocs, collection } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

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
    //   console.log(user);
      getuserInfo(user.uid);
    } else {
    //   getuserInfo(null)
    }
});

async function submitFeedback() {
    
    // Your submit feedback function goes here
    const feed_btn = document.getElementById("Feed_btn");

    var feed_ = document.getElementById("feed_").value; 
    var name_ = document.querySelector("#name_").value;
    var emailInput = document.querySelector("#email_");
    var email_ = emailInput.value.trim(); // Trim any leading or trailing spaces
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Signed up 
    const user = auth.currentUser;
    console.log(user)
    if (user) {
        if(feed_ == "" || name_ == "" || email_ == "") {
            Swal.fire({
                position: 'center',
                icon: 'info',
                title: 'Feedback field or name or email is empty',
                showConfirmButton: false,
                timer: 2000
            });
        } else if (!emailRegex.test(email_)) { // Check email format
            Swal.fire({
                position: 'center',
                icon: 'error',
                title: 'Invalid Email Format',
                showConfirmButton: false,
                timer: 2000
            });
        } else if (feed_.length > 300) { // Check feedback length
            Swal.fire({
                position: 'center',
                icon: 'info',
                title: 'Feedback is too long (maximum 300 characters)',
                showConfirmButton: false,
                timer: 2000
            });
        } else {
            try {
                await addUserData(user);
                console.log("Data Added To Database Successfully !!");
                Swal.fire({
                    position: 'center',
                    icon: 'success',
                    title: 'Feedback Submitted Successfully',
                    showConfirmButton: false,
                    timer: 2000
                });
                document.querySelector("#feed_").value = "";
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
        }
    } else {
        console.log('User is not logged in');
        Swal.fire({
            position: 'center',
            icon: 'warning',
            title: 'Login First',
        })
    }
}

async function addUserData(user) {
    // Get input values
    var emailInput = document.querySelector("#email_");
    var feed_ = document.getElementById("feed_").value; 
    var name_ = document.querySelector("#name_").value;
    var email_ = emailInput.value.trim(); // Trim any leading or trailing spaces
    
    // Get a reference to the "Feedback" collection
    const feedbackRef = collection(db, "Feedback");

    // Get all documents in the "Feedback" collection
    const querySnapshot = await getDocs(feedbackRef);

    // Determine the highest value currently used
    let highestValue = 0;
    querySnapshot.forEach(doc => {
        const value = parseInt(doc.id);
        if (value > highestValue) {
            highestValue = value;
        }
    });

    // Increment the highest value
    const newValue = highestValue + 1;

    // Create a reference to the new document with the incremented value
    const docRef = doc(db, "Feedback", newValue.toString());

    // Update Firestore with the new document
    await setDoc(docRef, {
        email: email_,
        FeedBack: feed_,
        name: name_
    });
}


async function getuserInfo(userID) {
    if (userID) {
        const userInfoSnap = await getDoc(doc(db, 'Users', userID));

            const userInfo = userInfoSnap.data();
            console.log("User Details:", userInfo);
            // Set default values for first name and last name input fields
            document.getElementById('name_').value = userInfo.name ;
            document.getElementById('email_').value = userInfo.email;
    }
}

const preview_btn = document.getElementById("preview");

preview_btn.addEventListener("click", function(){

    var emailInput = document.querySelector("#email_").value;
    var feed_ = document.getElementById("feed_").value; 
    var name_ = document.querySelector("#name_").value;
    var trial = feed_;

    // Check if the feedback text is empty
    if (trial.trim() === "") {
        Swal.fire({
            position: 'center',
            icon: 'info',
            title: 'Feedback is empty',
            showConfirmButton: false,
            timer: 2000
        });
    } 
    // Check if the length of the feedback text exceeds 300 characters
    else if (trial.length > 300) {
        Swal.fire({
            position: 'center',
            icon: 'info',
            title: 'Feedback is too long (maximum 300 characters)',
            showConfirmButton: false,
            timer: 2000
        });
    } else {
        // Update the content of the preview panel
        user_name.innerHTML = "<strong>Name :</strong> " + name_;
        user_email.innerHTML = "<strong>Email :</strong> " + emailInput;
        feedback_text.innerHTML = "<strong>Feedback :</strong> " + trial;        

        // Display SweetAlert2 modal with the feedback preview
        Swal.fire({
            title: 'Preview Feedback',
            html: document.getElementById('preview_panel').innerHTML,
            icon: 'info',
            confirmButtonText: 'Submit',
            showCancelButton: true,
            cancelButtonText: 'Close'
        }).then((result) => {
            if (result.isConfirmed) {
                submitFeedback(); // Call the function to submit feedback if confirmed
            }
        });
    }
});




