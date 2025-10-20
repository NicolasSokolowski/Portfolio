import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Header from "./Header";

function AppLayout() {
  return (
    <div className="relative h-screen-dvh overflow-y-auto bg-paper">
      <Header />
      <main className="h-[88%]">
        <Outlet />
      </main>
      <NavBar />
    </div>
  );
}

export default AppLayout;
