function MentionsTerms() {
  return (
    <div className="h-full text-xl">
      <h3 className="text-center text-6xl font-extrabold">Mentions légales</h3>

      <section className="mt-10">
        <h4 className="text-2xl font-bold">Éditeur du site :</h4>
        <p className="mt-2">Ce site est édité par Nicolas Sokolowski.</p>
        <p>Adresse : FRANCE</p>
        <p>E-mail : contact@sokololab.com</p>
        <p>Responsable de la publication : Nicolas Sokolowski</p>
      </section>

      <section className="mt-10">
        <h4 className="text-2xl font-bold">Hébergement :</h4>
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
            className="text-blue-400"
          >
            https://www.ovhcloud.com
          </a>
        </p>
      </section>

      <section className="mt-10 pb-[2%]">
        <h4 className="text-2xl font-bold">Propriété intellectuelle :</h4>
        <p className="mt-2">
          L’ensemble des contenus (textes, images, graphismes, logos, etc.)
          présent sur ce site est protégé par le droit d’auteur.
        </p>
        <p>
          Toute reproduction ou utilisation sans autorisation est interdite.
        </p>
      </section>
    </div>
  );
}

export default MentionsTerms;
