import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

export function useAuth() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      if (!newSession) {
        setProfile(null);
        setAuthError(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    async function loadProfile() {
      if (!session?.user) {
        setAuthLoading(false);
        return;
      }
      setAuthLoading(true);
      // pequena espera para dar tiempo al trigger de Postgres a crear la fila
      // la primera vez que alguien inicia sesion
      let attempts = 0;
      let row = null;
      while (attempts < 4 && !row) {
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", session.user.id)
          .maybeSingle();
        if (error) {
          setAuthError(error.message);
          break;
        }
        if (data) {
          row = data;
          break;
        }
        attempts += 1;
        await new Promise((r) => setTimeout(r, 600));
      }
      if (row) {
        setProfile(row);
        setAuthError(null);
      } else if (!authError) {
        setAuthError(
          "Tu correo no está autorizado para entrar a esta clase. Pide a la profesora que lo agregue a la lista blanca."
        );
        await supabase.auth.signOut();
      }
      setAuthLoading(false);
    }
    loadProfile();
  }, [session]);

  async function loginWithGoogle() {
    setAuthError(null);
    await supabase.auth.signInWithOAuth({ provider: "google" });
  }

  async function logout() {
    await supabase.auth.signOut();
    setProfile(null);
  }

  return { session, profile, authLoading, authError, loginWithGoogle, logout };
}
