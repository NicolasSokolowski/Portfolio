/* eslint-disable tailwindcss/migration-from-tailwind-2 */
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="fixed top-6 z-50 w-full sm:top-0 sm:h-[8%]">
      <nav className="size-full">
        <ol className="flex h-full flex-col items-center justify-center bg-paper bg-opacity-40 px-8 font-istok text-xs font-extrabold text-anthracite sm:flex-row sm:justify-between sm:text-base lg:text-xl xl:text-2xl">
          <li className="flex h-full items-center">DÉVELOPPEUR FULLSTACK</li>
          <li className="flex items-center gap-2 p-1 sm:p-0">
            <Link
              to="https://github.com/nicolasSokolowski"
              target="_blank"
              aria-label="Lien vers mon profil Github"
              draggable="false"
            >
              <img
                src="/githublogo.png"
                alt="Github logo"
                draggable="false"
                className="w-8 outline-none grayscale transition-transform duration-300 ease-out hover:scale-110 sm:w-[2.6rem] xl:w-12"
              />
            </Link>
            <Link
              to="https://linkedin.com/in/nicolas-sokolowski-dev/"
              target="_blank"
              aria-label="Lien vers mon profil LinkedIn"
              draggable="false"
            >
              <img
                src="/linkedinlogo.png"
                alt="LinkedIn logo"
                draggable="false"
                className="w-6 outline-none transition-transform duration-300 ease-out [filter:grayscale(100%)_contrast(200%)] hover:scale-110 sm:w-8 xl:w-[2.4rem]"
              />
            </Link>
          </li>
          <li className="flex h-full items-center">
            TYPESCRIPT NODE.JS / REACT
          </li>
        </ol>
      </nav>
    </div>
  );
}

export default Header;
