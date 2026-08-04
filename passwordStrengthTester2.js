let strongPasswords = 0;
let weakPasswords = 0;

while (true) {
    let password = prompt("Enter a password (or type 'quit' to exit):");

    // Exit condition
    if (password === "quit") {
        break;
    }
    
    // Checks
    let length = password.length;
    let hasNumber = false;
    let hasUppercase = false;

    // Check for numbers
    if (password.match(/[0-9]/)) {
        hasNumber = true;
    }

    // Check for uppercase
    if (password !== password.toLowerCase()) {
        hasUppercase = true;
    }

    //  Strength evaluation
    let strength = "Weak";

    if (length >= 6 && hasNumber && hasUppercase) {
        strength = "Strong";
        strongPasswords++;
    }else {
        weakPasswords++;
    }
    //feedback message
    if (strength == "Strong" && hasNumber == true && hasUppercase === true) {
       console.log("Strong password");
    }else if (strength == "Weak" && hasNumber == true) {
        console.log("Weak Password. Suggestions: Consider adding uppercase letters and make it longer");
    }else {
         console.log("Weak password. Suggestions: Add uppercase letters, numbers, and make it longer.");
    }
}
//  Final results
console.log(`You entered ${strongPasswords} strong password(s) and ${weakPasswords} weak password(s).Goodbye!`);


