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
    const updateRows = () => {
      const width = window.innerWidth;
      let calculatedRows = 6;

      if (width < 640) {
        calculatedRows = 5;
      }

      if (width > 768) {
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
    <div className="h-full overflow-hidden">
      <form
        onSubmit={handleSubmit}
        className="relative size-full
          bg-[url('/computer.png')]
          bg-[length:1148px]
          bg-left-bottom
          bg-no-repeat 
          [background-position-x:-2rem] 
          [background-position-y:-5rem]"
      >
        <div className="sticky left-72 top-40 h-96 w-[31.5rem] font-istok text-green-500">
          {overlayText ? (
            <MatrixDiv
              speed={0.15}
              backgroundFade={0.02}
              overlayText={overlayText}
            />
          ) : (
            <>
              Hello Nicolas,
              <p className="mt-2">je voulais te parler de :</p>
              <p>
                <input
                  id="subject"
                  name="subject"
                  value={contact.subject}
                  type="text"
                  onChange={handleChange}
                  className={`w-[29rem] border-anthracite bg-transparent ${contact.subject ? "" : "animate-blink"} font-bold outline-none ${error.subject ? "placeholder:text-red-500" : "placeholder:text-green-500"}`}
                  placeholder="|"
                  autoComplete="off"
                />
              </p>
              <p className="mt-2">À ce sujet,</p>
              <textarea
                id="message"
                name="message"
                value={contact.message}
                onChange={handleChange}
                className={`scrollbar-hide w-[29rem] resize-none border-anthracite bg-transparent ${contact.message ? "" : "animate-blink"} font-bold outline-none ${error.message ? "placeholder:text-red-500" : "placeholder:text-green-500"}`}
                rows={rows}
                placeholder="|"
                autoComplete="off"
              />
              <div className="mt-2 w-full text-start">
                Adresse e-mail
                <input
                  id="email"
                  name="email"
                  value={contact.email}
                  type="text"
                  onChange={handleChange}
                  className={`ml-4 w-[22rem] border-anthracite bg-transparent text-end outline-none ${contact.email ? "" : "animate-blink"} ${error.email ? "animate-blink text-red-500 placeholder:text-red-500" : "placeholder:text-green-500"}`}
                  placeholder="|"
                  autoComplete="off"
                />
              </div>
              <div className="mt-3 flex w-full justify-start">
                <button
                  type="submit"
                  disabled={overlayText !== ""}
                  className="w-20 bg-green-500 text-white outline-none "
                >
                  Envoyer
                </button>
              </div>
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export default Contact;
