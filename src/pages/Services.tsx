import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();

  return (
    <div className="h-[92%]">
      <div className="flex h-full flex-col justify-center">
        <div className="mt-32 flex h-2/3 flex-col items-center justify-center sm:flex-row">
          <div className="flex w-1/2 items-center sm:hidden">
            <img src="/sokologo.png" alt="Sokolo Lab logo" draggable="false" />
          </div>
          <div className="flex h-full items-center justify-center sm:w-1/2">
            <div className="flex h-full w-4/5 flex-col items-center gap-8 text-anthracite sm:h-auto sm:justify-center lg:gap-10 xl:gap-12">
              <h2 className="text-center font-licorice text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl">
                Mes services
              </h2>
              <div className="h-[65%] overflow-hidden overflow-y-auto sm:h-full">
                <div className="flex w-full flex-col text-center font-istok sm:text-sm md:text-base xl:text-lg">
                  <p>
                    Vous souhaitez développer votre visibilité ou celle de votre
                    entreprise ?
                  </p>
                  <p className="lg:mt-3 xl:xl:mt-5">
                    Je vous accompagne dans la réalisation de votre site
                    internet, de votre application web ou tout autre type de
                    projet.
                  </p>
                  <p className="lg:mt-3 xl:mt-5">
                    Frontend, backend ou bien fullstack, je travaille
                    principalement en TypeScript avec Node.js, Express et React.
                  </p>
                  <p className="lg:mt-3 xl:mt-5">
                    Votre projet est déjà avancé et vous utilisez des librairies
                    spécifiques ? Je m'adapte pour satisfaire votre besoin.
                  </p>
                  <div className="text-start sm:text-sm md:text-base">
                    <p className="lg:mt-3 xl:mt-5">Stack :</p>
                    <p>
                      - Backend : TypeScript, Node.js, Express, ORM, API/REST,
                      CRUD, jsonwebtoken, GraphQL (Apollo Server)
                    </p>
                    <p>
                      - Frontend : React, Redux, HTML/CSS, TailwindCSS, MUI,
                      GraphQL (Apollo Client)
                    </p>
                    <p>
                      - Gestion de base de données : PostgreSQL, MySQL, mongoDB,
                      SQLite, Redis
                    </p>
                    <p>
                      - DevOps : Docker, CI/CD, Caddy, Nginx, Git, Github, Husky
                    </p>
                    <p>
                      - Testing : Jest, Playwright, tests unitaires,
                      d'intégration et E2E
                    </p>
                    <p>- Autres : agile SCRUM, UML, Merise...</p>
                  </div>
                  <button
                    className="mr-4 mt-2 text-end text-blue-400"
                    onClick={() => navigate("/contact")}
                  >
                    Me contacter
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden w-1/2 items-center justify-center sm:flex">
            <img src="/sokologo.png" alt="Sokolo Lab logo" draggable="false" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
