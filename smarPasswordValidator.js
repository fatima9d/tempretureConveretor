let requirementNames = [
    "Length (8+ characters)",
    "Contains uppercase",
    "Contains lowercase", 
    "Contains number",
    "Contains special character"
];

let testPasswords = [
    "weak",
    "StrongPass123!",
    "NoNumbers!",
    "nocaps123"
];


let requirementTests = [false, false, false, false, false];
let upperchar=[];
let lowerchar=[];
let numbers=[];
let specialCharcter = []; 
console.log("Password Validation System");
// Check every password
for (let p = 0; p < testPasswords.length; p++) {

    let password = testPasswords[p];
    upperchar=[];
    lowerchar=[];
    numbers=[];
    specialCharcter = []; 
    // Reset requirements for each password
    requirementTests = [false, false, false, false, false];

    console.log("\n==============================");

    console.log("Testing Password:", password);
    console.log("Checking character by character...");
    // Check length
    if (password.length >= 8) {
        requirementTests[0] = true;

    }
    else if(password.length < 8){
            console.log(`- Skipping analysis after ${password.length} characters(too short)...`);
    }

    // Check every character
    for (let i = 0; i < password.length; i++) {

        let char = password[i];

        // Skip spaces
        if (char === " ") {
            console.log("- Space found.");
            continue;
        }
        
        // Check uppercase
        if (char >= "A" && char <= "Z") {
            upperchar.push(char);
       
            requirementTests[1] = true;
        }

        // Check lowercase
        if (char >= "a" && char <= "z") {
            lowerchar.push(char);
   
            requirementTests[2] = true;
        }

        // Check number
        if (char >= "0" && char <= "9") {
            numbers.push(char);

            requirementTests[3] = true;
        }

        // Check special character
        if (
            !(char >= "A" && char <= "Z") &&
            !(char >= "a" && char <= "z") &&
            !(char >= "0" && char <= "9")
        ) { specialCharcter.push(char);
            requirementTests[4] = true;
        }

        // Stop checking once all character requirements are found
        if (
            requirementTests[1] &&
            requirementTests[2] &&
            requirementTests[3] &&
            requirementTests[4]
        ) { 
         

            break;
        }
    }
    if(upperchar.length > 0){ 
        console.log("Found uppercase:",upperchar.join(", "));}
    if(lowerchar.length > 0){ 
        console.log("Found lowercase: ",lowerchar.join(", "));}
    if(numbers.length > 0){ 
        console.log("Found Number: ",numbers.join(", "));}
    if(specialCharcter.length > 0){
         console.log("Found special chracter: !");}

    // Display results
    let passwordValid = true;

    for (let r = 0; r < requirementNames.length; r++) {

        if (requirementTests[r]) {
            console.log("✓", requirementNames[r], "- PASSED");
        } else {
            console.log("✗", requirementNames[r], "- FAILED");
            passwordValid = false;
        }
    }

    if (passwordValid) {
        console.log("Over all Result: VALID PASSWORD");
    } else {
        console.log("Over all Result: INVALID PASSWORD");
    }
}
