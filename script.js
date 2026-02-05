// =========================
// TIMER LOGIC
// =========================
let minutes = 0;
let seconds = 0;
let timer = null;

const timeDisplay = document.getElementById("time");

document.getElementById("start").onclick = () => {
  if (timer !== null) return;
  timer = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    timeDisplay.textContent =
      `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
  }, 1000);
};

document.getElementById("pause").onclick = () => {
  clearInterval(timer);
  timer = null;
};

document.getElementById("reset").onclick = () => {
  clearInterval(timer);
  timer = null;
  minutes = 0;
  seconds = 0;
  timeDisplay.textContent = "00:00";
};

// =========================
// SCORE LOGIC
// =========================
let scoreA = 0;
let scoreB = 0;

const scoreADisplay = document.getElementById("scoreA");
const scoreBDisplay = document.getElementById("scoreB");
const result = document.getElementById("result");

// =========================
// DICE GAME LOGIC
// =========================
const diceA = document.getElementById("diceA");
const diceB = document.getElementById("diceB");
const rollBtn = document.getElementById("rollDice");

function resetHighlights() {
  document.querySelectorAll(".team").forEach(team => {
    team.style.backgroundColor = "var(--card-bg)";
  });
  diceA.style.backgroundColor = "transparent";
  diceB.style.backgroundColor = "transparent";
  result.style.color = "var(--success)";
}

rollBtn.onclick = () => {
  const rollA = Math.floor(Math.random() * 6) + 1;
  const rollB = Math.floor(Math.random() * 6) + 1;

  diceA.textContent = rollA;
  diceB.textContent = rollB;

  resetHighlights();

  if (rollA > rollB) {
    scoreA++;
    scoreADisplay.textContent = scoreA;
    result.textContent = "Team A wins the round 🎯";
    document.getElementById("teamA").style.backgroundColor = "var(--success)";
    diceA.style.backgroundColor = "var(--success)";
  } else if (rollB > rollA) {
    scoreB++;
    scoreBDisplay.textContent = scoreB;
    result.textContent = "Team B wins the round 🎯";
    document.getElementById("teamB").style.backgroundColor = "var(--success)";
    diceB.style.backgroundColor = "var(--success)";
  } else {
    result.textContent = "Round Draw 🤝";
    diceA.style.backgroundColor = "var(--accent-primary)";
    diceB.style.backgroundColor = "var(--accent-primary)";
  }
};

// =========================
// END MATCH LOGIC
// =========================
document.getElementById("endMatch").onclick = () => {
  clearInterval(timer);
  timer = null;

  resetHighlights();

  if (scoreA > scoreB) {
    result.textContent = "🏆 Team A Wins!";
    document.getElementById("teamA").style.backgroundColor = "var(--success)";
  } else if (scoreB > scoreA) {
    result.textContent = "🏆 Team B Wins!";
    document.getElementById("teamB").style.backgroundColor = "var(--success)";
  } else {
    result.textContent = "🤝 Match Draw!";
    document.getElementById("teamA").style.backgroundColor = "var(--accent-primary)";
    document.getElementById("teamB").style.backgroundColor = "var(--accent-primary)";
  }
};

// =========================
// NEW MATCH / RESET LOGIC
// =========================
document.getElementById("newMatch").onclick = () => {
  scoreA = 0;
  scoreB = 0;
  minutes = 0;
  seconds = 0;
  clearInterval(timer);
  timer = null;

  scoreADisplay.textContent = "0";
  scoreBDisplay.textContent = "0";
  timeDisplay.textContent = "00:00";
  diceA.textContent = "🎲";
  diceB.textContent = "🎲";
  result.textContent = "";

  resetHighlights();
};
