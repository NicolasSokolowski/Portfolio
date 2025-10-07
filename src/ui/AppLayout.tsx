import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Header from "./Header";

function AppLayout() {
  return (
    <div className="relative h-screen-dvh overflow-hidden bg-paper">
      <Header />
      <Outlet />
      <NavBar />
    </div>
  );
}

export default AppLayout;
