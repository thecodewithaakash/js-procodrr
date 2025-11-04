// const h1 = document.querySelector('h1')
const paragraph = document.querySelector('p')


console.log("innerHTML",paragraph.innerHTML);
console.log("innerText",paragraph.innerText);
console.log("textContent",paragraph.textContent);



// paragraph.innerHTML = '<h4>Hiii</h4>'
// paragraph.innerText = '<h4>Hiii</h4>'
// paragraph.textContent =  '<h4>Hiii</h4>'




/* 

- innerHTML : Taking text with  html + spaces/formatting 
- textContent : taking text with spaces,formatting like /n, spaces with text
- innerText : Taking only text not spaces,formatting or html tag
    - shows those text which is  visible by  eye's on the browser

- display:none/ visibility:hidden ->  content will be visible in ->  innerHtml & textContent but not show in innerText

### Questions:
- innerText vs innerHTML vs textContent ? 

*/


/* 

1.What is the primary difference between the innerText and textContent properties in JavaScript?
ans: innerText retrieves or sets the content of an element including any rendered text visible on the screen, 
while textContent retrieves or sets the content of an element including all text nodes.

2.In JavaScript, which property is more performance-friendly when dealing with text manipulation and is not affected by CSS styles?
ans: textContent

3.What does the innerText property return in JavaScript?
ans: The text content of an element, but only visible/rendered text, respecting CSS.

4.
<div id="content">

    <p>This is <span>inner</span> content.</p>

</div>
Which JavaScript code will update the text content inside the <div> element with the ID "content" to "New content"?
ans: 

*/