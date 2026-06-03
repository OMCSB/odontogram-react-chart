export type FaceId = 1 | 2 | 3 | 4 | 5;

export interface Procedure {
  name: string;
  color: string;
  toothNumber: string;
  face: FaceId;
  additionalInfo: string;
}

export interface PredefinedProcedure {
  name: string;
  color: string;
}

export interface ToothFaceTarget {
  toothNumber: string;
  face: FaceId;
}
