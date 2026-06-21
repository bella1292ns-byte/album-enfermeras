import React, { useState } from "react";
import Carta from "./Carta";
import ProgressBar from "./ProgressBar";

function VistaAlbum({ store, user }) {
  const owned = new Set(store.collections[user.id] || []);
  const dup = store.duplicates[user.id] || {};
  const pct = store.cards.length ? Math.round((owned.size / store.cards.length) * 100) : 0;
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ padding: "1.25rem 1.25rem 2rem" }}>
      <h2 style={{ fontSize: 19, color: "#F5EFE0", marginBottom: 14 }}>Mi álbum</h2>
      <ProgressBar pct={pct} />
      <p style={{ fontSize: 12, color: "#5C7AA0", margin: "8px 0 18px" }}>
        {owned.size} de {store.cards.length} cromos obtenidos
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(108px, 1fr))",
          gap: 14,
          justifyContent: "start",
        }}
      >
        {store.cards.map((card) => (
          <Carta
            key={card.id}
            card={card}
            owned={owned.has(card.id)}
            quantity={dup[card.id] || 0}
            faceDown={false}
            flipped={true}
            size="small"
            onClick={() => owned.has(card.id) && setSelected(card)}
          />
        ))}
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(5,10,20,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#13284A",
              border: "1.5px solid #D4AF37",
              borderRadius: 14,
              padding: 20,
              maxWidth: 320,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Carta card={selected} owned={true} quantity={dup[selected.id] || 0} flipped={true} size="big" />
            <p style={{ fontSize: 13, color: "#C9D9EC", textAlign: "center", lineHeight: 1.5 }}>
              {selected.description}
            </p>
            <button
              onClick={() => setSelected(null)}
              style={{
                padding: "8px 18px",
                borderRadius: 8,
                background: "#D4AF37",
                color: "#0A1628",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default VistaAlbum;
