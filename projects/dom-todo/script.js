console.log("Welcome to our todo management system");

let todos = [];

// showing allTodos
let allTodos = JSON.parse(localStorage.getItem("todos")) || [];

const todo = document.getElementById("todo");
const addTodo = document.getElementById("addTodo");
const todoList = document.getElementById("todos");

let id = 0;
function getNewId() {
  return id++;
}

// adding todos
addTodo.addEventListener("click", function (e) {
  const currentTodo = todo.value.trim();

  if (currentTodo !== "" && e.target.id !== "edit") {
    todos.push({ id: getNewId(), todo: currentTodo });
    localStorage.setItem("todos", JSON.stringify(todos));
    todo.value = "";
  }
});

const showTodos = () => {
  todoList.innerHTML = "";
  allTodos.map((item) => {
    const span = document.createElement("span");

    span.innerHTML = `
        <b id=${item.id}>${item.todo}</b>
        <button id="edit">Edit</button>
        <button id="del">Del</button>
    `;
    todoList.append(span);
  });
};

if (allTodos) showTodos();

// Updating the todo
todoList.addEventListener("click", function (e) {
  if (e.target.id === "edit") {
    const node = e.target.parentElement;
    todo.value = node.children[0].innerText;

    addTodo.removeAttribute("id");
    addTodo.setAttribute("id", "edit");
    addTodo.innerText = "Edit";

    addTodo.addEventListener("click", () => {
      allTodos = allTodos.map((item) => {
        if (item.id === Number(node.children[0].id)) {
          item = { id: item.id, todo: todo.value };
        }
        return item;
      });
      localStorage.setItem("todos", JSON.stringify(allTodos));
    });
  }
});

// deleting todo
todoList.addEventListener("click", (e) => {
  if (e.target.id === "del") {
    const node = e.target.parentElement;
    node.remove();

    allTodos = allTodos.filter(
      (item) => item.id !== Number(node.children[0].id)
    );

    localStorage.setItem("todos", JSON.stringify(allTodos));
  }
});

// mouse properties

// todoList.addEventListener('mouseleave',()=>{
//   console.log('this is called when mouse leave on targeted area'); 
// })

// todoList.addEventListener('mousedown',()=>{
//   console.log('this is called when click on targeted area'); 
// })

// todoList.addEventListener('mouseenter',()=>{
//   console.log('this is called when  enter the zone of targeted area & it is called once at a time when u enter the zone'); 
// })

// todoList.addEventListener('mousemove',()=>{
//   console.log('this is called multiple times when u move mouse on the targeted zone'); 
// })

// todoList.addEventListener('mouseout',()=>{
//   console.log('this is called when i out the mouse on target area after hover/focus'); 
// })

// todoList.addEventListener('mouseover',()=>{
//   console.log('this is called when i hover mouse on targeted area'); 
// })

// todoList.addEventListener('mouseup',()=>{
//   console.log('this is called when click on targeted area'); 
// })


