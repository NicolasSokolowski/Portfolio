function NavBar() {
  return (
    <div className="fixed bottom-0 w-full">
      <nav className="h-20 w-full">
        <ol className="mx-8 flex h-20 items-center justify-between font-istok text-2xl font-extrabold text-ice">
          <li className="flex h-full items-center">HOME</li>
          <li className="flex h-full items-center">PARCOURS</li>
          <li className="flex h-full items-center">COMPÉTENCES</li>
          <li className="flex h-full items-center">PROJETS</li>
          <li className="flex h-full items-center">CONTACTS</li>
          <li className="flex h-full items-center">CV</li>
        </ol>
      </nav>
    </div>
  );
}

export default NavBar;
