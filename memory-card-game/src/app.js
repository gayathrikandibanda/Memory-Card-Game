const symbols = ['🍎','🍎','🐶','🐶','🎵','🎵','🚗','🚗'];
let shuffled, moves = 0, matches = 0, flippedCards = [];

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function initGame() {
  shuffled = shuffle([...symbols]);
  const board = document.getElementById("game-board");
  board.innerHTML = "";
  moves = 0; matches = 0; flippedCards = [];
  document.getElementById("moves").innerText = moves;
  document.getElementById("matches").innerText = matches;

  shuffled.forEach((symbol, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.dataset.index = index;

    // Card inner for flip animation
    const cardInner = document.createElement("div");
    cardInner.classList.add("card-inner");

    const cardFront = document.createElement("div");
    cardFront.classList.add("card-front");
    cardFront.textContent = symbol;

    const cardBack = document.createElement("div");
    cardBack.classList.add("card-back");
    cardBack.textContent = "❓";

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);

    card.addEventListener("click", handleFlip);
    board.appendChild(card);
  });
}

function handleFlip(e) {
  const card = e.currentTarget;
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;
  if (flippedCards.length === 2) return;

  card.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    document.getElementById("moves").innerText = moves;
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  if (card1.dataset.symbol === card2.dataset.symbol) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    matches++;
    document.getElementById("matches").innerText = matches;
    flippedCards = [];
    if (matches === symbols.length / 2) {
      setTimeout(() => alert(`🎉 You won in ${moves} moves!`), 500);
    }
  } else {
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
    }, 900);
  }
}

function restartGame() {
  initGame();
}

initGame();