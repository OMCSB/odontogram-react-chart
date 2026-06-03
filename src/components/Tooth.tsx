import { useState, memo } from "react";
import { FACE_PATHS } from "../constants";
import type { FaceId, Procedure } from "../types";

interface ToothProps {
  toothNumber: string;
  procedures: Procedure[];
  onFaceClick: (toothNumber: string, face: FaceId) => void;
}

const FACES: FaceId[] = [1, 2, 3, 4, 5];
const FACE_SLICE_AXIS: Record<string, "x" | "y"> = {
  1: "x",
  2: "y",
  3: "x",
  4: "y",
  5: "x",  // or "y", your call
};

export const Tooth = memo(function Tooth({
  toothNumber,
  procedures,
  onFaceClick,
}: ToothProps) {
  const [hoveredFace, setHoveredFace] = useState<FaceId | null>(null);

  return (
    <div className="tooth">
      <svg viewBox="0 0 100 100" className="tooth-svg">
        {FACES.map((face) => {
          const matches = procedures.filter(
            (p) => p.toothNumber === toothNumber && p.face === face
          );
          const isHovered = hoveredFace === face;
          const clipId = `clip-${toothNumber}-${face}`;

          if (matches.length <= 1) {
            const color = matches.length === 1 ? matches[0].color : "#fff";
            return (
              <path
                key={face}
                d={FACE_PATHS[face]}
                fill={color}
                stroke={isHovered ? "orange" : "#333"}
                strokeWidth={isHovered ? 3 : 1.5}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHoveredFace(face)}
                onMouseLeave={() => setHoveredFace(null)}
                onClick={() => onFaceClick(toothNumber, face)}
              />
            );
          }

          // When multiple procedures exist on the same face, split the face
          // into equal vertical slices and clip them to the face shape.
          console.log(`Multiple procedures on Tooth ${toothNumber} Face ${face}:`, matches);
          return (
            <g key={face}>
              <defs>
                <clipPath id={clipId}>
                  <path d={FACE_PATHS[face]} />
                </clipPath>
              </defs>

              {matches.map((m, i) => {
                const axis = FACE_SLICE_AXIS[face];
                const sliceSize = 100 / matches.length;
                console.log(`Rendering slice ${i} for Tooth ${toothNumber} Face ${face} with color ${m.color}`);
                return (
                  <rect
                    key={i}
                    x={axis === "x" ? i * sliceSize : 0}
                    y={axis === "y" ? i * sliceSize : 0}
                    width={axis === "x" ? sliceSize : 100}
                    height={axis === "y" ? sliceSize : 100}
                    fill={m.color}
                    clipPath={`url(#${clipId})`}
                    style={{ cursor: "pointer" }}
                    onMouseEnter={() => setHoveredFace(face)}
                    onMouseLeave={() => setHoveredFace(null)}
                    onClick={() => onFaceClick(toothNumber, face)}
                  />
                );
              })}

              {/* Outline on top to preserve stroke and hover visuals */}
              <path
                d={FACE_PATHS[face]}
                fill="transparent"
                stroke={isHovered ? "orange" : "#333"}
                strokeWidth={isHovered ? 3 : 1.5}
                style={{ pointerEvents: "visiblePainted", cursor: "pointer" }}
                onMouseEnter={() => setHoveredFace(face)}
                onMouseLeave={() => setHoveredFace(null)}
                onClick={() => onFaceClick(toothNumber, face)}
              />
            </g>
          );
        })}
      </svg>
      <div className="tooth-number">{toothNumber}</div>
    </div>
  );
});
