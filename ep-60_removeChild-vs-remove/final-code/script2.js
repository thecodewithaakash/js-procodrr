let container = document.querySelector('.container')

for(let i = 1; i <= 100; i++) {
    const imgContainer = document.createElement('div')
    imgContainer.classList.add('img-container')

    const newImage = document.createElement('img')
    newImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`

    const paragraph = document.createElement('p')
    paragraph.innerText = i

    imgContainer.append(newImage, paragraph)
    container.append(imgContainer)
}

// let myHTML = ``

// for (let i = 1; i <= 100; i++) {
//   myHTML += `
//     <div class="img-container">
//         <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png">
//         <p>${i}</p>
//     </div>
//     `
// }

// container.innerHTML = myHTML

// remove vs removeChild

// const h1 = document.querySelector("body > h1")
// h1.remove()

// document.querySelector("body > h1").remove()

// container.remove()

// above u see container is remove but when u console then container is still showing in console because it is saved in memory
// console.log(container);

// so if we do like this:
// document.body.append(container)

// but after this
// container = null;

// document.body.append(container)


// document.body.remove()

// const myImg = document.querySelector("body > div > div:nth-child(5)")
// myImg.remove()

// const parentImg = myImg.parentElement
// parentImg.removeChild(myImg) // removeChild called on parent element then pass Child node to remove



/* 

1.How do you completely delete an element using JavaScript?
ans: By using the removeChild method to remove from the parent\
- By using the remove method

2.What is the difference between remove and removeChild methods in JavaScript?
ans:  remove removes the element from the DOM, while removeChild removes the element from the parent element

3.Why is it important to free memory by removing elements in JavaScript?
ans: To reduce memory usage

4.
<ul id="list">

    <li>Item 1</li>

    <li>Item 2</li>

    <li>Item 3</li>

</ul>

Write JavaScript code to remove the second <li> element from the <ul> element with the ID "list".
*/


const ul = document.getElementById('list')
const secondLi = ul.children[1]

// secondLi.remove()

const parentUl = secondLi.parentElement;
parentUl.removeChild(secondLi)
