console.log("🎮 Welcome to the Number Guessing Game!");
console.log("I'm thinking of a number... can you guess it?");


// ========================================
// Game configuration
// ========================================

let minNumber;
let maxNumber;
let maxAttempts;


// ========================================
// Choose difficulty
// ========================================

console.log("📊 Choose your difficulty level:");
console.log("1. 🟢 Easy (1-50, 10 attempts)");
console.log("2. 🟡 Medium (1-100, 7 attempts)");
console.log("3. 🔴 Hard (1-200, 5 attempts)");
console.log("4. ⚫ Expert (1-500, 4 attempts)");

let difficulty = prompt("Enter your choice (1-4):");


if (difficulty === "1") {
    minNumber = 1;
    maxNumber = 50;
    maxAttempts = 10;

} else if (difficulty === "2") {
    minNumber = 1;
    maxNumber = 100;
    maxAttempts = 7;

} else if (difficulty === "3") {
    minNumber = 1;
    maxNumber = 200;
    maxAttempts = 5;

} else if (difficulty === "4") {
    minNumber = 1;
    maxNumber = 500;
    maxAttempts = 4;

} else {
    console.log("❌ Invalid difficulty choice.");
}

// ========================================
// Game instructions
// ========================================

console.log();
console.log(
    "🎯 I'm thinking of a number between " +
    minNumber +
    " and " +
    maxNumber
);

console.log(
    "🎪 You have " +
    maxAttempts +
    " attempts to guess it!"
);

console.log(
    "💡 I'll tell you if your guess is too high or too low!"
);



// ========================================
// Generate secret number AFTER difficulty
// ========================================

let secretNumber =
    Math.floor(
        Math.random() * (maxNumber - minNumber + 1)
    ) + minNumber;


// ========================================
// Game state variables
// ========================================

let attempts = 0;
let gameWon = false;
let gameActive = true;
let gameCancelled = false;



// ========================================
// Main game loop
// ========================================

while (gameActive && attempts < maxAttempts) {

    // Get player's guess
    let playerGuess = prompt(
        "🤔 Enter your guess (Attempt " +
        (attempts + 1) +
        "/" +
        maxAttempts +
        "):"
    );


    // ========================================
    // Check for Cancel
    // ========================================

    if (playerGuess === null) {
        console.log("👋 Game cancelled. Thanks for playing!");
        gameCancelled = true;
        break;
    }


    // ========================================
    // Check for empty input
    // ========================================

    if (playerGuess.trim() === "") {
        console.log(
            "❌ Please enter a number. Empty input is not allowed."
        );

        continue;
    }


    // ========================================
    // Convert input to number
    // ========================================

    let guess = Number(playerGuess);


    // ========================================
    // Check if input is a number
    // ========================================

    if (isNaN(guess)) {
        console.log("❌ Please enter a valid number!");

        continue;
    }


    // ========================================
    // Check if number is inside range
    // ========================================

    if (guess < minNumber || guess > maxNumber) {
        console.log(
            "❌ Please enter a number between " +
            minNumber +
            " and " +
            maxNumber +
            "!"
        );

        continue;
    }


    // ========================================
    // Valid attempt
    // ========================================

    attempts++;


    // ========================================
    // Check if correct
    // ========================================

    if (guess === secretNumber) {

        console.log();
        console.log("🎉 Congratulations! You guessed it!");
        console.log("🏆 The number was " + secretNumber);
        console.log("✨ You won in " + attempts + " attempts!");

        gameWon = true;

        break;
    }


    // ========================================
    // Too high / too low
    // ========================================

    if (guess < secretNumber) {

        console.log(
            "📈 Too low! Try a higher number."
        );

    } else {

        console.log(
            "📉 Too high! Try a lower number."
        );
    }


    // ========================================
    // Smart hints
    // ========================================

    let difference =
        Math.abs(guess - secretNumber);

    if (difference <= 2) {

        console.log(
            "🔥 SO CLOSE! You're burning hot!"
        );

    } else if (difference <= 5) {

        console.log(
            "🌡️ Very warm! You're getting close!"
        );

    } else if (difference <= 10) {

        console.log(
            "😊 Warm! You're on the right track!"
        );

    } else if (difference <= 20) {

        console.log(
            "❄️ Cool. You're in the right neighborhood!"
        );

    } else {

        console.log(
            "🧊 Cold! You're quite far off!"
        );
    }


    // ========================================
    // Show remaining attempts
    // ========================================

    let attemptsLeft =
        maxAttempts - attempts;

    if (attemptsLeft > 0) {

        console.log(
            "💡 You have " +
            attemptsLeft +
            " attempts remaining."
        );

    } else {

        console.log("💔 No attempts remaining!");

        break;
    }
}


// ========================================
// Final game results
// ========================================

console.log("\n🎯 Game Over!");


if (gameCancelled) {

    console.log(
        "👋 You cancelled the game."
    );

} else if (gameWon) {

    console.log(
        "🎊 Victory! You're a number guessing champion!"
    );


    // Performance feedback

    if (attempts <= 2) {

        console.log(
            "🏆 AMAZING! You're incredibly lucky or skilled!"
        );

    } else if (attempts <= 4) {

        console.log(
            "👏 EXCELLENT! Great guessing strategy!"
        );

    } else if (attempts <= 6) {

        console.log(
            "👍 GOOD JOB! Solid performance!"
        );

    } else {

        console.log(
            "😅 PHEW! You made it just in time!"
        );
    }

} else {

    console.log(
        "😞 You ran out of attempts!"
    );

    console.log(
        "🎯 The secret number was: " +
        secretNumber
    );

    console.log(
        "💪 Better luck next time! Practice makes perfect!"
    );
}


console.log(
    "🎮 Thanks for playing the Number Guessing Game!"
);