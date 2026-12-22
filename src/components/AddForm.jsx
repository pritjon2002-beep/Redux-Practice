import { useState } from "react";

export default function AddForm() {
  const [task, setTask] = useState("");

  let submitHandler = (evt) => {
    evt.preventDefault();
    console.log(task);
    setTask("");
  };

  const inputHandler = (event) => {
    event.preventDefault();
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
