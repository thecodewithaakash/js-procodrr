const container = document.querySelector(".container");

// const imgContainer = document.createElement("div");
// imgContainer.classList.add("img-container");

// const newImage = document.createElement("img");
// newImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10.png`;

// const paragraph = document.createElement("p");
// paragraph.innerText = 10;

// imgContainer.append(newImage, paragraph);
// container.append(imgContainer);

for (let i = 1; i <= 100; i++) {
  const imgContainer = document.createElement("div");
  imgContainer.classList.add("img-container");

  // const newImage = document.createElement("img");
  // newImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`;

  // const paragraph = document.createElement("p");
  // paragraph.innerText = i;

  // short
  let myHTML = "";

  myHTML += `
    <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png">
    <p>${i}</p>
  `;

  imgContainer.innerHTML = (myHTML)

  // imgContainer.append(newImage, paragraph);
  container.append(imgContainer);
}

// let myHTML = ``
// for (let i = 1; i <= 100; i++) {
//   myHTML += `
//     <div class="img-container">
//         <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png">
//         <p>${i}</p>
//     </div>   `
//     // container.innerHTML = myHTML //  not performant, 100 times DOM Update
// }

// container.innerHTML = myHTML // single DOM update at the last


// optimization & performance

// const fragment = document.createDocumentFragment();
// for (let i = 1; i <= 100; i++) {
//   const div = document.createElement("div");
//   div.className = "img-container";

//   const img = document.createElement("img");
//   img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`;

//   const p = document.createElement("p");
//   p.textContent = i;

//   div.append(img, p);
//   fragment.appendChild(div);
// }
// container.appendChild(fragment); // ultra-performant

/*

Q. why this below printing only last one loop ? 

for (let i = 1; i <= 100; i++) {
    let myHTML = ``
  myHTML += `
    <div class="img-container">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png">
        <p>${i}</p>
    </div>   `
    container.innerHTML = myHTML
}

ans: 
🧠 Why keep myHTML outside the loop?
Because you want to accumulate all 100 <div> blocks into a single HTML string before injecting it into the DOM. 
If you keep myHTML inside the loop, it resets to an empty string on every iteration — so you're only ever rendering the last one.

Q. Want a visual comparison of render cost between innerHTML, insertAdjacentHTML, and DocumentFragment?



1.When creating elements dynamically in JavaScript using document.createElement, 
which method is commonly used to add these newly created elements to the DOM?

ans:append

*/


/* 

2. <ul id="listContainer">

    <!-- List items will be dynamically added here -->

</ul>

Write JavaScript code to dynamically create and append three <li> elements inside the <ul> element with the ID "listContainer".
Each <li> element should contain a different text content: "Item 1", "Item 2", and "Item 3".

*/
// ans:

// const ul = document.getElementById('listContainer')

// for (let i = 1; i <= 3; i++) {
//   const li = document.createElement('li');
//   li.innerText = `item ${i}`
//   ul.append(li)
// }


/* 

3.
You have a <div> element with the ID "container" in your HTML file. Write JavaScript code to create an <img> element dynamically, 
set its src attribute to "image.jpg", its alt attribute to "Sample Image", and append it to the <div> element with the ID "container".

ans:
*/

// const div = document.getElementById('container')

// const img = document.createElement('img')
// img.alt = 'Sample Image'
// img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png`
// div.appendChild(img)