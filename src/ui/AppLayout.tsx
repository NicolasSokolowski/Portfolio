import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

function AppLayout() {
  return (
    <div className="h-screen-dvh bg-black-ice">
      <Outlet />
      <NavBar />
    </div>
  );
}

export default AppLayout;
