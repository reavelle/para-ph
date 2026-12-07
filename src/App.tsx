import { useEffect, useRef, useState } from "react";
import Journey from "./Journey";
import TrainInterior from "./TrainInterior";

type IconName =
  | "arrow"
  | "pin"
  | "bus"
  | "people"
  | "route"
  | "clock"
  | "shield"
  | "spark"
  | "chevron"
  | "close"
  | "menu"
  | "plus"
  | "minus"
  | "locate"
  | "mail"
  | "swap";
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M4 12h15M13 5l7 7-7 7" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    bus: (
      <>
        <rect x="5" y="3" width="14" height="17" rx="3" />
        <path d="M5 11h14M8 20v2m8-2v2M9 6h6" />
        <circle cx="8.5" cy="16" r=".7" />
        <circle cx="15.5" cy="16" r=".7" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-4a6 6 0 0 1 12 0v4M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v3" />
      </>
    ),
    route: (
      <>
        <circle cx="5" cy="5" r="2" />
        <circle cx="19" cy="19" r="2" />
        <path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    shield: (
      <>
        <path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6l8-4Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    spark: (
      <>
        <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z" />
      </>
    ),
    chevron: <path d="m9 5 7 7-7 7" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    plus: <path d="M5 12h14M12 5v14" />,
    minus: <path d="M5 12h14" />,
    locate: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 1v4m0 14v4M1 12h4m14 0h4" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    swap: <path d="M8 3v17m-4-4 4 4 4-4M16 21V4m-4 4 4-4 4 4" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const locations = ["UP Diliman", "Katipunan Station", "Quezon Memorial Circle", "Cubao"];
const points = [
  [466, 148],
  [728, 388],
  [300, 315],
  [564, 539],
];
const routePaths = [
  "M466 148 L503 204 L566 188 L616 263 L657 320 L728 388",
  "M466 148 L380 176 L346 239 L300 315 L412 365 L472 445 L564 539",
  "M728 388 L655 415 L612 468 L564 539",
];
const samples = [
  {
    name: "The campus connection",
    from: 0,
    to: 1,
    time: "15–25",
    stops: ["UP Diliman", "UP Town Center", "Katipunan Station"],
    via: "via Katipunan Avenue",
    color: "#4200A8",
  },
  {
    name: "A little more of the city",
    from: 0,
    to: 3,
    time: "30–45",
    stops: ["UP Diliman", "Quezon Memorial Circle", "Cubao"],
    via: "via Quezon Memorial Circle",
    color: "#398B57",
  },
  {
    name: "Your next connection",
    from: 1,
    to: 3,
    time: "20–35",
    stops: ["Katipunan Station", "Aurora Boulevard", "Cubao"],
    via: "via Aurora Boulevard",
    color: "#2456A5",
  },
];
function Logo({ light = false }: { light?: boolean }) {
  return (
    <img
      className={`logo ${light ? "logo-white" : ""}`}
      src="/assets/para-logo.png"
      alt="PARA"
      width="105"
      height="48"
    />
  );
}

function CommuteMap({
  selected,
  onSelect,
  compact = false,
  start,
  destination,
}: {
  selected: number;
  onSelect: (i: number) => void;
  compact?: boolean;
  start: number;
  destination: number;
}) {
  const [marker, setMarker] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const pathFor = (i: number) => {
    const sample = samples[i];
    if (start === sample.from && destination === sample.to) return routePaths[i];
    const [sx, sy] = points[start];
    const [dx, dy] = points[destination];
    const midX = (sx + dx) / 2 + (i - 1) * 70;
    return `M${sx} ${sy} L${midX} ${sy + 55} L${midX} ${dy - 55} L${dx} ${dy}`;
  };
  return (
    <div className={`commute-map ${compact ? "compact-map" : ""}`}>
      <svg
        className="map-canvas"
        viewBox="0 0 1000 680"
        role="img"
        aria-label="Illustrative Quezon City map with selectable sample routes"
      >
        <defs>
          <pattern
            id={compact ? "blocks-small" : "blocks"}
            width="102"
            height="80"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-27)"
          >
            <rect width="102" height="80" fill="#f0eef5" />
            <rect x="6" y="6" width="37" height="26" rx="3" fill="#e4e0ec" />
            <rect x="49" y="6" width="44" height="26" rx="3" fill="#e7e3ed" />
            <rect x="6" y="39" width="50" height="32" rx="3" fill="#e7e3ed" />
            <rect x="62" y="39" width="31" height="32" rx="3" fill="#e4e0ec" />
            <path d="M0 0h102M0 0v80" stroke="white" strokeWidth="9" />
          </pattern>
          <filter id={compact ? "shadow-small" : "shadow"}>
            <feDropShadow dx="0" dy="3" stdDeviation="5" floodOpacity=".16" />
          </filter>
        </defs>
        <g
          style={{
            transform: `translate(${(1 - zoom) * 500}px, ${(1 - zoom) * 340}px) scale(${zoom})`,
            transformOrigin: "0 0",
            transition: "transform .6s ease",
          }}
        >
          <rect width="1000" height="680" fill={`url(#${compact ? "blocks-small" : "blocks"})`} />
          <path
            d="M-30 480C170 410 80 650 350 650S650 730 1060 560"
            fill="none"
            stroke="#d4e3ee"
            strokeWidth="34"
          />
          <path
            d="m346 40 126 25 53 91-69 49-83-35-48-75Z"
            fill="#dce8db"
            stroke="#d1dfd0"
            strokeWidth="3"
          />
          <path d="m153 230 84-23 36 57-47 59-87-41Z" fill="#dce8db" />
          <path d="m792 52 117 36-25 107-112-32Z" fill="#dce8db" />
          <g fill="none" stroke="#d6d0e2" strokeWidth="26">
            <path d="M75-30 410 365 705 730M-40 448 380 176 1030-15M590-40 566 188 728 388 1050 508M-30 180 300 315 655 415 1030 652M180 730 472 445 980 217" />
          </g>
          <g fill="none" stroke="white" strokeWidth="19">
            <path d="M75-30 410 365 705 730M-40 448 380 176 1030-15M590-40 566 188 728 388 1050 508M-30 180 300 315 655 415 1030 652M180 730 472 445 980 217" />
          </g>
          <g fill="none" stroke="#efecf5" strokeWidth="3">
            <path d="M75-30 410 365 705 730M-40 448 380 176 1030-15M590-40 566 188 728 388 1050 508" />
          </g>
          <g
            className="map-labels"
            fill="#8b8599"
            fontSize="11"
            fontWeight="600"
            letterSpacing="1.2"
          >
            <text x="365" y="110">
              UP DILIMAN
            </text>
            <text x="780" y="246">
              LOYOLA HEIGHTS
            </text>
            <text x="345" y="467">
              DILIMAN
            </text>
            <text x="166" y="386">
              QUEZON CITY
            </text>
            <text x="710" y="540">
              PROJECT 4
            </text>
            <text x="560" y="605">
              CUBAO
            </text>
            <text x="705" y="100">
              PANSOL
            </text>
            <text x="582" y="268" transform="rotate(55 582 268)" fontSize="10">
              KATIPUNAN AVENUE
            </text>
            <text x="200" y="269" transform="rotate(-31 200 269)" fontSize="10">
              COMMONWEALTH AVENUE
            </text>
            <text x="701" y="450" transform="rotate(22 701 450)" fontSize="10">
              AURORA BOULEVARD
            </text>
          </g>
          {[0, 1, 2]
            .filter((i) => i !== selected)
            .map((i) => (
              <path
                key={i}
                d={pathFor(i)}
                fill="none"
                stroke={samples[i].color}
                strokeWidth="5"
                opacity=".22"
                strokeDasharray={i === 1 ? "7 6" : undefined}
              />
            ))}
          <path
            key={`${selected}-${start}-${destination}`}
            className="draw-route"
            d={pathFor(selected)}
            fill="none"
            stroke={samples[selected].color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {points.map(([x, y], i) => (
            <g
              key={i}
              className="map-pin"
              role="button"
              tabIndex={0}
              aria-label={`View ${locations[i]}`}
              onClick={() => setMarker(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setMarker(i);
                }
              }}
              transform={`translate(${x} ${y})`}
            >
              {(i === start || i === destination) && (
                <circle
                  className="pin-pulse"
                  r="22"
                  fill={i === start ? "#398B57" : "#4200A8"}
                  opacity=".12"
                />
              )}
              <circle
                r="11"
                fill="white"
                stroke={i === start ? "#398B57" : "#4200A8"}
                strokeWidth="4"
              />
              <circle r="3.5" fill={i === start ? "#398B57" : "#4200A8"} />
              <rect
                x="-60"
                y={i === 0 ? -45 : 22}
                width={i === 2 ? 160 : 125}
                height="26"
                rx="6"
                fill="white"
              />
              <text
                x={i === 2 ? 20 : 2}
                y={i === 0 ? -28 : 39}
                textAnchor="middle"
                fill="#34234d"
                fontSize="10"
                fontWeight="650"
              >
                {locations[i]}
              </text>
            </g>
          ))}
          <g className="moving-bus" key={`bus-${selected}-${start}-${destination}`}>
            <animateMotion dur="14s" repeatCount="indefinite" path={pathFor(selected)} />
            <rect
              x="-16"
              y="-18"
              width="32"
              height="36"
              rx="9"
              fill={samples[selected].color}
              stroke="white"
              strokeWidth="3"
            />
            <path d="M-9-9h18v11H-9ZM-8 9h3m10 0h3" stroke="white" strokeWidth="2" fill="none" />
          </g>
        </g>
      </svg>
      {!compact && (
        <>
          <span className="map-region">
            <span className="status-dot" /> QUEZON CITY, PHILIPPINES
          </span>
          <span className="map-north">
            N <span>↑</span>
          </span>
          <div className="map-tools">
            <button aria-label="Zoom in" onClick={() => setZoom((v) => Math.min(1.6, v + 0.2))}>
              <Icon name="plus" />
            </button>
            <button aria-label="Zoom out" onClick={() => setZoom((v) => Math.max(0.8, v - 0.2))}>
              <Icon name="minus" />
            </button>
            <button
              aria-label="Reset map view"
              onClick={() => {
                setZoom(1);
                setMarker(null);
              }}
            >
              <Icon name="locate" />
            </button>
          </div>
          <div className="map-route-options" role="group" aria-label="Sample route alternatives">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                className={selected === i ? "chosen" : ""}
                aria-pressed={selected === i}
                onClick={() => onSelect(i)}
              >
                <i style={{ background: samples[i].color }} />
                Route 0{i + 1}
              </button>
            ))}
          </div>
          <div className="map-legend">
            <span>
              <i style={{ background: "#4200A8" }} /> Selected route
            </span>
            <span>
              <i style={{ background: "#b9b2c6" }} /> Alternative route
            </span>
          </div>
        </>
      )}
      {marker !== null && (
        <div className="marker-popup">
          <button
            className="close-button"
            aria-label="Close location information"
            onClick={() => setMarker(null)}
          >
            <Icon name="close" size={16} />
          </button>
          <span className="eyebrow">SAMPLE LOCATION</span>
          <strong>{locations[marker]}</strong>
          <p>Explore an illustrative jeepney connection in this area.</p>
          <button
            className="text-button"
            onClick={() => {
              onSelect(marker === 3 ? 1 : 0);
              setMarker(null);
            }}
          >
            Show sample route <Icon name="arrow" size={16} />
          </button>
        </div>
      )}
      <span className="map-disclaimer">Illustrative map · Not for navigation</span>
    </div>
  );
}

