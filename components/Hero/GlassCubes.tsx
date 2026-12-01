"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import styles from "./GlassCubes.module.css";

interface Point {
  x: number;
  y: number;
}

const COS30 = 0.8660254;
const SIN30 = 0.5;

function roundedPoly(points: Point[], radius: number): string {
  const n = points.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];

    const v1x = prev.x - curr.x;
    const v1y = prev.y - curr.y;
    const len1 = Math.hypot(v1x, v1y) || 1;

    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const len2 = Math.hypot(v2x, v2y) || 1;

    const r = Math.min(radius, len1 * 0.35, len2 * 0.35);

    const p1x = curr.x + (v1x / len1) * r;
    const p1y = curr.y + (v1y / len1) * r;
    const p2x = curr.x + (v2x / len2) * r;
    const p2y = curr.y + (v2y / len2) * r;

    d += i === 0 ? `M ${p1x.toFixed(1)} ${p1y.toFixed(1)}` : ` L ${p1x.toFixed(1)} ${p1y.toFixed(1)}`;
    d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
  }
  return `${d} Z`;
}

interface IsoBoxGeometry {
  topPath: string;
  leftPath: string;
  rightPath: string;
  backLeftPath: string;
  backRightPath: string;
  bottomPath: string;
  outlinePath: string;
  ridgePath: string;
  innerEdgesPath: string;
  reflectionPath: string;
  reflectionEdgesPath: string;
  frontTop: Point;
  bottomFront: Point;
  shadowCx: number;
  shadowCy: number;
  shadowRx: number;
  shadowRy: number;
}

function buildIsoBox(
  cx: number,
  cy: number,
  a: number,
  b: number,
  h: number,
  r: number
): IsoBoxGeometry {
  const B: Point = { x: cx, y: cy };
  const L: Point = { x: cx - COS30 * a, y: cy - SIN30 * a };
  const R: Point = { x: cx + COS30 * b, y: cy - SIN30 * b };
  const K: Point = { x: cx - COS30 * a + COS30 * b, y: cy - SIN30 * a - SIN30 * b };

  const TF: Point = { x: B.x, y: B.y - h };
  const TL: Point = { x: L.x, y: L.y - h };
  const TR: Point = { x: R.x, y: R.y - h };
  const TK: Point = { x: K.x, y: K.y - h };

  const topPath = roundedPoly([TK, TR, TF, TL], r);
  const leftPath = roundedPoly([TL, TF, B, L], r);
  const rightPath = roundedPoly([TF, TR, R, B], r);
  const backLeftPath = roundedPoly([TK, TL, L, K], r * 0.7);
  const backRightPath = roundedPoly([TK, TR, R, K], r * 0.7);
  const bottomPath = roundedPoly([K, R, B, L], r * 0.8);
  const outlinePath = roundedPoly([TK, TR, R, B, L, TL], r);

  const ridgePath = `M ${TL.x.toFixed(1)} ${TL.y.toFixed(1)} L ${TF.x.toFixed(1)} ${TF.y.toFixed(1)} L ${TR.x.toFixed(1)} ${TR.y.toFixed(1)} M ${TF.x.toFixed(1)} ${TF.y.toFixed(1)} L ${B.x.toFixed(1)} ${B.y.toFixed(1)}`;
  const innerEdgesPath = `M ${L.x.toFixed(1)} ${L.y.toFixed(1)} L ${K.x.toFixed(1)} ${K.y.toFixed(1)} L ${R.x.toFixed(1)} ${R.y.toFixed(1)} M ${K.x.toFixed(1)} ${K.y.toFixed(1)} L ${TK.x.toFixed(1)} ${TK.y.toFixed(1)}`;

  const reflDrop = Math.min(h * 0.72, 68);
  const reflectionPath = `M ${L.x.toFixed(1)} ${L.y.toFixed(1)} L ${B.x.toFixed(1)} ${B.y.toFixed(1)} L ${R.x.toFixed(1)} ${R.y.toFixed(1)} L ${R.x.toFixed(1)} ${(R.y + reflDrop).toFixed(1)} L ${B.x.toFixed(1)} ${(B.y + reflDrop).toFixed(1)} L ${L.x.toFixed(1)} ${(L.y + reflDrop).toFixed(1)} Z`;
  const reflectionEdgesPath = `M ${L.x.toFixed(1)} ${L.y.toFixed(1)} L ${L.x.toFixed(1)} ${(L.y + reflDrop).toFixed(1)} M ${B.x.toFixed(1)} ${B.y.toFixed(1)} L ${B.x.toFixed(1)} ${(B.y + reflDrop).toFixed(1)} M ${R.x.toFixed(1)} ${R.y.toFixed(1)} L ${R.x.toFixed(1)} ${(R.y + reflDrop).toFixed(1)}`;

  return {
    topPath,
    leftPath,
    rightPath,
    backLeftPath,
    backRightPath,
    bottomPath,
    outlinePath,
    ridgePath,
    innerEdgesPath,
    reflectionPath,
    reflectionEdgesPath,
    frontTop: TF,
    bottomFront: B,
    shadowCx: (L.x + R.x) / 2,
    shadowCy: cy + 8,
    shadowRx: (a + b) * 0.48,
    shadowRy: (a + b) * 0.24,
  };
}

