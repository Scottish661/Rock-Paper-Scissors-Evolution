const $ = id => document.getElementById(id);
const button = $("button"), h = $("h");
const show_rules = $("show_rules");
const input = $("input");
const drinks = [
  'Iron Brew','Blue Pop','Lemon Up','Classic Cola','Lemonade',
  'Tea','Orange Fizz','Lime Fizz','Water','Coffee','Milk',
  'Juice','Zero Cola','Doc Fizz','Ginger Ale','Tonic',
  'Energy Drink','Half & Half','Cherry Grenadine'
];
const gameDrinks = window.matchMedia("(max-width: 600px)").matches
  ? drinks.slice(0, 7) : drinks;
const score = JSON.parse(localStorage.getItem("score")) ||
  { Wins: 0, Losses: 0, Ties: 0 };