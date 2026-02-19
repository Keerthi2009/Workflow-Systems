

import './App.css';
import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from './hooks/redux';
import { logout, rehydrateUser } from './features/auth/authSlice';
import AppRoutes from './routes/AppRoutes';

const INACTIVITY_LIMIT = 30 * 60 * 1000; // 30 minutes

const App = () => {
  const dispatch = useAppDispatch();
  const { token, user } = useAppSelector(state => state.auth);
    // Rehydrate user from token on app load
    useEffect(() => {
      if (token && !user) {
        dispatch(rehydrateUser());
      }
    }, [token, user, dispatch]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!token) return;
    const resetTimer = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        dispatch(logout());
        window.location.href = '/login';
      }, INACTIVITY_LIMIT);
    };
    const events = ['mousemove', 'keydown', 'mousedown', 'touchstart'];
    events.forEach(e => window.addEventListener(e, resetTimer));
    resetTimer();
    return () => {
      if (timer.current) clearTimeout(timer.current);
      events.forEach(e => window.removeEventListener(e, resetTimer));
    };
  }, [token, dispatch]);

  return <AppRoutes />;
};

export default App;
