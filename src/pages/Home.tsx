import { useState } from "react";

function Home() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="h-[92%]">
      <div className="flex h-full flex-col justify-center">
        <div className="flex h-2/3 justify-start gap-40">
          <div className="ml-20 w-1/2">
            <div className="flex size-full flex-col text-anthracite">
              <h1 className="text-center font-licorice text-12xl">Nicolas</h1>
              <h2 className="text-center font-istok text-7xl font-extrabold">
                SOKOLOWSKI
              </h2>
            </div>
          </div>
          <div
            className="absolute bottom-0 right-16 w-1/2"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {hovered ? (
              <video
                src="/video_sokolo.mp4"
                className="w-full"
                autoPlay
                muted
                loop
              />
            ) : (
              <img
                src="/sokolo.png"
                className="w-full"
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
