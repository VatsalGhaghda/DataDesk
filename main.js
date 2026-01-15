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

auth.languageCode = 'en'
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' }); // Used to select different google account 


//GOOGLE AUTHENTICATION STARTS HERE

window.onload = function() {
    // Your code to be executed when the page loads
    console.log("Page has loaded.");
    if (user) {
      // console.log(user)
      getuserInfo(user.uid)
    } else {
      getuserInfo(null)
    }
};

// The recommended way to get the current user is by setting an observer on the Auth object  
onAuthStateChanged(auth, (user) => {
    if (user) {
      // console.log(user)
      getuserInfo(user.uid)
      getuserDetails(user.uid)
    } else {
      getuserInfo(null)
    }
});

var try_datadesk = document.querySelector("#tryDataDesk");
try_datadesk.addEventListener("click", async function(){
    window.location.href = "bot.html";
    console.log("AGHJHGDJKSDADKJSA");
});

// Function to Signin User using Google
const googlelogin = document.getElementsByClassName("googlebtn")

for (let i = 0; i < googlelogin.length; i++) {
  googlelogin[i].addEventListener("click", async function () {
      try {
          // Sign out the current user (if any)
          await signOut(auth);
          console.log("Signed Out Successfully");

          // Use signInWithPopup to initiate the Google Sign-In process
          const result = await signInWithPopup(auth, provider);

          // Log the result to the console
          console.log(result);

          // Check if the user collection already exists
          const userCollectionRef = doc(db, 'Users', result.user.uid);
          const docSnapshot = await getDoc(userCollectionRef);

          // If the collection doesn't exist, create a new one
          if (!docSnapshot.exists()) {
            // Call a function to create user collection or perform other actions
            await setDoc(userCollectionRef, {
              UID: result.user.uid,
              email: result.user.email,
              name: result.user.displayName,
              ProfileURL: result.user.photoURL,
              FirstName: result._tokenResponse.firstName,
              LastName: result._tokenResponse.lastName,
            });

            console.log('User collection created successfully!');
          } else {
            console.log('User collection already exists');
          }

          // Display a success message to the user
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'Login Successful',
            showConfirmButton: false,
            timer: 2000
        });

          // Redirect to a new page after successful login
          setTimeout(function () {
              window.location.href = 'home.html'; // Replace 'home.html' with the URL of the new page
          }, 2000);
      } catch (error) {
          // Handle errors and display an error message to the user
          console.error(error);
          Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Something went wrong!',
              showConfirmButton: false,
              timer: 2000
          });
      }
  });
}

    //  Function to Logout User using Google
    const logoutbtn = document.getElementById("myButton")

    logoutbtn.addEventListener("click", async function() {
        const user = auth.currentUser;

        if (user) {
            try {
                await signOut(auth);
                sessionStorage.clear();
                localStorage.clear();
                console.log('Signout Success');
                Swal.fire({
                position: 'center',
                icon: 'success',
                title: 'Signout Succesful',
                showConfirmButton: false,
                timer: 2000
                })
                // Redirect to a login page after successful logout
                setTimeout(function() {
                    window.location.href = 'login.html';
                }, 2000); 
            } catch (error) {
                console.log(error);
                Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Something went wrong!',
                showConfirmButton: false,
                timer: 2000
                })
            }
        } else {
            console.log('User is not logged in');
            Swal.fire({
                position: 'center',
                icon: 'warning',
                title: 'Login First',
                })
        }
    });

// Function to fetch User Details on Front-end
const userDetails = document.querySelector('.userDetails');
const myLinkLoggedIn = document.getElementById('myLink'); // Link for logged-in users
const myLinkLoggedOut = document.getElementById('myLinkLoggedOut'); // Link for logged-out users
const tryDataDeskLink = document.getElementById("tryDataDesk");
const loginSignUpLink = document.getElementById("loginSignUp");

