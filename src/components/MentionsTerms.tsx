function MentionsTerms() {
  return (
    <article className="text-sm sm:text-base lg:text-lg xl:text-xl">
      <h1 className="text-center text-3xl font-extrabold sm:text-4xl lg:text-5xl xl:text-6xl">
        Mentions légales
      </h1>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          Éditeur du site :
        </h4>
        <p className="mt-2">Ce site est édité par Nicolas Sokolowski.</p>
        <p>Adresse : FRANCE</p>
        <p>E-mail : contact@sokololab.com</p>
        <p>Responsable de la publication : Nicolas Sokolowski</p>
      </section>

      <section className="mt-5 sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          Hébergement :
        </h4>
        <p className="mt-2">Le site est hébergé par OVH SAS,</p>
        <p>société au capital de 10 174 560 €,</p>
        <p>
          dont le siège social est situé au 2 rue Kellermann – 59100 Roubaix –
          France.
        </p>
        <p>
          Site web :{" "}
          <a
            href="https://www.ovhcloud.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400"
          >
            https://www.ovhcloud.com
          </a>
        </p>
      </section>

      <section className="mt-5 pb-[2%] sm:mt-6 lg:mt-8 xl:mt-10">
        <h4 className="text-base font-bold sm:text-lg lg:text-xl xl:text-2xl">
          Propriété intellectuelle :
        </h4>
        <p className="mt-2">
          L’ensemble des contenus (textes, images, graphismes, logos, etc.)
          présent sur ce site est protégé par le droit d’auteur.
        </p>
        <p>
          Toute reproduction ou utilisation sans autorisation est interdite.
        </p>
      </section>
    </article>
  );
}

export default MentionsTerms;
