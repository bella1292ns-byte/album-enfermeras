import React from "react";
import { initials, avatarColor } from "./helpers";

function NavBar({ user, tab, setTab, onLogout }) {
  const studentTabs = [
    { id: "album", label: "Álbum" },
    { id: "duplicados", label: "Duplicados" },
    { id: "intercambios", label: "Intercambios" },
  ];
  const adminTabs = [
    { id: "panel", label: "Panel" },
    { id: "cromos", label: "Cromos" },
    { id: "estudiantes", label: "Estudiantes" },
    { id: "lista-blanca", label: "Lista blanca" },
    { id: "estadisticas", label: "Estadísticas" },
  ];
  const tabs = user.role === "admin" ? adminTabs : studentTabs;

  return (
    <div
      style={{
        background: "#0F2240",
        borderBottom: "1px solid #24406B",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: user.role === "admin" ? "#D4AF37" : avatarColor(user.avatarSeed || 0),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontWeight: 700,
            color: "#0A1628",
            flexShrink: 0,
          }}
        >
          {user.role === "admin" ? "P" : initials(user.name)}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#F5EFE0" }}>{user.name}</div>
          <div style={{ fontSize: 10, color: "#8FAFC9", textTransform: "uppercase", letterSpacing: 0.5 }}>
            {user.role === "admin" ? "Profesora" : "Estudiante"}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: "7px 12px",
              borderRadius: 8,
              fontSize: 12.5,
              fontWeight: 600,
              background: tab === t.id ? "#D4AF37" : "transparent",
              color: tab === t.id ? "#0A1628" : "#C9D9EC",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <button
        onClick={onLogout}
        style={{
          padding: "7px 12px",
          borderRadius: 8,
          fontSize: 12,
          color: "#8FAFC9",
          background: "transparent",
          border: "1px solid #2A4570",
        }}
      >
        Salir
      </button>
    </div>
  );
}

export default NavBar;
