import { useLocation, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import "../glitch.css";

interface GlitchTextProps {
  text: string;
}

function GlitchText({ text }: GlitchTextProps) {
  const [offsets, setOffsets] = useState(Array(8).fill(0));

  useEffect(() => {
    const interval = setInterval(() => {
      setOffsets((prev) =>
        prev.map(() => (Math.random() < 0.3 ? (Math.random() - 0.5) * 8 : 0))
      );
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="glitch" data-text={text}>
      <span className="glitch-base">{text}</span>
      {offsets.map((offset, i) => (
        <span
          key={i}
          className="glitch-line"
          style={{
            transform: `translateX(${offset}px)`,
            clipPath: `inset(${i * 12.5}% 0 ${(7 - i) * 12.5}% 0)`,
            opacity: offset === 0 ? 1 : 0.9,
            color: offset === 0 ? "#303030" : "transparent",
            textShadow: offset === 0 ? "2px 0 #d6dadf, -2px 0 #d6dadf" : "none",
            transition:
              "transform 80ms ease, opacity 80ms ease, color 80ms ease"
          }}
        >
          {text}
        </span>
      ))}
    </span>
  );
}

export default function NavBar() {
  const location = useLocation();

  const menuItems = [
    { label: "HOME", path: "/home" },
    { label: "QUI SUIS-JE ?", path: "/aboutme" },
    { label: "PROJETS", path: "/projects" },
    { label: "SERVICES", path: "/services" },
    { label: "CONTACT", path: "/contact" }
  ];

  return (
    <footer
      className="fixed bottom-0 z-30 h-[8%] w-full"
      aria-label="Navigation principale du site"
    >
      <nav className="size-full">
        <ul className="flex h-full items-center justify-between bg-paper px-5 font-istok text-xs font-extrabold text-anthracite xs:px-8 xs:text-sm lg:text-xl xl:text-2xl">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="relative flex h-full items-center"
                draggable="false"
              >
                {isActive ? (
                  <GlitchText text={item.label} />
                ) : (
                  <span>{item.label}</span>
                )}
              </NavLink>
            );
          })}
        </ul>
      </nav>
    </footer>
  );
}
