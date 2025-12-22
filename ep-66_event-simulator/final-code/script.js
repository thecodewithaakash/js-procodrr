console.log("Event simulation...");
const addCardBtn = document.querySelector('.card')
const container = document.querySelector('.container')
const input = document.querySelector('input')
const form = document.querySelector('form')

let count = 1

addCardBtn.addEventListener('click', () => {
  const newCard = document.createElement('div')
  newCard.classList.add('card')
  newCard.innerText = count++
  container.append(newCard)
})

// it will focus the input after 3 second
// setTimeout(() => {
//     input.focus()
//     console.log('Input Focused');
// },3000)


// setTimeout(() => {
//     input.blur() // remove focus from current focused input or if input focused then if we click outside then it will be "blur"
//     console.log('Input Blurred');
// }, 5000)

// setTimeout(() => {
//     form.submit()
//     console.log('Form Submitted');
// }, 3000)

// form.reset() // clear the form data

// const intervalId = setInterval(() => {
//   if (count > 999) {
//     clearInterval(intervalId)
//   }
//   addCardBtn.click()
// }, 5)


// const id = setInterval(() => {
//   if (count > 999) {
//     clearInterval(id);
//     return;
//   }
//   addCardBtn.click();
// }, 1);


// for (let index = 0; index < 1000; index++) {
//  setTimeout(() => {
//     addCardBtn.click()
//  }, index * 10);
// }



// setTimeout vs setInterval

// setInterval
//  setInterval(() => {
//     addCardBtn.click()
//  }, 5000);

// setimeOut
// setTimeout(() => {
//   addCardBtn.click();
// },1000)



// but this will shows focus on input element
// console.log(input.focus())
// input.focus()

// but if write this inside developer console then it will not focus the input because due to console.log current focus is on window object
// input.focus() // try in developer console


/* 
### Notes:

- setTimeout() runs a function once after a specified delay, while setInterval() runs a function repeatedly at a set interval. 
    setTimeout is used for one-time tasks like a delayed pop-up, and it is stopped with clearTimeout(). 
    setInterval is used for continuous tasks like animations, and it is stopped with clearInterval(). 


- In Chrome DevTools, enable Preserve log by checking the box in the Console panel — this keeps logs even after page reload or navigation.


1.What is Event Simulation in JavaScript?
ans:  Emulating user interactions programmatically

2.What is the purpose of using setInterval in JavaScript?
ans:To add delays between event executions

3.How can clearInterval be used in JavaScript?
ans: To stop the execution of setInterval

4.What is a Focus Event Simulator?
ans:  A method to automatically generate focus events

5.How to Reset the Form using Reset Event Simulator?
ans:  Calling the reset() method on the form element
*/