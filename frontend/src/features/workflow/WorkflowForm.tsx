import React, { useState } from "react";
import { useAppDispatch } from "../../hooks/redux";
import { loadWorkflows } from "./workflowSlice";
import * as workflowApi from "../../api/workflow.api";

interface WorkflowFormProps {
  onSuccess?: () => void;
  initial?: { name?: string; steps?: string[] };
  workflowId?: string;
  onDelete?: () => void;
}

const WorkflowForm: React.FC<WorkflowFormProps> = ({
  onSuccess,
  initial,
  workflowId,
  onDelete,
}) => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState(initial?.name || "");
  const [steps, setSteps] = useState<string[]>(initial?.steps || [""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStepChange = (idx: number, value: string) => {
    setSteps((steps) => steps.map((s, i) => (i === idx ? value : s)));
  };

  const addStep = () => setSteps([...steps, ""]);
  const removeStep = (idx: number) =>
    setSteps((steps) => steps.filter((_, i) => i !== idx));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (workflowId) {
        await workflowApi.updateWorkflow(workflowId, { name, steps });
      } else {
        await workflowApi.createWorkflow({ name, steps });
      }
      dispatch(loadWorkflows());
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || "Failed to save workflow");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!workflowId) return;
    setLoading(true);
    setError(null);
    try {
      await workflowApi.deleteWorkflow(workflowId);
      dispatch(loadWorkflows());
      onDelete?.();
    } catch (err: any) {
      setError(err.message || "Failed to delete workflow");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Steps:</label>
        {steps.map((step, idx) => (
          <div key={idx}>
            <input
              value={step}
              onChange={(e) => handleStepChange(idx, e.target.value)}
              required
              placeholder="Role for this step"
            />
            {steps.length > 1 && (
              <button type="button" onClick={() => removeStep(idx)}>
                -
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addStep}>
          Add Step
        </button>
      </div>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <button type="submit" disabled={loading}>
        {workflowId ? "Update" : "Create"} Workflow
      </button>
      {workflowId && (
        <button type="button" onClick={handleDelete} disabled={loading}>
          Delete
        </button>
      )}
    </form>
  );
};

export default WorkflowForm;
