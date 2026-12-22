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
      <div className="mt-8 w-full max-w-lg">
        <h1 className="mb-5 text-2xl font-bold text-white">
          Your Todos <span className="text-blue-500">:</span>
        </h1>

        <ul className="flex flex-col gap-3">
          {todos.map((todo) => {
            return (
              <li
                key={todo.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-700 bg-gray-800 p-4 shadow-md transition hover:border-gray-500"
              >
                <span
                  className={`flex-1 break-words font-medium ${
                    todo.isDone ? "text-green-400 line-through" : "text-white"
                  }`}
                >
                  {todo.task}
                </span>

                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => delTodo(todo.id)}
                    className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-95"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => markDone(todo.id)}
                    disabled={todo.isDone}
                    className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-green-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {todo.isDone ? "Completed" : "Mark Done"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
