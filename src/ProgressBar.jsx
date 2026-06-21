import React from "react";

function ProgressBar({ pct }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 12, color: "#8FAFC9" }}>Progreso del álbum</span>
        <span style={{ fontSize: 12, color: "#D4AF37", fontWeight: 700 }}>{pct}%</span>
      </div>
      <div style={{ height: 8, background: "#0F2240", borderRadius: 6, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: pct + "%",
            background: "linear-gradient(90deg, #B8902C, #E8CC6B)",
            transition: "width 0.5s ease",
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
