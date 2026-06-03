import { useState } from "react";
import { PROCEDURES } from "../constants";
import type { FaceId, Procedure } from "../types";

interface ProcedureModalProps {
  toothNumber: string;
  face: FaceId;
  existing: Procedure[];
  onAdd: (p: Procedure) => void;
  onRemove: (name: string, toothNumber: string, face: number) => void;
  onClose: () => void;
}

const FACE_NAMES: Record<FaceId, string> = {
  1: "Buccal",
  2: "Distal",
  3: "Lingual",
  4: "Mesial",
  5: "Occlusal",
};

export function ProcedureModal({
  toothNumber,
  face,
  existing,
  onAdd,
  onRemove,
  onClose,
}: ProcedureModalProps) {
  const [selectedName, setSelectedName] = useState("");
  const [customName, setCustomName] = useState("");
  const [color, setColor] = useState("#008080");
  const [info, setInfo] = useState("");

  const selected = PROCEDURES.find((p) => p.name === selectedName);
  const isOther = selectedName === "Other";
  const activeColor = isOther ? color : selected?.color ?? color;

  const handleAdd = () => {
    const name = isOther && customName ? customName : selectedName;
    if (!name) return;
    onAdd({
      name,
      color: activeColor,
      toothNumber: toothNumber,
      face,
      additionalInfo: info,
    });
    setSelectedName("");
    setCustomName("");
    setInfo("");
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            Tooth {toothNumber} &mdash; Face {face} ({FACE_NAMES[face]})
          </h3>
          <button className="btn-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Procedure</label>
            <select
              value={selectedName}
              onChange={(e) => {
                setSelectedName(e.target.value);
                const proc = PROCEDURES.find((p) => p.name === e.target.value);
                if (proc && proc.name !== "Other") setColor(proc.color);
              }}
            >
              <option value="">-- Select --</option>
              {PROCEDURES.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {isOther && (
            <div className="form-group">
              <label>Custom name</label>
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label>Color</label>
            <input
              type="color"
              value={activeColor}
              disabled={!isOther}
              onChange={(e) => setColor(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Additional information</label>
            <textarea
              rows={3}
              value={info}
              onChange={(e) => setInfo(e.target.value)}
            />
          </div>

          <button className="btn-add" onClick={handleAdd} disabled={!selectedName}>
            + Add
          </button>

          {existing.length > 0 && (
            <table className="procedure-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Color</th>
                  <th>Info</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {existing.map((p) => (
                  <tr key={p.name}>
                    <td>{p.name}</td>
                    <td>
                      <span
                        className="color-swatch"
                        style={{ background: p.color }}
                      />
                    </td>
                    <td>{p.additionalInfo || "—"}</td>
                    <td>
                      <button
                        className="btn-remove"
                        onClick={() =>
                          onRemove(p.name, p.toothNumber, p.face)
                        }
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