interface CubeRenderProps {
  geo: IsoBoxGeometry;
  topFill: string;
  leftFill: string;
  rightFill: string;
  backFill?: string;
  bottomFill?: string;
  edgeStroke: string;
  ridgeStroke: string;
  innerEdgeStroke?: string;
  shadowFill?: string;
  shadowOffsetY?: number;
  reflectionFill?: string;
  reflectionStroke?: string;
  floatClass?: string;
  glintRadius?: number;
}

function GlassIsoCube({
  geo,
  topFill,
  leftFill,
  rightFill,
  backFill,
  bottomFill,
  edgeStroke,
  ridgeStroke,
  innerEdgeStroke,
  shadowFill,
  shadowOffsetY = 0,
  reflectionFill,
  reflectionStroke,
  floatClass,
  glintRadius = 26,
}: CubeRenderProps) {
  return (
    <g>
      {shadowFill && (
        <ellipse
          cx={geo.shadowCx}
          cy={geo.shadowCy + shadowOffsetY}
          rx={geo.shadowRx}
          ry={geo.shadowRy}
          fill={shadowFill}
          filter="url(#softBlur)"
        />
      )}
      {reflectionFill && (
        <path d={geo.reflectionPath} fill={reflectionFill} opacity="0.58" />
      )}
      {reflectionStroke && (
        <path
          d={geo.reflectionEdgesPath}
          fill="none"
          stroke={reflectionStroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      )}
      <g className={floatClass}>
        {bottomFill && <path d={geo.bottomPath} fill={bottomFill} />}
        {backFill && (
          <>
            <path d={geo.backLeftPath} fill={backFill} />
            <path d={geo.backRightPath} fill={backFill} />
          </>
        )}
        {innerEdgeStroke && (
          <path
            d={geo.innerEdgesPath}
            fill="none"
            stroke={innerEdgeStroke}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        )}
        <path d={geo.leftPath} fill={leftFill} />
        <path d={geo.rightPath} fill={rightFill} />
        <path d={geo.topPath} fill={topFill} />

        {/* Crisp glass outer bevel and inner specular Y-ridge */}
        <path
          d={geo.outlinePath}
          fill="none"
          stroke={edgeStroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d={geo.ridgePath}
          fill="none"
          stroke={ridgeStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Specular corner glint at the frontmost top vertex */}
        <circle
          cx={geo.frontTop.x}
          cy={geo.frontTop.y}
          r={glintRadius}
          fill="url(#vertexGlint)"
        />
      </g>
    </g>
  );
}

const GEO = {
  matteBack: buildIsoBox(498, 326, 130, 130, 130, 14),
  lavenderRight: buildIsoBox(716, 366, 118, 118, 116, 12),
  frostedLeft: buildIsoBox(258, 492, 118, 118, 110, 13),
  miniVioletTop: buildIsoBox(212, 224, 28, 28, 28, 5),
  orangeGlass: buildIsoBox(616, 444, 124, 124, 120, 12),
  farRightFrosted: buildIsoBox(780, 560, 94, 94, 90, 10),
  violetHero: buildIsoBox(434, 468, 136, 122, 112, 13),
  prismBar: buildIsoBox(642, 594, 94, 46, 46, 7),
  miniCorner: buildIsoBox(668, 610, 22, 22, 22, 4),
  clearFront: buildIsoBox(486, 636, 92, 92, 88, 10),
  miniOrangeBottom: buildIsoBox(212, 596, 28, 28, 28, 5),
};

export default function GlassCubes() {
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    el.style.setProperty("--px", `${(normX * 14).toFixed(1)}px`);
    el.style.setProperty("--py", `${(normY * 10).toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0px");
    el.style.setProperty("--py", "0px");
  };

  const stageStyle = {
    "--px": "0px",
    "--py": "0px",
  } as CSSProperties;

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      style={stageStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <svg
        className={styles.isoSvg}
        viewBox="90 10 720 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="wideGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="44" />
          </filter>

          <radialGradient id="vertexGlint" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Soft ambient backdrop glow behind cubes */}
          <radialGradient id="ambientPurple" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--gc-glow-primary)" stopOpacity="0.48" />
            <stop offset="65%" stopColor="var(--gc-glow-primary)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--gc-glow-primary)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ambientOrange" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--gc-glow-accent)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--gc-glow-accent)" stopOpacity="0" />
          </radialGradient>

          {/* Isometric Floor Plane Fades */}
          <linearGradient id="floorBand" x1="15%" y1="90%" x2="85%" y2="10%">
            <stop offset="0%" stopColor="var(--gc-floor-tint)" stopOpacity="0.01" />
            <stop offset="48%" stopColor="var(--gc-floor-tint)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--gc-floor-tint)" stopOpacity="0.04" />
          </linearGradient>

          {/* Vertical reflection edge fade */}
          <linearGradient id="reflStrokeClear" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-line)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--gc-line)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="reflStrokeViolet" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7A5AF0" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#7A5AF0" stopOpacity="0" />
          </linearGradient>

          {/* 1. Matte White / Porcelain Lavender Cube */}
          <linearGradient id="matteTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-matte-top-1)" />
            <stop offset="100%" stopColor="var(--gc-matte-top-2)" />
          </linearGradient>
          <linearGradient id="matteLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-matte-left-1)" />
            <stop offset="100%" stopColor="var(--gc-matte-left-2)" />
          </linearGradient>
          <linearGradient id="matteRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-matte-right-1)" />
            <stop offset="100%" stopColor="var(--gc-matte-right-2)" />
          </linearGradient>

          {/* 2. Translucent Hero Violet Glass Cube */}
          <linearGradient id="violetTop" x1="12%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="#F5F2FF" stopOpacity="0.62" />
            <stop offset="48%" stopColor="#C2B1FF" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#7C59EE" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="violetLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6DEFF" stopOpacity="0.34" />
            <stop offset="52%" stopColor="#8864F5" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#5834CA" stopOpacity="0.74" />
          </linearGradient>
          <linearGradient id="violetRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B34D4" stopOpacity="0.82" />
            <stop offset="58%" stopColor="#7B54EF" stopOpacity="0.66" />
            <stop offset="100%" stopColor="#CFC2FF" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient id="violetBack" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7D5AF0" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#4825BA" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="violetRefl" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7B5CF0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7B5CF0" stopOpacity="0" />
          </linearGradient>

          {/* 3. Glossy Vibrant Orange Glass Cube */}
          <linearGradient id="orangeTop" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#FFECD6" stopOpacity="0.92" />
            <stop offset="44%" stopColor="#FF9E52" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#EB6622" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="orangeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFC187" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#F47B31" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#E15A1B" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="orangeRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ED6824" stopOpacity="0.94" />
            <stop offset="55%" stopColor="#FC8A40" stopOpacity="0.84" />
            <stop offset="100%" stopColor="#FFBE82" stopOpacity="0.7" />
          </linearGradient>

          {/* 4. Frosted White Glass Cube */}
          <linearGradient id="frostedTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-frost-top-1)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--gc-frost-top-2)" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="frostedLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-frost-left-1)" stopOpacity="0.78" />
            <stop offset="100%" stopColor="var(--gc-frost-left-2)" stopOpacity="0.52" />
          </linearGradient>
          <linearGradient id="frostedRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-frost-right-1)" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--gc-frost-right-2)" stopOpacity="0.48" />
          </linearGradient>

          {/* 5. Crisp Clear Glass Front Cube */}
          <linearGradient id="clearTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-clear-top-1)" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--gc-clear-top-2)" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="clearLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-clear-left-1)" stopOpacity="0.52" />
            <stop offset="100%" stopColor="var(--gc-clear-left-2)" stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id="clearRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-clear-right-1)" stopOpacity="0.44" />
            <stop offset="100%" stopColor="var(--gc-clear-right-2)" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="clearRefl" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--gc-clear-refl)" stopOpacity="0.42" />
            <stop offset="100%" stopColor="var(--gc-clear-refl)" stopOpacity="0" />
          </linearGradient>

          {/* 6. Soft Periwinkle Lavender Glass (Back-Right) */}
          <linearGradient id="lavTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DDD5FF" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#A996F8" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="lavLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C3B5FC" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#947DF0" stopOpacity="0.46" />
          </linearGradient>
          <linearGradient id="lavRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9B85F2" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#775CE2" stopOpacity="0.52" />
          </linearGradient>

          {/* 7. Deep Violet Mini-Cube */}
          <linearGradient id="deepTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A83FF" />
            <stop offset="100%" stopColor="#6546DB" />
          </linearGradient>
          <linearGradient id="deepLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7656EB" />
            <stop offset="100%" stopColor="#5235C2" />
          </linearGradient>
          <linearGradient id="deepRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5335C7" />
            <stop offset="100%" stopColor="#3B219E" />
          </linearGradient>

          {/* Mask so isometric floor lines fade smoothly toward the hero text on the left */}
          <radialGradient id="gridFade" cx="72%" cy="46%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="84%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <mask id="floorMask">
            <rect x="-360" y="-320" width="1700" height="1450" fill="url(#gridFade)" />
          </mask>
        </defs>

        {/* Soft Ambient Volumetric Glows */}
        <circle cx="470" cy="430" r="220" fill="url(#ambientPurple)" filter="url(#wideGlow)" />
        <circle cx="630" cy="435" r="150" fill="url(#ambientOrange)" filter="url(#wideGlow)" />

        {/* Isometric Architectural Floor Grid & Diagonal Glass Planes */}
        <g mask="url(#floorMask)" className={styles.floorGroup}>
          {/* Subtle diagonal glass floor bands extending to top-right and bottom-left */}
          <polygon
            points="-180,860 1120,110 1120,240 20,875"
            fill="url(#floorBand)"
          />
          <polygon
            points="40,940 1120,316 1120,466 300,940"
            fill="url(#floorBand)"
            opacity="0.75"
          />

          {/* Isometric 30-degree grid lines spanning the full hero right half */}
          <g stroke="var(--gc-line)" strokeWidth="1.15" fill="none">
            {/* Up-right / down-left (-30 deg) lines */}
            <path d="M 120 120 L 920 -342" />
            <path d="M 150 220 L 1050 -300" />
            <path d="M 150 355 L 1120 -205" />
            <path d="M -180 680 L 1120 -70" />
            <path d="M -200 830 L 1120 68" />
            <path d="M -40 875 L 1120 205" />
            <path d="M 140 910 L 1120 344" />
            <path d="M 320 935 L 1120 473" />

            {/* Down-right (+30 deg) cross lines */}
            <path d="M 290 190 L 1120 669" />
            <path d="M 420 110 L 1120 514" />
            <path d="M 550 30 L 1120 359" />
            <path d="M 120 400 L 940 873" />
            <path d="M 80 515 L 720 885" />
          </g>

          {/* Signature rounded architectural floor tracks on left */}
          <path
            d="M 758 -170 L 176 166 Q 152 180 152 208 L 152 312 Q 152 340 176 354 L 1018 840"
            stroke="var(--gc-line)"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M 580 -190 L 142 63 Q 118 77 118 105 L 118 358 Q 118 386 142 400 L 760 757"
            stroke="var(--gc-line)"
            strokeWidth="1.1"
            opacity="0.7"
            fill="none"
          />
        </g>

        {/* Isometric 3D Glass Cube Cluster (Back-to-Front Painter Order) */}
        <g className={styles.clusterParallax}>
          {/* 1. Large Matte White / Lavender Block (Back-Top) */}
          <GlassIsoCube
            geo={GEO.matteBack}
            topFill="url(#matteTop)"
            leftFill="url(#matteLeft)"
            rightFill="url(#matteRight)"
            edgeStroke="var(--gc-edge-soft)"
            ridgeStroke="var(--gc-edge-bright)"
            shadowFill="var(--gc-shadow-neutral)"
            glintRadius={24}
          />

          {/* 2. Back-Right Soft Lavender Glass Cube */}
          <GlassIsoCube
            geo={GEO.lavenderRight}
            topFill="url(#lavTop)"
            leftFill="url(#lavLeft)"
            rightFill="url(#lavRight)"
            backFill="url(#violetBack)"
            edgeStroke="rgba(255,255,255,0.68)"
            ridgeStroke="rgba(255,255,255,0.84)"
            shadowFill="rgba(104, 78, 224, 0.22)"
            glintRadius={22}
          />

          {/* 3. Frosted Translucent White Cube (Mid-Left) */}
          <GlassIsoCube
            geo={GEO.frostedLeft}
            topFill="url(#frostedTop)"
            leftFill="url(#frostedLeft)"
            rightFill="url(#frostedRight)"
            innerEdgeStroke="var(--gc-inner-edge)"
            edgeStroke="var(--gc-edge-bright)"
            ridgeStroke="var(--gc-edge-bright)"
            shadowFill="var(--gc-shadow-neutral)"
            reflectionFill="url(#clearRefl)"
            reflectionStroke="url(#reflStrokeClear)"
            glintRadius={24}
          />

          {/* 4. Floating Tiny Purple Micro-Cube (Top-Left) */}
          <GlassIsoCube
            geo={GEO.miniVioletTop}
            topFill="url(#deepTop)"
            leftFill="url(#deepLeft)"
            rightFill="url(#deepRight)"
            edgeStroke="rgba(255,255,255,0.72)"
            ridgeStroke="rgba(255,255,255,0.9)"
            shadowFill="rgba(85, 64, 191, 0.26)"
            shadowOffsetY={14}
            floatClass={styles.floatMicroA}
            glintRadius={10}
          />

          {/* 5. Glossy Orange Glass Cube (Mid-Right) */}
          <GlassIsoCube
            geo={GEO.orangeGlass}
            topFill="url(#orangeTop)"
            leftFill="url(#orangeLeft)"
            rightFill="url(#orangeRight)"
            innerEdgeStroke="rgba(255, 224, 196, 0.35)"
            edgeStroke="rgba(255, 240, 224, 0.86)"
            ridgeStroke="rgba(255, 255, 255, 0.92)"
            shadowFill="rgba(233, 107, 58, 0.26)"
            floatClass={styles.floatGentle}
            glintRadius={26}
          />

          {/* 6. Far-Right Frosted White Cube */}
          <GlassIsoCube
            geo={GEO.farRightFrosted}
            topFill="url(#frostedTop)"
            leftFill="url(#frostedLeft)"
            rightFill="url(#frostedRight)"
            edgeStroke="var(--gc-edge-bright)"
            ridgeStroke="var(--gc-edge-bright)"
            glintRadius={18}
          />

          {/* 7. Hero Hovering Translucent Violet Glass Cube (Centerpiece) */}
          <GlassIsoCube
            geo={GEO.violetHero}
            topFill="url(#violetTop)"
            leftFill="url(#violetLeft)"
            rightFill="url(#violetRight)"
            backFill="url(#violetBack)"
            bottomFill="rgba(85, 64, 191, 0.22)"
            innerEdgeStroke="rgba(244, 238, 255, 0.56)"
            edgeStroke="rgba(255, 255, 255, 0.9)"
            ridgeStroke="rgba(255, 255, 255, 0.98)"
            shadowFill="rgba(96, 62, 230, 0.34)"
            shadowOffsetY={24}
            reflectionFill="url(#violetRefl)"
            reflectionStroke="url(#reflStrokeViolet)"
            floatClass={styles.floatHero}
            glintRadius={34}
          />

          {/* 8. Bottom-Right Translucent Violet Prism Bar */}
          <GlassIsoCube
            geo={GEO.prismBar}
            topFill="url(#violetTop)"
            leftFill="url(#violetLeft)"
            rightFill="url(#violetRight)"
            backFill="url(#violetBack)"
            innerEdgeStroke="rgba(244, 238, 255, 0.45)"
            edgeStroke="rgba(255, 255, 255, 0.84)"
            ridgeStroke="rgba(255, 255, 255, 0.94)"
            shadowFill="rgba(85, 64, 191, 0.22)"
            glintRadius={16}
          />

          {/* 9. Bottom-Right Tiny Deep-Violet Corner Cube */}
          <GlassIsoCube
            geo={GEO.miniCorner}
            topFill="url(#deepTop)"
            leftFill="url(#deepLeft)"
            rightFill="url(#deepRight)"
            edgeStroke="rgba(230, 222, 255, 0.78)"
            ridgeStroke="rgba(255, 255, 255, 0.88)"
            glintRadius={8}
          />

          {/* 10. Crisp Clear Frosted Front Cube (Bottom-Center) */}
          <GlassIsoCube
            geo={GEO.clearFront}
            topFill="url(#clearTop)"
            leftFill="url(#clearLeft)"
            rightFill="url(#clearRight)"
            bottomFill="rgba(220, 214, 245, 0.16)"
            innerEdgeStroke="var(--gc-inner-edge)"
            edgeStroke="var(--gc-edge-bright)"
            ridgeStroke="var(--gc-edge-bright)"
            shadowFill="var(--gc-shadow-neutral)"
            reflectionFill="url(#clearRefl)"
            reflectionStroke="url(#reflStrokeClear)"
            floatClass={styles.floatGentleAlt}
            glintRadius={24}
          />

          {/* 11. Tiny Glossy Orange Micro-Cube (Bottom-Left) */}
          <GlassIsoCube
            geo={GEO.miniOrangeBottom}
            topFill="url(#orangeTop)"
            leftFill="url(#orangeLeft)"
            rightFill="url(#orangeRight)"
            edgeStroke="rgba(255, 240, 224, 0.85)"
            ridgeStroke="rgba(255, 255, 255, 0.92)"
            shadowFill="rgba(233, 107, 58, 0.28)"
            shadowOffsetY={10}
            floatClass={styles.floatMicroB}
            glintRadius={10}
          />
        </g>
      </svg>
    </div>
  );
}
