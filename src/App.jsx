import "./App.css";
import { Provider } from "react-redux";
import { store } from "./app/store";
import Todo from "./components/Todo";

function App() {
  return (
    <>
      <Provider store={store}></Provider>
      <Todo />
    </>
  );
}

export default App;
