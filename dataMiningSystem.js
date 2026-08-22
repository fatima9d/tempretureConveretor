let salesData = [
    ["2023-01", "North", "Laptops", 45, 999.99],
    ["2023-01", "South", "Phones", 89, 699.99],
    ["INVALID", "DATA", "HERE"],
    ["2023-02", "North", "Tablets", 67, 399.99],
    ["2023-02", "", "Laptops", 52, 999.99],  // Missing region
    ["2023-03", "West", "Phones", 78, 699.99]
];

let target = 60000;

let validSales = [];
let regions = [];
let months = [];
let products = [];


// ==========================================
// PROCESSING SALES DATA
// ==========================================

console.log("📊 PROCESSING SALES DATA...");

for (let i = 0; i < salesData.length; i++) {

    let sale = salesData[i];

    let month = sale[0];
    let region = sale[1];
    let product = sale[2];
    let quantity = sale[3];
    let price = sale[4];

    // Check for invalid/corrupted data
    if (
        sale.length !== 5 ||
        month === "INVALID" ||
        region === ""
    ) {
        if (region === "") {
            console.log(
                `Entry ${i + 1}: ${JSON.stringify(sale)} ❌ Skipping (missing region - continue)`
            );
        } else {
            console.log(
                `Entry ${i + 1}: ${JSON.stringify(sale)} ❌ Skipping invalid entry (continue)`
            );
        }

        continue;
    }

    // Valid entry
    console.log(
        `Entry ${i + 1}: ${JSON.stringify(sale)} ✅ Valid`
    );

    validSales.push(sale);

    // Store unique regions
    if (!regions.includes(region)) {
        regions.push(region);
    }

    // Store unique months
    if (!months.includes(month)) {
        months.push(month);
    }

    // Store unique products
    if (!products.includes(product)) {
        products.push(product);
    }
}


// ==========================================
// SALES ANALYSIS BY REGION
// ==========================================

console.log("\n📈 SALES ANALYSIS BY REGION:");

for (let i = 0; i < regions.length; i++) {

    let currentRegion = regions[i];

    console.log(`\n${currentRegion} Region:`);

    let regionTotal = 0;

    for (let j = 0; j < validSales.length; j++) {

        let sale = validSales[j];

        let month = sale[0];
        let region = sale[1];
        let product = sale[2];
        let quantity = sale[3];
        let price = sale[4];

        // Only process sales for this region
        if (region === currentRegion) {

            let revenue = quantity * price;

            regionTotal += revenue;

            console.log(
                `- ${month}: ${product} (${quantity} units x $${price.toFixed(2)}) = $${revenue.toFixed(2)}`
            );
        }
    }

    console.log(`- Total: $${regionTotal.toFixed(2)}`);
}


// ==========================================
// TARGET ANALYSIS
// ==========================================

console.log("\n🎯 TARGET ANALYSIS:");
console.log(`Searching for sales > $${target.toLocaleString()}...`);

for (let i = 0; i < regions.length; i++) {

    let currentRegion = regions[i];

    let regionTotal = 0;

    for (let j = 0; j < validSales.length; j++) {

        let sale = validSales[j];

        let month = sale[0];
        let region = sale[1];
        let product = sale[2];
        let quantity = sale[3];
        let price = sale[4];

        if (region === currentRegion) {

            let revenue = quantity * price;

            regionTotal += revenue;
        }
    }

    // Target reached
    if (regionTotal > target) {

        console.log(
            `🟩 FOUND: ${currentRegion} Region - ${products[0] === "Phones" ? "Phones" : "Sales"} exceeded target ($${regionTotal.toFixed(2)})`
        );

        console.log(
            `🛑 BREAKING: Target reached, stopping further analysis`
        );

        break;
    }
}


// ==========================================
// CROSS-TABULATION
// Month × Product
// ==========================================

console.log("\n📊 CROSS-TABULATION (Month × Product):");

// Print column headers
let header = "              ";

for (let i = 0; i < products.length; i++) {
    header += products[i].padStart(12);
}

console.log(header);


// Nested loops
for (let i = 0; i < months.length; i++) {

    let currentMonth = months[i];

    let row = currentMonth.padEnd(14);

    for (let j = 0; j < products.length; j++) {

        let currentProduct = products[j];

        let total = 0;

        // Search sales for this month + product
        for (let k = 0; k < validSales.length; k++) {

            let sale = validSales[k];

            let month = sale[0];
            let product = sale[2];
            let quantity = sale[3];
            let price = sale[4];

            if (
                month === currentMonth &&
                product === currentProduct
            ) {
                total += quantity * price;
            }
        }

        row += `$${total.toFixed(2)}`.padStart(12);
    }

    console.log(row);
}