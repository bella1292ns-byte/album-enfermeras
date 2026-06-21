import React, { useState } from "react";
import { selectStyle } from "./helpers";

function VistaAdminListaBlanca({ store }) {
  const [single, setSingle] = useState("");
  const [bulk, setBulk] = useState("");
  const [showBulk, setShowBulk] = useState(false);
  const [busy, setBusy] = useState(false);

  function registeredFor(email) {
    return store.students.some((s) => s.email?.toLowerCase() === email);
  }

  async function addSingle() {
    if (!single.trim()) return;
    setBusy(true);
    await store.addAllowedEmail(single);
    setBusy(false);
    setSingle("");
  }

  async function addBulk() {
    if (!bulk.trim()) return;
    setBusy(true);
    await store.addAllowedEmailsBulk(bulk);
    setBusy(false);
    setBulk("");
    setShowBulk(false);
  }

  async function handleRemove(email) {
    await store.removeAllowedEmail(email);
  }

  return (
    <div style={{ padding: "1.25rem 1.25rem 2rem" }}>
      <h2 style={{ fontSize: 19, color: "#F5EFE0", marginBottom: 6 }}>Lista blanca de correos</h2>
      <p style={{ fontSize: 13, color: "#8FAFC9", marginBottom: 22, lineHeight: 1.5 }}>
        Solo los correos de esta lista pueden registrarse iniciando sesión con Google. Agrega aquí a tus estudiantes
        antes de compartir el enlace de la app. Recuerda que también deben estar agregados como "usuarios de prueba"
        en Google Cloud Console mientras la app esté en modo de prueba.
      </p>

      <div style={{ background: "#0F2240", border: "1px solid #2A4570", borderRadius: 12, padding: 16, marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          <input
            value={single}
            onChange={(e) => setSingle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSingle()}
            placeholder="correo@gmail.com"
            style={{ ...selectStyle, flex: 1 }}
          />
          <button
            disabled={busy}
            onClick={addSingle}
            style={{ padding: "9px 16px", borderRadius: 8, background: "#D4AF37", color: "#0A1628", fontWeight: 700, fontSize: 13, whiteSpace: "nowrap" }}
          >
            Agregar
          </button>
        </div>

        <button onClick={() => setShowBulk((v) => !v)} style={{ fontSize: 12, color: "#8FAFC9", background: "transparent" }}>
          {showBulk ? "Ocultar carga masiva" : "+ Cargar varios correos a la vez"}
        </button>

        {showBulk && (
          <div style={{ marginTop: 10 }}>
            <textarea
              value={bulk}
              onChange={(e) => setBulk(e.target.value)}
              rows={5}
              placeholder={"un correo por línea, ejemplo:\nana.rojas@gmail.com\nbruno.sole@gmail.com"}
              style={{ ...selectStyle, resize: "vertical", fontFamily: "Inter, sans-serif", marginBottom: 8 }}
            />
            <button
              disabled={busy}
              onClick={addBulk}
              style={{ padding: "9px 16px", borderRadius: 8, background: "#3FB87F", color: "#fff", fontWeight: 700, fontSize: 13 }}
            >
              Agregar todos
            </button>
          </div>
        )}
      </div>

      <h3 style={{ fontSize: 14, color: "#8FAFC9", marginBottom: 10, fontWeight: 600 }}>
        Correos autorizados ({store.allowedEmails.length})
      </h3>

      {store.allowedEmails.length === 0 ? (
        <p style={{ fontSize: 13, color: "#5C7AA0" }}>Aún no has agregado ningún correo.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {store.allowedEmails.map((email) => (
            <div
              key={email}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#0F2240",
                padding: "8px 14px",
                borderRadius: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, color: "#C9D9EC" }}>{email}</span>
                {registeredFor(email) ? (
                  <span
                    style={{ fontSize: 10.5, fontWeight: 700, color: "#3FB87F", background: "rgba(63,184,127,0.12)", padding: "2px 8px", borderRadius: 20 }}
                  >
                    registrado
                  </span>
                ) : (
                  <span
                    style={{ fontSize: 10.5, fontWeight: 700, color: "#8FAFC9", background: "rgba(143,175,201,0.1)", padding: "2px 8px", borderRadius: 20 }}
                  >
                    pendiente
                  </span>
                )}
              </div>
              <button onClick={() => handleRemove(email)} style={{ fontSize: 11.5, color: "#D4574A", background: "transparent" }}>
                Quitar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VistaAdminListaBlanca;
