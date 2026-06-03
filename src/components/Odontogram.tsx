import { useState, useCallback } from "react";
import { UPPER_TEETH, LOWER_TEETH } from "../constants";
import { useProcedureStorage } from "../hooks/useProcedureStorage";
import { Tooth } from "./Tooth";
import { ProcedureModal } from "./ProcedureModal";
import type { FaceId, Procedure, ToothFaceTarget } from "../types";

export  const Odontogram = ({ externalProcedures }: { externalProcedures: Procedure[] }) => {
  const { procedures, addProcedure, removeProcedure } =
    useProcedureStorage(externalProcedures || []);
  const [modalTarget, setModalTarget] = useState<ToothFaceTarget | null>(null);

  const handleFaceClick = useCallback(
    (toothNumber: string, face: FaceId) => {
      setModalTarget({ toothNumber, face });
    },
    []
  );

  const existingForTarget = modalTarget
    ? procedures.filter(
        (p) => p.toothNumber === modalTarget.toothNumber && p.face === modalTarget.face
      )
    : [];

  return (
    <div className="odontogram">
      <h2 className="title">Dental Chart</h2>

      <div className="teeth-row">
        {UPPER_TEETH.map((num) => (
          <Tooth
            key={num}
            toothNumber={num}
            procedures={procedures}
            onFaceClick={handleFaceClick}
          />
        ))}
      </div>

      <div className="row-divider" />

      <div className="teeth-row">
        {LOWER_TEETH.map((num) => (
          <Tooth
            key={num}
            toothNumber={num}
            procedures={procedures}
            onFaceClick={handleFaceClick}
          />
        ))}
      </div>

      {modalTarget && (
        <ProcedureModal
          toothNumber={modalTarget.toothNumber}
          face={modalTarget.face}
          existing={existingForTarget}
          onAdd={(p) => addProcedure(p)}
          onRemove={(name, num, face) => removeProcedure(name, num, face)}
          onClose={() => setModalTarget(null)}
        />
      )}
    </div>
  );
}
