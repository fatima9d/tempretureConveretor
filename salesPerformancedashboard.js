let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

let northSales = [45000, 52000, 48000, 61000, 58000, 67000];
let southSales = [38000, 41000, 39000, 47000, 52000, 55000];
let westSales = [52000, 48000, 55000, 59000, 61000, 64000];

let monthlyTotal = [];

let northTotal = 0;
let southTotal = 0;
let westTotal = 0;

let bestMonthIndex = 0;
let worstMonthIndex = 0;

let growthRate=[];

for (let i = 0; i < months.length; i++) {
   // Calculate monthly sales
    let total =
        northSales[i] +
        southSales[i] +
        westSales[i];

    monthlyTotal.push(total);
 
   // each region total
    northTotal += northSales[i];
    southTotal += southSales[i];
    westTotal += westSales[i];
  
//print 
    console.log(
        months[i] +
        ": Total: $" + total +"( North: $" + northSales[i] +
        ", South: $" + southSales[i] +
        ", West: $" + westSales[i] +")"
    );

}


// TODO: Calculate month-over-month growth rates

console.log("\nMonth-over-Month Growth:");
let totalGrowth=[];
for (let i = 1; i < monthlyTotal.length; i++) {

    growthRate =
        ((monthlyTotal[i] - monthlyTotal[i - 1])
        / monthlyTotal[i - 1]) * 100;

    console.log(
        months[i] +
        ": " +
        growthRate.toFixed(2) +
        "%"
    );
        //best month
    if (monthlyTotal[i] > monthlyTotal[bestMonthIndex]) {
        bestMonthIndex = i;
    }

    if (monthlyTotal[i] < monthlyTotal[worstMonthIndex]) {
        worstMonthIndex = i;
    }
    // Calculate total growth
    totalGrowth=
        ((monthlyTotal[monthlyTotal.length - 1] - monthlyTotal[0])
          / monthlyTotal[0]) * 100;
}
console.log("\nGrowth Analysis :");
console.log("Best Month: " +
    months[bestMonthIndex] +
    " - $" +
    monthlyTotal[bestMonthIndex]
);

console.log("Worst Month: " +
    months[worstMonthIndex] +
    " - $" +
    monthlyTotal[worstMonthIndex]
);

console.log("Total Growth: " +
    totalGrowth.toFixed(2) +
    "%");

console.log("\nPerformance Ranking :");
// TODO: Create performance rankings

let regions = ["North", "South", "West"];
let regionTotals = [northTotal, southTotal, westTotal];

let ranking = [];

for (let i = 0; i < regions.length; i++) {

    ranking.push({
        region: regions[i],
        total: regionTotals[i]
    });
}

ranking.sort((a, b) => b.total - a.total);

console.log("\nRegional ranking :");

for (let i = 0; i < ranking.length; i++) {

    console.log(
        (i + 1) +
        ". " +
        ranking[i].region +
        " - $" +
        ranking[i].total
    );
}

let sales = [northSales, southSales, westSales];
console.log("\nBest performance by region :");
for (let r = 0; r < regions.length; r++) {

    let bestMonthIndex = 0;

    for (let i = 1; i < months.length; i++) {

        if (sales[r][i] > sales[r][bestMonthIndex]) {
            bestMonthIndex = i;
        }
    }

    console.log(
        regions[r] +
        " - Best Performance: " +
        months[bestMonthIndex] +
        " - $" +
        sales[r][bestMonthIndex]
    );
}