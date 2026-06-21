import React, { useState } from "react";
import { useAuth } from "./useAuth";
import { useSupabaseStore } from "./useSupabaseStore";
import Login from "./Login";
import NavBar from "./NavBar";
import VistaAlbum from "./VistaAlbum";
import VistaDuplicados from "./VistaDuplicados";
import VistaIntercambios from "./VistaIntercambios";
import VistaAdminPanel from "./VistaAdminPanel";
import VistaAdminCromos from "./VistaAdminCromos";
import VistaAdminEstudiantes from "./VistaAdminEstudiantes";
import VistaAdminListaBlanca from "./VistaAdminListaBlanca";
import VistaAdminEstadisticas from "./VistaAdminEstadisticas";

function PantallaCarga({ texto }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0A1628",
        color: "#8FAFC9",
        fontFamily: "Inter, sans-serif",
        fontSize: 14,
      }}
    >
      {texto}
    </div>
  );
}

function PantallaError({ texto }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0A1628",
        color: "#D4574A",
        fontFamily: "Inter, sans-serif",
        fontSize: 14,
        padding: 24,
        textAlign: "center",
      }}
    >
      {texto}
    </div>
  );
}

function App() {
  const { session, profile, authLoading, authError, loginWithGoogle, logout } = useAuth();
  const [tab, setTab] = useState(null);

  const store = useSupabaseStore(profile);

  if (authLoading) {
    return <PantallaCarga texto="Verificando tu sesión…" />;
  }

  if (!session || !profile) {
    return <Login onLoginGoogle={loginWithGoogle} authError={authError} />;
  }

  const currentTab = tab || (profile.role === "admin" ? "panel" : "album");

  if (store.loading && store.cards.length === 0) {
    return <PantallaCarga texto="Cargando el álbum…" />;
  }

  if (store.error) {
    return <PantallaError texto={`Ocurrió un error cargando los datos: ${store.error}`} />;
  }

  return (
    <div>
      <NavBar user={profile} tab={currentTab} setTab={setTab} onLogout={logout} />
      {profile.role === "admin" ? (
        <>
          {currentTab === "panel" && <VistaAdminPanel store={store} setTab={setTab} />}
          {currentTab === "cromos" && <VistaAdminCromos store={store} />}
          {currentTab === "estudiantes" && <VistaAdminEstudiantes store={store} />}
          {currentTab === "lista-blanca" && <VistaAdminListaBlanca store={store} />}
          {currentTab === "estadisticas" && <VistaAdminEstadisticas store={store} />}
        </>
      ) : (
        <>
          {currentTab === "album" && <VistaAlbum store={store} user={profile} />}
          {currentTab === "duplicados" && <VistaDuplicados store={store} user={profile} />}
          {currentTab === "intercambios" && <VistaIntercambios store={store} user={profile} />}
        </>
      )}
    </div>
  );
}

export default App;
