import React from "react";
import Carta from "./Carta";

function VistaDuplicados({ store, user }) {
  const dup = store.duplicates[user.id] || {};
  const entries = Object.entries(dup).filter(([, qty]) => qty > 0);

  return (
    <div style={{ padding: "1.25rem 1.25rem 2rem" }}>
      <h2 style={{ fontSize: 19, color: "#F5EFE0", marginBottom: 6 }}>Mis duplicados</h2>
      <p style={{ fontSize: 13, color: "#8FAFC9", marginBottom: 22 }}>
        Solo puedes intercambiar cromos que tengas repetidos. Ve a la pestaña de intercambios para ofrecerlos.
      </p>

      {entries.length === 0 ? (
        <p style={{ fontSize: 13, color: "#5C7AA0" }}>Aún no tienes cromos repetidos. ¡Espera el próximo sobre!</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(108px, 1fr))",
            gap: 14,
          }}
        >
          {entries.map(([cardId, qty]) => {
            const card = store.cards.find((c) => c.id === cardId);
            if (!card) return null;
            return <Carta key={cardId} card={card} owned={true} quantity={qty} flipped={true} size="small" />;
          })}
        </div>
      )}
    </div>
  );
}

export default VistaDuplicados;
