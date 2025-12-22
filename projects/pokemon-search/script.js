console.log("Pokemon search functionality");

const container = document.querySelector(".container");
const searchBar = document.querySelector(".searchBar");

// for (let i = 0; i < 100; i++) {
//     const imgContainer = document.createElement('div')
//     imgContainer.classList.add('img-container')

//     const newImage = document.createElement('img')
//     newImage.id = 'imgId'
//     newImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/refs/heads/master/sprites/pokemon/${i}.png`

//     const paragraph = document.createElement('p')
//     paragraph.innerText = i

//     imgContainer.append(newImage,paragraph)
//     container.appendChild(imgContainer);
// }

// searchBar
const searchInput = document.createElement("input");
searchInput.placeholder = "Search pokemon...";

const button = document.createElement("button");
button.innerText = "Search";

searchBar.append(searchInput, button);

let myHTML = "";

function getPokemon() {
  for (let i = 0; i < 100; i++) {
    myHTML += `
     <div class="img-container">
            <img src=${`https://raw.githubusercontent.com/PokeAPI/sprites/refs/heads/master/sprites/pokemon/${i}.png`}>
            <p>${i}</p>
        </div>
  `;
  }
  container.innerHTML = myHTML;
}

getPokemon();

// listener
searchInput.addEventListener("input", (e) => {
  console.log(e.target.value);

  if (e.target.value === "") {
    getPokemon();
  } else {
    myHTML = `
    <div class="img-container">
        <img src=${`https://raw.githubusercontent.com/PokeAPI/sprites/refs/heads/master/sprites/pokemon/${e.target.value}.png`} />
        <p>${e.target.value} </p>
    </div>
    `;

    container.innerHTML = myHTML;
  }
});
