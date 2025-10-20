import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Services – Nicolas Sokolowski, Développeur Web Fullstack";
  }, []);

  return (
    <section className="h-full sm:flex" aria-labelledby="services-title">
      <h1 id="services-title" className="sr-only">
        Mes services de développement web
      </h1>
      <div className="flex flex-col items-center justify-center">
        <div className="flex h-2/3 flex-col items-center justify-center sm:flex-row">
          <div className="flex w-1/2 items-center sm:hidden">
            <img src="/sokologo.png" alt="Sokolo Lab logo" draggable="false" />
          </div>
          <article
            aria-labelledby="services-heading"
            className="flex h-full items-center justify-center pb-20 sm:w-1/2 sm:pb-0"
          >
            <div className="flex h-full w-4/5 flex-col items-center gap-8 text-anthracite sm:h-auto sm:justify-center lg:gap-10 xl:gap-12">
              <h2
                id="services-heading"
                className="text-center font-licorice text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl"
              >
                Mes services
              </h2>
              <div className="h-full">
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
                    spécifiques ? Je m'adapte pour satisfaire vos besoins.
                  </p>
                  <div
                    aria-labelledby="stack-title"
                    className="text-start sm:text-sm md:text-base"
                  >
                    <h3
                      id="stack-title"
                      className="font-bold text-anthracite lg:mt-3 xl:mt-5"
                    >
                      Stack technique :
                    </h3>
                    <ul className="mt-2 list-disc space-y-1 pl-4">
                      <li>
                        <strong>Backend :</strong> TypeScript, Node.js, Express,
                        ORM, API/REST, CRUD, JSON Web Token, GraphQL (Apollo
                        Server)
                      </li>
                      <li>
                        <strong>Frontend :</strong> React, Redux, HTML/CSS,
                        TailwindCSS, MUI, GraphQL (Apollo Client)
                      </li>
                      <li>
                        <strong>Bases de données :</strong> PostgreSQL, MySQL,
                        MongoDB, SQLite, Redis
                      </li>
                      <li>
                        <strong>DevOps :</strong> Docker, CI/CD, Caddy, Nginx,
                        Git, GitHub, Husky
                      </li>
                      <li>
                        <strong>Tests :</strong> Jest, Playwright, tests
                        unitaires, d’intégration et E2E
                      </li>
                      <li>
                        <strong>Autres :</strong> Méthodologie agile (Scrum),
                        UML, Merise...
                      </li>
                    </ul>
                  </div>
                  <button
                    type="button"
                    className="mr-4 mt-2 text-end text-blue-400"
                    onClick={() => navigate("/contact")}
                    aria-label="Aller à la page de contact"
                    draggable="false"
                  >
                    Me contacter
                  </button>
                </div>
              </div>
            </div>
          </article>
          <div className="hidden w-1/2 items-center justify-center sm:flex">
            <img src="/sokologo.png" alt="Sokolo Lab logo" draggable="false" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
