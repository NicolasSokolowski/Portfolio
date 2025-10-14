import { useState } from "react";

function Home() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="">
      <div className="flex h-full flex-col justify-start md:justify-center">
        <div className="flex h-2/3 justify-start gap-40">
          <div className="w-full md:ml-10 md:w-1/2 lg:ml-20">
            <div className="mt-8 flex size-full w-full flex-col items-center text-anthracite sm:mt-5 md:mt-20 md:justify-start">
              <h1 className="z-50 text-center font-licorice text-8xl sm:text-9xl md:text-10xl lg:text-12xl">
                Nicolas
              </h1>
              <h2 className="z-50 text-center font-istok text-3xl font-extrabold sm:text-4xl md:text-5xl lg:text-7xl">
                SOKOLOWSKI
              </h2>
            </div>
          </div>
          <div
            className="absolute bottom-[8%] right-1/2 w-[30rem] translate-x-1/2 xs:w-[35rem] sm:w-[40rem] md:right-1/3 md:w-[45rem] lg:right-1/4 lg:w-[50rem]"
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
              />
            ) : (
              <img
                src="/sokolo.png"
                className="max-h-none w-full max-w-none"
                alt="Dessin de Nicolas"
                draggable="false"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
