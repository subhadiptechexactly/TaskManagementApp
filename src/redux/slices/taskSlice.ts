import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface TasksState {
  items: Task[];
}

const initialState: TasksState = {
  items: [],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<{ id: string; title: string }>) {
      state.items.push({ id: action.payload.id, title: action.payload.title, completed: false });
    },
    toggleTask(state, action: PayloadAction<{ id: string }>) {
      const t = state.items.find(x => x.id === action.payload.id);
      if (t) t.completed = !t.completed;
    },
    removeTask(state, action: PayloadAction<{ id: string }>) {
      state.items = state.items.filter(x => x.id !== action.payload.id);
    },
  },
});

export const { addTask, toggleTask, removeTask } = taskSlice.actions;
export default taskSlice.reducer;
