import { createSlice } from '@reduxjs/toolkit';

const boardSlice = createSlice({
  name: 'board',
  initialState: { boards: [] },
  reducers: {
    setBoards: (state, action) => { state.boards = action.payload; },
    updateBoard: (state, action) => {
      const index = state.boards.findIndex(b => b._id === action.payload._id);
      if(index !== -1) state.boards[index] = action.payload;
    }
  }
});

export const { setBoards, updateBoard } = boardSlice.actions;
export default boardSlice.reducer;
