import { useState, useEffect, useCallback, useMemo } from "react";
import { supabase } from "./supabaseClient";

// Elige 3 cromos al azar de un arreglo (con reemplazo si hay menos de 3)
function randomPick3(arr) {
  const pool = [...arr];
  const picked = [];
  for (let i = 0; i < 3 && pool.length > 0; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    picked.push(pool[idx]);
    pool.splice(idx, 1);
  }
  while (picked.length < 3 && arr.length > 0) {
    picked.push(arr[Math.floor(Math.random() * arr.length)]);
  }
  return picked;
}

export function useSupabaseStore(currentUser) {
  const [cards, setCards] = useState([]);
  const [students, setStudents] = useState([]);
  // collections: { [userId]: string[] de cardId }
  const [collections, setCollections] = useState({});
  // duplicates: { [userId]: { [cardId]: cantidad } }
  const [duplicates, setDuplicates] = useState({});
  const [trades, setTrades] = useState([]);
  const [packsLog, setPacksLog] = useState([]);
  const [allowedEmails, setAllowedEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isAdmin = currentUser?.role === "admin";

  // ---------- CARGA INICIAL ----------
  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: cardsData, error: cardsErr } = await supabase
        .from("cards")
        .select("*")
        .order("created_at", { ascending: true });
      if (cardsErr) throw cardsErr;
      setCards(cardsData || []);

      if (isAdmin) {
        const { data: usersData, error: usersErr } = await supabase
          .from("users")
          .select("*")
          .eq("role", "student");
        if (usersErr) throw usersErr;
        setStudents(usersData || []);

        const { data: emailsData, error: emailsErr } = await supabase
          .from("allowed_emails")
          .select("email")
          .order("created_at", { ascending: true });
        if (emailsErr) throw emailsErr;
        setAllowedEmails((emailsData || []).map((e) => e.email));

        const { data: collData, error: collErr } = await supabase
          .from("collections")
          .select("userId, cardId");
        if (collErr) throw collErr;
        const collMap = {};
        (collData || []).forEach((row) => {
          if (!collMap[row.userId]) collMap[row.userId] = [];
          collMap[row.userId].push(row.cardId);
        });
        setCollections(collMap);

        const { data: dupData, error: dupErr } = await supabase
          .from("duplicates")
          .select("userId, cardId, quantity");
        if (dupErr) throw dupErr;
        const dupMap = {};
        (dupData || []).forEach((row) => {
          if (!dupMap[row.userId]) dupMap[row.userId] = {};
          dupMap[row.userId][row.cardId] = row.quantity;
        });
        setDuplicates(dupMap);

        const { data: tradesData, error: tradesErr } = await supabase
          .from("trades")
          .select("*")
          .order("created_at", { ascending: false });
        if (tradesErr) throw tradesErr;
        setTrades(tradesData || []);

        const { data: packsData, error: packsErr } = await supabase
          .from("packs_log")
          .select("*")
          .order("timestamp", { ascending: false });
        if (packsErr) throw packsErr;
        setPacksLog(packsData || []);
      } else if (currentUser) {
        const { data: collData, error: collErr } = await supabase
          .from("collections")
          .select("cardId")
          .eq("userId", currentUser.id);
        if (collErr) throw collErr;
        setCollections({ [currentUser.id]: (collData || []).map((r) => r.cardId) });

        const { data: dupData, error: dupErr } = await supabase
          .from("duplicates")
          .select("cardId, quantity")
          .eq("userId", currentUser.id)
          .gt("quantity", 0);
        if (dupErr) throw dupErr;
        const dupMap = {};
        (dupData || []).forEach((row) => {
          dupMap[row.cardId] = row.quantity;
        });
        setDuplicates({ [currentUser.id]: dupMap });

        const { data: tradesData, error: tradesErr } = await supabase
          .from("trades")
          .select("*")
          .or(`fromUser.eq.${currentUser.id},toUser.eq.${currentUser.id}`)
          .order("created_at", { ascending: false });
        if (tradesErr) throw tradesErr;
        setTrades(tradesData || []);

        const { data: packsData, error: packsErr } = await supabase
          .from("packs_log")
          .select("*")
          .eq("userId", currentUser.id)
          .order("timestamp", { ascending: false });
        if (packsErr) throw packsErr;
        setPacksLog(packsData || []);

        // para mostrar nombres en intercambios, el estudiante necesita ver
        // los datos basicos de otros estudiantes con los que comparte un trade
        const otherIds = new Set();
        (tradesData || []).forEach((t) => {
          otherIds.add(t.fromUser);
          otherIds.add(t.toUser);
        });
        otherIds.delete(currentUser.id);
        if (otherIds.size > 0) {
          const { data: othersData } = await supabase
            .from("users")
            .select("id, name, email")
            .in("id", Array.from(otherIds));
          setStudents((prev) => {
            const map = new Map(prev.map((s) => [s.id, s]));
            (othersData || []).forEach((s) => map.set(s.id, s));
            return Array.from(map.values());
          });
        }
      }
    } catch (e) {
      console.error(e);
      setError(e.message || "Error cargando datos");
    } finally {
      setLoading(false);
    }
  }, [currentUser, isAdmin]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  // ---------- ENTREGAR SOBRE ----------
  async function giveSobre(studentId) {
    const picked3 = randomPick3(cards);
    const { data: existingColl } = await supabase
      .from("collections")
      .select("cardId")
      .eq("userId", studentId);
    const ownedSet = new Set((existingColl || []).map((r) => r.cardId));

    const result = [];
    for (const card of picked3) {
      const wasNew = !ownedSet.has(card.id);
      result.push({ card, wasNew });
      if (wasNew) {
        ownedSet.add(card.id);
        await supabase.from("collections").insert({ userId: studentId, cardId: card.id });
      } else {
        const { data: existingDup } = await supabase
          .from("duplicates")
          .select("quantity")
          .eq("userId", studentId)
          .eq("cardId", card.id)
          .maybeSingle();
        if (existingDup) {
          await supabase
            .from("duplicates")
            .update({ quantity: existingDup.quantity + 1 })
            .eq("userId", studentId)
            .eq("cardId", card.id);
        } else {
          await supabase.from("duplicates").insert({ userId: studentId, cardId: card.id, quantity: 1 });
        }
      }
    }

    await supabase.from("packs_log").insert({
      userId: studentId,
      cardsReceived: picked3.map((c) => c.id),
    });

    await loadAll();
    return result;
  }

  // ---------- INTERCAMBIOS ----------
  async function createTrade(fromUser, toUser, offeredCardId, requestedCardId) {
    await supabase.from("trades").insert({
      fromUser,
      toUser,
      offeredCardId,
      requestedCardId,
      status: "pending",
    });
    await loadAll();
  }

  async function acceptTrade(trade) {
    // mueve un duplicado de cada lado. Esto se hace en el cliente con varias
    // llamadas; para una clase pequeña esto es seguro, pero si quieres blindarlo
    // contra carreras simultaneas, esto se puede mover a una funcion de Postgres.
    async function moveDuplicate(userId, cardIdLost, cardIdGained) {
      const { data: lost } = await supabase
        .from("duplicates")
        .select("quantity")
        .eq("userId", userId)
        .eq("cardId", cardIdLost)
        .maybeSingle();
      if (lost && lost.quantity > 0) {
        await supabase
          .from("duplicates")
          .update({ quantity: lost.quantity - 1 })
          .eq("userId", userId)
          .eq("cardId", cardIdLost);
      }
      const { data: gained } = await supabase
        .from("duplicates")
        .select("quantity")
        .eq("userId", userId)
        .eq("cardId", cardIdGained)
        .maybeSingle();
      if (gained) {
        await supabase
          .from("duplicates")
          .update({ quantity: gained.quantity + 1 })
          .eq("userId", userId)
          .eq("cardId", cardIdGained);
      } else {
        await supabase.from("duplicates").insert({ userId, cardId: cardIdGained, quantity: 1 });
      }
    }

    await moveDuplicate(trade.fromUser, trade.offeredCardId, trade.requestedCardId);
    await moveDuplicate(trade.toUser, trade.requestedCardId, trade.offeredCardId);
    await supabase.from("trades").update({ status: "completed" }).eq("id", trade.id);
    await loadAll();
  }

  async function rejectTrade(tradeId) {
    await supabase.from("trades").update({ status: "rejected" }).eq("id", tradeId);
    await loadAll();
  }

  async function cancelTrade(tradeId) {
    await supabase.from("trades").update({ status: "cancelled" }).eq("id", tradeId);
    await loadAll();
  }

  // ---------- ADMIN: CROMOS ----------
  async function createCard(cardData) {
    await supabase.from("cards").insert(cardData);
    await loadAll();
  }

  async function updateCard(cardId, updates) {
    await supabase.from("cards").update(updates).eq("id", cardId);
    await loadAll();
  }

  async function deleteCard(cardId) {
    await supabase.from("cards").delete().eq("id", cardId);
    await loadAll();
  }

  // ---------- ADMIN: ESTUDIANTES ----------
  async function resetStudentProgress(studentId) {
    await supabase.from("collections").delete().eq("userId", studentId);
    await supabase.from("duplicates").delete().eq("userId", studentId);
    await loadAll();
  }

  async function resetAllProgress() {
    await supabase.from("collections").delete().neq("userId", "00000000-0000-0000-0000-000000000000");
    await supabase.from("duplicates").delete().neq("userId", "00000000-0000-0000-0000-000000000000");
    await supabase.from("packs_log").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    await supabase.from("trades").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    await loadAll();
  }

  // ---------- ADMIN: LISTA BLANCA ----------
  async function addAllowedEmail(email) {
    const clean = email.trim().toLowerCase();
    if (!clean) return;
    await supabase.from("allowed_emails").insert({ email: clean }).select();
    await loadAll();
  }

  async function addAllowedEmailsBulk(text) {
    const emails = text
      .split(/[\n,;]+/)
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);
    if (emails.length === 0) return;
    await supabase
      .from("allowed_emails")
      .upsert(emails.map((email) => ({ email })), { onConflict: "email" });
    await loadAll();
  }

  async function removeAllowedEmail(email) {
    await supabase.from("allowed_emails").delete().eq("email", email);
    await loadAll();
  }

  // ---------- ESTADISTICAS ----------
  const stats = useMemo(() => {
    const totalCards = cards.length;
    const progressPerStudent = students.map((s) => {
      const owned = (collections[s.id] || []).length;
      return {
        studentId: s.id,
        name: s.name,
        owned,
        pct: totalCards ? Math.round((owned / totalCards) * 100) : 0,
      };
    });
    const avgProgress = progressPerStudent.length
      ? Math.round(progressPerStudent.reduce((a, p) => a + p.pct, 0) / progressPerStudent.length)
      : 0;

    const dupTotals = {};
    Object.values(duplicates).forEach((studentDup) => {
      Object.entries(studentDup).forEach(([cardId, qty]) => {
        dupTotals[cardId] = (dupTotals[cardId] || 0) + qty;
      });
    });
    const mostDuplicated = Object.entries(dupTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([cardId, qty]) => ({ card: cards.find((c) => c.id === cardId), qty }))
      .filter((x) => x.card);

    const completedTrades = trades.filter((t) => t.status === "completed").length;
    const pendingTrades = trades.filter((t) => t.status === "pending").length;

    return { progressPerStudent, avgProgress, mostDuplicated, completedTrades, pendingTrades, totalCards };
  }, [cards, students, collections, duplicates, trades]);

  return {
    cards,
    students,
    collections,
    duplicates,
    trades,
    packsLog,
    allowedEmails,
    stats,
    loading,
    error,
    reload: loadAll,
    giveSobre,
    createTrade,
    acceptTrade,
    rejectTrade,
    cancelTrade,
    createCard,
    updateCard,
    deleteCard,
    resetStudentProgress,
    resetAllProgress,
    addAllowedEmail,
    addAllowedEmailsBulk,
    removeAllowedEmail,
  };
}
