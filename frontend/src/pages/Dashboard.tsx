
import React from 'react';
import RequestForm from '../features/workflow/RequestForm';
import RequestHistory from '../features/workflow/RequestHistory';

const Dashboard: React.FC = () => {
  return (
    <div className="container dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
      </header>
      
      <main className="dashboard-main">
        <section className="dashboard-section stats">
          <h2>Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Projects</h3>
              <p className="stat-value">0</p>
            </div>
            <div className="stat-card">
              <h3>Active Workflows</h3>
              <p className="stat-value">0</p>
            </div>
            <div className="stat-card">
              <h3>Completed Tasks</h3>
              <p className="stat-value">0</p>
            </div>
          </div>
        </section>

        <section className="dashboard-section submit-request">
          <RequestForm />
        </section>
        <section className="dashboard-section request-history">
          <RequestHistory />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
