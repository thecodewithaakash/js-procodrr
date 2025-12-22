import axios from "axios"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

const URL = "http://localhost:5000/todos"

export default function App() {
  const queryClient = useQueryClient()

  // GET TODOS
  const { data, isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await axios.get(URL)
      return res.data
    }
  })

  // ADD TODO
  const addTodo = useMutation({
    mutationFn: (title) =>
      axios.post(URL, { title }),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] })
    }
  })

  // DELETE TODO
  const deleteTodo = useMutation({
    mutationFn: (id) =>
      axios.delete(`${URL}/${id}`),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] })
    }
  })

  if (isLoading) return <h2>Loading...</h2>

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todos (React Query)</h2>

      <button onClick={() => addTodo.mutate("New Todo")}>
        Add Todo
      </button>

      <ul>
        {data.map(todo => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={() => deleteTodo.mutate(todo.id)}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
