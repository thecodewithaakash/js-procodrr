console.log("welcome to Task manager");

let todos = [];
const addTodo = document.getElementById("addTodo");
const todo = document.getElementById("todo");
const todoList = document.getElementById("todos");

let id = 0;
function getNewId() {
  return id++;
}

// Adding Task
addTodo.addEventListener("click", function () {
  console.log("adding task...");

  const currentTodo = todo.value.trim();

  if (currentTodo !== "") {
    // 1️⃣ Get existing todos or set empty array
    const todos = JSON.parse(localStorage.getItem("todos")) || [];

    // 2️⃣ Add new todo
    todos.push({
      id: getNewId(),
      todo: currentTodo,
    });

    // 3️⃣ Save back to localStorage
    localStorage.setItem("todos", JSON.stringify(todos));
    todo.value = "";
  }
});

// Fetch all Todos from localStorage
const resTodo = localStorage.getItem("todos");
const parsedData = JSON.parse(resTodo) || [{}];

// Loop through each todo
parsedData.forEach((item) => {
  const span = document.createElement("span");
 
  span.innerHTML = `
    <b id=${item.id}>${item.todo}</b>
    <button id="edit">Edit</button>
    <button id="del">Delete</button>
  `;
  todoList.append(...todos, span);
});

// Editing Task
todoList.addEventListener("click", function (e) {
  if (e.target.id === "edit") {
    console.log("Editing");
    const node = e.target.parentElement;
    let Node = node.children[0];
    todo.value = node.children[0].textContent;

    const editTodo = document.createElement("button");
    editTodo.setAttribute("id", "edit");
    editTodo.innerText = "Edit";

    addTodo.replaceWith(editTodo);

    editTodo.addEventListener("click", function (e) {
      if (e.target.id === "edit") {
        let todos = JSON.parse(localStorage.getItem("todos"));

        todos = todos.map((item) => {
          if (item.id === Number(Node.id)) {
            item.todo = item.todo.replace(item.todo, todo.value);
          }
          return item;
        });

        localStorage.setItem("todos", JSON.stringify(todos));
      }
    });
  }
});

// Deleting Task
todoList.addEventListener("click", function (e) {
  if (e.target.id === "del") {
    console.log("deleting");
    const node = e.target.parentElement;
    const delNode = node.children[0];
    console.log(delNode.id);

    let todos = JSON.parse(localStorage.getItem("todos"));

    todos = todos.filter((todo) => {
      return todo.id !== Number(delNode.id);
    });

    // 3️⃣ Save back to localStorage
    localStorage.setItem("todos", JSON.stringify(todos));
  }
});

/* 

### Questions
- Learn JSON in javascript ? 
- forEach vs map in js ? 
- Promise in depth in js ? 
- forEach vs map in case of null/undefined ? 

*/

/* 

why here id is not updating ? 
function getNewId(){
  let id = 0;
  return id++;
}

console.log(getNewId());
console.log(getNewId());
console.log(getNewId());

- but below id is updating ? 

let id = 0;
function getNewId(){
  return id++;
}

console.log(getNewId());
console.log(getNewId());
console.log(getNewId());

Q. learn condtion things like if data not found => || [], &&, ?, || in real industry grade ? i mean production grade react mistake's 

*/
