import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import { selectStyle, pillBtn } from "./helpers";

function VistaIntercambios({ store, user }) {
  const [showForm, setShowForm] = useState(false);
  const [toUser, setToUser] = useState("");
  const [offeredCardId, setOfferedCardId] = useState("");
  const [requestedCardId, setRequestedCardId] = useState("");
  const [companeros, setCompaneros] = useState([]);
  const [theirDup, setTheirDup] = useState({});
  const [loadingTheirs, setLoadingTheirs] = useState(false);
  const [busyTradeId, setBusyTradeId] = useState(null);

  useEffect(() => {
    async function loadCompaneros() {
      const { data, error } = await supabase.rpc("listar_companeros");
      if (!error) setCompaneros(data || []);
    }
    loadCompaneros();
  }, []);

  useEffect(() => {
    async function loadTheirDup() {
      if (!toUser) {
        setTheirDup({});
        return;
      }
      setLoadingTheirs(true);
      const { data, error } = await supabase.rpc("duplicados_de", { target_user_id: toUser });
      if (!error) {
        const map = {};
        (data || []).forEach((row) => {
          map[row.card_id] = row.quantity;
        });
        setTheirDup(map);
      }
      setLoadingTheirs(false);
    }
    loadTheirDup();
  }, [toUser]);

  const myDup = store.duplicates[user.id] || {};
  const myDupCards = Object.entries(myDup)
    .filter(([, qty]) => qty > 0)
    .map(([cardId]) => store.cards.find((c) => c.id === cardId))
    .filter(Boolean);

  const theirDupCards = Object.entries(theirDup)
    .map(([cardId, qty]) => ({ card: store.cards.find((c) => c.id === cardId), qty }))
    .filter((x) => x.card);

  async function submitTrade() {
    if (!toUser || !offeredCardId || !requestedCardId) return;
    await store.createTrade(user.id, toUser, offeredCardId, requestedCardId);
    setShowForm(false);
    setToUser("");
    setOfferedCardId("");
    setRequestedCardId("");
  }

  function studentName(id) {
    if (id === user.id) return "Tú";
    return companeros.find((s) => s.id === id)?.name || store.students.find((s) => s.id === id)?.name || "—";
  }
  function cardName(id) {
    return store.cards.find((c) => c.id === id)?.name || "—";
  }

  async function handleAccept(trade) {
    setBusyTradeId(trade.id);
    await store.acceptTrade(trade);
    setBusyTradeId(null);
  }
  async function handleReject(tradeId) {
    setBusyTradeId(tradeId);
    await store.rejectTrade(tradeId);
    setBusyTradeId(null);
  }
  async function handleCancel(tradeId) {
    setBusyTradeId(tradeId);
    await store.cancelTrade(tradeId);
    setBusyTradeId(null);
  }

  return (
    <div style={{ padding: "1.25rem 1.25rem 2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <h2 style={{ fontSize: 19, color: "#F5EFE0" }}>Intercambios</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            background: "#D4AF37",
            color: "#0A1628",
            fontWeight: 700,
            fontSize: 13,
          }}
        >
          {showForm ? "Cancelar" : "+ Nueva oferta"}
        </button>
      </div>

      {showForm && (
        <div
          style={{
            background: "#0F2240",
            border: "1px solid #2A4570",
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {myDupCards.length === 0 ? (
            <p style={{ fontSize: 13, color: "#D4574A" }}>No tienes duplicados para ofrecer todavía.</p>
          ) : (
            <>
              <div>
                <label style={{ fontSize: 12, color: "#8FAFC9", display: "block", marginBottom: 5 }}>
                  Intercambiar con
                </label>
                <select
                  value={toUser}
                  onChange={(e) => {
                    setToUser(e.target.value);
                    setRequestedCardId("");
                  }}
                  style={selectStyle}
                >
                  <option value="">Selecciona estudiante…</option>
                  {companeros.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 12, color: "#8FAFC9", display: "block", marginBottom: 5 }}>
                  Ofrezco (mi duplicado)
                </label>
                <select value={offeredCardId} onChange={(e) => setOfferedCardId(e.target.value)} style={selectStyle}>
                  <option value="">Selecciona cromo…</option>
                  {myDupCards.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (×{myDup[c.id]})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 12, color: "#8FAFC9", display: "block", marginBottom: 5 }}>
                  Busco (su duplicado)
                </label>
                <select
                  value={requestedCardId}
                  onChange={(e) => setRequestedCardId(e.target.value)}
                  disabled={!toUser || loadingTheirs}
                  style={selectStyle}
                >
                  <option value="">
                    {!toUser ? "Primero elige un estudiante" : loadingTheirs ? "Cargando…" : "Selecciona cromo…"}
                  </option>
                  {theirDupCards.map(({ card, qty }) => (
                    <option key={card.id} value={card.id}>
                      {card.name} (×{qty})
                    </option>
                  ))}
                </select>
                {toUser && !loadingTheirs && theirDupCards.length === 0 && (
                  <p style={{ fontSize: 11.5, color: "#D4574A", marginTop: 4 }}>
                    Ese estudiante no tiene duplicados disponibles.
                  </p>
                )}
              </div>

              <button
                onClick={submitTrade}
                disabled={!toUser || !offeredCardId || !requestedCardId}
                style={{
                  padding: "10px 16px",
                  borderRadius: 8,
                  background: !toUser || !offeredCardId || !requestedCardId ? "#2A4570" : "#3FB87F",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 13,
                  marginTop: 4,
                }}
              >
                Publicar oferta
              </button>
            </>
          )}
        </div>
      )}

      <h3 style={{ fontSize: 14, color: "#8FAFC9", marginBottom: 10, fontWeight: 600 }}>Historial</h3>
      {store.trades.length === 0 ? (
        <p style={{ fontSize: 13, color: "#5C7AA0" }}>No tienes intercambios todavía.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {store.trades.map((t) => {
            const isFrom = t.fromUser === user.id;
            const isBusy = busyTradeId === t.id;
            return (
              <div
                key={t.id}
                style={{
                  background: "#0F2240",
                  borderRadius: 10,
                  padding: "10px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                  opacity: isBusy ? 0.6 : 1,
                }}
              >
                <div style={{ fontSize: 12.5, color: "#C9D9EC" }}>
                  {isFrom ? (
                    <>
                      Ofreciste <b style={{ color: "#F5EFE0" }}>{cardName(t.offeredCardId)}</b> a{" "}
                      <b style={{ color: "#F5EFE0" }}>{studentName(t.toUser)}</b> por{" "}
                      <b style={{ color: "#F5EFE0" }}>{cardName(t.requestedCardId)}</b>
                    </>
                  ) : (
                    <>
                      <b style={{ color: "#F5EFE0" }}>{studentName(t.fromUser)}</b> te ofrece{" "}
                      <b style={{ color: "#F5EFE0" }}>{cardName(t.offeredCardId)}</b> por tu{" "}
                      <b style={{ color: "#F5EFE0" }}>{cardName(t.requestedCardId)}</b>
                    </>
                  )}
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  {t.status === "pending" && !isFrom && (
                    <>
                      <button disabled={isBusy} onClick={() => handleAccept(t)} style={pillBtn("#3FB87F")}>
                        Aceptar
                      </button>
                      <button disabled={isBusy} onClick={() => handleReject(t.id)} style={pillBtn("#D4574A")}>
                        Rechazar
                      </button>
                    </>
                  )}
                  {t.status === "pending" && isFrom && (
                    <button disabled={isBusy} onClick={() => handleCancel(t.id)} style={pillBtn("#5C7AA0")}>
                      Cancelar
                    </button>
                  )}
                  {t.status !== "pending" && (
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: 20,
                        color: t.status === "completed" ? "#3FB87F" : "#D4574A",
                        background:
                          t.status === "completed" ? "rgba(63,184,127,0.12)" : "rgba(212,87,74,0.12)",
                        textTransform: "capitalize",
                      }}
                    >
                      {t.status === "completed" ? "Completado" : t.status === "rejected" ? "Rechazado" : "Cancelado"}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default VistaIntercambios;
