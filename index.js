
const button = document.getElementById("roll");
const dice = document.getElementById("dice");
const rollHistory = document.getElementById("roll-history");
const resetBtn = document.getElementById("reset"); // reset button

let history = [];
let tries = 0;
const maxTries = 5;

function rollDice() {
  if (tries < maxTries) {
    const rollResult = Math.floor(Math.random() * 6) + 1;
    const diceFace = getDiceFace(rollResult);
    dice.innerHTML = diceFace;
    history.push(rollResult);
    tries++;
    updateHistory();

    if (tries === maxTries) {
      button.disabled = true;
      dice.innerHTML = "Game Over";
    }
  }
}

function updateHistory() {
  rollHistory.innerHTML = "";
  for (let i = 0; i < history.length; i++) {
    const listItem = document.createElement("li");
    listItem.innerHTML = `Roll ${i + 1}: <span>${getDiceFace(history[i])}</span>`;
    rollHistory.appendChild(listItem);
  }
}

function getDiceFace(rollResult) {
  switch (rollResult) {
    case 1: return "&#9856";
    case 2: return "&#9857";
    case 3: return "&#9858";
    case 4: return "&#9859";
    case 5: return "&#9860";
    case 6: return "&#9861";
    default: return "";
  }
}

button.addEventListener("click", function () {
  dice.classList.add("roll-animation");
  rollDice();
  setTimeout(() => {
    dice.classList.remove("roll-animation");
  }, 1000);
});

resetBtn.addEventListener("click", function () {
  history = [];
  tries = 0;
  button.disabled = false;
  rollHistory.innerHTML = "";
  dice.innerHTML = "";
});




