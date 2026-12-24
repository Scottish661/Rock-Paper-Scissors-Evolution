function play(move) {
  const cm = gameDrinks[Math.floor(Math.random() * gameDrinks.length)];

  const result = move === cm ? "Tie" :
    rules[move].includes(cm) ? "You Win" : "You Lose";

  score[result === "Tie" ? "Ties" : result === "You Win" ? "Wins" : "Losses"]++;

  localStorage.setItem("score", JSON.stringify(score));

  h.textContent = `You chose ${move}, computer chose ${cm}, ${result}
Wins: ${score.Wins} | Losses: ${score.Losses} | Ties: ${score.Ties}`;
}
