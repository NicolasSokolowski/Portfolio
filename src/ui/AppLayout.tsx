import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Header from "./Header";

function AppLayout() {
  return (
    <div className="relative h-screen-dvh overflow-hidden overflow-y-auto bg-paper">
      <Header />
      <div className="h-[88%]">
        <Outlet />
      </div>
      <NavBar />
    </div>
  );
}

export default AppLayout;
