import { deleteTodo, markAsDone } from "../features/todo/todoSlice";
import AddForm from "./AddForm";
import { useDispatch, useSelector } from "react-redux";
export default function Todo() {
  const todos = useSelector((state) => state.todos);
  console.log(todos);
  let dispatch = useDispatch();

  const delTodo = (id) => {
    dispatch(deleteTodo(id));
  };

  const markDone = (id) => {
    dispatch(markAsDone(id));
  };

  return (
    <>
      <AddForm />
      <h1>Your Todos :-</h1>
      <ul>
        {todos.map((todo) => {
          return (
            <li key={todo.id}>
              <span
                style={{
                  textDecoration: todo.isDone ? "line-through" : "none",
                  color: todo.isDone ? "green" : "inherit",
                }}
              >
                {" "}
                {todo.task}{" "}
              </span>
              <button onClick={() => delTodo(todo.id)}>Delete Todo</button>
              <button onClick={() => markDone(todo.id)}>MarkDone</button>{" "}
            </li>
          );
        })}
      </ul>
    </>
  );
}
