import React from "react";
import { MetricCard } from "./VistaAdminPanel";

function VistaAdminEstadisticas({ store }) {
  const { progressPerStudent, avgProgress, mostDuplicated, completedTrades, pendingTrades } = store.stats;
  const sorted = [...progressPerStudent].sort((a, b) => b.pct - a.pct);

  return (
    <div style={{ padding: "1.25rem 1.25rem 2rem" }}>
      <h2 style={{ fontSize: 19, color: "#F5EFE0", marginBottom: 18 }}>Estadísticas de la clase</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 28 }}>
        <MetricCard label="Progreso promedio" value={avgProgress + "%"} />
        <MetricCard label="Intercambios completados" value={completedTrades} />
        <MetricCard label="Intercambios pendientes" value={pendingTrades} />
      </div>

      <h3 style={{ fontSize: 14, color: "#8FAFC9", marginBottom: 10, fontWeight: 600 }}>Cromos más repetidos</h3>
      {mostDuplicated.length === 0 ? (
        <p style={{ fontSize: 13, color: "#5C7AA0", marginBottom: 24 }}>Aún no hay duplicados registrados.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 28 }}>
          {mostDuplicated.map(({ card, qty }) => (
            <div
              key={card.id}
              style={{ display: "flex", justifyContent: "space-between", background: "#0F2240", padding: "8px 14px", borderRadius: 8, fontSize: 13, color: "#C9D9EC" }}
            >
              <span>{card.name}</span>
              <span style={{ color: "#D4AF37", fontWeight: 700 }}>×{qty}</span>
            </div>
          ))}
        </div>
      )}

      <h3 style={{ fontSize: 14, color: "#8FAFC9", marginBottom: 10, fontWeight: 600 }}>Progreso por estudiante</h3>
      {sorted.length === 0 ? (
        <p style={{ fontSize: 13, color: "#5C7AA0" }}>Todavía no hay estudiantes registrados.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {sorted.map((p) => (
            <div key={p.studentId}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 12.5, color: "#C9D9EC" }}>{p.name}</span>
                <span style={{ fontSize: 12, color: "#8FAFC9" }}>
                  {p.owned} cromos · {p.pct}%
                </span>
              </div>
              <div style={{ height: 6, background: "#0F2240", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: p.pct + "%", background: "#D4AF37" }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VistaAdminEstadisticas;
