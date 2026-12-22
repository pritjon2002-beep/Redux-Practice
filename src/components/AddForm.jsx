import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddForm() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  let submitHandler = (evt) => {
    evt.preventDefault();
    console.log(task);
    dispatch(addTodo(task));
    setTask("");
  };

  const inputHandler = (event) => {
    setTask(event.target.value);
  };
  return (
    <>
      <form
        onSubmit={submitHandler}
        className="flex w-full max-w-xl items-center gap-3 rounded-2xl border border-gray-700 bg-gray-900/80 p-3 shadow-xl shadow-black/20 backdrop-blur-md"
      >
        <input
          type="text"
          placeholder="Add a new todo..."
          value={task}
          onChange={inputHandler}
          className="min-w-0 flex-1 rounded-xl border border-transparent bg-gray-800 px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-blue-500 focus:bg-gray-800/80 focus:ring-4 focus:ring-blue-500/10"
        />

        <button
          type="submit"
          className="shrink-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/30 active:translate-y-0 active:scale-95"
        >
          + Add Todo
        </button>
      </form>
    </>
  );
}
