import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: sf34xxd58vbfjf7, task: "Code", isDone: false }],
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (action, state) => {
      const newTodo = {
        id: nanoid(),
        task: action.payload,
        isDone: false,
      };
      state.todos.push(newTodo);
    },

    deleteTodo: (action, state) => {
      state.todos.filter((todo) => todo.id !== action.payload);
    },

    markAsDone: (action, state) => {},
  },
});
