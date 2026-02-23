import api from "./axios";
import type { Workflow } from "../types/workflow.types";

// Workflows
export const fetchWorkflows = async (): Promise<Workflow[]> => {
  const res = await api.get("/workflows");
  return res.data;
};

export const createWorkflow = async (payload: {
  name: string;
  steps: string[];
}) => {
  const res = await api.post("/workflows", payload);
  return res.data;
};

export const updateWorkflow = async (
  id: string,
  payload: { name: string; steps: string[] },
) => {
  const res = await api.put(`/workflows/${id}`, payload);
  return res.data;
};

export const deleteWorkflow = async (id: string) => {
  const res = await api.delete(`/workflows/${id}`);
  return res.data;
};

// Requests
export const submitRequest = async (payload: { workflowId: string }) => {
  const res = await api.post("/requests", payload);
  return res.data;
};

export const getMyRequests = async () => {
  const res = await api.get("/requests/my");
  return res.data;
};

// Approvals
export const getPendingApprovals = async () => {
  const res = await api.get("/approvals/pending");
  return res.data;
};

export const updateApproval = async (
  requestId: string,
  action: "approve" | "reject",
) => {
  const res = await api.post(`/approvals/${requestId}/${action}`);
  return res.data;
};
