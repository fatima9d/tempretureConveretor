let studentNames = ["Emma", "Liam", "Sophia", "Noah", "Olivia"];
let classNames=["Math","Physics","JS","English","History"]
let testScores = [
  [85, 90, 92, 88], // Emma's scores
  [78, 85, 80, 83], // Liam's scores
  [95, 92, 96, 94], // Sophia's scores
  [72, 75, 79, 77], // Noah's scores
  [88, 91, 85, 89]  // Olivia's scores
];

//For each student, display their name, individual test scores, and calculate their average score.
for (let studentIndex = 0; studentIndex < studentNames.length; studentIndex++) {
    let studentName = studentNames[studentIndex]
    let studentScores = testScores[studentIndex]
    let sum = 0
    for (let i = 0; i < studentScores.length; i++) {

         sum = sum + studentScores[i]}

    let avg = sum/studentScores.length
    console.log(`Student: ${studentName}, scores ${studentScores},average = ${avg}`)
}

let studentIndex = 0
let studentName = studentNames[studentIndex]
let studentScores = testScores[studentIndex]
let firstTestAvg = (studentScores[0] + studentScores[1]) / 2 
let lastTestAvg = (studentScores[2] + studentScores[3]) / 2
if(firstTestAvg> lastTestAvg && (firstTestAvg - lastTestAvg) >=2)
{
   console.log(`Student ${studentName}'s grades are declining`);
} else if(firstTestAvg < lastTestAvg && (lastTestAvg - firstTestAvg) >= 2) {
   console.log(`Student ${studentName}'s grades are improving`);
} else{
    console.log(`Student ${studentName}'s grades are stable`);
}

// Math Class Average
let classIndex = 0
let className = classNames[classIndex]
let classSum = 0;
for(let i=0; i < classNames.length; i++) {
    classSum += testScores[i][classIndex]
}

console.log(`Average Class score for ${className} is ${classSum /classNames.length}`)