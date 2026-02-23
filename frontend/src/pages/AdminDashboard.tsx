import { useState } from "react";
import WorkflowList from "../features/workflow/WorkflowList";
import WorkflowForm from "../features/workflow/WorkflowForm";
import { useAppSelector } from "../hooks/redux";

const AdminDashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [editWorkflow, setEditWorkflow] = useState<any>(null);
  const { list } = useAppSelector((state) => state.workflow);

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <button
        onClick={() => {
          setEditWorkflow(null);
          setShowForm(true);
        }}
      >
        Create Workflow
      </button>
      {showForm && (
        <WorkflowForm
          initial={
            editWorkflow
              ? {
                  name: editWorkflow.name,
                  steps: editWorkflow.steps?.map((s: any) => s.role),
                }
              : undefined
          }
          workflowId={editWorkflow?.id}
          onSuccess={() => {
            setShowForm(false);
            setEditWorkflow(null);
          }}
          onDelete={() => {
            setShowForm(false);
            setEditWorkflow(null);
          }}
        />
      )}
      <h3>All Workflows</h3>
      <ul>
        {list.map((wf) => (
          <li key={wf.id}>
            <strong>{wf.name}</strong>
            <button
              onClick={() => {
                setEditWorkflow(wf);
                setShowForm(true);
              }}
            >
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
