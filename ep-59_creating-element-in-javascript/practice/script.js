console.log("pokemon sticker");

const container = document.querySelector('.container');
  
// console.log(container);
// for (let i = 0; i < 100; i++) {
//      const img = document.createElement('img')
//     img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`
//     container.append(img)
// }

// for(let i = 1; i < 100; i++){
//     const imgContainer = document.createElement('div')
//     imgContainer.classList.add('imgContainer')

//     const newImg  = document.createElement('img')
//     newImg.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`;

//     const paragraph = document.createElement('p')
//     paragraph.innerText = i

//     container.append(newImg,paragraph)
// }


// let myHTML; // default value undefined

let myHTML = ''

for(let i = 1; i < 100;i++){
    myHTML += `
    <div class="img-container">
    <img src=${`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`} />
    <p>${i}</p>
    </div>
    `
}

container.innerHTML = myHTML