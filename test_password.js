//Password(Must Contain A-Z,a-z,@$%&,1-0) Function
function isStrongPassword(password) {
  // Regular expression to match the criteria
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  // Test the password against the regular expression
  return regex.test(password);
}

function checkPasswordStrength(password) {
    // Regular expressions to match each individual criteria
    const lowercaseRegex = /[a-z]/;
    const uppercaseRegex = /[A-Z]/;
    const digitRegex = /\d/;
    const specialCharRegex = /[!@#$%^&*]/;
  
    // Array to store individual messages
    const messages = [];
  
    // Check minimum and maximum length
    if (password.length < 8) {
      messages.push("Password must be at least 8 characters long");
    }
    if (password.length > 30) {
      messages.push("Password must be at most 30 characters long");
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
  
    return messages.join('\n'); // Concatenate messages with line breaks
  }
  
  function validatePassword() {
    const passwordInput = document.getElementById("passkey");
    const message = checkPasswordStrength(passwordInput.value);
  
    // Set custom validity for the password input
    passwordInput.setCustomValidity(message);
  }
  

// Password Strength Bar

function getPasswordStrength(password){
  let s = 0;
  if(password.length > 0) { 
      if(password.length > 8){
          s++;
      }
      if(/[!@#$%^&*]/.test(password)){
          s++;
      }
      if(/[A-Z]/.test(password)){
          s++;
      }
      if(/[0-9]/.test(password)){
          s++;
      }
      if(/[^A-Za-z0-9]/.test(password)){
          s++;
      }
  }
  return s;
}

document.querySelector(".form-password").addEventListener("focus",function(){
  document.querySelector(".pw-strength").style.opacity = "1"; 
});

document.querySelector("#showpass").addEventListener("click", function(){
  document.querySelector("#passkey").setAttribute("type","text");
});

document.querySelector("#hidepass").addEventListener("click", function(){
  document.querySelector("#passkey").setAttribute("type","password");
});

document.querySelector("#showpass2").addEventListener("click", function(){
  document.querySelector("#passkey2").setAttribute("type","text");
});

document.querySelector("#hidepass2").addEventListener("click", function(){
  document.querySelector("#passkey2").setAttribute("type","password");
});

document.querySelector("#passkey").addEventListener("keyup",function(e){
  let password = e.target.value;
  let strength = getPasswordStrength(password);
  let passwordStrengthSpans = document.querySelectorAll(".pw-strength span");
  strength = Math.max(strength,1);
  passwordStrengthSpans[1].style.width = strength*20 + "%";
  if(password.length === 0) { // Check if password field is empty
      document.querySelector(".pw-strength").style.opacity = "0"; // Hide strength bar smoothly
  } else {
      document.querySelector(".pw-strength").style.opacity = "1"; // Make strength bar visible smoothly
      if(strength < 2){
          passwordStrengthSpans[0].innerText = "Weak";
          passwordStrengthSpans[0].style.color = "#111";
          passwordStrengthSpans[1].style.background = "#d13636";
      } else if(strength >= 2 && strength <= 4){
          passwordStrengthSpans[0].innerText = "Medium";
          passwordStrengthSpans[0].style.color = "#111";
          passwordStrengthSpans[1].style.background = "#e6da44";
      } else {
          passwordStrengthSpans[0].innerText = "Strong";
          passwordStrengthSpans[0].style.color = "#fff";
          passwordStrengthSpans[1].style.background = "#20a820";
      }
  }
});