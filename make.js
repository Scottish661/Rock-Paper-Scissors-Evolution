function make(drink){
    const color = () => Math.floor(Math.random() * 256);
    button.innerHTML +=
    `<button style="background-color
    :rgb(${color()},${color()},${color()})"
    onclick="play('${drink}')">${drink}</button>`;
}
gameDrinks.forEach(make);