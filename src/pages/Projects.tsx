import { useEffect, useState } from "react";

const trainWidth = 512;
const transitionDuration = 2000;

function Projects() {
  const [currentProject, setCurrentProject] = useState(0);
  const [trainPosition, setTrainPosition] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [stationPositions, setStationPositions] = useState<number[]>([]);
  const [bgPosition, setBgPosition] = useState("center");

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
    const positions = ["0%", "50%", "98%"];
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

    if (nextStation > currentStation) {
      setIsAnimating(true);
      setTrainPosition(nextStation);
      setCurrentProject(nextProject);
    } else {
      // Sortie du train à droite
      setIsAnimating(true);
      setTrainPosition(window.innerWidth + trainWidth);

      setTimeout(() => {
        setIsAnimating(false);
        setTrainPosition(-trainWidth); // Reset du train à gauche
        setCurrentProject(nextProject);

        setTimeout(() => {
          setIsAnimating(true);
          setTrainPosition(stationPositions[nextProject]); // Avance jusqu'au projet sélectionné
        }, 50);
      }, transitionDuration);
    }
  };

  return (
    <div className="relative h-[92%] overflow-hidden">
      <div
        className="z-10 flex size-full items-center justify-center space-x-4 bg-[url('/fullcontainers.png')] 
                   bg-[length:300%] bg-repeat-x transition-all duration-1000 ease-in-out"
        style={{
          backgroundPosition: `${bgPosition} center`
        }}
      >
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            onClick={() => moveTrain(index)}
            className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            Projet {index + 1}
          </button>
        ))}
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
          alt="Sokolo"
          draggable="false"
          className="w-[512px]"
        />
      </div>
    </div>
  );
}

export default Projects;
