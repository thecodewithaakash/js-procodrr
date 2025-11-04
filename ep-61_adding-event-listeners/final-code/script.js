const h1 = document.querySelector("h1");
const card = document.querySelector(".card");
const container = document.querySelector(".container");

function sayHi() {
  console.log("Hiiiii");
}

function secondSayHi() {
  console.log("Second Hi");
}

// h1.onclick = sayHi
// h1.onclick = secondSayHi

// h1.addEventListener('click', sayHi)
// h1.addEventListener("click", secondSayHi);

let count = 1;

card.addEventListener('click', () => {
    // const newCard = document.createElement('div')
    // newCard.classList.add('card')

    // debugger;
    const newCard = card.cloneNode()
    newCard.classList.remove('add-card')

    console.log(newCard)
    // debugger;
    newCard.innerText = count++;
    container.append(newCard)
})

// custom addEventListener
// card.onclick = function () {
//      const newCard = document.createElement('div')
//     newCard.classList.add('card')

//     // const newCard = card.cloneNode()
//     // newCard.classList.remove('add-card')

//     console.log(newCard)
//     newCard.innerText = count++
//     container.append(newCard)
// };




/*
### Notes:
- h1.onclick = sayHi & h1.onclick = secondSayHi
  - here the second assignment overwrite the first one.
  - so only secondSayHi function will be called when we click on h1 element.

- h1.addEventListener('click', sayHi) & h1.addEventListener('click', secondSayHi)
  - here both the event listeners are added to the h1 element.
  - so both the functions will be called when we click on h1 element.

### Questions:
- onClick vs addEventListener('click', ...) ? as a first principles.
- implement your own addEventListener from scratch ?
- sometimes i feel javavscript is unpredictable language ? i saw somtimes it returns undefined or null ? why ? how to know when it will return undefined or null ?


*/


/* 

1.What is the primary role of event listeners in JavaScript?
ans: Capturing and responding to user interactions and browser actions

2.Which method is commonly used to add event listeners to HTML elements in JavaScript ?
ans:addEventListener

3.What is the difference between addEventListener and attachEvent methods in JavaScript?
ans: ddEventListener is used for modern browsers, while attachEvent is used for older browsers

4.What is the importance of specifying the event type before adding an event listener?
ans:To ensure the correct type of event listener to be added correctly

*/