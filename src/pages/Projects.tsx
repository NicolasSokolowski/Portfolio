/* eslint-disable tailwindcss/classnames-order */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const trainWidth = 512;
const transitionDuration = 2000;

function Projects() {
  const [currentProject, setCurrentProject] = useState(0);
  const [trainPosition, setTrainPosition] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [stationPositions, setStationPositions] = useState<number[]>([]);
  const [bgPosition, setBgPosition] = useState("center");
  const [showProjectContent, setShowProjectContent] = useState(true);

  // Recalculer les positions des stations à chaque resize
  useEffect(() => {
    const computePositions = () => {
      const width = window.innerWidth;
      return [0, width * 0.5 - trainWidth / 2, width * 0.8 - trainWidth / 2];
    };

    const updatePositions = () => {
      const positions = computePositions();
      setStationPositions(positions);
    };

    updatePositions(); // initial
    window.addEventListener("resize", updatePositions);
    return () => window.removeEventListener("resize", updatePositions);
  }, []);

  // Déplacement du fond selon le projet courant
  useEffect(() => {
    const positions = ["3%", "50%", "95%"];
    setBgPosition(positions[currentProject] || "center");
  }, [currentProject]);

  // Mettre à jour la position initiale du train quand les stations sont prêtes
  useEffect(() => {
    if (stationPositions.length > 0) {
      setIsAnimating(false);
      setTrainPosition(stationPositions[currentProject]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stationPositions]);

  const moveTrain = (nextProject: number) => {
    if (nextProject === currentProject || stationPositions.length === 0) return;

    const currentStation = stationPositions[currentProject];
    const nextStation = stationPositions[nextProject];

    setShowProjectContent(false); // Masquer le contenu pendant le mouvement

    if (nextStation > currentStation) {
      // Train avance normalement
      setIsAnimating(true);
      setTrainPosition(nextStation);

      // Afficher le contenu après la fin de l'animation
      setTimeout(() => setShowProjectContent(true), transitionDuration);
      setCurrentProject(nextProject);
    } else {
      // Sortie du train à droite
      setIsAnimating(true);
      setTrainPosition(window.innerWidth + trainWidth);

      setTimeout(() => {
        setIsAnimating(false);
        setTrainPosition(-trainWidth);
        setCurrentProject(nextProject);

        setTimeout(() => {
          setIsAnimating(true);
          setTrainPosition(stationPositions[nextProject]);

          setTimeout(() => setShowProjectContent(true), transitionDuration);
        }, 50);
      }, transitionDuration);
    }
  };

  return (
    <div className="relative h-[92%] overflow-hidden">
      <div className="absolute top-28 w-full ">
        <img
          src="/arrowsign.png"
          alt="Flèche directionnelle inversée"
          draggable="false"
          className={`${currentProject === 0 ? "hidden" : "absolute left-0 ml-12 w-28 rotate-180"}`}
          onClick={() => moveTrain(currentProject - 1)}
        />
        <img
          src="/arrowsign.png"
          alt="Flèche directionnelle"
          draggable="false"
          className={`${currentProject === 2 ? "hidden " : "mr-12 w-28"} absolute right-0`}
          onClick={() => moveTrain(currentProject + 1)}
        />
      </div>
      <div
        className="items-center z-10 flex size-full space-x-4 bg-[url('/fullcontainers.png')] bg-[length:325%] bg-repeat-x transition-all duration-1000 ease-in-out"
        style={{
          backgroundPosition: `${bgPosition} center`
        }}
      >
        {showProjectContent && currentProject === 0 && (
          <div className="relative flex w-full h-80 items-center justify-center">
            <div className="absolute right-20 -top-12">
              <img
                src="/sokologo.png"
                alt="Sokolo Lab logo"
                draggable="false"
                className="w-80 mix-blend-overlay"
              />
            </div>
            <div className="mb-24 h-80 w-1/5 opacity-80">
              <video
                src="/snapcard.mov"
                autoPlay
                loop
                muted
                playsInline
                className="size-full object-contain grayscale [mask-image:radial-gradient(circle_at_center,black_40%,transparent_100%)] [mask-position:center] [mask-repeat:no-repeat]"
              />
            </div>
            <div className="relative mb-24 flex h-80 w-1/2 flex-col px-5 text-anthracite">
              <h3 className="bg-[radial-gradient(circle_at_center,_rgba(171,171,171,0.4)_80%,_transparent_100%)] text-center font-licorice text-8xl">
                Snapcard
              </h3>
              <Link
                to="https://playsnapcard.com"
                target="_blank"
                className="absolute right-12 top-2"
              >
                <img
                  src="/external_link.png"
                  alt="Icon lien externe"
                  draggable="false"
                  className="w-8 opacity-60"
                />
              </Link>
              <div className="bg-[radial-gradient(circle_at_center,_rgba(171,171,171,0.4)_80%,_transparent_100%)] px-5 font-istok text-lg font-extrabold">
                <p className="mt-5">
                  Snapcard est un outil d'aide aux révisions de type flashcards.
                  L'idée pour l'utilisateur, est de créer des decks de cartes,
                  puis de renforcer sa mémoire en faisant des entraînements.
                </p>
                <p>
                  Le système réajuste la difficulté et la prochaine occurrence
                  des cartes suivant le ressenti de l'utilisateur et permet de
                  séparer ce qui est assimilé de ce qui ne l'est pas.
                </p>
                <p className="mt-8">Stack technique :</p>
                <p>
                  TypeScript, Node.js, Express, React, Redux, PostgreSQL, Docker
                </p>
              </div>
            </div>
          </div>
        )}
        {showProjectContent && currentProject === 1 && (
          <div className="relative flex w-full items-center justify-center">
            <div className="absolute right-28 top-2">
              <img
                src="/sokologo.png"
                alt="Sokolo Lab logo"
                draggable="false"
                className="w-80 invert mix-blend-overlay"
              />
            </div>
            <div className="absolute left-28 top-2">
              <img
                src="/sokologo.png"
                alt="Sokolo Lab logo"
                draggable="false"
                className="w-80 invert mix-blend-overlay"
              />
            </div>
            <div className="mb-24 flex h-96 w-1/2 flex-col px-5 text-paper">
              <h3 className="text-center font-licorice text-8xl h-28 opacity-80">
                Portfolio
              </h3>
              <div className="px-5 font-istok text-lg font-extrabold opacity-90">
                <p className="mt-5">
                  Ce portfolio centralise mes projets et sert de carte de visite
                  digitale. Réalisé avec React, TypeScript et Tailwind CSS, il
                  propose une navigation fluide et des animations interactives.
                  L’interface met en valeur ma créativité tout en offrant une
                  expérience utilisateur moderne et immersive.
                </p>
                <p className="mt-8">Stack technique :</p>
                <p>TypeScript, React, TailwindCSS</p>
              </div>
            </div>
          </div>
        )}
        {showProjectContent && currentProject === 2 && (
          <div className="relative flex w-full items-center justify-center">
            <div className="absolute left-28 -top-6">
              <img
                src="/sokologo.png"
                alt="Sokolo Lab logo"
                draggable="false"
                className="w-80 mix-blend-overlay"
              />
            </div>
            <div className="absolute right-28 -top-6">
              <img
                src="/sokologo.png"
                alt="Sokolo Lab logo"
                draggable="false"
                className="w-80 mix-blend-overlay"
              />
            </div>
            <div className="items-center mb-20 flex h-64 w-1/2 flex-col px-5 text-anthracite">
              <h3 className="bg-[radial-gradient(circle_at_center,_rgba(171,171,171,0.60)_80%,_transparent_100%)] text-center font-licorice text-8xl h-28 w-full">
                Ce conteneur est vide...
              </h3>
              <div className="bg-[radial-gradient(circle_at_center,_rgba(171,171,171,0.60)_80%,_transparent_100%)] px-5 font-istok text-lg font-extrabold w-full">
                <p className="mt-2">...et il est disponible !</p>
                <p>
                  Vous avez un projet et souhaitez un accompagnement sur la
                  conception, le développement et le déploiement de votre site
                  internet ?
                </p>
                <p>
                  Je vous propose mes services afin de concrétiser votre projet
                  dans les meilleures conditions.
                </p>
                <p>
                  Je reste également disponible pour toute autre mission ou
                  collaboration..
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Rails */}
      <div className="absolute bottom-0 h-1/4 w-full bg-[url('/rails.png')] bg-[length:512px_auto] bg-bottom bg-repeat-x" />

      {/* Train */}
      <div
        className="pointer-events-none absolute bottom-0"
        style={{
          transform: `translateX(${trainPosition}px)`,
          transition: isAnimating
            ? `transform ${transitionDuration}ms ease-in-out`
            : "none"
        }}
      >
        <img
          src="/train.png"
          alt="Image d'un train"
          draggable="false"
          className="w-[512px]"
        />
      </div>
    </div>
  );
}

export default Projects;
