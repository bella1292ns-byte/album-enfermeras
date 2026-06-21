import React from "react";

function Login({ onLoginGoogle, authError }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2.5rem 1.5rem",
        background: "radial-gradient(circle at 50% 20%, #16335C 0%, #0A1628 70%)",
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          border: "2px solid #D4AF37",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
        }}
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
          <path d="M12 21c4-2.5 7-6 7-10.5A7 7 0 0 0 12 3a7 7 0 0 0-7 7.5C5 15 8 18.5 12 21Z" />
          <circle cx="12" cy="10" r="2.4" />
        </svg>
      </div>
      <h1 style={{ fontSize: 26, color: "#F5EFE0", textAlign: "center", letterSpacing: 0.3 }}>
        Archivo de enfermeras históricas
      </h1>
      <p
        style={{
          color: "#8FAFC9",
          fontSize: 14,
          marginTop: 8,
          marginBottom: 30,
          textAlign: "center",
          maxWidth: 320,
        }}
      >
        Colecciona, abre sobres e intercambia cromos de figuras que marcaron la historia de la enfermería.
      </p>

      <div
        style={{
          background: "#13284A",
          border: "1px solid #2A4570",
          borderRadius: 14,
          padding: "1.5rem",
          width: "100%",
          maxWidth: 360,
        }}
      >
        {authError && (
          <p
            style={{
              fontSize: 13,
              color: "#D4574A",
              marginBottom: 14,
              lineHeight: 1.5,
              background: "rgba(212,87,74,0.08)",
              padding: "10px 12px",
              borderRadius: 8,
            }}
          >
            {authError}
          </p>
        )}
        <button
          onClick={onLoginGoogle}
          style={{
            width: "100%",
            padding: "12px 16px",
            background: "#F5EFE0",
            color: "#0A1628",
            borderRadius: 10,
            fontWeight: 600,
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.69-2.26 1.1-3.71 1.1-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.14c-.22-.69-.35-1.42-.35-2.14s.13-1.45.35-2.14V7.02H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.98l3.66-2.84z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.02l3.66 2.84c.87-2.6 3.3-4.48 6.16-4.48z"
            />
          </svg>
          Iniciar sesión con Google
        </button>
      </div>
      <p style={{ fontSize: 11, color: "#4E6488", marginTop: 22, textAlign: "center", maxWidth: 320 }}>
        Solo correos autorizados por la profesora pueden entrar.
      </p>
    </div>
  );
}

export default Login;
