import { Navigate, useLocation, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import type { Role } from "../constants/roles";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import Toast from "../components/common/Toast";
import Sidebar from "../components/common/Sidebar";

interface Props {
  allowedRoles: Role[];
  children: ReactNode;
}

const RoleProtectedRoute = ({ allowedRoles, children }: Props) => {
  const { isAuthenticated, hasAnyRole, user, roles } = useAuth();
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isAuthenticated && !hasAnyRole(allowedRoles)) {
      setShowToast(true);
      // Redirect to role dashboard if user has a role, else to login
      if (roles.includes("ADMIN")) {
        setTimeout(() => navigate("/admin", { replace: true }), 2000);
      } else if (roles.includes("MANAGER")) {
        setTimeout(() => navigate("/manager", { replace: true }), 2000);
      } else {
        setTimeout(() => navigate("/login", { replace: true }), 2000);
      }
    }
  }, [isAuthenticated, allowedRoles, hasAnyRole, roles, navigate]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (!hasAnyRole(allowedRoles)) {
    return (
      <>
        {showToast && (
          <Toast
            message="You are not authorized for this page."
            onClose={() => setShowToast(false)}
          />
        )}
      </>
    );
  }
  return (
    <div>
      <Sidebar />

      {children}
    </div>
  );
};

export default RoleProtectedRoute;
