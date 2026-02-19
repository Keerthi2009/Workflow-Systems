import { useAppSelector } from './redux';
import type { Role } from '../constants/roles';

export const useAuth = () => {
  const { user, token } = useAppSelector(state => state.auth);

  const roles: Role[] = (user?.role || []) as Role[];
  console.log('roles: ', roles);

  return {
    isAuthenticated: Boolean(token),
    user,
    roles,
    hasRole: (role: Role) => roles.includes(role),
    hasAnyRole: (allowedRoles: Role[]) =>
      allowedRoles.some(r => roles.includes(r))
  };
};