async function getuserInfo(userID) {
    if (userID) {
        const userInfoSnap = await getDoc(doc(db, 'Users', userID));

        const userInfo = userInfoSnap.data();
        // console.log("User Details:", userInfo);

        const ProfileURL = userInfo ? userInfo.ProfileURL : null;
        // console.log("Profile URL:", ProfileURL);

        tryDataDeskLink.style.display = 'inline-block';  
        loginSignUpLink.style.display = 'none';

        if (userInfo) {
            userDetails.innerHTML = `
                <link href="profile.css" rel="stylesheet">
                <img src="${ProfileURL || 'ProfilePhoto.png'}" alt="Profile Photo" width="32px" height="32px">
                <p id="p_profile"><b>${userInfo.name || userInfo.Name}</b></p>
            `;
            myLinkLoggedIn.style.display = 'block';  // Show the link for logged-in users
            myLinkLoggedOut.style.display = 'none';  // Hide the link for logged-out users
        } else {
            myLinkLoggedIn.style.display = 'none';  // Hide the link for logged-in users
            myLinkLoggedOut.style.display = 'block';  // Show the link for logged-out users
        }
    } else {
        myLinkLoggedIn.style.display = 'none';  // Hide the link for logged-in users
        myLinkLoggedOut.style.display = 'block';  // Show the link for logged-out users
        tryDataDeskLink.style.display = 'none';  
        loginSignUpLink.style.display = 'inline-block';
    }
}

// Function to fetch User Details from Docs

async function getuserDetails(userID) {
    if (userID) {
        const userInfoSnap = await getDoc(doc(db, 'Users', userID));

            const userInfo = userInfoSnap.data();
            console.log("User Details:", userInfo);
    }
}

// Function to delete a user document
async function deleteUserInfo(uid) {
    try {
        const userRef = doc(db, "Users", uid);
        await deleteDoc(userRef);
        console.log("User Data Deleted Successfully!");
    } catch (error) {
        console.error("Error Occurred deleting User Data: " + error);
    }
  }

//  Button to redirect to update User's Profile 
const prof_btn = document.getElementById("profileButton")

prof_btn.addEventListener("click", async function() {
    const user = auth.currentUser;

    if (user) {
        try {
            // Redirect to a update profile if user is logged in
            setTimeout(function() {
                window.location.href = 'update_profile.html';
              }, 2000); 
        } catch (error) {
            console.log(error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Something went wrong!',
              showConfirmButton: false,
              timer: 2000
            })
        }
    } else {
        console.log('User is not logged in');
        Swal.fire({
              position: 'center',
              icon: 'warning',
              title: 'Login First',
            })
    }
});

// Button to delete the User's Profile 
const del_btn = document.getElementById("delButton")

del_btn.addEventListener("click", async function () {
    const user = auth.currentUser;

    if (user) {
        try {
            const uid = user.uid; // Get the uid from the currently authenticated user

            // Show confirmation dialog using Swal
            const result = await Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            });

            if (result.isConfirmed) {
                // Delete user information
                await deleteUserInfo(uid);

                // Delete user account
                await deleteUser(user);

                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });

                Swal.fire({
                    position: 'center',
                    icon: 'success',
                    title: 'Profile Deleted Successfully',
                    showConfirmButton: false,
                    timer: 2000
                });

                setTimeout(function () {
                    window.location.href = 'login.html';
                }, 2000);
            }
        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Something went wrong!',
                showConfirmButton: false,
                timer: 2000
            });
        }
    } else {
        console.log('User is not logged in');
        Swal.fire({
            position: 'center',
            icon: 'warning',
            title: 'Login First',
        });
    }
});

//  Button to redirect to change User's Password 
const changepass_btn = document.getElementById("passButton")

changepass_btn.addEventListener("click", async function() {
    const user = auth.currentUser;

    if (user) {
        try {
            // Redirect to a update profile if user is logged in
            setTimeout(function() {
                window.location.href = 'changepass.html';
              }, 2000); 
        } catch (error) {
            console.log(error);
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Something went wrong!',
              showConfirmButton: false,
              timer: 2000
            })
        }
    } else {
        console.log('User is not logged in');
        Swal.fire({
              position: 'center',
              icon: 'warning',
              title: 'Login First',
            })
    }
});