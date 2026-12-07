// 1. Data
const avengers = [
  { name: "Iron Man", traits: [10, 8, 9, 9, 4, 2, 8, 10, 9, 10] },
  { name: "Captain America", traits: [6, 10, 5, 10, 4, 10, 1, 6, 5, 2] },
  { name: "Thor", traits: [5, 10, 8, 8, 6, 2, 3, 9, 7, 7] },
  { name: "Hulk", traits: [9, 7, 3, 2, 10, 4, 2, 7, 2, 6] },
  { name: "Black Widow", traits: [6, 9, 6, 7, 4, 9, 3, 8, 7, 3] },
  { name: "Hawkeye", traits: [5, 8, 6, 5, 3, 9, 2, 8, 10, 3] },
  { name: "Spider-Man", traits: [9, 8, 10, 6, 4, 6, 2, 9, 9, 4] },
  { name: "Captain Marvel", traits: [7, 10, 5, 9, 4, 8, 4, 9, 5, 7] },
  { name: "Ant-Man", traits: [7, 7, 10, 4, 1, 5, 4, 10, 8, 4] },
  { name: "Scarlet Witch", traits: [7, 8, 4, 5, 7, 4, 4, 7, 8, 5] }
];

const dialogues = {
  "Iron Man": "I am Iron Man.",
  "Captain America": "I can do this all day.",
  "Thor": "That's what heroes do.",
  "Hulk": "Hulk smash!",
  "Black Widow": "I'm always in control.",
  "Hawkeye": "I never miss.",
  "Spider-Man": "With great power comes great responsibility.",
  "Captain Marvel": "Higher, further, faster, baby.",
  "Ant-Man": "It's not about how big you are, it's about how big you fight.",
  "Scarlet Witch": "I can't control their fear, only my own."
};

const traitNames = [
  "Intelligence", "Courage", "Humor", "Leadership", "Anger", 
  "Discipline", "Selfishness", "Swag", "Creativity", "Ego"
];

const traitDescriptions = [
  "How quickly do you solve problems and grasp new ideas?",
  "How willing are you to face danger or take a stand, even when scared?",
  "How often do you crack jokes, even in serious moments?",
  "How naturally do you take charge and guide a group?",
  "How easily do you lose your temper when things go wrong?",
  "How well do you stick to plans, rules, and routines?",
  "How often do you put your own needs above others'?",
  "How much confidence and style do you carry yourself with?",
  "How often do you think of original, outside-the-box ideas?",
  "How highly do you think of yourself compared to others?"
];

// 2. Elements
const nameScreen = document.getElementById("name-screen");
const quizScreen = document.getElementById("quiz-screen");
const proceedBtn = document.getElementById("proceed-btn");
const nameInput = document.getElementById("name-input");
const greetingText = document.getElementById("greeting-text");
const resultScreen = document.getElementById("result-screen");
const congratsText = document.getElementById("congrats-text");
const avengerNameText = document.getElementById("avenger-name");
const avengerDialogueText = document.getElementById("avenger-dialogue");
const restartBtn = document.getElementById("restart-btn");

// Variables to hold chart instances so we can destroy them before redrawing
let barChartInstance = null;
let donutChartInstance = null;

// 3. Proceed Button
proceedBtn.addEventListener("click", function() {
  playTapSound();
  const userName = nameInput.value;
  
  if (userName.trim() === "") {
    alert("Please enter your name!");
    return;
  }

  nameScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  window.scrollTo(0,0);
  
  greetingText.innerText = `Alright ${userName}, rate yourself on these 10 traits:`;
});

// 4. Generate Sliders
const slidersContainer = document.getElementById("sliders-container");

for (let i = 0; i < traitNames.length; i++) {
    const sliderHTML = `
    <div class="slider-group">
      <div class="label-container">
        <label>${traitNames[i]}</label>
        <span class="description">${traitDescriptions[i]}</span>
      </div>
      <div class="slider-row">
        <input type="range" min="1" max="10" value="5" id="slider-${i}" oninput="document.getElementById('val-${i}').innerText = this.value">
        <span id="val-${i}">5</span>
      </div>
    </div>
  `;
  slidersContainer.innerHTML += sliderHTML; 
}

// 5. Math
function calculateDistance(userScores, avengerScores) {
  let sumOfSquares = 0;
  for (let i = 0; i < 10; i++) {
    let difference = userScores[i] - avengerScores[i];
    sumOfSquares += (difference * difference);
  }
  return Math.sqrt(sumOfSquares);
}