function HeroRealMap() {
  const heroRoute =
    "M250 154C340 154 421 130 500 120Q548 114 556 156L568 292Q570 320 598 322L724 322Q754 322 758 352L772 500";
  return (
    <div className="hero-real-map">
      <svg
        className="hero-editorial-map"
        viewBox="0 0 1000 680"
        role="img"
        aria-label="Stylized street map with a public utility vehicle following an illustrative route"
      >
        <rect width="1000" height="680" className="hero-map-ground" />
        <g className="hero-map-blocks">
          <path d="M46 45h172l22 91-56 54H40Z" />
          <path d="m48 220 174-22 28 98-42 80H44Z" />
          <path d="m42 408 180-18 38 92-24 138H44Z" />
          <path d="m296 34 132 4 18 82-50 76-84-12Z" />
          <path d="m456 30 120 8-24 72-104 14Z" />
          <path d="m602 32 112 18-18 114-102-18Z" />
          <path d="m742 40 122 10 42 98-170 22Z" />
          <path d="m300 214 116-10 28 82-22 92-112-4Z" />
          <path d="m456 184 82-14 14 116-94 4Z" />
          <path d="m592 180 116 4 10 102-136 8Z" />
          <path d="m746 188 132-10 24 108-160 16Z" />
          <path d="m304 410 142-12 22 112-148 22Z" />
          <path d="m482 354 62-8 12 176-78 8Z" />
          <path d="m594 352 126-8 20 116-132 18Z" />
          <path d="m784 344 112-8 12 146-122 12Z" />
          <path d="m588 506 164-14 12 130-154 16Z" />
          <path d="m796 520 110-16 20 126-122 10Z" />
        </g>
        <path
          className="hero-map-water"
          d="M902-30C836 82 932 154 874 248S934 412 864 512 900 626 850 720"
        />
        <g className="hero-map-main-roads">
          <path d="M-40 150C150 164 310 156 500 120S710 142 820 198 942 222 1040 230" />
          <path d="M236-40C258 88 270 210 286 334S338 572 352 720" />
          <path d="M552-40C548 88 556 202 568 292S590 514 626 720" />
          <path d="M742-40C726 112 746 226 758 352S770 570 802 720" />
          <path d={heroRoute} />
        </g>
        <g className="hero-map-secondary-roads">
          <path d="M-30 318C118 314 214 280 310 272S490 280 568 292 732 322 1020 304" />
          <path d="M-20 426C130 416 246 392 352 402S586 432 736 414 900 394 1020 410" />
          <path d="M-20 548C154 520 262 564 382 548S622 492 770 500 912 548 1020 530" />
          <path d="M58 74 334 648M126 40 462 660M828 56 964 644" />
        </g>
        <g className="hero-map-local-roads">
          <path d="M362 92V612M410 84V628M458 74V614M506 54V628M610 68V630M666 72V614" />
          <path d="M312 214H702M306 250H716M318 356H742M336 466H758" />
          <path d="M94 104 244 250M58 260 220 318M96 468 252 512M812 120 930 190M806 278 950 324M812 470 950 520" />
        </g>
        <path d={heroRoute} className="hero-route-shadow" />
        <path d={heroRoute} className="hero-route-line" />
        <g className="hero-route-stop" transform="translate(250 154)">
          <circle r="14" />
          <circle r="5" />
        </g>
        <g className="hero-route-stop" transform="translate(772 500)">
          <circle r="14" />
          <circle r="5" />
        </g>
        <g className="moving-bus hero-moving-puv">
          <animateMotion dur="13s" repeatCount="indefinite" path={heroRoute} />
          <rect x="-16" y="-18" width="32" height="36" rx="8" />
          <path d="M-9-9h18v11H-9ZM-8 9h3m10 0h3" />
        </g>
      </svg>
    </div>
  );
}

