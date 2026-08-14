// Create an attendance system that:
// 1. Stores student names in an array
// 2. Tracks attendance for each student (present/absent)
// 3. Calculates attendance statistics
// 4. Identifies students with perfect attendance

let students = ["Alice", "Bob", "Charlie", "Diana", "Edward"];
let attendanceRecord = [];  // Will store attendance counts

// Simulated raw inputs: each sub-array is one day's attendance as booleans (true = Present)
let daysAttendance = [
    // Day 1 input: Alice, Bob, Charlie, Diana, Edward
    [true,  true,  false, true,  true],
    // Day 2 input:
    [true,  false, true,  true,  true],
    // Day 3 input:
    [true,  true,  true,  true,  false]
];
console.log("📚 Class Attendance Tracker");
console.log("Setting up attendance for 5 students...");


// TODO: Initialize attendance counts to 0 for all students
let i = 0;

while (i < students.length) {
    attendanceRecord[i] = 0;
    i++;
}
console.log("✅ Attendance records initialized\n");

// TODO: Simulate marking attendance for several days
let day = 0;

while (day < daysAttendance.length) {

    console.log(`📅 Day ${day + 1} Attendance:`);

    let student = 0;

    while (student < students.length) {

        if (daysAttendance[day][student] === true) {

            console.log(`${students[student]}: Present`);

            // Increase attendance count
            attendanceRecord[student]++;

        } else {

            console.log(`${students[student]}: Absent`);
        }

        student++;
    }
    day++;
    console.log("\n");
}

// TODO: Calculate and display attendance percentages
// TODO: Find students with perfect/poor attendance
console.log("📊 Final Attendance Report:");

let totalDays = daysAttendance.length;
let studentIndex = 0;
let perfectAttindance =[]
let poorAttindance=[]
while (studentIndex < students.length) {
    
    let percentage =
        (attendanceRecord[studentIndex] / totalDays) * 100;
  
    if (percentage >= 80) {
        //add student name to list of prefect attendance
        perfectAttindance.push(students[studentIndex]);
 
    }
    else{
        //add student name to list of poor attendance
        poorAttindance.push(students[studentIndex]);
        
    }
    console.log(
        `${students[studentIndex]}: ` +
        `${attendanceRecord[studentIndex]}/${totalDays} days ` +
        `(${percentage.toFixed(2)}%)`
    );

    studentIndex++;
}

console.log( `🌟 Perfect Attendance:${perfectAttindance}`);
console.log( `⚠️ Below 80%::${poorAttindance}`);








