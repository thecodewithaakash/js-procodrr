```js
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


```

```html

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Counter</title>
    <script src="script.js" defer></script>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div class="container">
      <p class="counter-status">0</p>
      <div class="counterBtn">
        <button id="decrement">-</button>
        <button id="increment">+</button>
      </div>

      <div class="">
        increase/Decrease by:
        <input type="number" value="1" name="" id="increaseDecreaseBy" />
      </div>
      <button id="reset">Reset</button>

      <p>Keyboard shortcuts: + to increment, - to decrement, Page Up/Down to change step value</p>
    </div>
  </body>
</html>


```

```css
.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 60vh;
  padding: 30px;
}


button {
  padding: 10px 18px;
  background: #0d6efd;
  color: white;
  border: none;
  margin:12px 0;
}

```