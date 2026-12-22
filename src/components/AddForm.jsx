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
      <form action="" onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Add Your Todo"
          value={task}
          onChange={inputHandler}
        />{" "}
        &nbsp;
        <button type="submit">Add Todo</button>
      </form>
    </>
  );
}
