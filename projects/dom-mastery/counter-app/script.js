console.log("Welcome to our counter app");

const counterStatus = document.querySelector(".counter-status");
const Increment = document.getElementById("increment");
const Decrement = document.getElementById("decrement");
const reset = document.getElementById("reset");
const increaseDecreaseBy = document.getElementById("increaseDecreaseBy");

let count = 0;
let temp = 0;
Increment.addEventListener("click", (e) => {

  if (temp !== 0) counterStatus.innerHTML = temp * ++count;
  else counterStatus.innerHTML = ++count;
});

Decrement.addEventListener("click", () => {
  if (temp !== 0) counterStatus.innerHTML = temp * --count;
  else counterStatus.innerHTML = --count;
});

reset.addEventListener("click", () => {
  counterStatus.innerText = 0;
});

increaseDecreaseBy.addEventListener("click", (e) => {
  temp = Number(e.target.value);
});

window.addEventListener("keydown", (e) => {

  //  increment
  if (e.key === "+" && temp !== 0) counterStatus.innerHTML = temp * ++count;
  if (e.key === "+" && temp === 0) counterStatus.innerHTML = ++count;

  // decrement
  if (e.key === "-" && temp !== 0) counterStatus.innerHTML = temp * --count;
  if (e.key === "-" && temp === 0) counterStatus.innerHTML = --count;

  // pageUp
  if (e.key === "ArrowUp" && temp !== 0)
    counterStatus.innerHTML = temp * ++count;
  if (e.key === "ArrowUp" && temp === 0) counterStatus.innerHTML = ++count;

  // pageDown
  if (e.key === "ArrowDown" && temp !== 0)
    counterStatus.innerHTML = temp * --count;
  if (e.key === "ArrowDown" && temp === 0) counterStatus.innerHTML = --count;
});
