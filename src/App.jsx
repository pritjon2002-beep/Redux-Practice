import "./App.css";
import { Provider } from "react-redux";
import { store } from "./app/store";
import Todo from "./components/Todo";

function App() {
  return (
    <>
      <Provider store={store}>
        <Todo />
      </Provider>
    </>
  );
}

export default App;
