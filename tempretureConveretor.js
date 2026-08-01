let getTemp = prompt("Enter Tempreture in Celisius ?"); 
let tempValue = Number(getTemp);

// Check if the conversion worked using comparison operators
let isValidInput = !isNaN(tempValue);
let isEmpty = getTemp === "";
let isNull = getTemp === null;
let isNegative = tempValue < 0;
let isPositive = tempValue > 0;

console.log("Tempreture Converter");
console.log("This program converts Celsius temperatures Fahrenheit");
console.log("=== Temperature Input Analysis ===");
console.log("Input:", getTemp);
console.log("Converted to number:", tempValue);
console.log("Is valid number:", isValidInput);
console.log("Input was empty:", isEmpty);
console.log("Is positive number:", isPositive);
console.log("Is negative number:", isNegative);
console.log("Is zero: ", isNull);

console.log("=== Mathematical Conversions ===");
console.log(` ${tempValue} Is Celisuis:`);
console.log(`Formula:( ${tempValue} * 9/5) + 32 `);
let step1 = tempValue*9/5;
let step2 = step1 + 32;
console.log(`Step 1:  ${tempValue} *9/5 = ${step1} `);
console.log(`Step 2:  ${step1} + 32 = ${step2}  `);

console.log("=== Tempreture Conversions ===");
console.log("Tempreture is: ", tempValue);
console.log(`Below freezing point of water (0°C):${step2<=32} `);
console.log(`Above boiling point of water (100°C):${step2>=212} `);
console.log(`Would be liquid water: ${(step2>68) && (step2<=77)} `);
console.log("Thank you for using the Temperature Converter! 🌡️ ");