import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="z-50 h-24 w-full sm:h-[8%]">
      <nav className="relative size-full">
        <div className="flex h-full flex-col items-center justify-center bg-paper px-8 font-istok text-xs font-extrabold text-anthracite sm:flex-row sm:justify-between sm:text-base lg:text-xl xl:text-2xl">
          <h1 className="flex items-center">NICOLAS SOKOLOWSKI</h1>
          <nav
            className="z-50 flex items-center gap-2 p-1 sm:p-0"
            aria-label="Liens vers mes profils externes et les conditions du site"
          >
            <Link
              to="https://github.com/nicolasSokolowski"
              target="_blank"
              rel="noopener noreferrer"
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
              rel="noopener noreferrer"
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
            <Link
              to="/tos"
              aria-label="Lien vers les documents du site"
              draggable="false"
            >
              <img
                src="/tos_icon.png"
                alt="ToS logo"
                draggable="false"
                className="w-[1.85rem] outline-none transition-transform duration-300 ease-out [filter:grayscale(100%)_contrast(200%)] hover:scale-110 sm:w-10 xl:w-[2.9rem]"
              />
            </Link>
          </nav>
          <h2 className="z-50 flex items-center">DÉVELOPPEUR FULLSTACK</h2>
        </div>
      </nav>
    </div>
  );
}

export default Header;
