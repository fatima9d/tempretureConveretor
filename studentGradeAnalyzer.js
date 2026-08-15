let students = ["Alex", "Sam", "Jordan", "Casey"];

let testScores = [
    [85, 90, 78, 92],
    [76, 82, 88, 85],
    [94, 91, 96, 89],
    [68, 72, 75, 71]
];

// TODO: Calculate each student's average and letter grade

// FUNCTION: Get Letter Grade
function getLetterGrade(average) {

    if (average >= 97) {
        return "A+";
    } else if (average >= 93) {
        return "A";
    } else if (average >= 90) {
        return "A-";
    } else if (average >= 87) {
        return "B+";
    } else if (average >= 83) {
        return "B";
    } else if (average >= 80) {
        return "B-";
    } else if (average >= 77) {
        return "C+";
    } else if (average >= 73) {
        return "C";
    } else if (average >= 70) {
        return "C-";
    } else if (average >= 67) {
        return "D+";
    } else if (average >= 63) {
        return "D";
    } else if (average >= 60) {
        return "D-";
    } else {
        return "F";
    }
}

let studentResults = [];


// INDIVIDUAL STUDENT REPORTS
// TODO: Calculate improvement/decline trends
console.log("📋 INDIVIDUAL STUDENT REPORTS:");
console.log();


for (let i = 0; i < students.length; i++) {

    let total = 0;

    // Calculate total score
    for (let score of testScores[i]) {
        total += score;
    }

    // Calculate average
    let average = total / testScores[i].length;

    // Calculate letter grade
    let letterGrade = getLetterGrade(average);


    // Calculate trend
    let firstScore = testScores[i][0];

    let lastScore = testScores[i][testScores[i].length - 1];

    let trend = lastScore - firstScore;


    // Store student's information
    studentResults.push({
        name: students[i],
        scores: testScores[i],
        average: average,
        grade: letterGrade,
        trend: trend
    });


    // Display student report
    console.log(students[i] + ":");

    console.log(
        "- Test Scores: " + testScores[i].join(", ")
    );

    console.log(
        "- Average: " + average.toFixed(2)
    );

    console.log(
        "- Letter Grade: " + letterGrade
    );


    // Display trend
    if (trend > 0) {

        console.log(
            "- Trend: Improved (+" +
            trend +
            " points from first to last test)"
        );

    } else if (trend < 0) {

        console.log(
            "- Trend: Declined (" +
            trend +
            " points from first to last test)"
        );

    } else {

        console.log(
            "- Trend: No change (0 points from first to last test)"
        );
    }

    console.log();
}



// CLASS PERFORMANCE SUMMARY


console.log("📊 CLASS PERFORMANCE SUMMARY:");
console.log();

let overallTotal = 0;
let totalScores = 0;

// TODO: Find class average for each test
for (let test = 0; test < testScores[0].length; test++) {

    let testTotal = 0;

    for (let student = 0; student < students.length; student++) {

        testTotal += testScores[student][test];

        overallTotal += testScores[student][test];

        totalScores++;
    }

    let testAverage = testTotal / students.length;

    console.log(
        "Test " + (test + 1) +
        " Average: " +
        testAverage.toFixed(2)
    );
}


let overallClassAverage = overallTotal / totalScores;

console.log(
    "Overall Class Average: " +
    overallClassAverage.toFixed(2)
);

console.log();

console.log("🏆 PERFORMANCE RANKINGS:");
console.log();

// TODO: Identify highest and lowest performing students
// Sort students from highest average to lowest average
studentResults.sort(function(a, b) {
    return b.average - a.average;
});


// Display rankings
for (let i = 0; i < studentResults.length; i++) {

    console.log(
        (i + 1) +
        "st Place: " +
        studentResults[i].name +
        " (" +
        studentResults[i].average.toFixed(2) +
        " - " +
        studentResults[i].grade +
        ")"
    );
}

console.log();


console.log("⚠️ STUDENTS NEEDING SUPPORT:");
console.log();

// Check students below class average
for (let i = 0; i < studentResults.length; i++) {

    if (studentResults[i].average < overallClassAverage) {

        console.log(
            studentResults[i].name +
            " (" +
            studentResults[i].average.toFixed(2) +
            ") - Below class average, requires additional help"
        );
    }
}