/* eslint-disable tailwindcss/migration-from-tailwind-2 */
function NavBar() {
  return (
    <div className="fixed bottom-0 z-50 h-[8%] w-full">
      <nav className="size-full">
        <ol className="mx-8 flex h-full items-center justify-between bg-paper bg-opacity-40 font-istok text-2xl font-extrabold text-anthracite">
          <li className="flex h-full items-center">HOME</li>
          <li className="flex h-full items-center">QUI SUIS-JE ?</li>
          <li className="flex h-full items-center">PROJETS</li>
          <li className="flex h-full items-center">CONTACT</li>
          <li className="flex h-full items-center">CV</li>
        </ol>
      </nav>
    </div>
  );
}

export default NavBar;
