const container = document.querySelector(".container");

for (let i = 1; i <= 100; i++) {
  const imgContainer = document.createElement("div");
  imgContainer.classList.add("img-container");

  const newImage = document.createElement("img");
  newImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i}.png`;

  const paragraph = document.createElement("p");
  paragraph.innerText = i;

  imgContainer.append(newImage, paragraph);
  container.append(imgContainer);
}

// remove vs removeChild
// container.remove() 

// removing individual Node
//  const imgNode = document.querySelector(".img-container");
//  container.removeChild(imgNode); // remove called on parent & give Node which you want to delete.

// for (let i = 1; i <= 100; i++) {
//   const imgNode = document.querySelector(".img-container");
//   container.removeChild(imgNode);
// }
