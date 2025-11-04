const h1 = document.querySelector('h1')
const paragraph = document.querySelector('p')
const allLinks = document.querySelectorAll('a')

// console.log(paragraph.innerHTML);

// paragraph.innerHTML = '<h4>Hiii</h4>'

h1.style.color = 'hotpink'
h1.style.backgroundColor = 'skyblue'

// for (let i = 0; i < allLinks.length; i++) {
//   allLinks[i].style.color = 'teal'
// }


for (const link of allLinks) {
    // link.style.color = 'teal'
    // link.style.textDecorationLine = 'none'
    // link.style.fontWeight = '700'
    // link.style.fontFamily = 'cursive'
    // link.style.fontSize = '18px'

    // link.style.cssText = `
    //     color: teal;
    //     text-decoration-line: none;
    //     font-weight: 700;
    //     font-family: cursive;
    //     font-size: 18px;
    // `

    // link.className = 'green-link'
    // link.setAttribute('class', 'green-link')

    link.classList.add('green-link')
    link.classList.remove('my-link')
    // link.classList.toggle('my-link')
}

const firstLink = document.querySelector("body > p:nth-child(5) > a.hii.hello.green-link")
// document.querySelector("body > p:nth-child(5) > a");
firstLink.parentElement // p
firstLink.parentElement.parentElement; // body
firstLink.parentElement.parentElement.parentElement; // html
firstLink.parentElement.parentElement.parentElement.parentElement // null
firstLink.parentElement.parentElement.parentElement.parentNode // #document

firstLink.childNodes
firstLink.children // return html collection[] if not found then return empty html collection[]
firstLink.parentElement.parentElement.children
firstLink.parentElement.parentElement.childNodes
firstLink.parentElement.nextElementSibling;
firstLink.parentElement.previousElementSibling
firstLink.nextElementSibling; 
firstLink.nextElementSibling.nextElementSibling
firstLink.previousElementSibling;
firstLink.previousElementSibling.previousElementSibling; // null if not exists
firstLink.nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling; // if not found then return "null"
firstLink.nextSibling; // return textNode
firstLink.nextSibling.nextSibling // remember every element is node so nextSibling showing textNode as well as ElementSibling.
console.dir(firstLink.nextSibling)

// <!DocType html> is a Node
// every element is a node.

/* 
- what is Node exactly in DOM ? 
- Node vs Element in js ? 
- every element is node but node is not element ? how,why ?
- how to identified the given code will be return null or undefined in js ?
- is DOm is completely nested object in jS ?

*/

/*

1.How can you access the parent element of an HTML element using JavaScript?
ans:Using the parentElement property
Using the parentNode property

2.Which JavaScript property is used to access the children elements of an HTML element?
ans: children & childNodes

3.Which JavaScript code will select the <ul> element and append a new <li> element with text content "Item 4" to it?

<div id="parent">

    <p>This is a paragraph</p>

    <span>This is a span</span>

    <ul>

        <li>Item 1</li>

        <li>Item 2</li>

        <li>Item 3</li>

    </ul>

</div>

ans:
*/