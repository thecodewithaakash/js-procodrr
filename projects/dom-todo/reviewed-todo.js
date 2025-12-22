console.log("Welcome to our todo management system");

const todoInput = document.getElementById("todo");
const addBtn = document.getElementById("addTodo");
const todoList = document.getElementById("todos");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let editId = null;

// Utility
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function getNewId() {
  return todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1;
}

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach(({ id, todo }) => {
    const span = document.createElement("span");
    span.innerHTML = `
      <b id="${id}">${todo}</b>
      <button data-action="edit">Edit</button>
      <button data-action="del">Del</button>
    `;
    todoList.appendChild(span);
  });
}

// Event handlers
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (!text) return;

  if (editId !== null) {
    todos = todos.map(t => (t.id === editId ? { ...t, todo: text } : t));
    editId = null;
    addBtn.textContent = "Add";
  } else {
    todos.push({ id: getNewId(), todo: text });
  }

  saveTodos();
  renderTodos();
  todoInput.value = "";
});

todoList.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action) return;

  const id = Number(e.target.parentElement.querySelector("b").id);

  if (action === "edit") {
    const todoText = e.target.parentElement.querySelector("b").innerText;
    todoInput.value = todoText;
    editId = id;
    addBtn.textContent = "Update";
  }

  if (action === "del") {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
  }
});

// Initial render
renderTodos();
