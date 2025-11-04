// const allImages = document.images
// console.log(document.links);

// const allImages = document.getElementsByTagName('img')
// console.log(allImages);

// console.log(document.getElementsByTagName('p'));
// console.log(document.getElementsByTagName('p')[1])

// console.log(document.getElementsByTagName('h2'));

// console.log(document.getElementsByTagName('h2').innerHTML); // give undefined

// console.log(document.getElementsByTagName('h2')[0].innerHTML); // now give innerHTML


// console.log(document.getElementsByTagName('')); // blank html collection
// console.log(document.getElementsByTagName('h5')); // blank html collection if tag not exists

// const cssImage = document.getElementsByClassName('css-image')

// if id is repeated in html then getElementById only select first id not all -> first occurrence only
// const cssImage = document.getElementById('css-image') 
// const cssImage = document.getElementById('css-image-test') // give "null" if not found
// const cssImage = document.getElementsByClassName('css-image')[0]

// const cssImage = document.querySelector('#css-image')

// now below it wil give all repeated/same id's given in html
// const cssImage = document.querySelectorAll('#css-image')

// it will return first className tag
// const cssImage = document.querySelector('.css-image')
// const cssImage = document.querySelector('.css-image-test') // give "null" if not found

// it will return all repeated class html Tags
// const cssImage = document.querySelectorAll('.css-image')

// const cssImage = document.querySelectorAll('#css-image-test') // give blank nodeList [] if not found

// uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': The provided selector is empty.
// const cssImage = document.querySelector('') 
// const cssImage = document.querySelector('.') //  '.' is not a valid selector.

// same for querySelectorAll
// const cssImage = document.querySelectorAll('')
// const cssImage = document.querySelectorAll('.')


// console.log(cssImage);

// console.log(document.getElementsByClassName('para')); // give blank html collection if class not exists
// console.log(document.getElementsByClassName('')); // give blank html collection


// const jsImage = document.querySelector('[alt="javascript roadmap"]')
// jsImage.src = 'https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg'
// console.log(jsImage);

// const ul = document.querySelector('ul')
// const ul = document.querySelector('ul li')
// const ul = document.querySelectorAll('ul li')
// console.log(ul);

const ul = document.querySelector('ul')

// console.log(ul.getElementById('css-image')); // Uncaught TypeError: ul.getElementById is not a function


const imageInsideUl = ul.querySelector('.css-image')

console.log(imageInsideUl);


const allImages = document.querySelectorAll('img')

// const allImages = document.images // it will throw error because document.images return html Collection

// const allImages = [...document.images]

const imagesUrl = [
  'https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg',
  'https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=',
  'https://media.istockphoto.com/id/1181366400/photo/in-the-hands-of-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-on.jpg?s=612x612&w=0&k=20&c=jWUMrHgjMY9zQXsAwZFb1jfM6KxZE16-IXI1bvehjQM=',
]

// allImages[0].src = imagesUrl[0]
// allImages[1].src = imagesUrl[1]
// allImages[2].src = imagesUrl[2]

// for (let i = 0; i < allImages.length; i++) {
//   allImages[i].src = imagesUrl[i]
// }

allImages.forEach((image, i) => {
  image.src = imagesUrl[i]
})





/* 

### Notes:
- getElementsByTagName -> return's html collection even if no element found then return blank [] html collection.
- inside querySelector we are accessing tags just like css selector(.para,#text,p,h1,even we altText)
- in NodeList we can perform some array methods like forEach
- id precedence/specivity is more than class,attributes.
- Copy in Chrome: 
    - JS Path,xPath,full Xpath,copy styles,copy Outer html

### Questions:
- NodeList vs Html Collection ? 
- is QuerySelector most used selector in javascript or not ? 
- which css property have more precedence/specivity like id,class,attributes ? 
- in querySelector we can select elements/attributes same as css selectors completely ? 
- why forEach is not working for html collection but it is working for NodeList ? 
- is it possible to try forEach with html Collection ? 
- here we can perform all array methods like map,filter,forEach -->  const allImages = [...document.images] ?
- ul.querySelector vs document.querySelector ? 
- is we can use any selectors in any elements like ul,li,div,p etc. ? try yourself
- nth-child in javascript ? 
*/


/* 

1.Which method is commonly used to select multiple elements in the DOM using their tag names in JavaScript?
ans: getElementsByTagName()

2.What is the purpose of the querySelectorAll() method in JavaScript?
ans:it selects all elements that match a specified CSS selector and returns them as a static NodeList.

3.How can you select an element with the ID "example" using JavaScript?
ans: document.getElementById("example")

4.What does the querySelector() method return in JavaScript if no matching element is found?
ans: null

5.Which method is used to select elements by their class name in JavaScript?
ans: getElementsByClassName()
*/