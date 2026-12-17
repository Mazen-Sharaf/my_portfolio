import type { JSX } from "react";
import type { ProjectIllustrationVariant } from "@/types/content.types";
import "./ProjectIllustration.css";

interface ProjectIllustrationProps {
  variant: ProjectIllustrationVariant;
}
const NODE = "project-illustration__node";
const NODE_ACCENT =
  "project-illustration__node project-illustration__node--accent";
const LINK = "project-illustration__link";

function SingleUser() {
  return (
    <>
      <rect
        className={NODE_ACCENT}
        x="110"
        y="40"
        width="100"
        height="70"
        rx="10"
      />
      <rect className={NODE} x="128" y="58" width="64" height="8" rx="4" />
      <rect className={NODE} x="128" y="74" width="44" height="8" rx="4" />
      <circle className={NODE} cx="160" cy="138" r="12" />
      <line className={LINK} x1="160" y1="110" x2="160" y2="126" />
    </>
  );
}

function ClientServer() {
  return (
    <>
      <rect
        className={NODE_ACCENT}
        x="200"
        y="45"
        width="70"
        height="90"
        rx="10"
      />
      <line className={NODE} x1="214" y1="70" x2="256" y2="70" />
      <line className={NODE} x1="214" y1="90" x2="256" y2="90" />
      <line className={NODE} x1="214" y1="110" x2="256" y2="110" />
      {[45, 90, 135].map((y) => (
        <g key={y}>
          <rect
            className={NODE}
            x="50"
            y={y - 15}
            width="56"
            height="30"
            rx="8"
          />
          <line className={LINK} x1="106" y1={y} x2="200" y2="90" />
        </g>
      ))}
    </>
  );
}

function Distributed() {
  const nodes: readonly [number, number][] = [
    [160, 40],
    [80, 80],
    [240, 80],
    [110, 140],
    [210, 140],
  ];
  return (
    <>
      {nodes.flatMap(([x1, y1], i) =>
        nodes
          .slice(i + 1)
          .map(([x2, y2]) => (
            <line
              key={`${x1}-${y1}-${x2}-${y2}`}
              className={LINK}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
            />
          )),
      )}
      {nodes.map(([cx, cy], i) => (
        <circle
          key={`${cx}-${cy}`}
          className={i === 0 ? NODE_ACCENT : NODE}
          cx={cx}
          cy={cy}
          r="14"
        />
      ))}
    </>
  );
}

function Collaborative() {
  const people: readonly [number, number][] = [
    [80, 60],
    [240, 60],
    [80, 130],
    [240, 130],
  ];
  return (
    <>
      {people.map(([cx, cy]) => (
        <line
          key={`l-${cx}-${cy}`}
          className={LINK}
          x1={cx}
          y1={cy}
          x2="160"
          y2="95"
        />
      ))}
      <rect
        className={NODE_ACCENT}
        x="120"
        y="70"
        width="80"
        height="50"
        rx="10"
      />
      {people.map(([cx, cy]) => (
        <g key={`p-${cx}-${cy}`}>
          <circle className={NODE} cx={cx} cy={cy - 6} r="8" />
          <path className={NODE} d={`M ${cx - 14} ${cy + 14} q 14 -16 28 0`} />
        </g>
      ))}
    </>
  );
}

const DIAGRAMS: Record<ProjectIllustrationVariant, () => JSX.Element> = {
  "single-user": SingleUser,
  "client-server": ClientServer,
  distributed: Distributed,
  collaborative: Collaborative,
};

export function ProjectIllustration({ variant }: ProjectIllustrationProps) {
  const Diagram = DIAGRAMS[variant];
  return (
    <div className="project-illustration">
      <svg viewBox="0 0 320 180" role="presentation" focusable="false">
        <Diagram />
      </svg>
    </div>
  );
}
