import emailjs from "@emailjs/browser";
import { useState } from "react";

const initialState = {
  subject: "",
  email: "",
  message: ""
};

const errorInitialState = {
  subject: "",
  email: "",
  message: ""
};

function Contact() {
  const [contact, setContact] = useState(initialState);
  const [error, setError] = useState(errorInitialState);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setContact((prev) => ({
      ...prev,
      [name]: value
    }));

    setError((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: typeof error = { ...errorInitialState };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    for (const [key, value] of Object.entries(contact)) {
      const trimmedValue = value.trim();

      if (!trimmedValue) {
        switch (key) {
          case "subject":
            newErrors.subject =
              "Il semble qu'il manque un sujet à ta lettre...";
            break;
          case "message":
            newErrors.message =
              "Je ne te serais pas d'une grande aide si tu n'as rien à me dire...";
            break;
          case "email":
            newErrors.email =
              "Il ne me sera pas possible de te répondre si tu ne m'indiques pas comment te contacter...";
            break;
        }
        continue;
      }

      if (key === "email" && !emailRegex.test(trimmedValue)) {
        newErrors.email = "Ton adresse email semble invalide...";
      }
    }

    setError(newErrors);

    const hasError = Object.values(newErrors).some((msg) => msg !== "");
    if (hasError) return;

    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
        {
          subject: contact.subject,
          message: contact.message,
          user_email: contact.email,
          time: new Date().toLocaleString("fr-FR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
          })
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY!
      );

      setContact(initialState);
      setSent(true);
      setTimeout(() => {
        setSent(false);
      }, 5000);
    } catch (err) {
      console.error("Erreur lors de l’envoi :", err);
      setError({
        ...error,
        message:
          "Échec lors de l'envoi du message. Veuillez réessayer plus tard..."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="z-30 h-[92%] overflow-hidden">
      <div className="z-10 flex h-full flex-col justify-center">
        <div className="mx-auto flex h-1/2 w-full ">
          <div className="flex w-full justify-between">
            <div className="mx-20 flex size-full items-center justify-between text-anthracite">
              <h2 className="text-start font-licorice text-9xl">
                Contactez-moi
              </h2>
              <form
                className="absolute bottom-[17rem] left-1/4 z-30 flex w-96 translate-x-[20.5rem] rotate-[-16deg] flex-col font-licorice text-anthracite"
                onSubmit={handleSubmit}
              >
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-0 z-50 w-12 outline-none"
                >
                  {loading ? (
                    <img
                      src="/envelope.png"
                      alt="Chargement..."
                      className="w-10 animate-pulse outline-none"
                      style={{ animationDuration: "1.5s" }}
                      draggable="false"
                    />
                  ) : (
                    <img
                      src="/paperplane.png"
                      alt="Icon d'origami d'un avion en papier"
                      className="outline-none"
                      draggable="false"
                    />
                  )}
                </button>
                <div className="relative flex flex-col text-3xl">
                  <h3 className="text-3xl">Cher Nicolas,</h3>
                  <p className="mt-5 flex flex-wrap items-center">
                    je t'écris ces mots concernant
                  </p>
                  <p>
                    <input
                      id="subject"
                      name="subject"
                      value={contact.subject}
                      type="text"
                      onChange={handleChange}
                      className={`w-96 border-anthracite bg-transparent text-3xl font-bold outline-none ${error.subject ? "placeholder:text-red-700/70" : "placeholder:text-anthracite/40"}`}
                      placeholder="______________________"
                      autoComplete="off"
                    />
                  </p>
                  <p className="mt-5">À ce sujet,</p>
                  <textarea
                    id="message"
                    name="message"
                    value={contact.message}
                    onChange={handleChange}
                    className={`scrollbar-hide w-96 resize-none border-anthracite bg-transparent text-3xl font-bold outline-none ${error.message ? "placeholder:text-red-700/70" : "placeholder:text-anthracite/40"}`}
                    rows={7}
                    placeholder="___________________________________________________________________________________________________________________________________________________"
                    autoComplete="off"
                  />
                  <p className="mt-5 text-end">Signature</p>
                  <input
                    id="email"
                    name="email"
                    value={contact.email}
                    type="text"
                    onChange={handleChange}
                    className={`mt-2 w-96 border-anthracite bg-transparent text-end text-3xl font-bold outline-none ${error.email ? "text-red-700/70 placeholder:text-red-700/70" : "placeholder:text-anthracite/40"}`}
                    placeholder="votre.adresse.mail@example.com"
                    autoComplete="off"
                  />
                </div>
                <div className="absolute left-full top-24 ml-10 w-80 text-2xl text-red-700">
                  {error.subject}
                </div>
                <div
                  className={`absolute bottom-1/3 left-full ml-10 w-80 text-2xl ${sent ? "text-3xl text-green-600" : "text-red-700"}`}
                >
                  {error.message}
                  {sent
                    ? "Votre lettre a correctement été envoyée. Une réponse vous sera apportée dans les plus brefs délais."
                    : ""}
                </div>
                <div className="absolute bottom-0 left-full ml-10 w-80 text-2xl text-red-700">
                  {error.email}
                </div>
              </form>
              <img
                src="/handnote.png"
                alt="Une main tenant une feuille de papier"
                draggable="false"
                className="pointer-events-none absolute -bottom-20 left-1/4 -rotate-12 opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
