const green = document.querySelector('.green')
const pink = document.querySelector('.pink')
const blue = document.querySelector('.blue')

// Bubbling in js

// green.addEventListener('click',(e)=>{
//     console.log("3.green Event Listener...");
// })

// pink.addEventListener('click',(e) =>{
//     console.log("2.Pink Event Listener...");
// })

// blue.addEventListener('click',(e)=>{
//      console.log("1.Blue Event Listener...");
// })

// document.body.addEventListener('click',(e)=>{
//     console.log("4.Body Event Listener...");
// })

// document.addEventListener('click',(e)=>{
//     console.log("5.Document Event Listener...");
// })

// window.addEventListener('click',(e)=>{
//     console.log("6.Window Event Listener...");
// })

// above obsersations called bubbling phase
    // - when we click on green div then it will console ->     console.log("green Event Listener...") only
    // - when we click on pink div then it will console ->     console.log("Pink Event Listener...") and then  console.log("green Event Listener...")
    // - when we click on blue div then it will console ->     console.log("Blue Event Listener...") and then  console.log("Pink Event Listener...") and then  console.log("green Event Listener...")
    // - this is called event bubbling phase


// - in bubbiling phase the event first triggers on the innermost element and then on the outer elements

// now we will see capturing 

// by default the capture is false,so it means the event will go through bubbling phase, it will print from innermost to outermost element
// but if we set capture to true then the event will go through capturing phase, it will print from outermost to innermost element


// green.addEventListener('click', (e) => {
//     console.log('1. green Event Listener');
// }, {capture: true})


// pink.addEventListener('click',(e)=>{
//     console.log('2. pink Event Listener');
// },true) // {capture:true} or true both are same

// blue.addEventListener('click',(e)=>{
//     console.log('3. Blue Event Listener');
// },{capture:true})


// document.body.addEventListener('click',(e)=>{
//     console.log("4.Body Event Listener...");
// },true)

// document.addEventListener('click',(e)=>{
//     console.log("5.Document Event Listener...");
// },true)

// window.addEventListener('click',(e)=>{
//     // e.stopPropagation(); // it will stop all the further propagation of event -> from parent to child because to window is the outermost element
//     console.log("6.Window Event Listener...");
// },true)

// pink.addEventListener('click',(e)=>{
//     console.log('2. pink Event Listener'); // this is print at last because its capturing is false
// }) 


// above obeservations called capturing phase
    // - when we click on green div then it will console ->     console.log("green Event Listener...") only
    // - when we click on pink div then it will console ->     console.log("green Event Listener...") and then  console.log("pink Event Listener...")
    // - when we click on blue div then it will console ->     console.log("green Event Listener...") and then  console.log("blue Event Listener...") and then  console.log("pink Event Listener...")
    // - this is called event capturing phase

// - in the above capturing phase the event first triggers on the outermost element and then on the inner elements
    // - first parentElement event triggers  then its child element event triggers and so on..


// stop event propagation
// green.addEventListener('click', (e) => {
//     console.log('3. Green Event Listener');
//     e.stopPropagation();
// })


// pink.addEventListener('click',(e) =>{
//     console.log("2.Pink Event Listener...");
//     e.stopPropagation(); // it will stop the further propagation of event i mean it will stop the event to go to its parent elements
// })

// blue.addEventListener('click',(e)=>{
//      console.log("1.Blue Event Listener...");
// })

// document.body.addEventListener('click',(e)=>{
//     console.log("4.Body Event Listener...");
// })

// document.addEventListener('click',(e)=>{
//     console.log("5.Document Event Listener...");
// })

// window.addEventListener('click',(e)=>{
//     console.log("6.Window Event Listener...");
// })


// below is the final code

// window.addEventListener('click', (e) => {
//     console.log('6. Window Event Listener');
// }, {capture: false})

// document.addEventListener('click', (e) => {
//     console.log('5. Document Event Listener');
// }, {capture: false})

// document.body.addEventListener('click', (e) => {
//     console.log('4. Body Event Listener');
// }, {capture: false})

// green.addEventListener('click', (e) => {
//     console.log('3. Green Event Listener');
// }, {capture: false})

// pink.addEventListener('click', (e) => {
//     console.log('2. Pink Event Listener');
// }, {capture: false})

// blue.addEventListener('click', (e) => {
//     console.log('1. Blue Event Listener');
// }, {}) // by default capture is false

// blue.addEventListener('click', (e) => {
//     console.log('1. Blue Event Listener');
// }, {once: true}) // it will fire the event only once, after that it will be removed automatically

// blue.addEventListener('click', (e) => {
//     console.log('1. Blue Event Listener');
// }, {capture:true,once: true})  // both capturing and once options together but it will work only when parent elements also have capture true


/* 

### Notes:
- bubbling means event goes from innermost to outermost element
- capturing means event goes from outermost to innermost element


*/


/* 

1.What is the difference between event bubbling and event capturing in JavaScript?
ans: Event bubbling is when the event goes from the child element up to its parents. Event capturing is when the event goes from the parent element down to the child.

2.What is the purpose of the stopPropagation() method in JavaScript?
ans: To prevent both event bubbling and event capturing

3.What is the difference between addEventListener() and attachEvent() in JavaScript?
ans: addEventListener() is used for both event bubbling and event capturing, attachEvent() is an old IE-only method that only supported bubbling.

4.What is the purpose of the capture option in addEventListener() in JavaScript?
ans: To specify whether the event listener should be triggered on the capturing phase or the bubbling phase
*/