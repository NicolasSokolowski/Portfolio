import emailjs from "@emailjs/browser";
import { useState } from "react";

const initialState = {
  subject: "",
  email: "",
  message: ""
};

function Contact() {
  const [contact, setContact] = useState(initialState);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (contact.email || contact.subject || contact.message) return;
    // setLoading(true);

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

      // setSent(true);
      setContact(initialState);
    } catch (error) {
      console.error("Erreur lors de l’envoi :", error);
    } finally {
      // setLoading(false);
    }
  };

  return (
    <div className="z-30 h-[92%] overflow-hidden">
      <div className="z-10 flex h-full flex-col justify-center">
        <div className="ml-20 flex h-1/2 w-full items-center justify-start">
          <div className="w-1/2">
            <div className="flex size-full gap-48 text-anthracite">
              <h2 className="absolute text-start font-licorice text-9xl">
                Contactez-moi
              </h2>
              <form
                className="absolute bottom-[17rem] left-1/4 z-30 flex w-96 translate-x-[20.5rem] rotate-[-16deg] flex-col font-licorice text-anthracite"
                onSubmit={handleSubmit}
              >
                <button
                  type="submit"
                  className="absolute right-0 z-50 w-12 outline-none"
                >
                  <img
                    src="/paperplane.png"
                    alt="Icon d'origami d'un avion en papier"
                    draggable="false"
                  />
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
                      className="w-96 border-anthracite bg-transparent text-3xl font-bold outline-none placeholder:text-anthracite/40"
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
                    className="w-96 resize-none border-anthracite bg-transparent text-3xl font-bold outline-none placeholder:text-anthracite/40"
                    rows={7}
                    placeholder="________________________________________________________________________________________________________________________________________________________________________"
                    autoComplete="off"
                  />
                  <p className="mt-5 text-end">Signature</p>
                  <input
                    id="email"
                    name="email"
                    value={contact.email}
                    type="text"
                    onChange={handleChange}
                    className="mt-2 w-96 border-anthracite bg-transparent text-end text-3xl font-bold outline-none placeholder:text-anthracite/40"
                    placeholder="votre.adresse.mail@example.com"
                    autoComplete="off"
                  />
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
