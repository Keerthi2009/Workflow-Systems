import type { ReactNode } from 'react';
import NavBar from '../components/common/NavBar';

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <NavBar />
      <main>{children}</main>
    </>
  );
};

export default MainLayout;
