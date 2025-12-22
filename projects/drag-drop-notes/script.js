console.log("Radha Radha!");

const card = document.querySelector(".sticky-card");
const addNotes = document.querySelector("#Add");
const title = document.querySelector("#title");
const description = document.querySelector("#description");
const notes = document.querySelector('.notes');

let todos = [];

let id = 0;
function getNewId() {
  return id++;
}

addNotes.addEventListener("click", (e) => {
  e.preventDefault();

  const currentTitle = title.value.trim();
  const currentdesc = description.value.trim();

  todos.push({
    id: getNewId(),
    title: currentTitle,
    description: currentdesc,
  });

  localStorage.setItem("dragTodos", JSON.stringify(todos));
});

// getting all Todos
const res = JSON.parse(localStorage.getItem("dragTodos"));

res.map((todo) => {
  const div = document.createElement('div')
  div.setAttribute('class','notes')
  div.setAttribute('key',todo.id)
  div.setAttribute('draggable',"true")
  
  div.innerHTML = `
            <h3>${todo.title}</h3>
            <p>
              ${todo.description}
            </p>
              
  `
 card.append(div);
})

card.addEventListener('dragStart',(e)=>{
  e.dataTransfer.setData('text/plain',e.target.id);

})


