const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

let todos = [
  { id: 1, title: "Learn React Query" },
  { id: 2, title: "Practice invalidateQueries" }
]

// GET all todos
app.get("/todos", (req, res) => {
  res.json(todos)
})

// ADD todo
app.post("/todos", (req, res) => {
  const newTodo = {
    id: Date.now(),
    title: req.body.title
  }

  todos.push(newTodo)
  res.status(201).json(newTodo)
})

// DELETE todo
app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id)
  todos = todos.filter(todo => todo.id !== id)
  res.json({ message: "Deleted" })
})

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000")
})
