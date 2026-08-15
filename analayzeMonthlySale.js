let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
let salesData = [45000, 52000, 48000, 61000, 58000, 67000];

console.log("===Sales Data Analysis===");
if (months.length !== salesData.length) {
    console.log("Invalid Data, make sure both arrays have same length")
    return // stops executing the js script
}

index = 0
while(index < months.length) {
    let month = months[index]
    let sale = salesData[index]
    console.log(`${month} : ${sale}`)
    index++
}
index = 0;
let total = 0;

while (index < salesData.length) {
    let sale = salesData[index];
    total += sale;
    index++;
}

let averageSalePerMonth = total / salesData.length;

console.log(`Total Sales = ${total} || Average Sale Per Month = ${averageSalePerMonth}`)
index = 0;
let bestMonthIndex = index;
let bestMonth = salesData[bestMonthIndex];
let challengingMonthIndex = index;
let challengingMonth = salesData[challengingMonthIndex];

while (index < salesData.length) {
    let sale = salesData[index];

    if (sale > bestMonth) {
        bestMonth = sale;
        bestMonthIndex = index;
    } else if (sale < challengingMonth) {
        challengingMonth = sale;
        challengingMonthIndex = index;
    }

    index++;
}
console.log(`Best Month = ${months[bestMonthIndex]} with sales = ${bestMonth}`)
console.log(`Best Challenging Month = ${months[challengingMonthIndex]} with sales = ${challengingMonth}`)

index = 1

while (index < salesData.length) {
    let month = months[index]
    let currentSale = salesData[index]
    let prevSale = salesData[index - 1]
    let prevMonth = salesData[index - 1]
    let growthAmount = currentSale - prevSale
    let growthPercentage = ((growthAmount / prevSale) * 100).toFixed(2)

    if (growthAmount > 0) {
       console.log(`${month}: increase in sales by %${growthPercentage}`)
    } else if (growthAmount < 0) {
        console.log(`${month}: decrease in sales by %${-1 * growthPercentage}`)
    } else {
        console.log(`${month}: no sales growth`)
    }
    index++
}