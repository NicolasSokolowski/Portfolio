import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();

  return (
    <div className="h-[92%]">
      <div className="flex h-full flex-col justify-center">
        <div className="flex h-2/3 justify-center">
          <div className="w-1/2">
            <div className="flex size-full flex-col gap-12 text-anthracite">
              <h2 className="text-center font-licorice text-9xl">
                Mes services
              </h2>
              <div className="mx-36 flex w-3/4 flex-col font-istok text-2xl">
                <p>
                  Vous souhaitez développer votre visibilité ou celle de votre
                  entreprise ?
                </p>
                <p className="mt-5">
                  Je vous accompagne dans la réalisation de votre site internet,
                  de votre application web ou tout autre type de projet.
                </p>
                <p className="mt-5">
                  Frontend, backend ou bien fullstack, je travaille
                  principalement en TypeScript avec Node.js, Express et React.
                </p>
                <p className="mt-5">
                  Votre projet est déjà avancé et vous utilisez des librairies
                  spécifiques ? Je m'adapte pour satisfaire votre besoin.
                </p>
                <div className="text-lg">
                  <p className="mt-5">Stack :</p>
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
                    - Testing : Jest, Playwright, tests unitaires, d'intégration
                    et E2E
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
          <div className="flex h-full w-1/2 items-center justify-center">
            <img
              src="/sokologo.png"
              className=""
              alt="Sokolo"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
