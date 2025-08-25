import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
  isAuthenticated: boolean;
  userEmail?: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  userEmail: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ email: string }>) {
      state.isAuthenticated = true;
      state.userEmail = action.payload.email;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.userEmail = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
