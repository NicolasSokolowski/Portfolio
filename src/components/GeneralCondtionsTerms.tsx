function GeneralCondtionsTerms() {
  return (
    <article className="text-sm sm:text-base lg:text-lg xl:text-xl">
      <h1 className="text-center text-3xl font-extrabold sm:text-4xl lg:text-5xl xl:text-6xl">
        Conditions générales d'utilisation
      </h1>
      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          1. Object
        </h4>
        <p className="mt-2">
          Les présentes conditions ont pour objet de définir les modalités
          d’accès et d’utilisation du site.
        </p>
      </section>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          2. Accès au site
        </h4>
        <p className="mt-2">L’accès au site est libre et gratuit.</p>
        <p>
          L’utilisateur s’engage à ne pas perturber le bon fonctionnement du
          site.
        </p>
      </section>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          3. Formulaire de contact
        </h4>
        <p className="mt-2">
          Le site propose un formulaire permettant de contacter l’éditeur.
        </p>
        <p>
          Ce formulaire transmet les informations saisies (sujet, message,
          email) via le service EmailJS.
        </p>
        <p>
          Ces données ne sont pas stockées sur le serveur du site et ne sont
          utilisées que pour répondre à la demande de contact.
        </p>
      </section>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          4. Responsabilité
        </h4>
        <p className="mt-2">
          L’éditeur du site ne saurait être tenu responsable en cas de
          défaillance technique ou d’erreur d’affichage.
        </p>
      </section>

      <section className="mt-5 pb-[2%] sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          5. Modification des CGU
        </h4>
        <p className="mt-2">
          L’éditeur se réserve le droit de modifier ces conditions à tout
          moment.
        </p>
        <p>L’utilisateur est invité à les consulter régulièrement.</p>
      </section>
    </article>
  );
}

export default GeneralCondtionsTerms;
