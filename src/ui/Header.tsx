/* eslint-disable tailwindcss/migration-from-tailwind-2 */
function Header() {
  return (
    <div className="fixed top-0 z-50 h-[8%] w-full">
      <nav className="size-full">
        <ol className="mx-8 flex h-full items-center justify-between bg-paper bg-opacity-40 font-istok text-2xl font-extrabold text-anthracite">
          <li className="flex h-full items-center">DÉVELOPPEUR FULLSTACK</li>
          <li className="flex h-full items-center">
            TYPESCRIPT NODE.JS / REACT
          </li>
        </ol>
      </nav>
    </div>
  );
}

export default Header;
