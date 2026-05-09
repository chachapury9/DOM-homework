const btn = document.getElementById("btn");
const input = document.getElementById("input");

setInterval(function () {
  btn.textContent = input.value;
}, 15);
