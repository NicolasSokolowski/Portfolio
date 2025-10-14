import emailjs from "@emailjs/browser";
import { useEffect, useState } from "react";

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
  const [rows, setRows] = useState(7);

  useEffect(() => {
    const updateRows = () => {
      const width = window.innerWidth;
      let calculatedRows = 6;

      if (width < 640) {
        calculatedRows = 5;
      }

      if (width > 768) {
        calculatedRows = 7;
      }

      setRows(calculatedRows);
    };

    updateRows();
    window.addEventListener("resize", updateRows);
    return () => window.removeEventListener("resize", updateRows);
  }, []);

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
    <div className="z-30">
      <div className="z-10 flex flex-col justify-center">
        <div className="mx-auto flex w-full">
          <div className="flex size-full justify-start">
            <div className="relative mx-20 flex size-full text-anthracite lg:items-center lg:justify-between">
              <h2 className="absolute left-1/3 top-14 translate-x-16 rotate-[15deg] font-licorice text-3xl xs:-translate-x-20 xs:rotate-[-14deg] sm:bottom-[40rem] sm:text-6xl md:bottom-[44rem] md:left-1/4 lg:left-10 lg:top-1/2 lg:block lg:translate-x-0 lg:-rotate-0 lg:text-7xl xl:left-20 xl:text-8xl 2xl:text-9xl ">
                Contactez-moi
              </h2>
              <form
                className="absolute left-[-21.25rem] top-24 z-30 flex translate-x-72 rotate-[15.5deg] flex-col font-licorice text-anthracite xs:-left-56 xs:bottom-[11.5rem] xs:rotate-[-16deg] sm:-left-48 sm:w-72 sm:translate-x-[20.5rem] md:-left-28 md:bottom-[13.5rem] md:w-80 lg:bottom-[17rem] lg:left-28 lg:w-96 xl:left-1/4"
                onSubmit={handleSubmit}
              >
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-0 z-50 w-8 outline-none lg:w-10"
                >
                  {loading ? (
                    <img
                      src="/envelope.png"
                      alt="Chargement..."
                      className="w-8 animate-pulse outline-none lg:w-10"
                      style={{ animationDuration: "1.5s" }}
                      draggable="false"
                    />
                  ) : (
                    <img
                      src="/paperplane.png"
                      alt="Icon d'origami d'un avion en papier"
                      className="w-8 outline-none lg:w-10"
                      draggable="false"
                    />
                  )}
                </button>
                <div className="relative flex flex-col text-lg md:text-2xl lg:text-3xl">
                  <h3>Cher Nicolas,</h3>
                  <p className="mt-2 flex flex-wrap items-center">
                    je t'écris ces mots concernant
                  </p>
                  <p>
                    <input
                      id="subject"
                      name="subject"
                      value={contact.subject}
                      type="text"
                      onChange={handleChange}
                      className={`w-60 border-anthracite bg-transparent text-xl font-bold outline-none md:w-80 md:text-2xl lg:w-96 lg:text-3xl ${error.subject ? "placeholder:text-red-700/50" : "placeholder:text-anthracite/40"}`}
                      placeholder="_______________________"
                      autoComplete="off"
                    />
                  </p>
                  <p className="mt-2">À ce sujet,</p>
                  <textarea
                    id="message"
                    name="message"
                    value={contact.message}
                    onChange={handleChange}
                    className={`scrollbar-hide w-60 resize-none border-anthracite bg-transparent text-xl font-bold outline-none xs:w-72 md:w-80 md:text-2xl lg:w-96 lg:text-3xl ${error.message ? "placeholder:text-red-700/50" : "placeholder:text-anthracite/40"}`}
                    rows={rows}
                    placeholder={"_".repeat(154)}
                    autoComplete="off"
                  />{" "}
                  <p className="mt-2 text-end">Signature</p>
                  <input
                    id="email"
                    name="email"
                    value={contact.email}
                    type="text"
                    onChange={handleChange}
                    className={` mt-2 w-60 border-anthracite bg-transparent text-end text-lg font-bold outline-none xs:w-72 md:w-80 md:text-2xl lg:w-96 lg:text-3xl ${error.email ? "text-red-700/70 placeholder:text-red-700/60" : "placeholder:text-anthracite/40"}`}
                    placeholder="votre.adresse.mail@example.com"
                    autoComplete="off"
                  />
                </div>
                <div className="absolute -top-8 ml-7 w-64 text-sm text-red-700 xs:left-full xs:top-16 xs:w-32 sm:ml-10 md:top-24 lg:w-64 lg:text-2xl">
                  {error.subject}
                </div>
                <div
                  className={`absolute bottom-24 left-full ml-7 w-24 text-sm xs:bottom-32 sm:bottom-28 sm:ml-10 md:bottom-1/3 lg:w-64 lg:text-2xl ${sent ? "text-2xl text-green-600 lg:text-3xl" : "text-red-700"}`}
                >
                  {error.message}
                  {sent
                    ? "Votre lettre a correctement été envoyée. Une réponse vous sera apportée dans les plus brefs délais."
                    : ""}
                </div>
                <div className="absolute -bottom-6 left-full ml-7 w-24 text-sm text-red-700 xs:bottom-0 sm:-bottom-10 sm:ml-10 lg:bottom-0 lg:w-64 lg:text-2xl">
                  {error.email}
                </div>
              </form>
              <img
                src="/handnote.png"
                alt="Une main tenant une feuille de papier"
                draggable="false"
                className="pointer-events-none absolute left-72 top-2 size-[638px] max-h-none max-w-none rotate-[18deg] opacity-90 xs:-bottom-20 xs:-left-36 xs:-rotate-12 sm:-left-28 md:-left-20 md:size-[896px] lg:left-28 lg:size-[1024px] xl:left-1/4"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
