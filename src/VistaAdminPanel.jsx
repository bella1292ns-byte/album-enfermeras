import React from "react";

function MetricCard({ label, value }) {
  return (
    <div style={{ background: "#0F2240", borderRadius: 10, padding: "1rem" }}>
      <p style={{ fontSize: 12, color: "#8FAFC9", marginBottom: 6 }}>{label}</p>
      <p style={{ fontSize: 24, fontWeight: 700, color: "#D4AF37", fontFamily: "Inter, sans-serif" }}>{value}</p>
    </div>
  );
}

function AccionCard({ title, desc, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#13284A",
        border: "1px solid #2A4570",
        borderRadius: 12,
        padding: "1rem 1.1rem",
        cursor: "pointer",
        flex: "1 1 220px",
        minWidth: 200,
      }}
    >
      <p style={{ fontSize: 14, fontWeight: 700, color: "#F5EFE0", marginBottom: 4, fontFamily: "Inter, sans-serif" }}>
        {title}
      </p>
      <p style={{ fontSize: 12, color: "#8FAFC9" }}>{desc}</p>
    </div>
  );
}

function VistaAdminPanel({ store, setTab }) {
  const totalCromos = store.cards.length;
  const totalEstudiantes = store.students.length;
  const sobresEntregados = store.packsLog.length;

  return (
    <div style={{ padding: "1.25rem 1.25rem 2rem" }}>
      <h2 style={{ fontSize: 19, color: "#F5EFE0", marginBottom: 4 }}>Panel de la profesora</h2>
      <p style={{ fontSize: 13, color: "#8FAFC9", marginBottom: 22 }}>
        Gestiona el álbum, entrega sobres y revisa la participación de la clase.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 12,
          marginBottom: 28,
        }}
      >
        <MetricCard label="Cromos en el pool" value={totalCromos} />
        <MetricCard label="Estudiantes registrados" value={totalEstudiantes} />
        <MetricCard label="Sobres entregados" value={sobresEntregados} />
        <MetricCard label="Progreso promedio" value={store.stats.avgProgress + "%"} />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <AccionCard title="Entregar sobre" desc="Da 3 cromos aleatorios a un estudiante" onClick={() => setTab("estudiantes")} />
        <AccionCard title="Gestionar cromos" desc="Crear, editar o eliminar cromos del pool" onClick={() => setTab("cromos")} />
        <AccionCard title="Lista blanca" desc="Autoriza qué correos pueden registrarse" onClick={() => setTab("lista-blanca")} />
        <AccionCard title="Ver estadísticas" desc="Progreso, repetidos e intercambios" onClick={() => setTab("estadisticas")} />
      </div>
    </div>
  );
}

export default VistaAdminPanel;
export { MetricCard };