// 6. Submit
const submitBtn = document.getElementById("submit-btn");

submitBtn.addEventListener("click", function() {
  let userScores = [];
  for (let i = 0; i < 10; i++) {
    let sliderValue = document.getElementById("slider-" + i).value;
    userScores.push(Number(sliderValue));
  }

  // Calculate all distances and store them in an array
  let allResults = [];
  for (let i = 0; i < avengers.length; i++) {
    let currentDistance = calculateDistance(userScores, avengers[i].traits);
    allResults.push({
      name: avengers[i].name,
      distance: currentDistance,
      traits: avengers[i].traits
    });
  }

  // Sort the array from smallest distance to largest
  allResults.sort((a, b) => a.distance - b.distance);

  // The winner is the first one
  let bestMatch = allResults[0];
  
  // Calculate percentage
  let matchPercentage = Math.max(0, Math.round(100 - (bestMatch.distance * 3.5)));

  // Update HTML texts
  const userName = nameInput.value;
  congratsText.innerText = `Congratulations ${userName}!`;
  avengerNameText.innerText = `You are ${bestMatch.name}!`;
  avengerDialogueText.innerText = `"${dialogues[bestMatch.name]}"`;
   
  // Voice: Speak the dialogue
  window.speechSynthesis.cancel(); // Pehle wali awaaz band karo
  setTimeout(() => {
    const speech = new SpeechSynthesisUtterance(dialogues[bestMatch.name]);
    speech.rate = 1.0;  
    speech.pitch = 1.0; 
    window.speechSynthesis.speak(speech);
  }, 800); // 800ms delay taaki pehle screen dikhe

  document.getElementById("percent-text").innerText = `You are a ${matchPercentage}% match!`;

  // Switch screens
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  window.scrollTo(0,0);

  // Draw Charts
  drawBarChart(userScores, bestMatch);
  drawDonutChart(allResults);
  
  // Trigger Confetti!
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#00ffcc', '#8a2be2', '#ffffff'] // Cyan, Purple, White
  });
});

// 7. Chart.js Functions
function drawBarChart(userScores, bestMatch) {
  const ctx = document.getElementById('barChart').getContext('2d');
  
  // If a chart already exists, destroy it before drawing a new one
  if (barChartInstance) { barChartInstance.destroy(); }

  barChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: traitNames,
      datasets: [
        {
          label: 'You',
          data: userScores,
          backgroundColor: '#8a2be2', // Purple
          borderRadius: 4
        },
        {
          label: bestMatch.name,
          data: bestMatch.traits,
          backgroundColor: '#00ffcc', // Cyan
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true, max: 10, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#aaa' } },
        x: { grid: { display: false }, ticks: { color: '#aaa', font: {size: 10} } }
      },
      plugins: {
        legend: { labels: { color: '#fff' } }
      }
    }
  });
}

function drawDonutChart(allResults) {
  const ctx = document.getElementById('donutChart').getContext('2d');
  
  if (donutChartInstance) { donutChartInstance.destroy(); }

  // Get top 3 matches for the donut chart
  const top3 = allResults.slice(0, 3);
  
  // Calculate the percentage for each of the top 3 so the biggest slice is the winner
  const top3Percentages = top3.map(match => Math.round(100 - (match.distance * 3.5)));

  donutChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: top3.map(match => match.name),
      datasets: [{
        data: top3Percentages, // Using percentages now!
        backgroundColor: ['#00ffcc', '#8a2be2', '#aaaaaa'], // Cyan, Purple, Grey
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      cutout: '70%', // Makes it a donut instead of a pie
      plugins: {
        legend: { position: 'bottom', labels: { color: '#fff' } }
      }
    }
  });
}
   

// 8. Restart Button Logic
restartBtn.addEventListener("click", function() {
  window.speechSynthesis.cancel();
  playTapSound();
  
  resultScreen.classList.add("hidden");
  nameScreen.classList.remove("hidden");
  window.scrollTo(0,0);
  
  nameInput.value = "";
  
  for (let i = 0; i < 10; i++) {
    document.getElementById("slider-" + i).value = 5;
    document.getElementById("val-" + i).innerText = 5;
  }
});

// Tap Sound function (Instant & Soft)
function playTapSound() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  
  
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(300, audioCtx.currentTime); 
  oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.05); 
  
  gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
  
  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  oscillator.start(audioCtx.currentTime); // Start immediately
  oscillator.stop(audioCtx.currentTime + 0.05);
}