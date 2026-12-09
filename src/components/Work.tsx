import { JobLink } from "./job-focus";
import { Reveal } from "./Reveal";

export function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <p className="section-kicker">Made to measure</p>
        <h2>Joinery, made to the opening.</h2>
        <p className="intro">
          Stairs, windows, fire surrounds, floors, and the smaller work that finishes a room. Made
          to the opening, then fitted on site.
        </p>
        <div className="work-grid">
          <Reveal as="article" className="card">
            <div className="card-top">
              <span className="card-no">01</span>
              <svg className="icon" viewBox="0 0 72 72" aria-hidden="true">
                <path d="M8 58 H26 V44 H42 V30 H58 V16" fill="none" stroke="#6a4632" strokeWidth="2.4" />
                <path d="M14 64 V52 H32 V38 H48 V24 H64" fill="none" stroke="#c4a36a" strokeWidth="2" />
              </svg>
            </div>
            <h3>Stairs</h3>
            <p>Housed strings, a proper handrail, and newels that finish cleanly.</p>
            <JobLink job="straight">Price a straight flight</JobLink>
          </Reveal>
          <Reveal as="article" className="card">
            <div className="card-top">
              <span className="card-no">02</span>
              <svg className="icon" viewBox="0 0 72 72" aria-hidden="true">
                <rect x="16" y="8" width="40" height="56" fill="#ead9b8" stroke="#6a4632" strokeWidth="2.2" />
                <path d="M36 8 V64 M16 36 H56" fill="none" stroke="#8a6238" strokeWidth="2" />
              </svg>
            </div>
            <h3>Windows</h3>
            <p>Casements and box sashes, made to the opening rather than ordered off the shelf.</p>
            <JobLink job="sash">Price a box sash</JobLink>
          </Reveal>
          <Reveal as="article" className="card">
            <div className="card-top">
              <span className="card-no">03</span>
              <svg className="icon" viewBox="0 0 72 72" aria-hidden="true">
                <path d="M8 30 H64 V22 H52 V14 H20 V22 H8 Z" fill="#ead9b8" stroke="#6a4632" strokeWidth="2" />
                <path d="M16 30 V58 H26 V30 M46 30 V58 H56 V30" fill="none" stroke="#6a4632" strokeWidth="2" />
              </svg>
            </div>
            <h3>Fire surrounds</h3>
            <p>A simple surround or a full overmantel, made in the workshop and scribed to the wall.</p>
            <JobLink job="corbel-mantel">Price a mantel</JobLink>
          </Reveal>
          <Reveal as="article" className="card">
            <div className="card-top">
              <span className="card-no">04</span>
              <svg className="icon" viewBox="0 0 72 72" aria-hidden="true">
                <g fill="#ead9b8" stroke="#6a4632" strokeWidth="1.6">
                  <rect x="8" y="14" width="56" height="12" />
                  <rect x="8" y="30" width="26" height="12" />
                  <rect x="38" y="30" width="26" height="12" />
                  <rect x="8" y="46" width="18" height="12" />
                  <rect x="30" y="46" width="34" height="12" />
                </g>
              </svg>
            </div>
            <h3>Floors</h3>
            <p>Plank, solid boards and herringbone, laid once the subfloor has been checked.</p>
            <JobLink job="engineered">Price a floor</JobLink>
          </Reveal>
        </div>
        <p className="also">Doors, linings and skirting are on the guide price as well.</p>
      </div>
    </section>
  );
}
