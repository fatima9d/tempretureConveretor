// 1. calculateAverage(grades)

function calculateAverage(grades) {

    // Handle empty array
    if (grades.length === 0) {
        return 0;
    }

    let total = 0;
    for (let i = 0; i < grades.length; i++) {
        total += grades[i];
    }
    let average = total / grades.length;
    return Number(average.toFixed(2));
}

// 2. getLetterGrade(percentage)

function getLetterGrade(percentage) {

    // Handle invalid percentage
    if (percentage < 0 || percentage > 100) {
        return "Invalid";
    }

    if (percentage >= 90) {
        return "A";
    } else if (percentage >= 80) {
        return "B";
    } else if (percentage >= 70) {
        return "C";
    } else if (percentage >= 60) {
        return "D";
    } else {
        return "F";
    }
}

// 3. analyzeStudent(name, grades)

function analyzeStudent(name, grades) {

    let average = calculateAverage(grades);
    let letterGrade = getLetterGrade(average);
    let status;

    if (letterGrade === "A" || letterGrade === "B" || letterGrade === "C") {
        status = "Pass";
    } else if (letterGrade === "D") {
        status = "At Risk";
    } else {
        status = "Fail";
    }
    return {
        name: name,
        grades: grades,
        average: average,
        letterGrade: letterGrade,
        status: status
    };
}

// 4. calculateClassStats(students)

function calculateClassStats(students) {

    if (students.length === 0) {
        return {
            totalStudents: 0,
            classAverage: 0,
            highestGrade: null,
            highestStudent: null,
            lowestGrade: null,
            lowestStudent: null,
            distribution: {
                A: 0,
                B: 0,
                C: 0,
                D: 0,
                F: 0
            }
        };
    }

    let totalAverage = 0;
    let highestGrade = -Infinity;
    let lowestGrade = Infinity;
    let highestStudent = "";
    let lowestStudent = "";
    let distribution = {
        A: 0,
        B: 0,
        C: 0,
        D: 0,
        F: 0
    };

    for (let i = 0; i < students.length; i++) {
        let student = students[i];
        totalAverage += student.average;
        // Highest
        if (student.average > highestGrade) {
            highestGrade = student.average;
            highestStudent = student.name;
        }

        // Lowest
        if (student.average < lowestGrade) {
            lowestGrade = student.average;
            lowestStudent = student.name;
        }
        // Distribution
        if (distribution[student.letterGrade] !== undefined) {
            distribution[student.letterGrade]++;
        }
    }

    let classAverage =
        totalAverage / students.length;

    return {
        totalStudents: students.length,
        classAverage: Number(classAverage.toFixed(2)),

        highestGrade: highestGrade,
        highestStudent: highestStudent,

        lowestGrade: lowestGrade,
        lowestStudent: lowestStudent,

        distribution: distribution
    };
}



// 5. applyGradeCurve(grades, curvePoints)

function applyGradeCurve(grades, curvePoints, index = 0) {

    // Base case
    if (index >= grades.length) {
        return [];
    }

    // Apply curve
    let curvedGrade =
        grades[index] + curvePoints;

    // Maximum grade is 100
    if (curvedGrade > 100) {
        curvedGrade = 100;
    }

    // Minimum grade is 0
    if (curvedGrade < 0) {
        curvedGrade = 0;
    }

    // Recursive call
    return [
        curvedGrade,
        ...applyGradeCurve(
            grades,
            curvePoints,
            index + 1
        )
    ];
}

// STUDENT DATA
// Single student with mixed performance
const aliceGrades = [85, 92, 78, 88, 91];
const alice = analyzeStudent("Alice Johnson", aliceGrades);
console.log(alice);
// Expected: {name, grades, average: 86.80, letterGrade: "B", status: "Pass"}

// Other students
// Multiple students
const students = [
    analyzeStudent("Alice Johnson", [85, 92, 78]),
    analyzeStudent("Bob Smith", [72, 68, 75]),
    analyzeStudent("Charlie Brown", [95, 98, 92])
];

const classStats = calculateClassStats(students);
console.log(classStats);
// Expected: class average around 82.33, grade distribution, etc.

// DISPLAY RESULTS
// Individual Student Analysis
console.log("Individual Student Analysis");
console.log(`Student: ${alice.name}`);
console.log(`Grades: ${alice.grades.join(", ")}`);
console.log(`Average: ${alice.average.toFixed(2)}`);
console.log(`Letter Grade: ${alice.letterGrade}`);
console.log(`Status: ${alice.status}`);
console.log("");

// Class Statistics
console.log("Class Statistics");
console.log(`Total Students: ${classStats.totalStudents}`);
console.log(`Class Average: ${classStats.classAverage.toFixed(2)}`);
console.log(`Highest Grade: ${getLetterGrade(classStats.highestGrade)} ` +
    `(${classStats.highestStudent})`);
console.log(`Lowest Grade: ${getLetterGrade(classStats.lowestGrade)} ` +
    `(${classStats.lowestStudent})`);
console.log("");


// Grade Distribution

console.log("Grade Distribution");
console.log( `A Grades: ${classStats.distribution.A} student(s)`);
console.log( `B Grades: ${classStats.distribution.B} student(s)`);
console.log( `C Grades: ${classStats.distribution.C} student(s)`);
console.log(`D Grades: ${classStats.distribution.D} student(s)`);
console.log( `F Grades: ${classStats.distribution.F} student(s)`);
console.log("");

// Advanced Calculations
console.log("Advanced Calculations");
let originalGrade = alice.average;
let originalLetter =alice.letterGrade;


// Apply +5 curve to Alice's grades

let curvedGrades = applyGradeCurve(alice.grades, 5);

// Calculate curved average
let curvedAverage = calculateAverage(curvedGrades);


// Get curved letter grade
let curvedLetter = getLetterGrade(curvedAverage);

// Grade level values
let gradeLevels = {
    F: 0,
    D: 1,
    C: 2,
    B: 3,
    A: 4
};

// Calculate improvement
let improvement = gradeLevels[curvedLetter] - gradeLevels[originalLetter];
console.log(`Alice's grade is ${originalGrade.toFixed(2)} (${originalLetter})`);
console.log(`After curve (+5 points): ${curvedAverage.toFixed(2)} (${curvedLetter})`);
console.log(`Grade improved by: ${improvement} level(s)`);