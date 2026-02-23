import React, { useEffect, useState } from "react";
import * as workflowApi from "../../api/workflow.api";

const ApprovalHistory: React.FC = () => {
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

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h3>Approval History</h3>
      {approvals.length === 0 ? (
        <p>No approvals found</p>
      ) : (
        <ul>
          {approvals.map((a) => (
            <li key={a.id}>
              <strong>{a.Request.Workflow?.name}</strong> - Status: {a.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ApprovalHistory;
