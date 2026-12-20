"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// In home la barra in alto resta nascosta finché la scritta gigante è visibile,
// poi compare scorrendo verso il basso. Nelle altre pagine è sempre visibile.
export function HeaderBar() {
  const pathname = usePathname();
  useEffect(() => {
    const body = document.body;
    const header = document.querySelector("header");
    const setH = () => { if (header) body.style.setProperty("--hh", `${header.offsetHeight}px`); };
    const intro = pathname === "/" ? document.getElementById("intro") : null;
    const update = () => {
      setH();
      body.classList.toggle("has-intro", !!intro);
      body.classList.toggle("bar-off", !!intro && window.scrollY < intro.offsetHeight * 0.6);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      body.classList.remove("has-intro", "bar-off");
    };
  }, [pathname]);
  return null;
}
