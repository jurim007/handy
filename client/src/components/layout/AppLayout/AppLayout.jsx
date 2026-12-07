// components/layout/AppLayout.jsx
import "./AppLayout.css";
import { Outlet } from "react-router-dom";
import PageBackground from "../PageBackground/PageBackground";
import Header from "../Header/Header";
import BottomNav from "../BottomNav/BottomNav";

const AppLayout = ({ navItems }) => {
  return (
    <div className="relative min-h-screen">
      <PageBackground />
      <Header navItems={navItems} />
      <main className="relative z-10 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-0">
        <Outlet />
      </main>
      <BottomNav navItems={navItems} />
    </div>
  );
};

export default AppLayout;
