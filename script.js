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
  // 1. Grab user scores
  let userScores = [];
  for (let i = 0; i < 10; i++) {
    let sliderValue = document.getElementById("slider-" + i).value;
    userScores.push(Number(sliderValue));
  }

  // 2. Calculate all distances
  let lowestDistance = Infinity;
  let bestMatches = []; // Array to hold ties

  for (let i = 0; i < avengers.length; i++) {
    let currentDistance = calculateDistance(userScores, avengers[i].traits);
    
    // If we found a strictly smaller distance, reset the array
    if (currentDistance < lowestDistance - 0.001) {
      lowestDistance = currentDistance;
      bestMatches = [avengers[i].name];
    } 
    // If it's a tie (within 0.001 difference), add to the array
    else if (Math.abs(currentDistance - lowestDistance) <= 0.001) {
      bestMatches.push(avengers[i].name);
    }
  }

  // 3. Prepare the text based on ties
  const userName = nameInput.value;
  let finalNameText = "";
  let finalDialogue = "";

  if (bestMatches.length === 1) {
    // Single winner
    finalNameText = `You are ${bestMatches[0]}!`;
    finalDialogue = `"${dialogues[bestMatches[0]]}"`;
  } else {
    // Tie (e.g., "You are Iron Man or Spider-Man!")
    const joinedNames = bestMatches.join(" or ");
    finalNameText = `You are ${joinedNames}!`;
    finalDialogue = `"Looks like you share traits with multiple heroes."`;
  }

  // 4. Update the HTML elements
  congratsText.innerText = `Congratulations ${userName}!`;
  avengerNameText.innerText = finalNameText;
  avengerDialogueText.innerText = finalDialogue;

  // 5. Switch screens
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
});

// 6. Restart Button Logic
restartBtn.addEventListener("click", function() {
  // Show name screen, hide result screen
  resultScreen.classList.add("hidden");
  nameScreen.classList.remove("hidden");
  
  // Clear name input
  nameInput.value = "";
  
  // Optional: Reset sliders to 5
  for (let i = 0; i < 10; i++) {
    document.getElementById("slider-" + i).value = 5;
    document.getElementById("val-" + i).innerText = 5;
  }
});