import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { logout } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className="sidebar"
      style={{
        width: 220,
        background: "#f6f8fa",
        minHeight: "100vh",
        padding: "2rem 1rem",
        boxShadow: "2px 0 8px rgba(100,108,255,0.04)",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        zIndex: 10,
      }}
    >
      <h2 style={{ color: "#646cff", marginBottom: "2rem" }}>Workflow</h2>
      <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {user?.role?.includes("ADMIN") && (
          <button onClick={() => navigate("/admin")}>Admin Dashboard</button>
        )}
        {user?.role?.includes("MANAGER") && (
          <button onClick={() => navigate("/manager")}>
            Manager Dashboard
          </button>
        )}
        <button onClick={() => navigate("/")}>User Dashboard</button>
      </nav>
      <div style={{ flex: 0.8 }} />
      <button
        onClick={handleLogout}
        style={{ background: "#646cff", color: "#fff", fontWeight: 600 }}
      >
        Log Out
      </button>
    </aside>
  );
};

export default Sidebar;
