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

// 3. Proceed Button
proceedBtn.addEventListener("click", function() {
  const userName = nameInput.value;
  
  if (userName === "") {
    alert("Please enter your name!");
    return;
  }

  // Hide first screen, show second
  nameScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  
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

  let bestMatch = "";
  let lowestDistance = Infinity;

  for (let i = 0; i < avengers.length; i++) {
    let currentDistance = calculateDistance(userScores, avengers[i].traits);
    if (currentDistance < lowestDistance) {
      lowestDistance = currentDistance;
      bestMatch = avengers[i].name;
    }
  }

  alert("The math worked! Your closest match is: " + bestMatch);
});