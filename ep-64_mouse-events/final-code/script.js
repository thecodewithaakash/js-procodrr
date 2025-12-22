const h1 = document.querySelector('h1')
const addCardButton = document.querySelector('.card')
const container = document.querySelector('.container')

let count = 0

// addCardButton.addEventListener('click', () => {
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// addCardButton.addEventListener('dblclick', () => {
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })


// 'mousedown' event triggered when mouse button is pressed down(clicked) on the element

// addCardButton.addEventListener('mousedown', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'mouseup' event triggered when mouse button is released on the element

// addCardButton.addEventListener('mouseup', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'mouseenter' event triggered when mouse pointer enters in the element i mean hovering over the element)

// addCardButton.addEventListener('mouseenter', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })


// h1.addEventListener('mouseenter', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'mouseleave' event triggered when mouse pointer leaves the element(i.e. stop hovering over the element)

// addCardButton.addEventListener('mouseleave', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'mousemove' event triggered when mouse pointer is moved over the element

// addCardButton.addEventListener('mousemove', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'mouseout' event triggered when mouse pointer moves out of the element

// addCardButton.addEventListener('mouseout', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'mouseover' event triggered when mouse pointer is moved onto the element or onto one of its children, similar to mouseenter
// mouseenter does not count when hovering over child elements, whereas mouseover does.

// addCardButton.addEventListener('mouseover', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'wheel' event triggered when mouse wheel is rotated(scrolled) over the element
// document.addEventListener('wheel', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'scroll' event triggered when the element is scrolled etc... scrolling the page

// document.addEventListener('scroll', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'touchstart' event triggered when touch is initiated on the element 
// this is work for touch screen devices like mobile, tablets etc. only
// same as mousedown for mouse events

// addCardButton.addEventListener('touchstart', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'touchend' event triggered when touch is released from the element
// same as mouseup for mouse events
// works only for touch screen devices like mobile, tablets etc.

// addCardButton.addEventListener('touchend', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'drag' event triggered when an element or text selection is being dragged

// h1.addEventListener('drag', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'touchmove' event triggered when touch is moved over the element
// same as drag for mouse events
// works only for touch screen devices like mobile, tablets etc.

// addCardButton.addEventListener('touchmove', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })


// mouse events only work with mouse devices
// touch events only work with touch screen devices like mobile, tablets etc.
// pointer events work with both mouse and touch screen devices

// 'pointermove' event triggered when pointer is moved over the element 
// works for both mouse and touch events
// similar to mousemove and touchmove

// addCardButton.addEventListener('pointermove', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'pointerenter' event triggered when pointer enters in the element
// works for both mouse and touch events
// similar to mouseenter and touchstart
// in desktop, it works on mouse hover
// but in mobile, it works on touch start

// addCardButton.addEventListener('pointerenter', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

// 'pointerleave' event triggered when pointer leaves the element
// works for both mouse and touch events
// similar to mouseleave and touchend
// in desktop, it works when mouse stops hovering over the element
// but in mobile, it works on touch end

// addCardButton.addEventListener('pointerleave', (e) => {
//     console.log(e);
//     const newCard = document.createElement('div')
//     newCard.classList.add('card')
//     newCard.innerText = count++
//     container.append(newCard)
// })

addCardButton.addEventListener('pointermove', (e) => {
    console.log(e);
    const newCard = document.createElement('div')
    newCard.classList.add('card')
    newCard.innerText = count++
    container.append(newCard)
})


/* 
### Notes:


### Questions:
- mouseleave vs mouseout? -> https://developer.mozilla.org/en-US/docs/Web/API/Element/mouseleave_event
- mouseenter vs mouseover? -> https://developer.mozilla.org/en-US/docs/Web/API/Element/mouseenter_event
- https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events
- list of all the prototype of events in javascript ?



*/


/* 

1.What is the primary purpose of mouse events in JavaScript?
ans: To handle user interactions with the page

2.What is the difference between mouseover and mouseenter events in JavaScript?
ans:
- mouseover is triggered when the mouse enters an element or its child elements.
- mouseenter is triggered only when the mouse enters the element itself (not its children).

3.What is the purpose of the onpointermove event in JavaScript?
ans:To handle all types of pointer movements

4.What is the difference between mouse events and pointer events in JavaScript?
ans:  Mouse events are triggered by mouse movements, while pointer events are triggered by all pointer types (mouse, touch, pen/stylus).
*/