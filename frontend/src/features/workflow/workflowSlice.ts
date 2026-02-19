import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Workflow } from '../../types/workflow.types';
import { fetchWorkflows } from '../../api/workflow.api';

interface WorkflowState {
  list: Workflow[];
  loading: boolean;
}

const initialState: WorkflowState = {
  list: [],
  loading: false
};

export const loadWorkflows = createAsyncThunk(
  'workflow/load',
  fetchWorkflows
);

const workflowSlice = createSlice({
  name: 'workflow',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadWorkflows.pending, state => {
        state.loading = true;
      })
      .addCase(loadWorkflows.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      });
  }
});

export default workflowSlice.reducer;
