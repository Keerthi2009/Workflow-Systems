import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../constants/roles';

const NavBar = () => {
  const { hasRole } = useAuth();

  return (
    <nav>
      {hasRole(ROLES.ADMIN) && <Link to="/admin">Admin</Link>}
      {hasRole(ROLES.MANAGER) && <Link to="/manager">Manager</Link>}
    </nav>
  );
};

export default NavBar;
