import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginApi, getProfile } from "../../api/auth.api";
import type { LoginRequest, LoginResponse } from "../../types/auth.types";

interface AuthState {
  user: LoginResponse["user"] | null;
  token: string | null;
  loading: boolean;
}

const initialState: AuthState = {
  user: sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")!)
    : null,
  token: sessionStorage.getItem("token"),
  loading: false,
};

export const login = createAsyncThunk(
  "auth/login",
  async (payload: LoginRequest) => {
    return await loginApi(payload);
  },
);

export const rehydrateUser = createAsyncThunk(
  "auth/rehydrateUser",
  async () => {
    return await getProfile();
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.loading = false;
        sessionStorage.setItem("token", action.payload.token);
        sessionStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(login.rejected, (state) => {
        state.loading = false;
      })
      .addCase(rehydrateUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(rehydrateUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        sessionStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(rehydrateUser.rejected, (state) => {
        state.user = null;
        state.token = null;
        state.loading = false;
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
