console.log("🧠 Welcome to the JavaScript Quiz!");

let score = 0;
let totalQuestions = 8;

// Question 1
let answer1 = prompt("What is 2 + 2?");
if (answer1 === "4") {
    console.log("✅ Correct!");
    score = score + 1;
} else {
    console.log("❌ Wrong! The answer is 4.");
}

// Question 2  
let answer2 = prompt("What programming language are we learning?");
if (answer2.toLowerCase() === "javascript") {
    console.log("✅ Correct!");
    score = score + 1;
} else {
    console.log("❌ Wrong! We're learning JavaScript.");
}

// Question 3
let answer3 = prompt("Is JavaScript the same as Java? (yes/no)");
if (answer3.toLowerCase() === "no") {
    console.log("✅ Correct! They're completely different!");
    score = score + 1;
} else {
    console.log("❌ Wrong! JavaScript and Java are different languages.");
}

// Question 4
let answer4 = prompt("what is the capital of Egypt?");
if (answer4.toLowerCase() === "cairo") {
    console.log("✅ Correct! keep going");
    score = score + 1;
} else {
    console.log("❌ Wrong! It's Cairo");
}
// Question 5
let answer5 = prompt("Is CSS a programming language?");
if (answer5.toLowerCase() === "no") {
    console.log("✅ Correct! ");
    score = score + 1;
} else {
    console.log("❌ Wrong! it is a style sheet language.");
}
// Question 6
let answer6 = prompt("Is vscode a browser");
if (answer6.toLowerCase() === "no") {
    console.log("✅ Correct! welldone");
    score = score + 1;
} else {
    console.log("❌ Wrong! It's anIDE and code editor");
}
// Question 7
let answer7 = prompt("what is the capital of Spain?");
if (answer7.toLowerCase() === "madrid") {
    console.log("✅ Correct! almost done");
    score = score + 1;
} else {
    console.log("❌ Wrong! It's Madrid");
}
// Question 8
let answer8 = prompt("what is the strongest currency in the world");
if (answer8.toLowerCase() === "kuwaiti dinar") {
    console.log("✅ Correct! ");
    score = score + 1;
} else {
    console.log("❌ Wrong! It's Kuwaiti Dinar");
}
// Final Score Analysis
console.log("\n🎯 Quiz Complete!");
console.log("Your score: " + score + "/" + totalQuestions);

if (score === totalQuestions) {
    console.log("🏆 Perfect score! You're a JavaScript genius!");
} else if (score >= 5) {
    console.log("👍 Good job! You're learning well!");
} else if (score === 4) {
    console.log("📚 Not bad! Keep studying and try again!");
} else {
    console.log("💪 Don't give up! Review the material and try again!");
}