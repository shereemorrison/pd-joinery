import { Reveal } from "./Reveal";

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <Reveal>
          <p className="section-kicker">About</p>
          <h2 id="about-title">Made for the house in front of him.</h2>
          <p className="intro">
            Paul Davies makes and fits joinery. Stairs, windows, fire surrounds, floors, doors and
            skirting are set out for the job in front of him, made in the workshop, and fitted so
            they sit properly in the house.
          </p>
          <p className="intro">
            Call or email with the rough size of the job. The guide above is a starting figure. If
            the piece is curved, or the opening is old and out of square, he will measure before the
            price is firm.
          </p>
        </Reveal>
        <Reveal as="aside" className="contact-plate">
          <svg className="plane" viewBox="0 0 340 100" aria-hidden="true">
            <path d="M18 72 H308" fill="none" stroke="#c4a36a" strokeWidth="3" />
            <path d="M46 72 V50 H132 L158 72" fill="none" stroke="#f6f0e4" strokeWidth="2" />
            <path d="M132 50 L196 26 L214 72" fill="#ead9b8" stroke="#f6f0e4" strokeWidth="2" />
            <path d="M158 72 L188 18" fill="none" stroke="#8a6238" strokeWidth="3" />
            <circle cx="78" cy="50" r="11" fill="none" stroke="#f6f0e4" strokeWidth="2" />
            <path d="M236 72 V46 Q262 18 292 46 V72" fill="none" stroke="#f6f0e4" strokeWidth="2" />
          </svg>
          <p className="role">Joiner</p>
          <h3>Paul Davies</h3>
          <address>
            <a href="tel:+447931854207">
              <small>Phone</small>07931 854 207
            </a>
            <a href="mailto:pauldavies@outlook.com">
              <small>Email</small>pauldavies@outlook.com
            </a>
          </address>
        </Reveal>
      </div>
    </section>
  );
}
