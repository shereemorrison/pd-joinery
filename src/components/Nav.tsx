import { useEffect, useState } from "react";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${open ? " is-open" : ""}${solid ? " is-solid" : ""}`}>
      <a className="logo" href="#top" onClick={close}>
        Paul Davies<small>Joiner</small>
      </a>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="nav-links" className="nav-links" aria-label="Page">
        <a href="#work" onClick={close}>
          The work
        </a>
        <a href="#stairs" onClick={close}>
          Stairs
        </a>
        <a href="#estimate" onClick={close}>
          Guide price
        </a>
        <a href="#about" onClick={close}>
          About
        </a>
        <a className="nav-phone" href="tel:+447931854207" onClick={close}>
          07931 854 207
        </a>
      </nav>
    </header>
  );
}
