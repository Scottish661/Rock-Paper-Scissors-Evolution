function ChangeColor() {
  document.body.style.backgroundColor = input.value;
  localStorage.setItem("backgroundColor", input.value);
}
input.value = localStorage.getItem("backgroundColor") || "#ffffff";
document.body.style.backgroundColor = input.value;