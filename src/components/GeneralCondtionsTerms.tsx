function GeneralCondtionsTerms() {
  return (
    <div className="h-full text-xl">
      <h3 className="text-center text-6xl font-extrabold">
        Conditions générales d'utilisation
      </h3>
      <section className="mt-10">
        <h4 className="text-2xl font-bold">1. Object</h4>
        <p className="mt-2">
          Les présentes conditions ont pour objet de définir les modalités
          d’accès et d’utilisation du site.
        </p>
      </section>

      <section className="mt-10">
        <h4 className="text-2xl font-bold">2. Accès au site</h4>
        <p className="mt-2">L’accès au site est libre et gratuit.</p>
        <p>
          L’utilisateur s’engage à ne pas perturber le bon fonctionnement du
          site.
        </p>
      </section>

      <section className="mt-10">
        <h4 className="text-2xl font-bold">3. Formulaire de contact</h4>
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

      <section className="mt-10">
        <h4 className="text-2xl font-bold">4. Responsabilité</h4>
        <p className="mt-2">
          L’éditeur du site ne saurait être tenu responsable en cas de
          défaillance technique ou d’erreur d’affichage.
        </p>
      </section>

      <section className="mt-10 pb-[2%]">
        <h4 className="text-2xl font-bold">5. Modification des CGU</h4>
        <p className="mt-2">
          L’éditeur se réserve le droit de modifier ces conditions à tout
          moment.
        </p>
        <p>L’utilisateur est invité à les consulter régulièrement.</p>
      </section>
    </div>
  );
}

export default GeneralCondtionsTerms;