const commuterFeatures: [IconName, string, string][] = [
  ["route", "Route information", "Know your routes, stops, and connections."],
  ["clock", "Commute updates", "A clearer picture of changes along the way."],
  ["people", "Community reports", "Share what’s happening on your route."],
  ["pin", "Travel information", "Explore your options before heading out."],
];
const driverFeatures: [IconName, string, string][] = [
  ["route", "Route contributions", "Help map and validate the routes you know."],
  ["spark", "Digital tools", "Support for route management and planning."],
  ["people", "Community participation", "Connect through a shared transport network."],
  ["shield", "Driver empowerment", "A stronger voice in transport modernization."],
];
const about = [
  {
    label: "01 / THE IDEA",
    title: "What is PARA?",
    text: "A commuter-forward, driver-centered mobility platform.",
    extra:
      "We’re building toward more efficient, transparent, and accessible public transportation through AI-powered tools and community participation.",
  },
  {
    label: "02 / OUR MISSION",
    title: "Progress, shared.",
    text: "A fair, inclusive, and data-driven commuting system.",
    extra:
      "One connected platform for drivers, commuters, and local governments. Our mission is to empower cooperatives through technology and shared ownership.",
  },
  {
    label: "03 / OUR VISION",
    title: "One connected nation.",
    text: "From Northern Luzon to Southern Mindanao.",
    extra:
      "A seamless, people-centered transportation ecosystem that connects communities from the tip of Northern Luzon to the tail of Southern Mindanao.",
  },
  {
    label: "04 / OUR VALUES",
    title: "People come first.",
    text: "Cooperation. Fairness. Inclusivity. Shared progress.",
    extra:
      "Community participation and driver empowerment are at the heart of how we want to move forward.",
  },
  {
    label: "05 / OUR PEOPLE",
    title: "Gabriel Cascolan",
    text: "Founder & Project Lead",
    extra:
      "Gabriel Camilo Cascolan — Founder & Project Lead. A UP Diliman Sociology graduate, researcher, and community mobility advocate.",
  },
  {
    label: "06 / OUR PEOPLE",
    title: "Tiffany Carreon",
    text: "Co-Founder & Marketing Lead",
    extra:
      "Tiffany Carreon — Co-Founder & Marketing Lead. A UP Diliman Business Administration professional with experience in marketing, brand strategy, events, and community engagement.",
  },
];
const contact = "mailto:cascolangabriel@gmail.com";
const nav = [
  ["home", "Home"],
  ["how-it-works", "How It Works"],
  ["experience", "Explore PARA"],
  ["impact", "Our Impact"],
  ["about", "About Us"],
];

