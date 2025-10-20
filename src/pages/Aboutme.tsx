import { useEffect } from "react";
import { Link } from "react-router-dom";

function Aboutme() {
  useEffect(() => {
    document.title =
      "À propos de moi – Nicolas Sokolowski, Développeur Web Fullstack";
  }, []);

  return (
    <div className="h-full sm:flex sm:items-center sm:justify-center">
      <section
        className="flex flex-col sm:flex-row sm:items-center sm:justify-center"
        aria-labelledby="about-title"
      >
        <div className="flex justify-center sm:w-1/2">
          <img
            src="/sokolo_coding.png"
            alt="Dessin de Nicolas Sokolowski devant son PC"
            draggable="false"
            className="h-auto max-w-full"
          />
        </div>
        <div className="flex flex-col items-center px-5 text-center sm:w-3/4">
          <div className="flex flex-col gap-6 pb-20 text-anthracite sm:w-3/4 sm:gap-12 sm:pb-0 md:gap-8 lg:gap-14">
            <h1
              id="about-title"
              className="font-licorice text-4xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
            >
              À propos de moi
            </h1>

            <div className="mx-1 flex flex-col font-istok sm:text-sm md:text-sm xl:text-xl 2xl:text-2xl">
              <p>
                Développeur web de formation, j’interviens dans la conception et
                la réalisation de solutions numériques adaptées aux besoins de
                chaque projet.
              </p>
              <p className="mt-2">
                Mon parcours inclut également une expérience dans la logistique
                et plus particulièrement le secteur du e-commerce, où j’ai
                occupé des postes axés sur la résolution de problèmes et le
                management d’équipe, ce qui m’a permis d’acquérir rigueur,
                réactivité et sens de l’organisation.
              </p>
              <p className="mt-2">
                Je propose désormais mes compétences pour vous accompagner dans
                la réalisation de vos projets numériques, qu’ils soient encore
                en phase de conception ou déjà avancés.
              </p>

              <Link
                to="/services"
                className="mr-4 mt-4 text-blue-400"
                draggable="false"
              >
                En savoir plus sur mes services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Aboutme;
