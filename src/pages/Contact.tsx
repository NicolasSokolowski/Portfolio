import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import MatrixDiv from "../ui/Matrix";

const initialState = {
  subject: "",
  email: "",
  message: ""
};

const errorInitialState = {
  subject: false,
  email: false,
  message: false,
  emailJSfailure: false
};

function Contact() {
  const [contact, setContact] = useState(initialState);
  const [error, setError] = useState(errorInitialState);
  const [rows, setRows] = useState(7);
  const [overlayText, setOverlayText] = useState<string>("");

  useEffect(() => {
    document.title = "Contact – Nicolas Sokolowski, Développeur Web Fullstack";
  }, []);

  useEffect(() => {
    const updateRows = () => {
      const width = window.innerWidth;
      let calculatedRows = 6;

      if (width < 1024) {
        calculatedRows = 5;
      }

      if (width < 640) {
        calculatedRows = 4;
      }

      if (width > 1024) {
        calculatedRows = 6;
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
      [name]: false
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
            newErrors.subject = true;
            break;
          case "message":
            newErrors.message = true;
            break;
          case "email":
            newErrors.email = true;
            break;
        }
        continue;
      }

      if (key === "email" && !emailRegex.test(trimmedValue)) {
        newErrors.email = true;
      }
    }

    setError(newErrors);

    const hasError = Object.values(newErrors).some((msg) => msg !== false);
    if (hasError) return;

    setOverlayText("CHARGEMENT...");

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
      setOverlayText("MESSAGE ENVOYÉ");
      setTimeout(() => {
        setOverlayText("");
      }, 5000);
    } catch (err) {
      console.error("Erreur lors de l’envoi :", err);
      setError({
        ...error,
        emailJSfailure: true
      });
      setOverlayText("ERREUR D'ENVOI");
      setTimeout(() => {
        setError({
          ...error,
          emailJSfailure: false
        });
        setOverlayText("");
      }, 5000);
    }
  };

  return (
    <section
      className="flex size-full items-center justify-center overflow-hidden"
      aria-labelledby="contact-title"
    >
      <h1 id="contact-title" className="sr-only">
        Formulaire de contact
      </h1>
      <form
        onSubmit={handleSubmit}
        className="relative z-30 size-full
          bg-[url('/computer.png')]
          bg-[length:648px]
          bg-bottom
          bg-no-repeat
          sm:bg-[length:892px]
          sm:[background-position-y:1rem]
          md:bg-[length:1024px] 
          lg:bg-[length:1148px]
          lg:[background-position-y:-5rem]"
      >
        <div className="absolute bottom-72 left-1/2 h-56 w-[17.5rem] -translate-x-36 font-istok text-green-500 sm:top-52 sm:h-[19rem] sm:w-[24.2rem] sm:-translate-x-1/2 md:top-[14.5rem] md:h-[22rem] md:w-[28rem] lg:top-40 lg:h-96 lg:w-[31.5rem]">
          {overlayText ? (
            <MatrixDiv
              speed={0.15}
              backgroundFade={0.02}
              overlayText={overlayText}
            />
          ) : (
            <div className=" text-xs sm:text-sm md:text-base">
              Hello Nicolas,
              <p className="sm:mt-2">je voulais te parler de :</p>
              <p>
                <label htmlFor="subject" className="sr-only">
                  Sujet du message
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={contact.subject}
                  type="text"
                  onChange={handleChange}
                  className={`w-64 border-anthracite bg-transparent sm:w-[22.5rem] md:w-[25rem] lg:w-[28rem] ${contact.subject ? "" : "animate-blink"} font-bold outline-none ${error.subject ? "placeholder:text-red-500" : "placeholder:text-green-500"}`}
                  placeholder="|"
                  autoComplete="off"
                />
              </p>
              <p className="mt-1 sm:mt-2">À ce sujet,</p>
              <label htmlFor="message" className="sr-only">
                Contenu du message
              </label>
              <textarea
                id="message"
                name="message"
                value={contact.message}
                onChange={handleChange}
                className={`scrollbar-hide w-64 resize-none border-anthracite bg-transparent sm:w-[22.5rem] md:w-[25rem] lg:w-[28rem] ${contact.message ? "" : "animate-blink"} font-bold outline-none ${error.message ? "placeholder:text-red-500" : "placeholder:text-green-500"}`}
                rows={rows}
                placeholder="|"
                autoComplete="off"
              />
              <div className="mt-2 w-full text-start">
                Adresse e-mail
                <label htmlFor="email" className="sr-only">
                  Adresse e-mail
                </label>
                <input
                  id="email"
                  name="email"
                  value={contact.email}
                  type="text"
                  onChange={handleChange}
                  className={`ml-2 w-40 border-anthracite bg-transparent text-end outline-none sm:mr-5 sm:w-64 md:w-72 lg:w-[21.5rem] ${contact.email ? "" : "animate-blink"} ${error.email ? "animate-blink text-red-500 placeholder:text-red-500" : "placeholder:text-green-500"}`}
                  placeholder="|"
                  autoComplete="off"
                />
              </div>
              <div className="mt-1 flex w-full justify-start lg:mt-2">
                <button
                  type="submit"
                  disabled={overlayText !== ""}
                  className="w-16 bg-green-500 text-white outline-none sm:w-20 "
                >
                  Envoyer
                </button>
              </div>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

export default Contact;
