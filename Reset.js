function resetGame() {
  score.Wins = score.Losses = score.Ties = 0;
  localStorage.setItem("score", JSON.stringify(score));
  alert("Score reset!");
}