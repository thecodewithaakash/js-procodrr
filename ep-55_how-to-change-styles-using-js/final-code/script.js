const h1 = document.querySelector('h1')
const paragraph = document.querySelector('p')
const allLinks = document.querySelectorAll('a')

// console.log(paragraph.innerHTML);

// paragraph.innerHTML = '<h4>Hiii</h4>'



// below code,in html it is applied like this --> <h1 style="color:hotpink;">Frontend Engineer</h1>
h1.style.color = 'hotpink'
// h1.style.backgroundColor = 'skyblue'

console.log(h1.style.color);

// allLinks[0].style.color = 'yellow'
// allLinks[1].style.color = 'blue'
// allLinks[2].style.color = 'red'

// for (let i = 0; i < allLinks.length; i++) {
//   allLinks[i].style.color = 'teal'
// }


for (const link of allLinks) {
    // link.style.color = 'teal'
    // link.style.textDecorationLine = 'none'
    // link.style.fontWeight = '700'
    // link.style.fontFamily = 'cursive'
    // link.style.fontSize = '18px'

    // console.log(link.style.cssText); // this is show the style part of html like <h1 style="color:red;">Aakash </h1>
    

    // link.style.cssText = `
    //     color: teal;
    //     text-decoration-line: none;
    //     font-weight: 700;
    //     font-family: cursive;
    //     font-size: 18px;
    // `
    
    // console.log(link.className);

    // link.className = 'green-link'
    // link.className = 'wavy-link' // you observe this is className overwrite over above className, this is not good thing
    // link.className = 'green-link wavy-link'

    // link.setAttribute('class', 'green-link')

    
    // effective way to give className without overriding other classes just like above
    // classList does not remove previous classes
    console.log(link.classList); // domTokenList ['my-link','myBtn'] if not found then  DOMTokenList [value: '']
    link.classList.add('green-link')
    // link.classList.remove('my-link')
    // link.classList.toggle('my-link') // false
    // link.classList.toggle('my-link') // true
    
}

// console.log(document.querySelector('#hii').classList.add('text'));
// console.log(document.querySelector('#hii').classList.add('hidden'));


// const links = document.links

// for (let i = 0; i < links.length; i++) {
//     links[i].style.color = 'green'
// }

// for (const elmentt of links) {
//     elment.style.color = 'red'
// }

/*

### Notes:
- inline style has 1000 specivity.
- in `` this quote(` ` esc key) we can add new line spaces but not in single('') and double quote(" ")
- F2 key for edit as html in browser elements
- JavaScript style changes typically override CSS specificity means javascript has specivity more than css styles.

### Questions:
- dom style vs css style in javascript ?
- is dom part of javascript or web api's ? 
- explore chrome browser deeply ?
- web api's vs vanilla javascript ?
- learn programming cases like camelCase, PascalCase etc...
- why view page source does not efftec due to dom manipulation ? 
- we can change html in dom but why we not able to change css file using dom ?
- explore classList in Js ? deeply



### References:
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity
*/


/* 

1.Which method is commonly used in JavaScript to apply styles to HTML elements dynamically?
ans:style.setProperty()

2.How can you add a CSS class to an HTML element using JavaScript for styling?
ans : Using the setAttribute() method - but not recommended
    - Using the classList property

3.Which method is used to remove a CSS class from an HTML element using JavaScript?
ans: classList.remove()

4.Which JavaScript code applies a red background color and white text color to the button element with the ID "myButton" when clicked?
ans: const button = document.getElementById('myButton');

button.addEventListener('click', () => {

    button.style.backgroundColor = 'red';

    button.style.color = 'white';

});

5.How can you add a CSS class named "highlight" to the paragraph element, making the text bold and blue?
ans:const paragraph = document.getElementById('myParagraph');

paragraph.classList.add('highlight');

*/