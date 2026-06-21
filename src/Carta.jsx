import React from "react";

function Carta({ card, owned, quantity, size = "normal", flipped, onClick, faceDown }) {
  const dims = size === "small"
    ? { w: 108, h: 152 }
    : size === "big"
    ? { w: 200, h: 282 }
    : { w: 140, h: 198 };

  const styleWrap = {
    width: dims.w,
    height: dims.h,
    perspective: "800px",
    cursor: onClick ? "pointer" : "default",
    position: "relative",
  };

  const styleInner = {
    width: "100%",
    height: "100%",
    position: "relative",
    transformStyle: "preserve-3d",
    transition: "transform 0.6s cubic-bezier(.4,.2,.2,1)",
    transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
  };

  const faceCommon = {
    position: "absolute",
    inset: 0,
    borderRadius: 10,
    backfaceVisibility: "hidden",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  };

  const back = (
    <div style={{
      ...faceCommon,
      background: "linear-gradient(135deg, #13284A, #0A1628)",
      border: "2px solid #D4AF37",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        width: "70%", height: "70%", borderRadius: 8,
        border: "1.5px solid #D4AF37", display: "flex",
        alignItems: "center", justifyContent: "center",
        background: "rgba(212,175,55,0.06)",
      }}>
        <svg width="38%" height="38%" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.4">
          <path d="M12 2 L12 22 M5 7 L19 7" strokeLinecap="round"/>
          <circle cx="12" cy="12" r="9" />
        </svg>
      </div>
    </div>
  );

  const isUnowned = owned === false;

  const front = (
    <div style={{
      ...faceCommon,
      transform: "rotateY(180deg)",
      background: isUnowned ? "#0D1B30" : "linear-gradient(160deg, #1B3357, #0F2240)",
      border: isUnowned ? "2px solid #2A3F5C" : "2px solid #D4AF37",
    }}>
      <div style={{
        height: "62%", width: "100%", position: "relative",
        background: "#08101F",
        filter: isUnowned ? "grayscale(1) brightness(0.25)" : "none",
      }}>
        {card.image ? (
          <img src={card.image} alt={card.name} style={{
            width: "100%", height: "100%", objectFit: "cover",
            display: "block",
          }} onError={(e) => { e.target.style.display = "none"; }} />
        ) : null}
        {!card.image && (
          <div style={{
            width: "100%", height: "100%", display: "flex",
            alignItems: "center", justifyContent: "center",
            color: "#5C7AA0", fontSize: size === "small" ? 22 : 30,
          }}>
            <svg width="40%" height="40%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" strokeLinecap="round" />
            </svg>
          </div>
        )}
        {isUnowned && (
          <div style={{
            position: "absolute", inset: 0,
            background: "rgba(8,16,31,0.55)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="28%" height="28%" viewBox="0 0 24 24" fill="none" stroke="#5C7AA0" strokeWidth="1.4">
              <rect x="5" y="11" width="14" height="9" rx="1.5" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </div>
        )}
        {!isUnowned && quantity > 1 && (
          <div style={{
            position: "absolute", top: 6, right: 6,
            background: "#D4AF37", color: "#0A1628",
            fontWeight: 700, fontSize: size === "small" ? 10 : 12,
            borderRadius: 20, padding: "2px 7px",
            fontFamily: "Inter, sans-serif",
          }}>×{quantity}</div>
        )}
      </div>
      <div style={{
        flex: 1, padding: size === "small" ? "6px 8px" : "8px 10px",
        display: "flex", flexDirection: "column", justifyContent: "center", gap: 2,
      }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: size === "small" ? 11 : size === "big" ? 16 : 13,
          color: isUnowned ? "#3E5375" : "#F5EFE0",
          lineHeight: 1.2,
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        }}>
          {isUnowned ? "???" : card.name}
        </div>
        <div style={{
          fontSize: size === "small" ? 9 : 11,
          color: isUnowned ? "#2E4060" : "#8FAFC9",
          fontFamily: "Inter, sans-serif",
        }}>
          {card.code}
        </div>
      </div>
    </div>
  );

  return (
    <div style={styleWrap} onClick={onClick}>
      <div style={styleInner}>
        {faceDown ? back : null}
        {front}
        {faceDown ? null : back}
      </div>
    </div>
  );
}

export default Carta;
