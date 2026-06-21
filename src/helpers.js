export function initials(name) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const PALETTE = ["#D4574A", "#3FB87F", "#D4AF37", "#8FAFC9", "#7B68A6", "#D98E4A"];

export function avatarColor(seed) {
  const n = typeof seed === "number" ? seed : 0;
  return PALETTE[n % PALETTE.length];
}

export const selectStyle = {
  width: "100%",
  padding: "9px 11px",
  borderRadius: 8,
  background: "#0A1628",
  color: "#F5EFE0",
  border: "1px solid #2A4570",
  fontSize: 13,
};

export function pillBtn(color) {
  return {
    padding: "5px 11px",
    borderRadius: 20,
    background: color,
    color: "#fff",
    fontSize: 11.5,
    fontWeight: 700,
  };
}
