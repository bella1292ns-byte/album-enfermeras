import React, { useState } from "react";
import { initials, avatarColor } from "./helpers";

function VistaAdminEstudiantes({ store }) {
  const [feedback, setFeedback] = useState({});
  const [busy, setBusy] = useState({});

  async function entregar(studentId) {
    setBusy((b) => ({ ...b, [studentId]: true }));
    await store.giveSobre(studentId);
    setBusy((b) => ({ ...b, [studentId]: false }));
    setFeedback((f) => ({ ...f, [studentId]: "Sobre entregado" }));
    setTimeout(() => setFeedback((f) => ({ ...f, [studentId]: null })), 1800);
  }

  async function handleReset(student) {
    if (!confirm(`¿Reiniciar el progreso de ${student.name}?`)) return;
    setBusy((b) => ({ ...b, [student.id]: true }));
    await store.resetStudentProgress(student.id);
    setBusy((b) => ({ ...b, [student.id]: false }));
  }

  async function handleResetAll() {
    if (!confirm("Esto reiniciará el progreso de TODOS los estudiantes. ¿Continuar?")) return;
    await store.resetAllProgress();
  }

  return (
    <div style={{ padding: "1.25rem 1.25rem 2rem" }}>
      <h2 style={{ fontSize: 19, color: "#F5EFE0", marginBottom: 6 }}>Estudiantes ({store.students.length})</h2>
      {store.students.length === 0 && (
        <p style={{ fontSize: 13, color: "#8FAFC9", marginBottom: 18 }}>
          Todavía no hay estudiantes registrados. Aparecerán aquí en cuanto inicien sesión con un correo de la lista
          blanca por primera vez.
        </p>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
        {store.students.map((s, i) => {
          const owned = (store.collections[s.id] || []).length;
          const pct = store.cards.length ? Math.round((owned / store.cards.length) * 100) : 0;
          const isBusy = busy[s.id];
          return (
            <div
              key={s.id}
              style={{
                background: "#0F2240",
                borderRadius: 10,
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap",
                opacity: isBusy ? 0.6 : 1,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: avatarColor(i),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#0A1628",
                  flexShrink: 0,
                }}
              >
                {initials(s.name)}
              </div>
              <div style={{ flex: 1, minWidth: 140 }}>
                <p style={{ fontSize: 13, color: "#F5EFE0", fontWeight: 600 }}>{s.name}</p>
                <p style={{ fontSize: 11, color: "#5C7AA0" }}>
                  {owned}/{store.cards.length} cromos · {pct}%
                </p>
              </div>
              {feedback[s.id] && <span style={{ fontSize: 11.5, color: "#3FB87F", fontWeight: 700 }}>{feedback[s.id]}</span>}
              <button
                disabled={isBusy}
                onClick={() => entregar(s.id)}
                style={{ padding: "7px 12px", borderRadius: 8, background: "#D4AF37", color: "#0A1628", fontWeight: 700, fontSize: 12 }}
              >
                Entregar sobre
              </button>
              <button
                disabled={isBusy}
                onClick={() => handleReset(s)}
                style={{ padding: "7px 12px", borderRadius: 8, background: "transparent", border: "1px solid #2A4570", color: "#8FAFC9", fontSize: 12 }}
              >
                Reiniciar
              </button>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleResetAll}
        style={{
          marginTop: 24,
          padding: "10px 18px",
          borderRadius: 8,
          background: "transparent",
          border: "1px solid #D4574A",
          color: "#D4574A",
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        Reiniciar progreso de toda la clase
      </button>
    </div>
  );
}

export default VistaAdminEstudiantes;
