import { configureStore } from '@reduxjs/toolkit';
import workflowReducer from '../features/workflow/workflowSlice';
import authReducer from '../features/auth/authSlice';

export const store = configureStore({
  reducer: {
    workflow: workflowReducer,
    auth: authReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
