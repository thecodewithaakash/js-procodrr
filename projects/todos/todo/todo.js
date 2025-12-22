console.log("Welcome to our task manager");



const todoList = document.getElementById("todos");
const addTodo = document.getElementById("addTodo");
const todo = document.getElementById("todo");

// Adding Todos & showing all todos
addTodo.addEventListener("click", function () {
  const currentTodo = todo.value.trim();

  const li = document.createElement("span");
  const delTodo = document.createElement("button");
  delTodo.setAttribute("id", "del");
  const editTodo = document.createElement("button");
  editTodo.setAttribute("id", "edit");
  if (currentTodo !== "") {
    li.textContent = currentTodo;
    li.appendChild(delTodo).innerHTML = " del";
    li.appendChild(editTodo).innerHTML = " edit";
    todoList.appendChild(li);
  }

  
  todo.value = "";
  localStorage.setItem("todos",[currentTodo])
});




// removing todo
todoList.addEventListener("click", function (e) {
  if (e.target.id === "del") {
    const li = e.target.parentElement;
    console.log(li.textContent);
    li.remove(); // ✅ remove that specific one
  }
});

//Editing the Todo
todoList.addEventListener("click", function (e) {
  if (e.target.id === "edit") {
    console.log("Editing");
    const li = e.target.parentElement;
    todo.value = li.textContent;
    addTodo.removeAttribute("id");
    addTodo.setAttribute("id", "edit");

    const edit = document.getElementById("edit");
    edit.innerText = "edit";

    edit.addEventListener("click", function (e) {
      if (e.target.id === "edit") {
        li.textContent = todo.value;
      }
    });
  }
});
