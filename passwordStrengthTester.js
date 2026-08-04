let password = prompt("Enter a password to analyze:");

let length = password.length;
let strength;

if (length < 6) {
        strength = "Weak";
}else if (length <= 10) {
        strength = "Medium";
}else {
        strength = "Strong";
}


 // Check if password contains a number (no loop)
let hasNumber = false;

if(     password.includes("0") || password.includes("1") ||
        password.includes("2") || password.includes("3") ||
        password.includes("4") || password.includes("5") ||
        password.includes("6") || password.includes("7") ||
        password.includes("8") || password.includes("9")){
        hasNumber = true;
        
}else {
        hasNumber = false;
        
}
let hasUppercase;

if (password !== password.toLowerCase()) {
        hasUppercase = true;
} else {
        hasUppercase = false;
}


let message;
let lengthFeedback;
if (strength == "Strong" && hasNumber == true && hasUppercase === true) {
    lengthFeedback = "Strong";
    message = "Great password!";
  
}else if (strength == "Medium" && hasNumber == true) {
        lengthFeedback = "Medium";
        message = "Consider adding uppercase letters for a stronger password";
}else {
        lengthFeedback = "Weak";
        message = "Use a longer password with numbers and uppercase letters";
}

console.log(`Password length: ${length}`);
console.log(`Strength: ${strength}`);
console.log(`hasNumber: ${hasNumber}`);
console.log(`Contains uppercase: ${hasUppercase ? "Yes" : "No"}`);  
console.log(message);