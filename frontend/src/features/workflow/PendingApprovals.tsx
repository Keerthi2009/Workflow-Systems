import React, { useEffect, useState } from "react";
import * as workflowApi from "../../api/workflow.api";

const PendingApprovals: React.FC = () => {
  const [approvals, setApprovals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApprovals = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await workflowApi.getPendingApprovals();
        setApprovals(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch approvals");
      } finally {
        setLoading(false);
      }
    };
    fetchApprovals();
  }, []);

  const handleAction = async (
    requestId: string,
    action: "approve" | "reject",
  ) => {
    setLoading(true);
    setError(null);
    try {
      await workflowApi.updateApproval(requestId, action);
      setApprovals((approvals) =>
        approvals.filter((a) => a.Request.id !== requestId),
      );
    } catch (err: any) {
      setError(err.message || "Failed to update approval");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h3>Pending Approvals</h3>
      {approvals.length === 0 ? (
        <p>No pending approvals</p>
      ) : (
        <ul>
          {approvals.map((a) => (
            <li key={a.id}>
              <strong>{a.Request.Workflow?.name}</strong> by{" "}
              {a.Request.User?.name || a.Request.User?.email}
              <button onClick={() => handleAction(a.Request.id, "approve")}>
                Approve
              </button>
              <button onClick={() => handleAction(a.Request.id, "reject")}>
                Reject
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PendingApprovals;
