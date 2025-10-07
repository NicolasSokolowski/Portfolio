import { useNavigate } from "react-router-dom";

function Aboutme() {
  const navigate = useNavigate();

  return (
    <div className="h-[92%]">
      <div className="flex h-full flex-col justify-center">
        <div className="flex h-2/3 justify-center">
          <div className="flex h-full w-1/2 items-center justify-center">
            <img
              src="/sokolo_coding.png"
              className=""
              alt="Dessin de Nicolas devant son PC"
              draggable="false"
            />
          </div>
          <div className="w-1/2">
            <div className="flex size-full flex-col gap-20 text-anthracite">
              <h2 className="text-center font-licorice text-9xl">
                À propos de moi
              </h2>
              <div className="mx-36 flex w-3/4 flex-col font-istok text-2xl">
                <div>
                  Développeur web de formation, j’interviens dans la conception
                  et la réalisation de solutions numériques adaptées aux besoins
                  de chaque projet.
                </div>
                <div className="mt-5">
                  Mon parcours inclut également une expérience dans la
                  logistique et plus particulièrement le secteur du e-commerce,
                  où j’ai occupé des postes axés sur la résolution de problèmes
                  et le management d’équipe, ce qui m’a permis d’acquérir
                  rigueur, réactivité et sens de l’organisation.
                </div>
                <div className="mt-5">
                  Je propose désormais mes compétences pour vous accompagner
                  dans la réalisation de vos projets numériques, qu’ils soient
                  encore en phase de conception ou déjà avancés.
                </div>
                <button
                  className="mr-4 mt-2 text-end text-blue-400"
                  onClick={() => navigate("/services")}
                >
                  En savoir plus
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Aboutme;
