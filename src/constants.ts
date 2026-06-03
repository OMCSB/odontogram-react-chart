import type { PredefinedProcedure } from "./types";

export const UPPER_TEETH = [
  "18", "17", "16", "15", "14", "13", "12", "11",
  "21", "22", "23", "24", "25", "26", "27", "28",
];

export const LOWER_TEETH = [
  "48", "47", "46", "45", "44", "43", "42", "41",
  "31", "32", "33", "34", "35", "36", "37", "38",
];

export const PROCEDURES: PredefinedProcedure[] = [
  { name: "Active white caries lesion", color: "#008000" },
  { name: "Inactive white caries lesion", color: "#FFFF00" },
  { name: "Cavitated caries lesion", color: "#FF0000" },
  { name: "Arrested caries / fissure pigmentation", color: "#000000" },
  { name: "Restorations in good condition", color: "#0000FF" },
  { name: "Restoration to be replaced", color: "#FFC0CB" },
  { name: "Non-carious cervical lesion", color: "#8B0000" },
  { name: "Wear facet", color: "#FA8072" },
  { name: "Clear section", color: "#FFFFFF" },
  { name: "Other", color: "#008080" },
];

// SVG geometry for one tooth — 5 faces inside a 100×100 viewBox
// Face 1 = top, 2 = right, 3 = bottom, 4 = left, 5 = center
export const FACE_PATHS: Record<number, string> = {
  1: "M 0,0 L 100,0 L 75,25 L 25,25 Z",
  2: "M 100,0 L 100,100 L 75,75 L 75,25 Z",
  3: "M 25,75 L 75,75 L 100,100 L 0,100 Z",
  4: "M 0,0 L 25,25 L 25,75 L 0,100 Z",
  5: "M 25,25 L 75,25 L 75,75 L 25,75 Z",
};
