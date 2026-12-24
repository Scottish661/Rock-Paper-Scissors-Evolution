for (let i = gameDrinks.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));

  [gameDrinks[i], gameDrinks[j]] = [gameDrinks[j], gameDrinks[i]];
}

const wins = (gameDrinks.length - 1) / 2;

const rules = Object.fromEntries(gameDrinks.map((drink, i) => [
  drink,
  Array.from({ length: wins }, (_, j) =>
    gameDrinks[(i + j + 1) % gameDrinks.length]
  )
]));
