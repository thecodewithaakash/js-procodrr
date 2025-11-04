const h1 = document.querySelector('h1')
const container = document.querySelector('.container')
const firstImage = document.querySelector("img")

// now this <p> tag is in my memory but not in html/DOM  if we append in html then it will added in html by DOM.
const paragraph = document.createElement('p') 
paragraph.innerText = 'Hello' 
paragraph.classList.add('my-para')
// paragraph.setAttribute('id','para')
// paragraph.id = 'para'

document.body.append(paragraph) // it is append at the end of body

// container.append(paragraph)

// container.appendChild(h1)
// container.appendChild(h1.cloneNode(true))

for (let i = 1; i <= 100; i++) {

  // this cloneNode is possible because in html -> img tag is exist. 
  // if img tag  not exist in  html then cloneNode is not possible so we need to use createElement to create new img element.

  // const newImg  = firstImage.cloneNode(); 
  // newImg.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`
  // container.append(newImg)

  const newImg = document.createElement('img')
  newImg.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`
  container.append(newImg)
}

// const newImage = document.createElement('img')
// console.log(newImage.src);

// newImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png`
// container.append(newImage)


// console.dir(document.createElement('p'))

// document.createElement('DIV') // it's considered as lowercase...

// creating custom element

// const Aakash = document.createElement('Aakash')
// Aakash.innerHTML = "I am Software Engineer."
// container.append(Aakash)

// console.log(document.createElement('img')); //  if tag present in html keywords then it will return only opening tag --> <img> 

// console.log(document.createElement('image')); // if tag not exist in html keywrods then return ---> <image></image>

// console.dir(document.createElement('p')) // htmlParagrapghElement
// console.dir(document.createElement('img')) // htmlImageElement
// console.dir(document.createElement('Aakash')) // htmlUnknownElement means javascriptHtmlDom don't know this element.



/*  

- Tag : The syntax used to define an element. It includes angle brackets like <p>.
ex: <p> is tag

- element:  The complete structure: opening tag, content (if any), and closing tag.
ex: <p>Hello, world!</p> // element

- tag <p></p>
- element: <p class="text">Hello,mom</p>

### Questions:

- what is protoType like htmlParagrapghElement,HTMLUnknownElement ? 
- is html custom element used in production ? 
- explore javascript HTML DOM ? -> https://www.w3schools.com/js/js_htmldom_elements.asp
*/