import { useEffect, useState } from "react";

export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${solid ? " is-solid" : ""}`}>
      <a className="logo" href="#top">
        Paul Davies<small>Joiner</small>
      </a>
      <nav id="nav-links" className="nav-links" aria-label="Page">
        <a href="#work">The work</a>
        <a href="#stairs">Stairs</a>
        <a href="#estimate">Guide price</a>
        <a href="#about">About</a>
        <a className="nav-phone" href="tel:+447931854207">
          07931 854 207
        </a>
      </nav>
    </header>
  );
}
