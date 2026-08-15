let playerNames = ["Alex", "Sam", "Jordan", "Casey", "Morgan", "Riley", "Taylor"];
let highScores = [15420, 18750, 12340, 19880, 16590, 14200, 17330];

// 1. Stores player names and high scores
let players = [];
let i = 0; 
while(i < playerNames.length) {
    players.push({
        name: playerNames[i],
        score: highScores[i]
    });
    i++;
}

// 2. Finds top 3 players
players.sort((a, b) => b.score - a.score);
let topThree = players.slice(0, 3);

// 3. Calculates average score
let totalScore = 0;
i = 0;
while (i < highScores.length) {
    totalScore = totalScore + highScores[i];
    i++;
}
let averageScore = totalScore / players.length;

// 4. Identifies players above/below average
let aboveAverage = [];
let belowAverage = [];
i=0;
while(i < players.length) {
    if(players[i].score >= averageScore){
        aboveAverage.push({name: players[i].name,  score: players[i].score});
    }
    else{ belowAverage.push({name: players[i].name,  score: players[i].score});}
    i++;
}
// Display results

console.log("🎮 Game Score Leaderboard\n");
console.log("🏆 Top 3 Players:");
let medals = ["🥇", "🥈", "🥉"];
i=0;
while(i < topThree.length) {
    console.log(
        `${i + 1}st Place: ${topThree[i].name} - ${topThree[i].score.toLocaleString()} points ${medals[i]}`
    );
    i++;
}

console.log("\n📊 League Statistics:");
console.log(`Total players: ${players.length}`);
console.log(`Average score: ${averageScore.toLocaleString()} points`);
console.log(`Highest score: ${players[0].score.toLocaleString()} points`);
console.log(`Lowest score: ${players.at(-1).score.toLocaleString()} points`);

console.log("\n📈 Above Average Players:");
i=0;
while(i<aboveAverage.length) {
    let difference = aboveAverage[i].score - averageScore ;
    console.log(
        `${aboveAverage[i].name}: ${aboveAverage[i].score} (+${Math.round(difference)} above average)`
    );
    i++;
}

console.log("\n📉 Below Average Players:");
i=0;
while(i<belowAverage.length) {
    let difference = averageScore - belowAverage[i].score;
    console.log(
        `${belowAverage[i].name}: ${belowAverage[i].score} (-${Math.round(difference)} below average)`
    );
    i++;
}

// perfomance summary 
let abovePercentage = (aboveAverage.length / players.length) * 100;
let belowPercentage = (belowAverage.length / players.length) * 100;

console.log("\n🎯 Performance Summary:");
console.log(
    `${aboveAverage.length} players above average (${abovePercentage.toFixed(1)}%)`
);
console.log(
    `${belowAverage.length} players below average (${belowPercentage.toFixed(1)}%)`
);