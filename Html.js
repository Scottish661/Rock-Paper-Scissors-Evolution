show_rules.innerHTML = gameDrinks.map(drink =>
  `${drink} → ${rules[drink].join(", ")}<br>`
).join("");

button.innerHTML = gameDrinks.map(drink => {
  const color = () => Math.floor(Math.random() * 256);

  return `<button style="background-color: rgb(${color()}, ${color()}, ${color()})"
    onclick="play('${drink}')">${drink}</button>`;
}).join("");
