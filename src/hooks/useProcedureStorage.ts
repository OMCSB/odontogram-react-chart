import { useState, useCallback } from "react";
import type { Procedure } from "../types";

export function useProcedureStorage(externalProcedures: Procedure[]) {
  const [procedures, setProcedures] = useState<Procedure[]>(externalProcedures);

  const addProcedure = useCallback((p: Procedure) => {
    setProcedures((prev) => {
      const idx = prev.findIndex(
        (x) =>
          x.name === p.name &&
          x.toothNumber === p.toothNumber &&
          x.face === p.face
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = p;
        return next;
      }
      return [...prev, p];
    });
  }, []);

  const removeProcedure = useCallback(
    (name: string, toothNumber: string, face: number) => {
      setProcedures((prev) =>
        prev.filter(
          (x) =>
            !(
              x.name === name &&
              x.toothNumber === toothNumber &&
              x.face === face
            )
        )
      );
    },
    []
  );

  return { procedures, addProcedure, removeProcedure };
}