function Privacy() {
  return (
    <div className="privacy-page">
      <a href="/" className="back-link">
        ← Back to PARA
      </a>
      <Logo />
      <span className="eyebrow">OUR PRINCIPLES</span>
      <h1>
        Privacy &<br />
        Data Policy
      </h1>
      <p className="privacy-intro">
        Better mobility begins with trust. These principles describe PARA’s intended approach to
        community-contributed data. Detailed operational practices will be published as the platform
        develops.
      </p>
      {[
        [
          "Your data, your contribution",
          "Contributors retain ownership of the information they share. PARA’s goal is to use contributed transport knowledge to support community-centered mobility, not to take away your rights.",
        ],
        [
          "Clarity, not fine print",
          "Before collecting personal information, we aim to explain what is requested, why it is needed, and how it may be used. This website’s map is a sample: it does not access your location or submit your route selections to PARA.",
        ],
        [
          "Knowledge from the community",
          "Commuters, drivers, and cooperatives may contribute route details and transport updates as the platform develops. Contribution terms and any sharing permissions will be explained before participation.",
        ],
        [
          "Protecting information",
          "PARA is committed to limiting collection to what is needed and defining appropriate data access and handling practices. Specific security measures remain subject to technical review; no unverified security guarantees are made here.",
        ],
        [
          "Your choices and rights",
          "You may contact us to ask about your information, request corrections or deletion, or withdraw contributions. We will explain any applicable legal requirements or limits when responding.",
        ],
        [
          "Questions or requests?",
          "Contact cascolangabriel@gmail.com or call 09662268655 to discuss privacy, contributed information, or your rights.",
        ],
      ].map(([title, text], i) => (
        <section key={title}>
          <span>0{i + 1}</span>
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </section>
      ))}
      <a className="button primary" href={`${contact}?subject=Privacy%20enquiry`}>
        Contact PARA <Icon name="arrow" />
      </a>
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [aboutOpen, setAboutOpen] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);
  const flowRef = useRef<HTMLDivElement>(null);
  const flowVehicleRef = useRef<HTMLSpanElement>(null);
  const isPrivacy = window.location.pathname === "/privacy";
  useEffect(() => {
    if (isPrivacy) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            if (e.target.id) setActive(e.target.id);
          }
        }),
      { threshold: 0.14 },
    );
    document.querySelectorAll("main > section[id]").forEach((e) => observer.observe(e));
    const handle = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handle, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handle);
    };
  }, [isPrivacy]);
  useEffect(() => {
    const flow = flowRef.current;
    const vehicle = flowVehicleRef.current;
    if (!flow || !vehicle) return;

    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      frame = 0;
      if (reducedMotion.matches) {
        vehicle.style.transform = "translate3d(-50%, 0, 0)";
        return;
      }
      const rect = flow.getBoundingClientRect();
      const start = window.innerHeight * 0.7;
      const end = window.innerHeight * 0.3;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (rect.height + start - end)));
      const endClearance = Math.min(180, flow.clientHeight * 0.1);
      const travel = Math.max(0, flow.clientHeight - vehicle.offsetHeight - endClearance);
      vehicle.style.transform = `translate3d(-50%, ${travel * progress}px, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);
  if (isPrivacy) return <Privacy />;
  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" aria-label="PARA home">
          <Logo />
        </a>
        <nav className={menu ? "nav-open" : ""} aria-label="Main navigation">
          {nav.map(([id, name]) => (
            <a
              key={id}
              className={active === id ? "active" : ""}
              href={`#${id}`}
              onClick={() => setMenu(false)}
            >
              {name}
            </a>
          ))}
          <a className="button primary nav-cta" href="#get-involved" onClick={() => setMenu(false)}>
            Get Involved <Icon name="arrow" size={16} />
          </a>
        </nav>
        <button
          className="mobile-toggle"
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <Icon name={menu ? "close" : "menu"} />
        </button>
      </header>
      <main>
        <section id="home" className="hero">
          <div className="hero-map">
            <HeroRealMap />
          </div>
          <div className="hero-copy">
            <span className="hero-signage">PEOPLE FIRST. ALWAYS.</span>
            <h1>
              A better way
              <br />
              to <span>get there.</span>
              <svg className="heading-route" viewBox="0 0 300 20" aria-hidden="true">
                <path
                  d="M3 13C65 0 205 1 285 8"
                  stroke="#F3CB35"
                  strokeWidth="7"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </h1>
            <p>
              Your everyday commute, made easier.
              <br className="desktop-break" /> Connecting commuters, drivers, and communities
              through smarter mobility.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#experience">
                Explore Your Route <Icon name="arrow" size={18} />
              </a>
              <a className="discover-link" href="#how-it-works">
                Discover PARA <span>↗</span>
              </a>
            </div>
            <div className="hero-proof" />
          </div>
        </section>
        <section className="how-section section-pad" id="how-it-works">
          <div className="section-heading reveal">
            <div>
              <span className="eyebrow">
                <i /> 01 — HOW PARA WORKS
              </span>
            </div>
          </div>
          <Journey />
          <span className="eyebrow flow-section-label">
            <i /> 02 — EXPLORE PARA
          </span>
        </section>

        <div className="commute-flow" ref={flowRef}>
          <div className="commute-flow-track" aria-hidden="true">
            <span ref={flowVehicleRef}>
              <Icon name="bus" size={22} />
            </span>
          </div>
          <div className="flow-cards">
            <div className="two-panels">
              <article className="audience-panel ticket-card reveal from-left">
                <div className="ticket-ink-grid">
                  <div className="ticket-number-rail ticket-number-rail-left" aria-hidden="true">
                    {Array.from({ length: 9 }, (_, i) => (
                      <span className={i === 0 ? "punched" : ""} key={i}>
                        {i + 1}
                      </span>
                    ))}
                  </div>
                  <div className="ticket-center">
                    <div className="ticket-title">PARA PH</div>
                    <div className="ticket-banner">FOR COMMUTERS</div>
                    <div className="ticket-main">
                      <h3>Made for your everyday commute.</h3>
                      <p>
                        Clearer routes, helpful updates, and a more convenient way to navigate your
                        daily journeys.
                      </p>
                      <div className="ticket-features">
                        {commuterFeatures.map(([, title]) => (
                          <span key={title}>{title}</span>
                        ))}
                      </div>
                    </div>
                    <div className="ticket-caption">PARA SA LAHAT</div>
                  </div>
                  <div className="ticket-number-rail ticket-number-rail-right" aria-hidden="true">
                    {Array.from({ length: 9 }, (_, i) => (
                      <span key={i}>{24 - i}</span>
                    ))}
                  </div>
                  <div className="ticket-number-row" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, i) => (
                      <span key={i}>{10 + i}</span>
                    ))}
                  </div>
                </div>
                <div className="ticket-punch-line" aria-hidden="true" />
                <div className="ticket-serial">Nº 00102026</div>
              </article>
              <div className="panel-divider" aria-hidden="true" />
              <article className="audience-panel ticket-card driver-panel reveal from-right">
                <div className="ticket-ink-grid">
                  <div className="ticket-number-rail ticket-number-rail-left" aria-hidden="true">
                    {Array.from({ length: 9 }, (_, i) => (
                      <span className={i === 1 ? "punched" : ""} key={i}>
                        {i + 1}
                      </span>
                    ))}
                  </div>
                  <div className="ticket-center">
                    <div className="ticket-title">PARA PH</div>
                    <div className="ticket-banner">FOR DRIVERS &amp; COOPERATIVES</div>
                    <div className="ticket-main">
                      <h3>Built with the people who keep us moving.</h3>
                      <p>
                        A place for drivers and cooperatives at the forefront of a more connected
                        transport system.
                      </p>
                      <div className="ticket-features">
                        {driverFeatures.map(([, title]) => (
                          <span key={title}>{title}</span>
                        ))}
                      </div>
                    </div>
                    <div className="ticket-caption">PARA SA LAHAT</div>
                  </div>
                  <div className="ticket-number-rail ticket-number-rail-right" aria-hidden="true">
                    {Array.from({ length: 9 }, (_, i) => (
                      <span key={i}>{24 - i}</span>
                    ))}
                  </div>
                  <div className="ticket-number-row" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, i) => (
                      <span key={i}>{10 + i}</span>
                    ))}
                  </div>
                </div>
                <div className="ticket-punch-line" aria-hidden="true" />
                <div className="ticket-serial">Nº 00202026</div>
              </article>
            </div>
          </div>

          <section className="experience-section" id="experience">
            <div className="experience-layout">
              <div className="phone-stage">
                <div className="phone-shell" aria-label="Illustrative PARA mobile app preview">
                  <div className="phone-speaker" aria-hidden="true" />
                  <div className="phone-screen">
                    <img
                      className="phone-screen-image"
                      src="/assets/para-app-preview.png"
                      alt="PARA route preview from B. Silang Kanan Phase 5 to SM Fairview"
                    />
                  </div>
                </div>
                <p>Illustrative app preview · Route information is not live.</p>
              </div>

              <div className="experience-track-spacer" aria-hidden="true" />

              <article className="how-to-card">
                <div className="how-to-topline">
                  <span className="icon-tile">
                    <Icon name="route" size={24} />
                  </span>
                  <span className="eyebrow">HOW TO USE PARA</span>
                  <span className="panel-number">03</span>
                </div>
                <h2>Navigate your commute in three simple steps.</h2>
                <ol className="how-to-steps">
                  <li>
                    <span>01</span>
                    <div>
                      <h3>Set your start &amp; destination</h3>
                      <p>
                        Enter where you’re boarding and where you’re headed to view matching PUV
                        routes.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span>02</span>
                    <div>
                      <h3>Check the exact signboard</h3>
                      <p>
                        Match the jeepney or UV Express windshield signboards shown on screen before
                        you hail.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span>03</span>
                    <div>
                      <h3>Follow stops along the way</h3>
                      <p>
                        Track landmarks, transfers, and community updates until you reach your
                        drop-off.
                      </p>
                    </div>
                  </li>
                </ol>
              </article>
            </div>
          </section>
        </div>

        <section className="impact-section section-pad" id="impact">
          <div className="section-heading reveal">
            <div>
              <span className="eyebrow">
                <i /> 03 — A PLACE FOR EVERYONE
              </span>
            </div>
          </div>
          <TrainInterior />
        </section>

        <section className="about-section" id="about">
          <div className="about-transition-label">
            <span className="eyebrow">
              <i /> 04 — ABOUT US
            </span>
          </div>
          <div className="jeepney digital-jeepney">
            <div className="jeepney-roof">
              <a href="#home" aria-label="PARA home">
                <Logo light />
              </a>
              <h2>About PARA</h2>
              <nav aria-label="Jeepney navigation" />
            </div>
            <div className="jeepney-routeboard">
              <span>PEOPLE • PURPOSE • PROGRESS</span>
              <span>SELECT A WINDOW TO GET TO KNOW US</span>
            </div>
            <div className="jeepney-windows">
              {about.map((a, i) => (
                <button
                  key={a.label}
                  id={`about-window-${i}`}
                  className={`about-window ${aboutOpen === i ? "about-open" : ""}`}
                  aria-expanded={aboutOpen === i}
                  aria-controls="about-information"
                  onClick={() => setAboutOpen(aboutOpen === i ? null : i)}
                >
                  <span className="eyebrow">{a.label}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <span className="about-window-bottom">
                    {aboutOpen === i ? "Selected" : "Take a look"}
                    <Icon name={aboutOpen === i ? "minus" : "plus"} size={18} />
                  </span>
                </button>
              ))}
            </div>
            <div className="jeepney-stripe">
              <strong>CONTACT US</strong>
              <a href="mailto:para.ph.info@gmail.com">
                para.ph.info@gmail.com <Icon name="arrow" size={16} />
              </a>
              <a href="#get-involved">
                Get involved <Icon name="arrow" size={16} />
              </a>
            </div>
            <div className="jeepney-base">
              <div className="wheel" aria-hidden="true">
                <div />
              </div>
              <div
                className="about-information"
                id="about-information"
                role="region"
                aria-label="About PARA information"
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="eyebrow">
                  {aboutOpen !== null ? about[aboutOpen].label : "THIS IS PARA"}
                </span>
                <h3>
                  {aboutOpen !== null ? about[aboutOpen].title : "People. Purpose. Progress."}
                </h3>
                <p>
                  {aboutOpen !== null
                    ? about[aboutOpen].extra
                    : "Select a passenger window above to learn about PARA and the people behind it."}
                </p>
              </div>
              <div className="jeepney-purpose">
                <h3>
                  Modernization should not leave drivers behind — it should bring them to the front.
                </h3>
                <p>Ang modernisasyon ay hindi dapat para sa pili lang, kundi para sa lahat.</p>
              </div>
              <div className="license-plate">PARA PH</div>
            </div>
          </div>
        </section>
        <section className="involved-section section-pad" id="get-involved">
          <div className="involved-heading reveal">
            <span className="eyebrow">
              <i /> THE NEXT STOP IS OURS TO BUILD
            </span>
            <h2>
              Be part of a<br />
              <span>better way forward.</span>
            </h2>
            <p>
              Help us build a transportation system that works for the people who depend on it every
              day.
            </p>
            <a className="button primary" href={`${contact}?subject=Get%20involved%20with%20PARA`}>
              Get Involved <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="involvement-options">
            {[
              [
                "01",
                "Brand Ambassadors",
                "Help introduce PARA and its mission to more communities.",
                "Join the Community",
              ],
              [
                "02",
                "Beta Testers",
                "Help test and improve our future web and mobile experiences.",
                "Express Your Interest",
              ],
              [
                "03",
                "Community Partners",
                "Help shape a more inclusive transportation system.",
                "Become a Partner",
              ],
            ].map(([n, title, text, action]) => (
              <a
                className="involvement-option"
                key={n}
                href={`${contact}?subject=${encodeURIComponent(`PARA — ${title}`)}`}
              >
                <span>{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="option-action">{action}</span>
                </div>
                <Icon name="arrow" />
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <h3>
              Moving people forward,
              <br />
              together.
            </h3>
            <p>
              A commuter-forward, driver-centered
              <br />
              mobility platform. Para sa lahat.
            </p>
          </div>
          <div className="footer-links">
            <span className="eyebrow">TAKE A LOOK AROUND</span>
            {nav.map(([id, title]) => (
              <a key={id} href={`#${id}`}>
                {title}
              </a>
            ))}
          </div>
          <div className="footer-contact">
            <span className="eyebrow">LET’S KEEP IN TOUCH</span>
            <a href="mailto:para.ph.info@gmail.com">
              para.ph.info@gmail.com <Icon name="arrow" size={16} />
            </a>
            <a className="footer-get-in-touch" href={`${contact}?subject=Hello%20PARA`}>
              Get in Touch <Icon name="arrow" size={17} />
            </a>
            <span className="social-note">Community channels coming soon.</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PARA PH. All rights reserved.</span>
          <span>Made with purpose. Moving with people.</span>
          <a href="/privacy">Privacy & Data Policy ↗</a>
        </div>
      </footer>
    </>
  );
}
