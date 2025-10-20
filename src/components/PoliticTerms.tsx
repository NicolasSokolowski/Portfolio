function PoliticTerms() {
  return (
    <article className="text-sm sm:text-base lg:text-lg xl:text-xl">
      <h1 className="text-center text-3xl font-extrabold sm:text-4xl lg:text-5xl xl:text-6xl">
        Politique de confidentialité
      </h1>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          1. Collecte des données
        </h4>
        <p className="mt-2">
          Ce site ne collecte ni ne stocke de données personnelles.
        </p>
        <p>
          Les seules informations transmises le sont via le formulaire de
          contact, afin d’envoyer un e-mail à l’éditeur à l’aide du service
          EmailJS.
        </p>
      </section>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          2. Finalité
        </h4>
        <p className="mt-2">
          Les données (nom, e-mail, message) sont utilisées uniquement pour
          répondre à la demande de contact. Elles ne sont pas enregistrées ni
          partagées avec des tiers.
        </p>
      </section>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          3. Service tiers : EmailJS
        </h4>
        <p className="mt-2">
          L’envoi du message est géré par EmailJS, un service externe.
        </p>
        <p>
          Les données transmises sont traitées temporairement et uniquement pour
          permettre l’envoi du message.
        </p>
        <p>Consulter la politique de confidentialité d’EmailJS :</p>
        <p>
          <a
            href="https://www.emailjs.com/legal/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400"
          >
            https://www.emailjs.com/legal/privacy-policy/
          </a>
        </p>
      </section>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          4. Sécurité
        </h4>
        <p className="mt-2">La connexion au site est sécurisée (HTTPS).</p>
        <p>Aucune donnée sensible n’est demandée.</p>
      </section>

      <section className="mt-5 pb-[2%] sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          5. Droits des utilisateurs
        </h4>
        <p className="mt-2">
          Conformément au Règlement Général sur la Protection des Données
          (RGPD), l’utilisateur peut contacter l’éditeur pour toute question
          relative à la confidentialité de ses données à l’adresse suivante :
          contact@sokololab.com.
        </p>
      </section>
    </article>
  );
}

export default PoliticTerms;
