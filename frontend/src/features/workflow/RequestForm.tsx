import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import * as workflowApi from "../../api/workflow.api";

const RequestForm: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const dispatch = useAppDispatch();
  const { list: workflows } = useAppSelector((state) => state.workflow);
  const [workflowId, setWorkflowId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await workflowApi.submitRequest({ workflowId });
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || "Failed to submit request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Submit Request</h3>
      <div>
        <label>Workflow:</label>
        <select
          value={workflowId}
          onChange={(e) => setWorkflowId(e.target.value)}
          required
        >
          <option value="">Select workflow</option>
          {workflows.map((wf) => (
            <option key={wf.id} value={wf.id}>
              {wf.name}
            </option>
          ))}
        </select>
      </div>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <button type="submit" disabled={loading}>
        Submit
      </button>
    </form>
  );
};

export default RequestForm;
