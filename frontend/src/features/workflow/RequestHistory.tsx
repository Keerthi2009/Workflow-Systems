import React, { useEffect, useState } from "react";
import * as workflowApi from "../../api/workflow.api";

const RequestHistory: React.FC = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await workflowApi.getMyRequests();
        setRequests(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch requests");
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h3>My Request History</h3>
      {requests.length === 0 ? (
        <p>No requests found</p>
      ) : (
        <ul>
          {requests.map((r) => (
            <li key={r.id}>
              <strong>{r.Workflow?.name}</strong> - Status: {r.status}
              <ul>
                {r.RequestApprovals?.map((a: any, idx: number) => (
                  <li key={idx}>
                    Step {a.stepOrder}: {a.role} - {a.status}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RequestHistory;
