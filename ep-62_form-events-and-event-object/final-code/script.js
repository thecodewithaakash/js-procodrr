const usernameInput = document.querySelector('#username')
const paragraph = document.querySelector('p')
const form = document.querySelector('form')


// usernameInput.addEventListener('click', () => {
    //     console.log('input clicked');
    // })
    
// usernameInput.addEventListener('dblclick', () => {
//     console.log('input double clicked');
// })

let inputValue

// this event triggers whenever there is a change in the input field.

// usernameInput.addEventListener('input', (e) => {
//     console.log(e);
//     inputValue = e.target.value
//     paragraph.innerText = e.target.value
//     // console.dir(usernameInput)
// })


// this event triggers when the input field loses focus and its value has changed
// if the value remains the same, the change event will not be triggered.

// usernameInput.addEventListener('change', (e) => {
//     console.log(e);
//     inputValue = e.target.value
//     paragraph.innerText = e.target.value
//     console.log(e.target.value);
// })

// The focus event is fired when an element has received focus.

// usernameInput.addEventListener('focus', (e) => {
//     // console.log(e.type);
//     inputValue = e.target.value
//     paragraph.innerText = e.target.value
//     console.log(e);
    
// })

// The blur event is fired when an element has lost focus.

// usernameInput.addEventListener('blur', (e) => {
//     // console.log(e.type);
//     inputValue = e.target.value
//     paragraph.innerText = e.target.value
//     console.log(e);
    
// })

// pointerEvent
form.addEventListener('submit', (e) => {

   // e.target === form/element checks if the event originated from the element itself


    // console.log(e);
    e.preventDefault() // it prevents the default behaviour of form submission which reloads the page.


    // In JavaScript, the FormData object allows you to construct a set of key/value pairs representing form data to be sent to a server, often using the Fetch API or
    //  XMLHttpRequest. You can create an empty object with new FormData() or pass an HTML form element directly to the constructor to populate it automatically.
    //  Key-value pairs are added using the append() method, which can also handle file uploads. 

    // const myFormData = new FormData(form) // FormData is constructor 
    // console.log(myFormData);

    const myFormData = new FormData(e.target)
    // console.log(myFormData.values());
    console.log(myFormData.entries()); // returning iterator {}
    

    for (const p of myFormData.entries()) {
        console.log(p);
    }
})
 
// form.addEventListener('click', (e) => {
//     e.preventDefault()
//     // console.log(e.target); // clicked element 
//     // console.log(e.currentTarget); // only for form/parent element
    

//     // console.log('From Clicked');
// })

// form.addEventListener('submit', (e) => {
//     e.preventDefault()
//     console.log('From Submitted');
// })



// Object.entries returns an array of a given object's own enumerable string-keyed property [key, value] pairs.

// const obj = {name: 'Aakash', age: 22, profession: 'developer'}
// for (const o of Object.entries(obj)) {
//     console.log(o);
// }

// - The "@" symbol is encoded in a URL as %40


/* 

### Notes:
- preserve log in browser console to see the logs after page reload.

### Questions:
- how addEventListener works ? 
- what is event object ?
- how we receive event object in event listener callback function ?
- implement addEventListener from scratch ? 
- console.log(e.targtet) vs console.dir(usernameInput) ? 
- Execution context of event listener callback function ?
- execution context of addEventListener function ?
- execution context of browser's event loop ?
- execution context in javascript ?
- how to know which console.log executes first  ?
- what is event propagation ?
- event capturing vs event bubbling ?
- is javascript has more specivity over html attributes ?
- what is use of focus and blur,change events  in real world applications ?
- Explore new FormData(form) in Js ? 

*/


/* 
1.What is the primary purpose of form events in JavaScript?
ans: To perform actions on form submission or reset
- To validate form data

2.What is the event object in JavaScript?
ans: An object that represents the event that occurred

3.What is the change event in JavaScript?
ans: Triggered when the value of a form element changes

4.What is the focus event in JavaScript?
ans:  Triggered when a form element gains focus

5.What is the input event in JavaScript?
ans: Triggered immediately whenever the value of a form element changes (as the user types or edits).

6.What is the difference between an event listener and an event handler in JavaScript?
ans: An event listener is a function that is called when an event occurs, while an event handler is a function that is called when an event is triggered.
*/