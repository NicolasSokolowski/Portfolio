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
  const [train, setTrain] = useState("/minitrain.png");

  useEffect(() => {
    document.title = "Projets – Nicolas Sokolowski, Développeur Web Fullstack";
  }, []);

  useEffect(() => {
    const selectTrain = () => {
      const width = window.innerWidth;

      if (width < 768) {
        setTrain("/minitrain.png");
      } else {
        setTrain("/train.png");
      }
    };

    selectTrain();
  }, []);

  // Recalculer les positions des stations à chaque resize
  useEffect(() => {
    const computePositions = () => {
      const width = window.innerWidth;

      if (width < 768) {
        const offsetMiniTrain = -trainWidth * 0.75;
        return [
          offsetMiniTrain,
          width * 0.25 - trainWidth / 2,
          width * 0.75 - trainWidth / 2
        ];
      } else {
        const offset = -trainWidth * 0.25;
        return [
          offset,
          width * 0.5 - trainWidth / 2,
          width * 0.75 - trainWidth / 2
        ];
      }
    };

    const updatePositions = () => {
      const positions = computePositions();
      setStationPositions(positions);
    };

    const selectTrain = () => {
      const width = window.innerWidth;

      if (width < 768) {
        setTrain("/minitrain.png");
      } else {
        setTrain("/train.png");
      }
    };

    updatePositions(); // initial
    window.addEventListener("resize", selectTrain);
    window.addEventListener("resize", updatePositions);
    return () => {
      window.removeEventListener("resize", updatePositions);
      window.removeEventListener("resize", selectTrain);
    };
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
    <section
      className="relative flex h-full translate-y-[-12%] overflow-hidden sm:translate-y-[-8%]"
      aria-labelledby="projects-title"
    >
      <h1 id="projects-title" className="sr-only">
        Mes projets web et réalisations
      </h1>
      <div className="absolute bottom-[15%] w-full sm:top-[11%]">
        <img
          src="/arrowsign.png"
          role="button"
          alt="Flèche directionnelle inversée"
          draggable="false"
          className={`${currentProject === 0 ? "hidden" : "absolute left-0 ml-3 w-14 rotate-180 xs:ml-5 xs:w-20 sm:ml-10 sm:w-24 lg:ml-12"}`}
          onClick={() => moveTrain(currentProject - 1)}
          onKeyDown={(e) => e.key === "Enter" && moveTrain(currentProject - 1)}
        />
        <img
          src="/arrowsign.png"
          alt="Flèche directionnelle"
          role="button"
          draggable="false"
          className={`${currentProject === 2 ? "hidden " : "mr-3 w-14 xs:mr-5 xs:w-20 sm:mr-10 sm:w-24 lg:mr-12"} absolute right-0`}
          onClick={() => moveTrain(currentProject + 1)}
          onKeyDown={(e) => e.key === "Enter" && moveTrain(currentProject + 1)}
        />
      </div>
      <div
        className="flex size-full items-center space-x-4 bg-[url('/fullcontainers.png')] bg-[length:325%] bg-repeat-x transition-all duration-1000 ease-in-out"
        style={{
          backgroundPosition: `${bgPosition} center`
        }}
      >
        {showProjectContent && currentProject === 0 && (
          <article
            aria-labelledby="snapcard-title"
            className="relative flex h-2/3 w-full flex-col items-center justify-center gap-2 bg-anthracite/50 p-2 md:flex-row md:gap-12 lg:items-center"
          >
            <div className="flex h-1/2 w-4/5 items-center justify-center gap-10 xs:gap-16 sm:gap-12 md:w-[30%] md:rounded-2xl">
              <video
                src="/snapcard.mov"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Vidéo de démonstration du projet Snapcard"
                className="w-1/2 rounded-2xl opacity-70 grayscale [mask-image:radial-gradient(circle_at_center,white_40%,transparent_80%)] [mask-position:center]
             [mask-repeat:no-repeat]
             [mask-size:100%_100%] xs:w-40 sm:w-48 md:w-80"
              />
              <h2 className="w-full text-center font-licorice text-5xl text-paper xs:text-8xl sm:text-9xl md:hidden">
                Snapcard
              </h2>
            </div>
            <div className="relative flex h-2/5 w-full flex-col justify-center rounded-xl px-4 text-paper grayscale md:w-1/2 md:translate-y-0 md:justify-center md:rounded-2xl">
              <h2
                id="snapcard-title"
                className="hidden text-center font-licorice text-paper md:block md:text-6xl lg:text-7xl xl:text-8xl"
              >
                Snapcard
              </h2>
              <Link
                to="https://playsnapcard.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visiter le site Snapcard"
                className="absolute right-5 top-[-15%] invert lg:-right-10 lg:-top-1/4"
                draggable="false"
              >
                <img
                  src="/external_link.png"
                  alt="Icon lien externe"
                  draggable="false"
                  className="w-5 md:w-6 lg:w-7 xl:w-8"
                />
              </Link>
              <div className="text-center font-istok text-[0.7rem] font-extrabold xs:text-sm sm:text-base md:px-2 md:text-sm lg:text-base xl:text-xl">
                <p className="md:mt-5 lg:mt-3">
                  Snapcard est un outil d'aide aux révisions de type flashcards.
                  L'idée pour l'utilisateur, est de créer des decks de cartes,
                  puis de renforcer sa mémoire en faisant des entraînements.
                </p>
                <p>
                  Le système réajuste la difficulté et la prochaine occurrence
                  des cartes suivant le ressenti de l'utilisateur et permet de
                  séparer ce qui est assimilé de ce qui ne l'est pas.
                </p>
                <p className="mt-2 md:mt-2 lg:mt-8">Stack technique :</p>
                <p>
                  TypeScript, Node.js, Express, React, Redux, PostgreSQL, Docker
                </p>
              </div>
            </div>
          </article>
        )}
        {showProjectContent && currentProject === 1 && (
          <article
            aria-labelledby="portfolio-title"
            className="relative flex h-2/3 w-full items-center justify-center bg-anthracite/50"
          >
            <div className="flex h-3/4 flex-col justify-center px-5 text-paper">
              <h2
                id="portfolio-title"
                className="flex h-1/3 items-start justify-center text-center font-licorice text-6xl opacity-80 sm:text-7xl md:text-8xl"
              >
                Portfolio
              </h2>
              <div className="px-5 text-center font-istok text-sm font-extrabold opacity-90 sm:text-base md:text-lg lg:text-xl xl:text-2xl">
                <p className="mb-5">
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
          </article>
        )}
        {showProjectContent && currentProject === 2 && (
          <article
            aria-labelledby="empty-title"
            className="relative flex h-2/3 w-full items-center bg-anthracite/50"
          >
            <div className="flex w-full flex-col items-center px-5 text-paper">
              <h2
                id="empty-title"
                className="w-full p-2 text-center font-licorice text-6xl xs:p-8 sm:text-7xl md:text-8xl"
              >
                Ce conteneur est vide...
              </h2>
              <div className="w-2/3 px-5 text-center font-istok text-xs font-extrabold xs:text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl">
                <p className="mt-5">...et il est disponible !</p>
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
                  collaboration.
                </p>
              </div>
            </div>
          </article>
        )}
      </div>

      {/* Rails */}
      <div className="pointer-events-none absolute -bottom-2 h-1/4 max-h-none w-full max-w-none bg-[url('/rails.png')] bg-[length:512px_auto] bg-bottom bg-repeat-x sm:bottom-0" />

      {/* Train */}
      <div
        className="pointer-events-none absolute -bottom-2 sm:bottom-0"
        style={{
          transform: `translateX(${trainPosition}px)`,
          transition: isAnimating
            ? `transform ${transitionDuration}ms ease-in-out`
            : "none"
        }}
      >
        <img
          src={train}
          alt="Image d'un train"
          draggable="false"
          className="max-h-none w-[512px] max-w-none"
        />
      </div>
    </section>
  );
}

export default Projects;
