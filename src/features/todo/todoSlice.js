import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: sf34xxd58vbfjf7, task: "Code", isDone: false }],
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (action, state) => {},
    deleteTodo: (action, state) => {},
    markAsDone: (action, state) => {},
  },
});
