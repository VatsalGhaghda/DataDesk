import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-storage.js";
import { getFirestore, doc, setDoc, updateDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged}  from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";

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
const storage = getStorage(app);
const auth = getAuth(app);
const db = getFirestore(app);

// Specify the path to the storage location
const storagePath = 'Profile_images'; // Set the storage path to "Profile_images"

var btn = document.querySelector("#btn");
btn.addEventListener("click", async function () {
    var fname = document.querySelector("#f_name").value;
    var lname = document.querySelector("#l_name").value;
    const file = document.querySelector(".image").files[0];

    // Check if first name and last name are not null
    if (!fname || !lname) {
        // Display an error message or handle the case where first name or last name is null
        console.error("First name and last name cannot be null");
        Swal.fire({
            position: 'center',
            icon: 'warning',
            title: 'Please enter both First Name and Last Name',
        });
        return;
    }

    if (file) {

        // Check if the file extension is valid
    const validExtensions = ['.jpeg', '.jpg', '.png'];
    const fileExtension = file.name.split('.').pop().toLowerCase();
    
    if (!validExtensions.includes('.' + fileExtension)) {
        // Display warning message
        Swal.fire({
            position: 'center',
            icon: 'warning',
            title: 'Invalid file type. Please upload .jpeg, .jpg, or .png files.',
        }).then((result) => {
            // Reload the page when the user clicks OK
            if (result.isConfirmed) {
                location.reload();
            }
        });
        return;
    }

        // File is selected, run the file upload code
        const name = new Date() + "-" + file.name;
        const metadata = {
            contentType: file.type
        };

        try {
            const uploadTask = uploadBytesResumable(ref(storage, `${storagePath}/${name}`), file, metadata);
            const loadingContainer = document.getElementById('loadingContainer');

            uploadTask.on('state_changed',
                (snapshot) => {
                    // Handle progress
                    loadingContainer.style.display = 'flex';
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    console.log('Upload is ' + progress + '% done');
                },
                (error) => {
                    // Handle unsuccessful uploads
                    console.error("Error uploading the file: ", error);
                },
                async () => {
                    // Handle successful uploads on complete
                    loadingContainer.style.display = 'none';
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    console.log(downloadURL);
                    console.log("Image Upload Successfully !");

                    // Get the current user
                    const user = auth.currentUser;
                    user.displayName = fname + ' ' + lname;
                    var updated_name = user.displayName;
                    // Update user data with the downloadURL
                    const updatedData = {
                        ProfileURL: downloadURL,
                        name: updated_name,
                        FirstName: fname,
                        LastName: lname
                    };

                    // Update user data in Firestore
                    if (user) {
                        updateUserData(user.uid, updatedData);
                    }
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: 'Profile Updated Successfully',
                        showConfirmButton: false,
                        timer: 2000
                    });
                    setTimeout(function () {
                        window.location.href = 'home.html';
                    }, 2000);
                }
            );

        } catch (error) {
            console.error("Error uploading the file: ", error);
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Error uploading the file',
                showConfirmButton: false,
                timer: 2000
            });
        }
    } else {

        const user = auth.currentUser;
        // Fetch the existing user data from Firestore
        const userDocRef = doc(db, 'Users', user.uid);
        const userDocSnap = await getDoc(userDocRef);

        // Check if the user exists in the Firestore database
        if (!userDocSnap.exists()) {
            console.error("User not found in the database");
            // Handle the case where the user is not found in the database
            return;
        }

        // Extract existing first name and last name from Firestore document
        const existingFirstName = userDocSnap.data().FirstName;
        const existingLastName = userDocSnap.data().LastName;

        // Check if the new first name and last name are the same as the existing values
        if (existingFirstName === fname && existingLastName === lname) {
            Swal.fire({
                position: 'center',
                icon: 'info',
                title: 'Your FirstName and LastName is same as before',
                showConfirmButton: false,
                timer: 2000
            });
            return;
        }

        // No file selected, only update firstname and lastname
        user.displayName = fname + ' ' + lname;
        var updated_name = user.displayName;
        // Update user data without the downloadURL
        const updatedData = {
            name: updated_name,
            FirstName: fname,
            LastName: lname
        };

        // Update user data in Firestore
        if (user) {
            updateUserData(user.uid, updatedData);
        }
        Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'Profile Updated Successfully',
            showConfirmButton: false,
            timer: 2000
        });
        setTimeout(function () {
            window.location.href = 'home.html';
        }, 2000);
    }
});


// Function to update Docs
async function updateUserData(uid, updatedData) {
    try {
        const userRef = doc(db, "Users", uid);
        await updateDoc(userRef, updatedData);
        console.log("User Data Updated Successfully!");
    } catch (error) {
        console.error("Error Occurred updating User Data: " + error);
    }
}

// The recommended way to get the current user is by setting an observer on the Auth object  
onAuthStateChanged(auth, (user) => {
    if (user) {
    //   console.log(user)
      getuserInfo(user.uid)
    } else {
      getuserInfo(null)
    }
});

// Function to fetch User Details from Docs
const userDetails = document.querySelector('.userDetails');
var img_live = document.querySelector("#img_chng");

async function getuserInfo(userID) {
    if (userID) {
        const userInfoSnap = await getDoc(doc(db, 'Users', userID));

            const userInfo = userInfoSnap.data();
            console.log("User Details:", userInfo);

            const ProfileURL = userInfo ? userInfo.ProfileURL : null;
            console.log("Profile URL:", ProfileURL);

            if (ProfileURL) {
                img_live.innerHTML = `
                    <style>img{border-radius : 50%;}</style>
                    <center>
                    <img src="${ProfileURL}" alt="Profile Photo" width="145.6px" height="145.6px">
                    </center>
                `;
            } else {
                // Use a default image if ProfileURL is not available
                img_live.innerHTML = `
                    <center>
                    <img src="ProfilePhoto.png" alt="Profile Photo" width="145.6px" height="145.6px">
                    </center>
                `;
            }
            
            // Set default values for first name and last name input fields
            document.getElementById('f_name').value = userInfo.FirstName;
            document.getElementById('l_name').value = userInfo.LastName;
    }
}

// Function to select the Image for Update Profile
document.addEventListener('DOMContentLoaded', function () {
    var triggerFileInput = document.getElementById('triggerFileInput');
    var fileInput = document.getElementById('fileInput');
    var selectedFileURL;  // Variable to store the selected file URL
    var img_live = document.querySelector("#img_chng");

    triggerFileInput.addEventListener('click', function () {
        fileInput.click();
    });

    fileInput.addEventListener('change', function () {
        // Handle the selected file
        var selectedFile = this.files[0];

        if (selectedFile) {
            selectedFileURL = URL.createObjectURL(selectedFile);
            console.log('Selected file URL:', selectedFileURL);

            // Display the selected image on top of the triggerFileInput
            img_live.innerHTML = `
                <style>img{border-radius : 50%;}</style>
                <center>
                <img src="${selectedFileURL}" alt="Selected File" style="width: 145.6px; height: 145.6px;">
                </center>
            `;
        } else {
            console.log('No file selected.');

            img_live.innerHTML = `
                <style>img{border-radius : 50%;}</style>
                <center>
                <img src="${selectedFileURL}" alt="Selected File" style="width: 145.6px; height: 145.6px;">
                </center>
            `;
        }

        var fileName = this.value.split('\\').pop();
        console.log('Selected file: ' + fileName);
    });
});












