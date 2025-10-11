/* eslint-disable tailwindcss/migration-from-tailwind-2 */
import { useNavigate } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 z-30 h-[8%] w-full">
      <nav className="size-full">
        <div className="flex h-full items-center justify-between bg-paper bg-opacity-40 px-5 font-istok text-xs font-extrabold text-anthracite xs:px-8 xs:text-sm lg:text-xl xl:text-2xl">
          <button
            className="flex h-full items-center"
            onClick={() => navigate("/home")}
          >
            HOME
          </button>
          <button
            className="flex h-full items-center"
            onClick={() => navigate("/aboutme")}
          >
            QUI SUIS-JE ?
          </button>
          <button
            className="flex h-full items-center"
            onClick={() => navigate("/projects")}
          >
            PROJETS
          </button>
          <button
            className="flex h-full items-center"
            onClick={() => navigate("/services")}
          >
            SERVICES
          </button>
          <button
            className="flex h-full items-center"
            onClick={() => navigate("/contact")}
          >
            CONTACT
          </button>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
