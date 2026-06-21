import React, { useState } from "react";
import Carta from "./Carta";
import { selectStyle } from "./helpers";

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label style={{ fontSize: 12, color: "#8FAFC9", display: "block", marginBottom: 5 }}>{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={selectStyle} />
    </div>
  );
}

function VistaAdminCromos({ store }) {
  const [editing, setEditing] = useState(null); // objeto cromo, o "new"
  const [form, setForm] = useState({ name: "", code: "", description: "", image: "" });
  const [saving, setSaving] = useState(false);

  function openNew() {
    setForm({ name: "", code: "", description: "", image: "" });
    setEditing("new");
  }
  function openEdit(card) {
    setForm({ name: card.name, code: card.code, description: card.description || "", image: card.image || "" });
    setEditing(card);
  }
  async function save() {
    if (!form.name || !form.code) return;
    setSaving(true);
    if (editing === "new") {
      await store.createCard(form);
    } else {
      await store.updateCard(editing.id, form);
    }
    setSaving(false);
    setEditing(null);
  }

  async function handleDelete(card) {
    if (!confirm(`¿Eliminar "${card.name}" del pool? Esto no afecta los cromos que los estudiantes ya tienen.`)) return;
    await store.deleteCard(card.id);
  }

  return (
    <div style={{ padding: "1.25rem 1.25rem 2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <h2 style={{ fontSize: 19, color: "#F5EFE0" }}>Cromos del pool ({store.cards.length})</h2>
        <button
          onClick={openNew}
          style={{ padding: "8px 16px", borderRadius: 8, background: "#D4AF37", color: "#0A1628", fontWeight: 700, fontSize: 13 }}
        >
          + Nuevo cromo
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(108px, 1fr))", gap: 14 }}>
        {store.cards.map((card) => (
          <div key={card.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <Carta card={card} owned={true} quantity={0} flipped={true} size="small" onClick={() => openEdit(card)} />
            <button onClick={() => handleDelete(card)} style={{ fontSize: 10.5, color: "#D4574A", background: "transparent" }}>
              Eliminar
            </button>
          </div>
        ))}
      </div>

      {editing && (
        <div
          onClick={() => setEditing(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(5,10,20,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#13284A",
              border: "1.5px solid #D4AF37",
              borderRadius: 14,
              padding: 20,
              maxWidth: 360,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <h3 style={{ fontSize: 16, color: "#F5EFE0" }}>{editing === "new" ? "Nuevo cromo" : "Editar cromo"}</h3>
            <Field label="Nombre" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Florence Nightingale" />
            <Field label="Código único" value={form.code} onChange={(v) => setForm({ ...form, code: v })} placeholder="FN-01" />
            <Field label="URL de imagen" value={form.image} onChange={(v) => setForm({ ...form, image: v })} placeholder="https://..." />
            <div>
              <label style={{ fontSize: 12, color: "#8FAFC9", display: "block", marginBottom: 5 }}>
                Descripción (3–5 líneas)
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={4}
                style={{ ...selectStyle, resize: "vertical", fontFamily: "Inter, sans-serif" }}
              />
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <button
                onClick={save}
                disabled={saving}
                style={{ flex: 1, padding: "10px 0", borderRadius: 8, background: "#D4AF37", color: "#0A1628", fontWeight: 700, fontSize: 13 }}
              >
                {saving ? "Guardando…" : "Guardar"}
              </button>
              <button
                onClick={() => setEditing(null)}
                style={{ flex: 1, padding: "10px 0", borderRadius: 8, background: "transparent", border: "1px solid #2A4570", color: "#C9D9EC", fontSize: 13 }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VistaAdminCromos;
