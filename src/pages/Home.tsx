import { useEffect, useState } from "react";

function Home() {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.title = "Home – Nicolas Sokolowski, Développeur Web Fullstack";
  }, []);

  return (
    <section
      className="flex h-full flex-col items-center md:justify-start lg:items-start lg:justify-start"
      aria-labelledby="home-title"
    >
      <div className="flex h-2/3 justify-center gap-40">
        <div className="w-full md:ml-10 md:w-1/2 lg:ml-20">
          <h1
            id="home-title"
            className="z-50 mt-2 flex size-full w-full flex-col items-center px-5 text-anthracite sm:mt-5 md:mt-20 md:justify-start"
          >
            <span className="z-50 text-center font-licorice text-7xl sm:text-9xl md:text-10xl lg:text-12xl">
              Nicolas Sokolowski{" "}
            </span>
            <span className="z-50 font-istok font-bold xs:text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
              DÉVELOPPEUR FULLSTACK
            </span>
          </h1>
        </div>
        <div
          className="absolute bottom-[6%] right-1/2 w-[28rem] translate-x-1/2 xs:w-[35rem] sm:w-[40rem] md:right-1/3 md:w-[45rem] lg:right-1/4 lg:w-[50rem]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {hovered ? (
            <video
              src="/video_sokolo.mp4"
              className="max-h-none w-full max-w-none"
              autoPlay
              muted
              loop
              aria-hidden="true"
            />
          ) : (
            <img
              src="/sokolo.png"
              className="max-h-none w-full max-w-none"
              alt="Illustration de Nicolas Sokolowski, développeur web"
              draggable="false"
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default Home;
