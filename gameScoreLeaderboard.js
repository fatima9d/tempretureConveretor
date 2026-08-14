let playerNames = ["Alex", "Sam", "Jordan", "Casey", "Morgan", "Riley", "Taylor"];
let highScores = [15420, 18750, 12340, 19880, 16590, 14200, 17330];

// ------------------------------------
// 1. Combine player names and scores
// ------------------------------------

let players = [];

for (let i = 0; i < playerNames.length; i++) {
    players.push({
        name: playerNames[i],
        score: highScores[i]
    });
}

// ------------------------------------
// 2. Sort players by score (highest first)
// ------------------------------------

players.sort((a, b) => b.score - a.score);

// ------------------------------------
// 3. Find top 3 players
// ------------------------------------

let topThree = players.slice(0, 3);

// ------------------------------------
// 4. Calculate total and average score
// ------------------------------------

let totalScore = 0;

for (let player of players) {
    totalScore += player.score;
}

let averageScore = totalScore / players.length;

// ------------------------------------
// 5. Find highest and lowest scores
// ------------------------------------

let highestScore = players[0].score;
let lowestScore = players[players.length - 1].score;

// ------------------------------------
// 6. Find above/below average players
// ------------------------------------

let aboveAverage = [];
let belowAverage = [];

for (let player of players) {
    if (player.score > averageScore) {
        aboveAverage.push(player);
    } else {
        belowAverage.push(player);
    }
}

// ------------------------------------
// 7. Display formatted leaderboard
// ------------------------------------

console.log("🎮 Game Score Leaderboard\n");

console.log("🏆 Top 3 Players:");

let medals = ["🥇", "🥈", "🥉"];

for (let i = 0; i < topThree.length; i++) {
    console.log(
        `${i + 1}st Place: ${topThree[i].name} - ${topThree[i].score.toLocaleString()} points ${medals[i]}`
    );
}

console.log("\n📊 League Statistics:");
console.log(`Total players: ${players.length}`);
console.log(`Average score: ${Math.round(averageScore).toLocaleString()} points`);
console.log(`Highest score: ${highestScore.toLocaleString()} points`);
console.log(`Lowest score: ${lowestScore.toLocaleString()} points`);

console.log("\n📈 Above Average Players:");

for (let player of aboveAverage) {
    let difference = Math.round(player.score - averageScore);

    console.log(
        `${player.name}: ${player.score.toLocaleString()} (+${difference.toLocaleString()} above average)`
    );
}

console.log("\n📉 Below Average Players:");

for (let player of belowAverage) {
    let difference = Math.round(averageScore - player.score);

    console.log(
        `${player.name}: ${player.score.toLocaleString()} (-${difference.toLocaleString()} below average)`
    );
}

// ------------------------------------
// 8. Performance summary
// ------------------------------------

let abovePercentage = (aboveAverage.length / players.length) * 100;
let belowPercentage = (belowAverage.length / players.length) * 100;

console.log("\n🎯 Performance Summary:");
console.log(
    `${aboveAverage.length} players above average (${abovePercentage.toFixed(1)}%)`
);
console.log(
    `${belowAverage.length} players below average (${belowPercentage.toFixed(1)}%)`
);