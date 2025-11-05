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
    e.preventDefault()
    // const myFormData = new FormData(form)
    const myFormData = new FormData(e.target)
    // console.log(myFormData.values());

    for (const p of myFormData.entries()) {
        console.log(p);
    }
})

// form.addEventListener('click', (e) => {
//     e.preventDefault()
//     console.log(e);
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

*/