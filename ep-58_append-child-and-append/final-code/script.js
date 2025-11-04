const h1 = document.querySelector("h1");
const container = document.querySelector(".container");
const card = document.querySelector(".card");

console.log(container);

// container.appendChild(h1) // just like a cut in elements(right click) in browser
// container.appendChild(h1.cloneNode(true)) // just like copy in  elements(right)

// h1.cloneNode() // give empty h1 -> <h1></h1>
// h1.cloneNode(true) // <h1>appendChild & append</h1>

// container.appendChild(h1.cloneNode(true))

// container.appendChild(card) // at end it will added

// container.appendChild(card.cloneNode(true))

// const newCard = card.cloneNode();
// newCard.innerText = "2";
// console.log(newCard);

// container.appendChild(newCard);

// for (let i = 2; i <=100; i++) {
//     const newCard = card.cloneNode() // now till this is stored in our memory not DOM.
//     newCard.innerText = i
//     container.appendChild(newCard)
//     // container.append(newCard)
// }

// HierarchyRequestError
// Uncaught HierarchyRequestError: Failed to execute 'appendChild'
//  on 'Node': The new child element contains the parent.

// container.appendChild(document.body)

// append

// const newCard = card.cloneNode();
// newCard.innerText = "2";
// console.log(newCard);
// container.append(newCard);

// Uncaught TypeError: Failed to execute 'appendChild' 
// on 'Node': parameter 1 is not of type 'Node'.
// - appendChild only accept Node(elements,textNode,comments but not string)

// container.appendChild("hello")

// but with append() it is possible

// container.append("hello")


const newTextNode = document.createTextNode("Hello World");
// console.log(newTextNode);
// container.appendChild(newTextNode)

// container.append("hello",h1,"world")

// container.appendChild("string",h1) // error because appending string

// this below code will appended only first newTextNode because appendChild accpets only once at a time.
// container.appendChild(newTextNode,h1) 

/* 
### Notes:
- append means add (something) to the end of a written document.
- appenChild return value is given tag/elements but append() return value is undefined.
- appendChild only accept Node(elements,textNode,comments but not string) but append() accepts Node as well as string also.
- append() accepts multiple arguments --> container.append("hello",h1,"world") & appendChild() accepts only one arguments.
- appending element should not be parent.

### append() vs appendChild()
- Element.append() allows you to also append strings, whereas Node.appendChild() only accepts Node objects.
- Element.append() has no return value, whereas Node.appendChild() returns the appended Node object.
- Element.append() can append several nodes and strings, whereas Node.appendChild() can only append one node.

### Questions:
- async vs defer in script ? 
- HierarchyRequestError ?
- call by value vs call by reference ? 

### references:
- https://developer.mozilla.org/en-US/docs/Web/API/Element/append

1.What is the primary difference between the append and appendChild methods in JavaScript?
ans: The append method can accept multiple arguments, including text strings and DOM elements, while the appendChild method can only one Node.

2.When you want to append elements as the next sibling of the last child of a parent element in the DOM, which method or approach would you use?
ans: parentElement.appendChild(newElement)

parentElement.lastElementChild.insertAdjacentElement('beforeend', newElement)

3.
<div id="parent">

    <p>This is a paragraph</p>

    <span>This is a span</span>

</div>

How can you use the appendChild method to add a new <h1> element with text content "Heading" inside the <div> element with the ID "parent" using JavaScript?
ans: const parent = document.getElementById('parent');

const newHeading = document.createElement('h1');

newHeading.textContent = 'Heading';

parent.appendChild(newHeading);


4.
<ul id="myList">

    <li>Item 1</li>

    <li>Item 2</li>

</ul>

How can you use the append method to add a new <li> element with text content "Item 3" after the last <li> element in the <ul> element using JavaScript?

ans: 
const myList = document.getElementById('myList');

const newLi = document.createElement('li');

newLi.textContent = 'Item 3';

myList.append(newLi);


// second way

const myList = document.getElementById('myList');

const newLi = document.createElement('li');

newLi.textContent = 'Item 3';

myList.appendChild(newLi);
*/
