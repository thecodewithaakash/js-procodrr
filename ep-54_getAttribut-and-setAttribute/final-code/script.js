// const h1 = document.querySelector('h1')
// const paragraph = document.querySelector('p')

// console.log(paragraph.innerHTML);

// paragraph.innerHTML = '<h4>Hiii</h4>'

console.log(document.querySelector('[procodrr="aakash"]'));
console.log(document.querySelector('[procodrr]'));
console.log(document.querySelectorAll('[procodrr]'));
console.dir(document.querySelector('[procodrr="anurag"]'));

console.dir(document.styleSheets)

// console.log(document.querySelector('[procodrr]').attributes.procodrr);
// console.dir(document.querySelector('[procodrr]').attributes);


// run this in browser console 
// document.querySelector('[procodrr]').attributes.procodrr   // procodrr="anurag" 
// document.querySelector('[procodrr]').attributes.procodrr.value // anurag

// console.log(document.querySelector('[procodrr]').getAttribute('procodrr'));
// console.log(document.querySelector('[procodrr]').getAttribute('hello'));
// console.log(document.querySelector('[procodrr]').getAttribute('akki')); // null if not found.

// console.log(document.querySelector('h1').getAttribute('class'));

// console.log(document.querySelector('h1').setAttribute('title',"Hello,mom!!!"))

// console.log(document.querySelector('h1').setAttribute('--h1',"Hello,mom!!!")) // '--h1' is not a valid attribute name.


// console.log(document.querySelector('h1').setAttribute('__title',"Hello,mom!!!"))


// console.log(document.querySelector('h1').getAttribute('__title'))


// console.log(document.querySelector('h1').setAttribute('id',"heading"))

console.log(document.querySelector('h1').id); // "blank line" if not found
document.querySelector('h1').id = 'heading'
console.log(document.querySelector('h1').id);

// document.querySelector('h1').class = 'test-class'
document.querySelector('h1').className = 'test-class'





/* 
### Notes:
- when we give somthing inside opening tag of html that is called attribute like id,src,class,alt etc...
- custom attribute is not part of  attribute specifications of html.

### Questions:
- what is rel attribute in link html tag ? 
- is we can give our custom attribute ? is it used in real world industry or not ? 
- Explore Google chrome deeply.
- document.styleSheets ? 
- how to get to know by seeing code/functions/methods will return null/undefined in javascript ?
- why most of the code/functions/methods return null/undefined in javascript ? 
-  I noticed one thing in javascript document properties class is className but in attributes it class why ? it is connected with react.js ? 
- when i did this --> document.querySelector('h1').procodrr = 'heading'?  why it is not applying ? 
- why this is not apply  on class of html --> document.querySelector('h1').class = 'test-class'  but i saw in properties of document ? 

*/


/*

1.How can you use the setAttribute method in JavaScript to set the ID and style for an HTML element?
ans: setAttribute("id", "elementID") and setAttribute("style", "cssStyle")

2.<button id="myButton" class="btn">Click me</button>

Which JavaScript code will change the id attribute of the button element to "newButton"?
ans: 
const button = document.getElementById('myButton');

button.setAttribute('id', 'newButton');

3.Suppose you have an image element with the following HTML code:

<img id="myImage" src="image.jpg" alt="Example Image">

Which JavaScript code correctly changes the src attribute of the image to "newImage.jpg"?
ans: const image = document.getElementById('myImage');

image.setAttribute('src', 'newImage.jpg');

*/