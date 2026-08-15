let products = ["Milk", "Bread", "Eggs", "Apples", "Cheese"];

let store1Prices = [3.99, 2.49, 4.99, 5.49, 7.99];
let store2Prices = [4.29, 2.29, 5.29, 4.99, 8.49];
let store3Prices = [3.79, 2.69, 4.79, 5.99, 7.49];

// TODO: Compare prices for each product
// TODO: Find cheapest store for each item

let totalMostExpensive = 0;
let totalOptimal = 0;
let totalSavings = 0;

// Shopping recommendations
let store1Shopping = "";
let store2Shopping = "";
let store3Shopping = "";

console.log("🛒 Price Comparison Tool");
console.log("");
console.log("📊 Product Price Analysis:");

let i = 0;

while (i < products.length) {

    let price1 = store1Prices[i];
    let price2 = store2Prices[i];
    let price3 = store3Prices[i];

    // Assume Store 1 is cheapest
    let cheapestPrice = price1;
    let cheapestStore = "Store 1";

    // Check Store 2
    if (price2 < cheapestPrice) {
        cheapestPrice = price2;
        cheapestStore = "Store 2";
    }

    // Check Store 3
    else if (price3 < cheapestPrice) {
        cheapestPrice = price3;
        cheapestStore = "Store 3";
    }

    // Find most expensive price
    let mostExpensivePrice = price1;

    if (price2 > mostExpensivePrice) {
        mostExpensivePrice = price2;
    }

    else if (price3 > mostExpensivePrice) {
        mostExpensivePrice = price3;
    }

    // Calculate savings
    let savings = mostExpensivePrice - cheapestPrice;

    // Add to totals
    totalMostExpensive =
        totalMostExpensive + mostExpensivePrice;

  
    totalOptimal =
        totalOptimal + cheapestPrice;

    totalSavings =
        totalSavings + savings;

    // Display product information
    console.log(products[i] + ":");

    console.log("  Store 1: $" + price1.toFixed(2));

    console.log("  Store 2: $" + price2.toFixed(2));

    console.log("  Store 3: $" + price3.toFixed(2));

    console.log(
        "  Cheapest: " +
        cheapestStore +
        " - $" +
        cheapestPrice.toFixed(2)
    );

    console.log(
        "  Best savings: $" +
        savings.toFixed(2)
    );

    console.log("");

    // Add product to shopping recommendation
    if (cheapestStore == "Store 1") {
        store1Shopping =
            store1Shopping + products[i] + ", ";
    }

    else if (cheapestStore == "Store 2") {
        store2Shopping =
            store2Shopping + products[i] + ", ";
    }

    else if (cheapestStore == "Store 3") {
        store3Shopping =
            store3Shopping + products[i] + ", ";
    }

    i++;
}

// TODO: Calculate total savings vs most expensive option

console.log("💰 Shopping Strategy:");

console.log(
    "Total if shopping at most expensive: $" +
    totalMostExpensive.toFixed(2)
);

console.log(
    "Total if shopping optimally: $" +
    totalOptimal.toFixed(2)
);

console.log(
    "Total potential savings: $" +
    totalSavings.toFixed(2)
);


// TODO: Display shopping recommendations
console.log("");
console.log("🎯 Recommended Shopping Plan:");

if (store1Shopping == "") {
    console.log("Store 1: None");
} else {
    console.log("Store 1: " + store1Shopping);
}

if (store2Shopping == "") {
    console.log("Store 2: None");
} else {
    console.log("Store 2: " + store2Shopping);
}

if (store3Shopping == "") {
    console.log("Store 3: None");
} else {
    console.log("Store 3: " + store3Shopping);
}