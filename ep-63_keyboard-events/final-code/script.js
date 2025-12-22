const h1 = document.querySelector('h1')
const input = document.querySelector('input')

// keypress 

// input element is focusable by default/Nature...

// input.addEventListener('keypress', (e) => {
//     console.log('Code: ',e.code);
//     console.log('Value: ', e.key);
// })


// h1 is not focusable by default/Nature...
// so we have to make it focusable by adding tabindex in particular element in html...like this: <h1 tabindex="0">KeyBoard Events</h1>

// h1.addEventListener('keypress', (e) => {
//     console.log('Code: ',e.code);
//     console.log('Value: ', e.key);
// })


//  keypress event means when we press the key...
//  but keypress event is deprecated now, so it's better to use keydown event instead of keypress event...

// window.addEventListener('keypress', (e) => {
//     console.log(e);
    
//     console.log('Code: ',e.code); // keyX,code will not change even if write capital X or small x,it will be uppercase always for alphabet keys
//     console.log('Value: ', e.key); // value, print actual even in lowerCase or upperCase...
// })


// keyup event means when we release the key after pressing it...
// it also works for both focusable and non-focusable elements...

// window.addEventListener('keyup', (e) => {
//     console.log('Code: ',e.code);
//     console.log('Value: ', e.key);
// })

// keydown event means when we press the key down...
// it also works for both focusable and non-focusable elements...
// keypress only take printable characters but keydown and keyup take both printable and non-printable characters...

h1.addEventListener('keydown', (e) => {
    console.log('Code: ',e.code);
    console.log('Value: ', e.key);
})

/*

### Notes:
- Types of keyboard events: keypress, keyup, keydown
- keypress is deprecated
- if element is focused, keyboard events are triggered on that element. 

- shift + tab to focus previous element in the browser
- tab to focus next element in the browser

### Questions:
- difference between keypress, keyup and keydown events?
- https://developer.mozilla.org/en-US/docs/Web/API/Element/keypress_event

*/


/*

1.What is the primary focus when discussing keyboard events in JavaScript?
ans: Handling keyboard input and events in JavaScript

2.When exploring keyboard events, what specific aspect is highlighted?
ans: How all the keys behave inside input fields

3.What is the main purpose of using key codes (or event.key) in keyboard events?
ans: To know which key was pressed during the event
*/




// var a = 10;
// let b = 20;
// const c = 30;

// var is a function scoped variable
// let and const are block scoped variable
// so when we console.log(window.a) it will give us 10
// but when we console.log(window.b) or console.log(window.c) it will give us undefined
// because let and const are not added to window object due to block scoping