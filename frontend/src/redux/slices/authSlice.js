import { createSlice } from '@reduxjs/toolkit';

const initialState = { user: null };

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => { state.user = action.payload; },
    logout: (state) => { state.user = null; },
    refreshUser: (state) => {
      const user = JSON.parse(localStorage.getItem('user'));
      if(user?.token) state.user = user;
    }
  }
});

export const { loginSuccess, logout, refreshUser } = authSlice.actions;
export default authSlice.reducer;
