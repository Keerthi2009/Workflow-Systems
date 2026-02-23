import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { login } from '../features/auth/authSlice';
import { ROLES } from '../constants/roles';


const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { loading, user, token } = useAppSelector(state => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  // ✅ REDIRECT AFTER LOGIN SUCCESS
  useEffect(() => {
    if (token && user) {
      console.log('user: ', user.role?.includes(ROLES.ADMIN));
      if (user.role?.includes(ROLES.ADMIN)) {
        navigate('/admin', { replace: true });
      } else if (user.role.includes(ROLES.MANAGER)) {
        navigate('/manager', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [token, user, navigate]);

  return (
    <main className="login-page">
    <form onSubmit={handleSubmit} className="login-form">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>

    </main>
  );
};



export default Login;
