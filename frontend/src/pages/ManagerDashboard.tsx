
import PendingApprovals from '../features/workflow/PendingApprovals';
import ApprovalHistory from '../features/workflow/ApprovalHistory';

const ManagerDashboard = () => {
  return (
    <div className="container">
      <h2>Manager Dashboard</h2>
      <PendingApprovals />
      <ul>
        <li>My Team Requests</li>
      </ul>
      <ApprovalHistory />
    </div>
  );
};

export default ManagerDashboard;
