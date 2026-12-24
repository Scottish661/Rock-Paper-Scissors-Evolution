show_rules.innerHTML = gameDrinks
  .map((drink) => `${drink} → ${rules[drink].join(", ")}<br>`)
  .join("");

button.innerHTML = gameDrinks
  .map((drink) => {
    const color = () => Math.floor(Math.random() * 256);
    const rgb = `rgb(${color()}, ${color()}, ${color()})`;

    return `
      <button style="background-color: ${rgb}" onclick="play('${drink}')">
        ${drink}
      </button>
    `;
  })
  .join("");
