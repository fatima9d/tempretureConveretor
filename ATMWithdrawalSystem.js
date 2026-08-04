// Create an ATM system that:
// 1. Keeps asking for PIN until correct (max 3 attempts)
// 2. Shows balance and withdrawal menu
// 3. Processes withdrawals until user chooses to exit
// 4. Validates withdrawal amounts against balance

let correctPIN = "1234";
let accountBalance = 1000.00;
let attempts = 0;
let maxAttempts = 3;
let enteredPIN;

// PIN Verification
while (attempts < maxAttempts) {
    enteredPIN = prompt("Enter your PIN:");

    if (enteredPIN == correctPIN) {
        console.log("PIN correct. Welcome!");
        console.log("current balance: $",accountBalance.toFixed(2));
        let choice;

        while (true) {
            choice = prompt("Choose an option:\n1. withdraw\n2.Exit\n" );
 
            if (choice == "1") {
                let amount = Number(prompt("Enter amount to withdraw:"));

                // Validate amount
                if (isNaN(amount) || amount <= 0) {
                     console.log("Invalid amount.");
                }
                else if (amount > accountBalance) {
                     console.log("Insufficient funds. Please enter a smaller amount");
                } 
                else {
                     accountBalance -= amount;
                     console.log(`Withdrawal successful. New balance: $${accountBalance.toFixed(2)}`);
                }
            }else if (choice == "2") {
                 console.log("Thank you for using the ATM. Goodbye!");
                 break; 
            }

        } 
        break;
    }
    else{
        attempts++;
       
        if(attempts == 3){ 
                 console.log("Account locked due to too many incorrect attempts");
        }else{
                 console.log(`Incorrect PIN. Attempts left: ${maxAttempts - attempts}`);}
    }
}


