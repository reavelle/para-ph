import { useEffect, useRef, useState } from "react";

const stages = [
  {
    name: "Start",
    word: "Sakay na.",
    title: "Every better commute starts with people.",
    text: "Commuters, drivers, and communities. Different starting points, one shared direction.",
  },
  {
    name: "Discover",
    word: "Alamin ang ruta.",
    title: "A little less guesswork before you go.",
    text: "Explore how clearer information about routes, stops, and connections could help you understand your options.",
  },
  {
    name: "Connect",
    word: "Sama-sama.",
    title: "Local knowledge. A more connected picture.",
    text: "Drivers know their routes. Commuters know their daily journeys. PARA’s vision brings those perspectives together.",
  },
  {
    name: "Travel",
    word: "Tuloy ang biyahe.",
    title: "Built around the everyday journey.",
    text: "From the first ride to the next connection, we’re working toward more understandable transport information.",
  },
  {
    name: "Arrive",
    word: "Para sa lahat.",
    title: "A shared destination. A shared way forward.",
    text: "Better mobility should include the people who depend on public transportation—and the people who keep it moving.",
  },
];

export default function Journey() {
  const container = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const scene = useRef<SVGSVGElement>(null);
  const route = useRef<SVGPathElement>(null);
  const vehicle = useRef<SVGGElement>(null);
  const completed = useRef<SVGPathElement>(null);
  const progressBar = useRef<HTMLSpanElement>(null);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const [stage, setStage] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduced(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    let lastStage = 0;

    const draw = (progress: number) => {
      if (!container.current || !viewport.current || !route.current) return;
      const length = route.current.getTotalLength();
      const point = route.current.getPointAtLength(length * progress);
      const previous = route.current.getPointAtLength(Math.max(0, length * progress - 5));
      const next = route.current.getPointAtLength(Math.min(length, length * progress + 5));
      const tangent = Math.atan2(next.y - previous.y, next.x - previous.x) * (180 / Math.PI);
      const tilt = Math.max(-4, Math.min(4, tangent));
      // A closer tracking view keeps the same vehicle legible on narrow screens.
      scene.current?.setAttribute(
        "viewBox",
        window.innerWidth <= 760
          ? `${Math.max(0, Math.min(520, point.x - 340))} 40 680 350`
          : "0 0 1200 400",
      );
      vehicle.current?.setAttribute(
        "transform",
        `translate(${point.x} ${point.y}) rotate(${tilt})`,
      );
      completed.current?.setAttribute("stroke-dasharray", `${length * progress} ${length}`);
      if (progressBar.current) {
        progressBar.current.style.transform = `scaleX(${progress})`;
      }
      const nextStage = Math.min(4, Math.floor(progress * 5));
      if (nextStage !== lastStage) {
        lastStage = nextStage;
        setStage(nextStage);
      }
    };

    const readScroll = () => {
      if (!container.current || !viewport.current) return;
      const rect = container.current.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(viewport.current).top) || 0;
      const distance = rect.height - viewport.current.offsetHeight;
      targetProgress.current = Math.max(0, Math.min(1, (top - rect.top) / distance));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const tick = () => {
      const delta = targetProgress.current - currentProgress.current;
      currentProgress.current += delta * 0.14;
      if (Math.abs(delta) < 0.00015) currentProgress.current = targetProgress.current;
      draw(currentProgress.current);
      frame = currentProgress.current === targetProgress.current ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readScroll();
    };
    readScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <div className={`journey-scroll ${reduced ? "journey-reduced" : ""}`} ref={container}>
      <div className="journey-viewport" ref={viewport}>
        <div className="journey-topline" />
        <div className="journey-copy">
          <span className="journey-stage-number journey-copy-transition" key={`number-${stage}`}>
            0{stage + 1} / 05 — {stages[stage].name}
          </span>
          <div className="journey-copy-transition" key={`copy-${stage}`} aria-live="polite">
            <p className="journey-filipino">{stages[stage].word}</p>
            <h3>{stages[stage].title}</h3>
            <p>{stages[stage].text}</p>
          </div>
        </div>
        <svg
          ref={scene}
          className="journey-scene"
          viewBox="0 0 1200 400"
          role="img"
          aria-label="One purple PARA jeepney follows a conceptual route as you scroll. Not a real transport route."
        >
          <path
            ref={route}
            id="journey-road"
            d="M145 245C300 245 280 170 450 170S650 310 790 265S970 170 1050 205"
            stroke="#E4DDD2"
            strokeWidth="44"
            fill="none"
          />
          <path
            d="M145 245C300 245 280 170 450 170S650 310 790 265S970 170 1050 205"
            stroke="#FFFDF8"
            strokeWidth="2"
            strokeDasharray="9 10"
            fill="none"
          />
          <path
            ref={completed}
            d="M145 245C300 245 280 170 450 170S650 310 790 265S970 170 1050 205"
            stroke="#4200A8"
            strokeWidth="3"
            strokeDasharray="0 1200"
            fill="none"
          />
          {[
            [145, 245],
            [385, 175],
            [620, 235],
            [855, 240],
            [1050, 205],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="8"
                fill={i <= stage ? "#4200A8" : "#F8F5EF"}
                stroke="#4200A8"
                strokeWidth="3"
              />
              <text
                x={x}
                y={y + 58}
                textAnchor="middle"
                fill="#655777"
                fontSize="13"
                fontFamily="sans-serif"
                letterSpacing="2"
              >
                0{i + 1}
              </text>
            </g>
          ))}
          <g ref={vehicle} transform="translate(145 245)">
            <image href="/assets/para-jeepney.svg" x="-137" y="-106" width="274" height="113" />
          </g>
        </svg>
        <div className="journey-stepper">
          <span className="journey-progress" ref={progressBar} aria-hidden="true" />
          <ol className="journey-stages" aria-label="Journey stages">
            {stages.map((item, i) => (
              <li
                key={item.name}
                aria-current={stage === i ? "step" : undefined}
                className={i <= stage ? "reached" : ""}
              >
                <span>0{i + 1}</span> {item.name}
              </li>
            ))}
          </ol>
        </div>
        <div className="journey-footer">
          <span>{reduced ? "A quieter view of the journey" : "SCROLL TO CONTINUE ↓"}</span>
        </div>
        {reduced && (
          <div className="journey-static-stages">
            {stages.slice(1).map((item) => (
              <article key={item.name}>
                <span className="eyebrow">{item.name}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
