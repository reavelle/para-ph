import { useState } from "react";

const perspectives = [
  [
    "Commuters",
    "For every journey.",
    "Less waiting in the dark and clearer ways to get around—built to make everyday rides calmer, safer, and easier to plan.",
  ],
  [
    "Drivers",
    "Brought to the front.",
    "Modernization that never leaves drivers behind—giving you a real voice at the table, practical tools on the road, and shared profits reinvested into healthcare, maintenance, and family welfare.",
  ],
  [
    "Organizations",
    "Moving forward together.",
    "Transport cooperatives keep full ownership of the routes they know best, working hand in hand with local governments and community groups to build fairer, smoother cities for everyone.",
  ],
];

export default function TrainInterior() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="train-interior" aria-label="Who we’re building for">
      <div className="train-illustration" aria-hidden="true">
        <div className="train-ceiling">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="train-side-window train-side-window-left" />
        <div className="train-side-window train-side-window-right" />
        <div className="train-door-frame">
          <span />
        </div>
        <div className="train-pole train-pole-left" />
        <div className="train-pole train-pole-right" />
        <div className="train-floor-lines" />
      </div>
      <div className="train-destination">NEXT STATION: PARA-ISO</div>
      <div className="train-information">
        <span className="train-kicker">MOBILITY IS ABOUT PEOPLE</span>
        <p className="train-intro">
          Iba-ibang biyahe.
          <br />
          <em>Iisang komunidad.</em>
        </p>
        <div className="train-perspectives" role="group" aria-label="Explore who PARA serves">
          {perspectives.map(([name], i) => (
            <button key={name} aria-pressed={selected === i} onClick={() => setSelected(i)}>
              {name}
            </button>
          ))}
        </div>
        <div
          className="train-perspective train-perspective-transition"
          key={selected}
          aria-live="polite"
          aria-atomic="true"
        >
          <span>
            0{selected + 1} / 03 — {perspectives[selected][0]}
          </span>
          <h3>{perspectives[selected][1]}</h3>
          <p>{perspectives[selected][2]}</p>
        </div>
        <span className="train-note">Our intended impact. Not a claim of measured results.</span>
      </div>
    </div>
  );
}
