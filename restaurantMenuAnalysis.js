// Restaurant Analysis System

let menuItems = ["Burger", "Pizza", "Salad", "Pasta", "Steak", "Soup"];

let prices = [12.99, 16.99, 8.99, 14.99, 24.99, 6.99];

let categories = ["Main", "Main", "Appetizer", "Main", "Main", "Appetizer"];

// TODO: Calculate average price per category

let mainTotal = 0;
let mainCount = 0;

let appetizerTotal = 0;
let appetizerCount = 0;

for (let i = 0; i < menuItems.length; i++) {

    if (categories[i] == "Main") {
        mainTotal += prices[i];
        mainCount++;
    }

    if (categories[i] == "Appetizer") {
        appetizerTotal += prices[i];
        appetizerCount++;
    }
}

let mainAverage = mainTotal / mainCount;
let appetizerAverage = appetizerTotal / appetizerCount;

// TODO: Find most and least expensive items
let mostExpensivePrice = prices[0];
let mostExpensiveItem = menuItems[0];

for (let i = 1; i < prices.length; i++) {

    if (prices[i] > mostExpensivePrice) {
        mostExpensivePrice = prices[i];
        mostExpensiveItem = menuItems[i];
    }
}

// TODO: Count items in each category
let leastExpensivePrice = prices[0];
let leastExpensiveItem = menuItems[0];

for (let i = 1; i < prices.length; i++) {

    if (prices[i] < leastExpensivePrice) {
        leastExpensivePrice = prices[i];
        leastExpensiveItem = menuItems[i];
    }
}


// TODO: Create a formatted menu display

let mainMin = prices[0];
let mainMax = prices[0];

let appetizerMin = prices[2];
let appetizerMax = prices[2];


for (let i = 0; i < prices.length; i++) {

    if (categories[i] === "Main") {

        if (prices[i] < mainMin) {
            mainMin = prices[i];
        }

        if (prices[i] > mainMax) {
            mainMax = prices[i];
        }
    }

    if (categories[i] === "Appetizer") {

        if (prices[i] < appetizerMin) {
            appetizerMin = prices[i];
        }

        if (prices[i] > appetizerMax) {
            appetizerMax = prices[i];
        }
    }
}
//overall average

let totalPrice = 0;

for (let i = 0; i < prices.length; i++) {
    totalPrice += prices[i];
}

let overallAverage = totalPrice / prices.length;


//display info
console.log("=======RESTAURANT MENU======");

for (let i = 0; i < menuItems.length; i++) {

    console.log(
        `${menuItems[i]} (${categories[i]})- $${prices[i].toFixed(2)} `);
}

console.log("");

// CATEGORY ANALYSIS OUTPUT


console.log("📊 CATEGORY ANALYSIS:");

console.log(`Main Course Items: ${mainCount}`);

console.log(`- Average Price: $${mainAverage.toFixed(2)}`);

console.log(
    `- Price Range: $${mainMin.toFixed(2)} - $${mainMax.toFixed(2)}`
);

console.log("");
console.log(`Appetizer Items: ${appetizerCount}`);
console.log(`- Average Price: $${appetizerAverage.toFixed(2)}`);
console.log(
    `- Price Range: $${appetizerMin.toFixed(2)} - $${appetizerMax.toFixed(2)}`
);



// PRICE EXTREMES OUTPUT


console.log("");
console.log("🏆 PRICE EXTREMES:");
console.log(
    `Most Expensive: ${mostExpensiveItem} - $${mostExpensivePrice.toFixed(2)}`
);
console.log(
    `Least Expensive: ${leastExpensiveItem} - $${leastExpensivePrice.toFixed(2)}`
);
console.log(
    `Overall Average: $${overallAverage.toFixed(2)}`
);