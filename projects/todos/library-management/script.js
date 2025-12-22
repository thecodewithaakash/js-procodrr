console.log("welcome to our library");

document.addEventListener("DOMContentLoaded", {});
let books = [];
const book = document.getElementById("book");
const addBook = document.getElementById("addBook");
const BookList = document.getElementById("books");

let id = 0;
function getNewId() {
  return id++;
}

addBook.addEventListener("click", function (e) {
  console.log("Adding Book");
  const currentBook = book.value.trim();

  if (currentBook !== "" && e.target.id !== "edit") {
    books.push({ id: getNewId(), book: currentBook });
    localStorage.setItem("books", JSON.stringify(books));
    book.value = "";
  }
});


// Getting all books from LocalStorage
const allBooks = JSON.parse(localStorage.getItem("books"));
if (allBooks) getAllBooks(allBooks,BookList);



// Deleting books
BookList.addEventListener("click", function (e) {
  // console.log(e.target.id);
  if (e.target.id === "del") {
    node = e.target.parentElement;
    node.remove();
    // console.dir(node.children[0].id);

    let books = JSON.parse(localStorage.getItem("books"));

    books = books.filter((book) => book.id !== Number(node.children[0].id));

    localStorage.setItem("books", JSON.stringify(books));
  }
});

//  editing books
BookList.addEventListener("click", function (e) {
  if (e.target.id === "edit") {
    console.log("editing...");
    let editNode = e.target.parentElement;
    // console.log(editNode.children[0].innerText);
    book.value = editNode.children[0].innerText;
    addBook.removeAttribute("id");
    addBook.setAttribute("id", e.target.id);
    addBook.innerHTML = "Edit";

    addBook.addEventListener("click", function () {
      let editBooks = JSON.parse(localStorage.getItem("books"));

      editBooks = editBooks.map((item) => {
        if (item.id === Number(editNode.children[0].id)) {
          // console.log("editNode",editNode.children[0].id);
          // console.log("item",item);
          // console.log( item.book.replace(item.book,book.value));
          item = { id: item.id, book: book.value };
        }
        return item;
      });

      localStorage.setItem("books", JSON.stringify(editBooks));
    });
  }
});

const dragBox = document.getElementById("dragBox");
let dragItem = null;
let dragBooks = [];


document.querySelectorAll(".items").forEach((item) => {
  item.addEventListener("dragstart", (e) => {
    console.log("called");
    dragItem = item;
    e.dataTransfer.setData("text/plain", item.id);
    e.target.style.opacity = "0.5";
  });

  item.addEventListener("dragend", (e) => {
    e.target.style.opacity = "1";
  });
});

dragBox.addEventListener("dragover", (e) => {
  e.preventDefault();
  e.target.style.backgroundColor = "red";
});

dragBox.addEventListener("drop", (e) => {
  e.preventDefault();
  const id = e.dataTransfer.getData("text/plain");
  const element = document.getElementById(id);
  // console.log(element);

  dragBox.append(element);
  e.target.style.background = "white";

  // removing from books localstorage
  let todos = JSON.parse(localStorage.getItem("books"));
  todos = todos.filter((todo) => todo.id !== Number(element.children[0].id));
  localStorage.setItem("books", JSON.stringify(todos));

  // saving individula book in "dragBooks"  localStorage
  if (element.children[0].innerText !== "") {
    dragBooks.push({
      id: element.children[0].id,
      book: element.children[0].innerText,
    });
    localStorage.setItem("dragBooks", JSON.stringify(dragBooks));
  }
});

// getting all dragBooks from localStorage
const completedBooks = JSON.parse(localStorage.getItem('dragBooks'))
if(dragBox) getAllBooks(completedBooks,dragBox)


// Retrieving from localStorage
function getAllBooks(item,container) {
  item.map((book, id) => {
    const span = document.createElement("span");
    span.setAttribute("id", `dragTodo${id}`);
    span.setAttribute("class", "items");
    span.setAttribute("draggable", "true");
    span.innerHTML = `
   <b id=${id}>${book.book}</b>
   <button id="edit">Edit</button>
    <button id="del">del</button>
   `;
    container.append(span);
  });
}


/*

let id = 0;
function getNewId(){
    return id += 1;
}

console.log(getNewId()); // 1
console.log(getNewId()); // 2
console.log(getNewId()); // 3

let id = 0;
function getNewId(){
    return id + 1;
}

console.log(getNewId()); // 1
console.log(getNewId()); // 1
console.log(getNewId()); // 1

let id = 0;
function getNewId(){
    return id++;
}

console.log(getNewId()); // 0
console.log(getNewId()); // 1
console.log(getNewId()); // 2


// here below see when i created span element outside map so in browser it only one showing last todos not all,why ?  

const span = document.createElement('span');
allBooks.map((book,id)=>{
   span.innerHTML = `
   <b id=${id}>${book.book}</b>
   <button id="edit">Edit</button>
    <button id="del">del</button>
   `
   BookList.append(span)
})
but when i move span element inside map then it it showing all todos

solution:

const span = document.createElement('span'); // Only one span created

allBooks.map((book, id) => {
  span.innerHTML = `
    <b id=${id}>${book.book}</b>
    <button id="edit">Edit</button>
    <button id="del">del</button>
  `;
  BookList.append(span); // Appending the same span repeatedly
});


*/
