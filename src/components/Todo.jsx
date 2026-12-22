import AddForm from "./AddForm";
import { useDispatch, useSelector } from "react-redux";
export default function Todo() {
  const todos = useSelector((state) => state.todos);
  console.log(todos);
  let dispatch = useDispatch();

  return (
    <>
      <AddForm />
      <h1>Your Todos :-</h1>
      <span>Task:</span>
      <button>Delete Todo</button>
      <button>markAsDone</button>
    </>
  );
}
