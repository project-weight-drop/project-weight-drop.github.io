(function () {
    const root = document.querySelector('[data-page="training"]');
    const workspace = document.getElementById("training-workspace");
    const status = document.getElementById("training-web-status");
    const clientsRoot = document.querySelector('[data-page="client-portal"]');
    const clientTrainingContent = document.getElementById("client-training-content");
    const clientTrainingStatus = document.getElementById("client-training-status");
    if (!root || !workspace) return;

    const categoryNames = ["ALL", "FBW", "Upper/Lower", "Push/Pull", "Split"];
    const weekdayNames = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];
    const todayIso = () => {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    };
    const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
    const localDate = (iso) => {
        const [year, month, day] = String(iso || todayIso()).split("-").map(Number);
        return new Date(year, month - 1, day);
    };
    const isoDate = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const trainingLanguage = () => ["pl", "en", "de"].includes(document.documentElement.lang) ? document.documentElement.lang : "pl";
    const trainingText = (pl, en, de) => ({ pl, en, de })[trainingLanguage()];
    const trainingLocale = () => ({ pl: "pl-PL", en: "en-GB", de: "de-DE" })[trainingLanguage()];
    const timestampMillis = (value) => {
        if (value == null || value === "") return 0;
        const numeric = typeof value === "number" ? value : /^-?\d+(?:\.\d+)?$/.test(String(value).trim()) ? Number(value) : NaN;
        if (Number.isFinite(numeric)) return Math.abs(numeric) < 100_000_000_000 ? numeric * 1000 : numeric;
        const parsed = Date.parse(String(value));
        return Number.isFinite(parsed) ? parsed : 0;
    };
    const sessionTimestamp = (session, ...keys) => {
        for (const key of keys) {
            const value = session?.[key] ?? session?.session_data?.[key];
            const parsed = timestampMillis(value);
            if (parsed) return parsed;
        }
        return 0;
    };
    const sessionDateIso = (session) => {
        const scheduled = session?.scheduledDate ?? session?.scheduled_date ?? session?.session_data?.scheduledDate ?? session?.session_data?.scheduled_date;
        if (typeof scheduled === "string" && /^\d{4}-\d{2}-\d{2}/.test(scheduled)) return scheduled.slice(0, 10);
        if (scheduled instanceof Date && Number.isFinite(scheduled.getTime())) return isoDate(scheduled);
        const finishedAt = sessionTimestamp(session, "finishedAt", "finished_at");
        return finishedAt > 0 ? isoDate(new Date(finishedAt)) : todayIso();
    };
    const sessionExercises = (session) => Array.isArray(session?.exercises) ? session.exercises : Array.isArray(session?.session_data?.exercises) ? session.session_data.exercises : [];
    const sessionPlanLabel = (session) => session?.planName || session?.plan_name || session?.session_data?.planName || session?.session_data?.plan_name || "Trening";
    const formatDate = (iso, options = { weekday: "long", day: "numeric", month: "short" }) =>
        new Intl.DateTimeFormat(trainingLocale(), options).format(localDate(iso));
    const monthKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const monthTitle = (date) => new Intl.DateTimeFormat(trainingLocale(), { month: "long", year: "numeric" }).format(date);
    const api = () => window.PWD_WEB_APP || null;
    const currentUserId = () => api()?.userId?.() || "guest";
    const defaultState = () => ({
        main: "plans", sub: "calendar", readyMode: "yours", trainerCategory: "ALL",
        selectedDate: todayIso(), month: monthKey(new Date()), plans: [], schedule: {}, weeklyPlanIdsByDay: {},
        favoriteExercises: [], favoritePlans: [], favoriteTab: "exercises", sessions: [], activeSession: null, completedDates: [],
        clientTrainingDraftsByUser: {}, favoriteCoachWorkouts: [],
        manualStrengthRecords: [], hiddenAutomaticStrengthRecordExerciseIds: [],
        privateTrainingResetAtMs: 0, clientCoachDataHiddenAtMs: 0,
        builderExerciseIds: [], builderExerciseDetails: {}, builderName: "", builderPlanId: null,
        builderReturnToCalendar: false, builderChoosingExercises: false, builderSource: "atlas",
        builderManualExerciseName: "", builderOrigin: null
    });
    let data = defaultState();
    let loadedUserId = "";
    let appRoute = "";
    let pageHistory = [];
    const trainingScrollPositions = new Map();
    let lastRenderedTrainingKey = null;
    let catalog = [];
    let remoteWeek = null;
    let remoteWeekHistory = [];
    let remoteLive = null;
    let remoteHistory = [];
    let remoteBusy = false;
    let clientPanelTab = "diet";
    let clientTrainingData = null;
    let clientTrainingSelectedDate = "";
    let clientTrainingWeekOffset = 0;
    let clientTrainingBusy = false;
    let trainingClientRoster = [];
    let selectedTrainingClientId = null;
    let atlasQuery = "";
    let atlasGroup = "ALL";
    let atlasEquipment = "ALL";
    let atlasDifficulty = "ALL";
    let atlasFiltersOpen = false;
    let atlasExerciseId = null;
    let openArticleId = null;
    let editingSessionId = null;
    let historySyncPromise = null;
    let syncedLocalHistoryDigest = "";
    let statusTimeoutId = 0;

    function stateKey() { return `pwd-training-web-v1:${currentUserId()}`; }
    function loadState() {
        const userId = currentUserId();
        if (loadedUserId === userId) return;
        if (loadedUserId && loadedUserId !== userId) {
            remoteWeek = null; remoteWeekHistory = []; remoteLive = null; remoteHistory = [];
            clientTrainingData = null; clientTrainingBusy = false; trainingClientRoster = []; selectedTrainingClientId = null; remoteBusy = false;
            pageHistory = []; syncedLocalHistoryDigest = ""; editingSessionId = null;
        }
        loadedUserId = userId;
        try {
            const saved = JSON.parse(localStorage.getItem(stateKey()) || "null");
            data = { ...defaultState(), ...(saved && typeof saved === "object" ? saved : {}) };
            data.plans = (Array.isArray(data.plans) ? data.plans : []).map((plan) => {
                const exercises = Array.isArray(plan.exercises) ? plan.exercises : (plan.exerciseIds || []).map((exerciseId) => ({ exerciseId }));
                const normalized = exercises.map((row) => ({
                    exerciseId: row.exerciseId || row.exercise_id || row.id,
                    sets: Math.max(1, Number(row.sets) || 3),
                    reps: Math.max(1, Number(row.reps) || 10),
                    targetWeightKg: row.targetWeightKg ?? row.target_weight_kg ?? null,
                    restSeconds: Math.max(0, Number(row.restSeconds ?? row.rest_seconds) || 90),
                    intensity: row.intensity || "", note: row.note || "",
                    name: row.name || row.exerciseName || row.exercise_name || ""
                })).filter((row) => row.exerciseId);
                return { ...plan, exercises: normalized, exerciseIds: normalized.map((row) => row.exerciseId) };
            });
            data.schedule ||= {};
            data.weeklyPlanIdsByDay ||= {};
            data.sessions = Array.isArray(data.sessions) ? data.sessions : [];
            data.completedDates = Array.isArray(data.completedDates) ? data.completedDates : [];
            data.favoriteExercises = Array.isArray(data.favoriteExercises) ? data.favoriteExercises : [];
            data.favoritePlans = Array.isArray(data.favoritePlans) ? data.favoritePlans : [];
            data.clientTrainingDraftsByUser = data.clientTrainingDraftsByUser && typeof data.clientTrainingDraftsByUser === "object" ? data.clientTrainingDraftsByUser : {};
            data.favoriteCoachWorkouts = Array.isArray(data.favoriteCoachWorkouts) ? data.favoriteCoachWorkouts : [];
            data.favoriteTab = data.favoriteTab === "workouts" ? "workouts" : "exercises";
            data.builderExerciseIds ||= [];
            data.builderExerciseDetails ||= {};
            if (data.builderOpen && !data.builderOrigin) {
                data.builderOpen = false;
                data.builderChoosingExercises = false;
                data.builderReturnToCalendar = false;
            }
            data.manualStrengthRecords = Array.isArray(data.manualStrengthRecords) ? data.manualStrengthRecords : [];
            data.hiddenAutomaticStrengthRecordExerciseIds = Array.isArray(data.hiddenAutomaticStrengthRecordExerciseIds) ? data.hiddenAutomaticStrengthRecordExerciseIds : [];
            data.privateTrainingResetAtMs = Math.max(0, Number(data.privateTrainingResetAtMs) || 0);
            data.clientCoachDataHiddenAtMs = Math.max(0, Number(data.clientCoachDataHiddenAtMs) || 0);
        } catch (_) {
            data = defaultState();
        }
        if (!data.selectedDate) data.selectedDate = todayIso();
        if (!data.month) data.month = monthKey(localDate(data.selectedDate));
    }
    function saveState() {
        try { localStorage.setItem(stateKey(), JSON.stringify(data)); } catch (_) { setStatus("Nie udało się zapisać danych treningowych w tej przeglądarce.", "error"); }
    }
    function notifyProgressDataChanged() {
        window.dispatchEvent(new Event("pwd-training-progress-updated"));
    }
    function setStatus(message = "", kind = "") {
        if (!status) return;
        if (statusTimeoutId) window.clearTimeout(statusTimeoutId);
        status.textContent = message;
        status.dataset.kind = kind;
        status.hidden = !message;
        statusTimeoutId = message ? window.setTimeout(() => {
            if (status.textContent !== message) return;
            status.textContent = "";
            status.dataset.kind = "";
            status.hidden = true;
            statusTimeoutId = 0;
        }, 5000) : 0;
    }
    function trainingPageSnapshot() {
        return {
            main: data.main, sub: data.sub, readyMode: data.readyMode, trainerCategory: data.trainerCategory,
            builderOpen: data.builderOpen, builderChoosingExercises: data.builderChoosingExercises,
            builderReturnToCalendar: data.builderReturnToCalendar, builderOrigin: data.builderOrigin,
            builderSource: data.builderSource, atlasGroup, atlasExerciseId, openArticleId
        };
    }
    function trainingPageKey(snapshot = trainingPageSnapshot()) {
        if (snapshot.builderChoosingExercises) return `builder-picker:${snapshot.builderSource || "atlas"}`;
        if (snapshot.builderOpen) return `builder:${snapshot.builderSource || "atlas"}`;
        if (snapshot.main === "plans") {
            const nestedMode = snapshot.sub === "ready" ? `:${snapshot.readyMode}:${snapshot.trainerCategory}` : "";
            return `plans:${snapshot.sub}${nestedMode}`;
        }
        return snapshot.main || "plans";
    }
    function saveTrainingScroll(key, scrollTop) {
        if (!key) return;
        trainingScrollPositions.delete(key);
        trainingScrollPositions.set(key, Math.max(0, Number(scrollTop) || 0));
        while (trainingScrollPositions.size > 40) {
            trainingScrollPositions.delete(trainingScrollPositions.keys().next().value);
        }
    }
    function trainingScrollContainer() {
        return document.querySelector(".app-workspace");
    }
    function restoreTrainingScroll(scrollTop) {
        const top = Math.max(0, Number(scrollTop) || 0);
        requestAnimationFrame(() => {
            const container = trainingScrollContainer();
            if (container) container.scrollTop = top;
            else window.scrollTo({ top, behavior: "auto" });
        });
    }
    function rememberTrainingPage() {
        const previous = trainingPageSnapshot();
        const container = trainingScrollContainer();
        if (container) saveTrainingScroll(trainingPageKey(previous), container.scrollTop);
        const last = pageHistory.at(-1);
        if (JSON.stringify(last) !== JSON.stringify(previous)) pageHistory.push(previous);
        if (pageHistory.length > 30) pageHistory.shift();
    }
    function restoreTrainingPage(snapshot) {
        if (!snapshot) return;
        for (const key of ["main", "sub", "readyMode", "trainerCategory", "builderOpen", "builderChoosingExercises", "builderReturnToCalendar", "builderOrigin", "builderSource"]) {
            if (snapshot[key] !== undefined) data[key] = snapshot[key];
        }
        atlasGroup = snapshot.atlasGroup || "ALL";
        atlasExerciseId = snapshot.atlasExerciseId || null;
        openArticleId = snapshot.openArticleId || null;
    }
    function syncTrainingHistoryEntry() {
        const state = window.history.state || {};
        const path = String(state.pwdRoute || window.location.hash.slice(1) || "").split("/")[0];
        if (appRoute !== "training" || path !== "training") return;
        window.history.replaceState({ ...state, pwdTrainingView: { view: trainingPageSnapshot(), history: [...pageHistory] } }, "", window.location.href);
    }
    function goBackWithinTraining() {
        if (data.builderChoosingExercises) {
            if (atlasExerciseId) { atlasExerciseId = null; render(); return true; }
            if (data.main === "atlas" && atlasGroup !== "ALL") { atlasGroup = "ALL"; atlasQuery = ""; render(); return true; }
            data.builderChoosingExercises = false;
            data.main = "plans"; data.sub = "ready"; data.readyMode = "yours"; data.builderOpen = true;
            atlasExerciseId = null; atlasGroup = "ALL"; saveState(); render();
            return true;
        }
        if (data.builderOpen) { returnFromBuilder(false); return true; }
        if (atlasExerciseId) { atlasExerciseId = null; render(); return true; }
        if (data.main === "atlas" && atlasGroup !== "ALL") { atlasGroup = "ALL"; atlasQuery = ""; render(); return true; }
        if (openArticleId) { openArticleId = null; render(); return true; }
        const previous = pageHistory.pop();
        if (!previous) return false;
        restoreTrainingPage(previous);
        saveState(); setStatus(""); render();
        return true;
    }
    function normalizeRpcData(result) {
        const value = result?.data;
        return Array.isArray(value) ? value[0] : value;
    }
    async function callRpc(name, args = {}) {
        const clientApi = api();
        if (!clientApi?.rpc || !clientApi.userId?.()) throw new Error("Zaloguj się, aby otworzyć dane treningowe.");
        const result = await clientApi.rpc(name, args);
        if (result?.error) throw result.error;
        return normalizeRpcData(result);
    }
    async function callRpcList(name, args = {}) {
        const clientApi = api();
        if (!clientApi?.rpc || !clientApi.userId?.()) throw new Error("Zaloguj się, aby otworzyć dane treningowe.");
        const result = await clientApi.rpc(name, args);
        if (result?.error) throw result.error;
        const value = result?.data;
        return Array.isArray(value) ? value : Array.isArray(value?.[name]) ? value[name] : [];
    }
    function sessionId(session) {
        return String(session?.id || session?.session_id || session?.session_data?.id || "");
    }
    function sessionSource(session) {
        return String(session?.source || session?.session_data?.source || "SELF").toUpperCase();
    }
    function localHistoryDigest(sessions) {
        return JSON.stringify(sessions.map((session) => ({
            id: sessionId(session),
            finishedAt: session?.finishedAt ?? session?.finished_at ?? null,
            planName: session?.planName ?? session?.plan_name ?? "",
            notes: session?.notes || "",
            exercises: sessionExercises(session)
        })));
    }
    async function upsertTrainingHistory(sessions) {
        const completed = (Array.isArray(sessions) ? sessions : [])
            .filter((session) => session && sessionSource(session) !== "COACH_LIVE" && sessionId(session) && sessionTimestamp(session, "finishedAt", "finished_at") > 0)
            .map((session) => ({ ...session, id: sessionId(session), source: "SELF" }));
        for (let index = 0; index < completed.length; index += 100) {
            const result = await callRpc("upsert_my_training_progress_sessions", { p_sessions: completed.slice(index, index + 100) });
            if (result?.ok === false) throw new Error(result.error || "Nie udało się zsynchronizować historii treningów.");
        }
    }
    async function syncLocalTrainingHistory() {
        if (historySyncPromise) {
            await historySyncPromise;
            return syncLocalTrainingHistory();
        }
        const sessions = (Array.isArray(data.sessions) ? data.sessions : [])
            .filter((session) => sessionSource(session) !== "COACH_LIVE" && sessionTimestamp(session, "finishedAt", "finished_at") > 0);
        if (!sessions.length) return false;
        const digest = localHistoryDigest(sessions);
        if (digest === syncedLocalHistoryDigest) return false;
        const requestUserId = currentUserId();
        historySyncPromise = upsertTrainingHistory(sessions);
        try {
            await historySyncPromise;
            if (requestUserId !== currentUserId()) return false;
            syncedLocalHistoryDigest = digest;
            return true;
        } finally {
            historySyncPromise = null;
        }
    }
    async function loadRemoteTraining() {
        if (remoteBusy) return;
        const requestUserId = currentUserId();
        remoteBusy = true;
        try {
            const [week, history, live, sessions] = await Promise.all([
                callRpc("get_my_training_week"),
                callRpc("get_my_training_week_history"),
                callRpc("get_my_training_live_session"),
                callRpc("get_my_training_progress_sessions")
            ]);
            if (requestUserId !== currentUserId()) return;
            remoteWeek = week?.assignment ? week : (week?.assignment_id ? { assignment: week } : null);
            remoteWeekHistory = history?.assignments || [];
            remoteLive = live?.session || (live?.session_id ? live : null);
            remoteHistory = sessions?.sessions || [];
            setStatus("");
            void syncLocalTrainingHistory().then((synced) => {
                if (synced && requestUserId === currentUserId()) void loadRemoteHistory();
            }).catch((error) => {
                if (requestUserId === currentUserId()) setStatus(error?.message || "Treningi są zapisane lokalnie, ale synchronizacja historii nie powiodła się.", "error");
            });
        } catch (error) {
            if (requestUserId !== currentUserId()) return;
            remoteWeek = null;
            remoteWeekHistory = [];
            remoteLive = null;
            setStatus(error?.message || "Nie udało się pobrać treningów od trenera.", "error");
        } finally {
            remoteBusy = false;
            render();
            notifyProgressDataChanged();
        }
    }
    async function loadRemoteHistory() {
        const requestUserId = currentUserId();
        try {
            const result = await callRpc("get_my_training_progress_sessions");
            if (requestUserId !== currentUserId()) return;
            remoteHistory = result?.sessions || [];
            notifyProgressDataChanged();
        } catch (error) {
            if (requestUserId !== currentUserId()) return;
            remoteHistory = [];
            setStatus(error?.message || "Nie udało się pobrać dziennika treningowego.", "error");
            notifyProgressDataChanged();
        }
    }
    function setClientTrainingStatus(message = "", kind = "") {
        if (!clientTrainingStatus) return;
        clientTrainingStatus.textContent = message;
        clientTrainingStatus.dataset.kind = kind;
        clientTrainingStatus.hidden = !message;
    }
    async function loadClientTrainingPanel() {
        if (!clientTrainingContent || clientTrainingBusy) return;
        clientTrainingBusy = true;
        clientTrainingContent.innerHTML = `<div class="training-empty-card">Pobieranie planu treningowego…</div>`;
        try {
            const portalStatus = await callRpc("get_training_portal_status");
            const isAdmin = Boolean(portalStatus?.is_admin || api()?.isAdmin?.());
            const isTrainer = Boolean(portalStatus?.is_trainer);
            if (isAdmin || isTrainer) {
                trainingClientRoster = await callRpcList(isAdmin ? "get_training_portal_pin_candidates" : "get_training_portal_admin_members");
                if (selectedTrainingClientId && !trainingClientRoster.some((member) => member.user_id === selectedTrainingClientId)) selectedTrainingClientId = null;
                const userId = selectedTrainingClientId;
                if (!userId) {
                    clientTrainingData = { admin: true, staff: true, isAdmin, isTrainer, roster: trainingClientRoster, assignments: [], sessions: [], userId: null };
                } else {
                    const selectedMember = trainingClientRoster.find((member) => member.user_id === userId) || null;
                    const common = { admin: true, staff: true, isAdmin, isTrainer, roster: trainingClientRoster, selectedMember, userId };
                    if (isAdmin && !selectedMember?.training_approved) {
                        const intake = await callRpc("get_client_training_intake", { p_user_id: userId }).catch(() => null);
                        clientTrainingData = { ...common, assignments: [], sessions: [], live: null, intake: intake?.intake || null };
                    } else {
                        const [history, sessions, liveResult, intake] = await Promise.all([
                            callRpc("admin_get_client_training_week_history", { p_user_id: userId }),
                            callRpc("admin_get_client_training_progress_sessions", { p_user_id: userId }),
                            callRpc("admin_get_training_live_session", { p_user_id: userId }),
                            callRpc("get_client_training_intake", { p_user_id: userId }).catch(() => null)
                        ]);
                    clientTrainingData = {
                        ...common,
                        assignments: history?.assignments || [],
                        sessions: sessions?.sessions || [],
                        live: liveResult?.session || (liveResult?.session_id ? liveResult : null),
                        intake: intake?.intake || null
                    };
                    }
                }
            } else {
                trainingClientRoster = [];
                selectedTrainingClientId = null;
                if (!portalStatus?.activated) {
                    clientTrainingData = { admin: false, staff: false, notActivated: true, assignments: [], sessions: [] };
                } else {
                    const [week, live, sessions] = await Promise.all([
                        callRpc("get_my_training_week"),
                        callRpc("get_my_training_live_session"),
                        callRpc("get_my_training_progress_sessions")
                    ]);
                    clientTrainingData = {
                        admin: false,
                        staff: false,
                        assignment: week?.assignment || null,
                        live: live?.session || (live?.session_id ? live : null),
                        sessions: sessions?.sessions || []
                    };
                }
            }
            setClientTrainingStatus("");
            renderClientTrainingPanel();
        } catch (error) {
            clientTrainingData = null;
            setClientTrainingStatus(error?.message || "Nie udało się pobrać treningów.", "error");
            clientTrainingContent.innerHTML = `<div class="training-empty-card">Nie udało się pobrać panelu treningowego. Spróbuj ponownie.</div>`;
        } finally {
            clientTrainingBusy = false;
        }
    }
    function localizedExerciseName(exercise) {
        const key = trainingLanguage() === "en" ? "nameEn" : trainingLanguage() === "de" ? "nameDe" : "name";
        return exercise?.[key] || exercise?.name || trainingText("Ćwiczenie", "Exercise", "Übung");
    }
    function renderCoachLiveSession(live) {
        if (live?.status !== "active") return "";
        const sets = Array.isArray(live.sets) ? live.sets : [];
        const groups = [...new Map(sets.map((set) => [Number(set.exercise_index), set.exercise_name || trainingText("Ćwiczenie", "Exercise", "Übung")]))];
        const liveSessionId = escapeHtml(live.session_id || "");
        const exerciseMarkup = groups.map(([index, name]) => {
            const exerciseSets = sets.filter((set) => Number(set.exercise_index) === index).sort((a, b) => Number(a.set_number) - Number(b.set_number));
            const next = exerciseSets.find((set) => !set.completed_at) || exerciseSets.at(-1) || {};
            const remainingCount = exerciseSets.filter((set) => !set.completed_at).length;
            const setRows = exerciseSets.map((set) => `<div><span>${trainingText("Seria", "Set", "Satz")} ${escapeHtml(set.set_number)} · ${trainingText("plan", "target", "Plan")} ${escapeHtml(set.planned_reps)} ${trainingText("powt.", "reps", "Wdh.")} · ${set.planned_weight_kg == null ? "— kg" : `${escapeHtml(set.planned_weight_kg)} kg`} · ${trainingText("przerwa", "rest", "Pause")} ${escapeHtml(set.planned_rest_seconds ?? 90)} s</span><span>${set.actual_reps == null ? trainingText("W trakcie", "In progress", "In Bearbeitung") : `${escapeHtml(set.actual_reps)} ${trainingText("powt. wykonane", "reps completed", "Wdh. erledigt")}`}</span></div>`).join("");
            const controls = remainingCount ? `<form class="training-coach-live-form" data-coach-live-adjust data-session-id="${liveSessionId}" data-exercise-index="${escapeHtml(index)}"><strong>${trainingText("Korekta kolejnych serii", "Adjust remaining sets", "Verbleibende Sätze anpassen")} (${remainingCount})</strong><div class="training-coach-live-fields"><label>${trainingText("Powtórzenia", "Reps", "Wiederholungen")}<input name="reps" type="number" min="1" max="500" value="${escapeHtml(next.planned_reps ?? 10)}" required></label><label>${trainingText("Ciężar (kg)", "Weight (kg)", "Gewicht (kg)")}<input name="weightKg" type="text" inputmode="decimal" value="${escapeHtml(next.planned_weight_kg ?? "")}" placeholder="${trainingText("brak obciążenia", "no weight", "kein Gewicht")}"></label><label>${trainingText("Przerwa (s)", "Rest (s)", "Pause (s)")}<input name="restSeconds" type="number" min="0" max="1800" value="${escapeHtml(next.planned_rest_seconds ?? 90)}" required></label></div><label class="training-coach-live-message">${trainingText("Wiadomość dla klienta (opcjonalnie)", "Message for trainee (optional)", "Nachricht an Trainierende (optional)")}<input name="message" type="text" maxlength="500" placeholder="${trainingText("Możesz zostawić puste", "You can leave this blank", "Kann leer bleiben")}"></label><small>${trainingText(`Obejmie ${remainingCount} niewykonanych serii od kolejnej serii.`, `Applies to ${remainingCount} uncompleted sets starting with the next set.`, `Gilt für ${remainingCount} offene Sätze ab dem nächsten Satz.`)}</small><button class="training-primary-button" type="submit">${trainingText("Wyślij korektę", "Send correction", "Korrektur senden")}</button></form>` : `<p class="training-coach-live-complete">${trainingText("Wszystkie serie tego ćwiczenia są wykonane.", "All sets for this exercise are complete.", "Alle Sätze dieser Übung sind abgeschlossen.")}</p>`;
            const addSet = `<form class="training-coach-live-form compact" data-coach-live-add-set data-session-id="${liveSessionId}" data-exercise-index="${escapeHtml(index)}"><strong>${trainingText("Dodaj serię", "Add a set", "Satz hinzufügen")}</strong><div class="training-coach-live-fields"><label>${trainingText("Powtórzenia", "Reps", "Wiederholungen")}<input name="reps" type="number" min="1" max="500" value="${escapeHtml(next.planned_reps ?? 10)}" required></label><label>${trainingText("Ciężar (kg)", "Weight (kg)", "Gewicht (kg)")}<input name="weightKg" type="text" inputmode="decimal" value="${escapeHtml(next.planned_weight_kg ?? "")}" placeholder="—"></label><label>${trainingText("Przerwa (s)", "Rest (s)", "Pause (s)")}<input name="restSeconds" type="number" min="0" max="1800" value="${escapeHtml(next.planned_rest_seconds ?? 90)}" required></label></div><button class="training-outline-button" type="submit">＋ ${trainingText("Dodaj serię", "Add set", "Satz hinzufügen")}</button></form>`;
            return `<section class="training-live-exercise training-coach-live-exercise"><h4>${escapeHtml(name)} <small>${exerciseSets.filter((set) => set.completed_at).length}/${exerciseSets.length} ${trainingText("serii", "sets", "Sätze")}</small></h4><div class="training-live-sets">${setRows}</div>${controls}${addSet}</section>`;
        }).join("");
        const byGroup = new Map();
        catalog.forEach((exercise) => {
            const group = exercise.group || "Inne";
            if (!byGroup.has(group)) byGroup.set(group, []);
            byGroup.get(group).push(exercise);
        });
        const exerciseOptions = [...byGroup.entries()].map(([group, exercises]) => `<optgroup label="${escapeHtml(group)}">${exercises.map((exercise) => `<option value="${escapeHtml(exercise.id)}" data-search-key="${escapeHtml([exercise.name, exercise.nameEn, exercise.nameDe, group].filter(Boolean).join(" "))}">${escapeHtml(localizedExerciseName(exercise))}</option>`).join("")}</optgroup>`).join("");
        const addExercise = `<details class="training-coach-live-add"><summary>＋ ${trainingText("Dodaj ćwiczenie z Atlasu", "Add exercise from Atlas", "Übung aus dem Atlas hinzufügen")}</summary><form class="training-coach-live-form" data-coach-live-add-exercise data-session-id="${liveSessionId}"><label class="training-coach-live-search">${trainingText("Szukaj ćwiczenia", "Search exercises", "Übungen suchen")}<input type="search" data-live-exercise-search placeholder="${trainingText("Nazwa lub partia mięśniowa", "Name or muscle group", "Name oder Muskelgruppe")}" autocomplete="off"></label><label>${trainingText("Ćwiczenie", "Exercise", "Übung")}<select name="exerciseId" data-live-exercise-select required><option value="">${trainingText("Wybierz z atlasu", "Choose from Atlas", "Aus dem Atlas auswählen")}</option>${exerciseOptions}</select></label><div class="training-coach-live-fields"><label>${trainingText("Serie", "Sets", "Sätze")}<input name="setCount" type="number" min="1" max="100" value="3" required></label><label>${trainingText("Powtórzenia", "Reps", "Wiederholungen")}<input name="reps" type="number" min="1" max="500" value="10" required></label><label>${trainingText("Ciężar (kg)", "Weight (kg)", "Gewicht (kg)")}<input name="weightKg" type="text" inputmode="decimal" placeholder="—"></label><label>${trainingText("Przerwa (s)", "Rest (s)", "Pause (s)")}<input name="restSeconds" type="number" min="0" max="1800" value="90" required></label></div><button class="training-primary-button" type="submit" ${catalog.length ? "" : "disabled"}>${trainingText("Dodaj do trwającego LIVE", "Add to active LIVE", "Zum laufenden LIVE hinzufügen")}</button>${catalog.length ? "" : `<small>${trainingText("Atlas ćwiczeń jest wczytywany. Otwórz ponownie tę sekcję za chwilę.", "The exercise Atlas is loading. Reopen this section in a moment.", "Der Übungskatalog wird geladen. Öffne diesen Abschnitt gleich erneut.")}</small>`}</form></details>`;
        return `<section class="training-live-session-card"><header class="training-section-heading"><span class="training-heading-icon live"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">${trainingText("TRENING KLIENTA · LIVE", "CLIENT WORKOUT · LIVE", "KUNDENTRAINING · LIVE")}</p><h3>${escapeHtml(live.plan_name || trainingText("Aktywny trening", "Active workout", "Aktives Training"))}</h3><p>${trainingText("Podgląd serii i bieżące korekty treningu podopiecznego.", "Review sets and adjust the trainee's workout in real time.", "Sätze ansehen und das Training in Echtzeit anpassen.")}</p></div><span class="training-live-badge">LIVE</span></header>${exerciseMarkup || `<div class="training-empty-card">${trainingText("Trening nie ma jeszcze dodanych ćwiczeń.", "No exercises have been added to this workout yet.", "Diesem Training wurden noch keine Übungen hinzugefügt.")}</div>`}<details class="training-coach-live-tools"><summary>${trainingText("Narzędzia trenera LIVE", "LIVE coach tools", "LIVE-Trainerwerkzeuge")}</summary>${addExercise}</details></section>`;
    }
    function renderClientTrainingPanel() {
        if (!clientTrainingContent || !clientTrainingData) return;
        if (clientTrainingData.notActivated) {
            clientTrainingContent.innerHTML = `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">WSPÓŁPRACA TRENINGOWA</p><h3>Mój trener</h3><p>Aktywuj wspólny dostęp PIN-em w Panelu Dieta, aby zobaczyć treningi od trenera.</p></div></header><button type="button" class="training-primary-button" data-client-panel-tab="diet">Przejdź do aktywacji PIN-em</button>`;
            return;
        }
        if (clientTrainingData.admin) {
            const userId = clientTrainingData.userId;
            if (!userId) {
                const roster = clientTrainingData.roster || [];
                const rows = roster.map((member) => {
                    const approved = Boolean(member.training_approved);
                    const active = Boolean(member.training_active);
                    const access = approved ? (active ? "Dostęp treningowy aktywny" : "Zatwierdzony · oczekuje na PIN") : (member.diet_active ? "Panel diety aktywny · wymaga zatwierdzenia" : "Oczekuje na zatwierdzenie");
                    return `<article class="training-client-roster-row"><button type="button" class="training-client-roster-select" data-client-training-select="${escapeHtml(member.user_id)}"><span class="training-client-roster-icon" aria-hidden="true">👤</span><span class="training-client-roster-copy"><strong>${escapeHtml(member.display_name || "Klient")}</strong><small>${escapeHtml(member.email || "")}</small><small class="${approved ? "active" : "pending"}">${escapeHtml(access)}</small></span><span class="training-client-roster-chevron">›</span></button>${clientTrainingData.isAdmin && !approved ? `<button type="button" class="training-client-approve" data-client-training-action="approve" data-user-id="${escapeHtml(member.user_id)}">Zatwierdź dostęp treningowy</button>` : ""}</article>`;
                }).join("");
                clientTrainingContent.innerHTML = `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">PANEL TRENING</p><h3>Klienci treningowi</h3><p>Wybierz klienta, aby otworzyć jego plany, treningi LIVE i historię.</p></div></header><section class="training-client-roster"><h4>WYBIERZ KLIENTA</h4>${rows || `<div class="training-empty-card">Nie znaleziono klientów w panelu treningowym.</div>`}</section>`;
                return;
            }
            const selectedMember = clientTrainingData.selectedMember;
            if (clientTrainingData.isAdmin && !selectedMember?.training_approved) {
                const intakeSummary = window.PWD_TRAINING_INTAKE?.renderSummary(clientTrainingData.intake) || "";
                clientTrainingContent.innerHTML = `<div class="training-client-selected-bar"><button type="button" data-client-training-action="back-to-roster">‹ Lista klientów</button><span><strong>${escapeHtml(selectedMember?.display_name || "Klient")}</strong><small>${escapeHtml(selectedMember?.email || "")}</small></span></div><header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">PANEL TRENING</p><h3>Wymagane zatwierdzenie</h3><p>Zatwierdź klienta, aby rozpocząć współpracę treningową i wysyłać mu plany.</p></div></header>${intakeSummary}<button type="button" class="training-primary-button" data-client-training-action="approve" data-user-id="${escapeHtml(userId)}">Zatwierdź dostęp treningowy</button>`;
                return;
            }
            const live = clientTrainingData.live;
            const liveMarkup = renderCoachLiveSession(live);
            const currentDays = clientTrainingData.assignments[0]?.days || [];
            const historyCards = clientTrainingData.assignments.map((assignment) => `<article class="training-history-card"><span class="training-status-dot green"></span><div><strong>Plan wysłany ${escapeHtml(formatDate((assignment.sent_at || "").slice(0, 10), { day: "numeric", month: "short", year: "numeric" }))}</strong><small>${(assignment.days || []).length} dni treningowych</small></div><span>${(assignment.days || []).length} dni</span></article>`).join("");
            clientTrainingContent.innerHTML = `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">WSPÓŁPRACA TRENINGOWA</p><h3>Plan klienta</h3><p>Wybierz daty, ułóż trening z Atlasu i śledź wysłane sesje.</p></div></header>${window.PWD_TRAINING_INTAKE?.renderSummary(clientTrainingData.intake) || ""}${liveMarkup}
                ${renderClientDraftEditor(userId, currentDays)}
                <h4 class="training-subheading">Wysłane plany</h4><div class="training-history-list">${historyCards || `<div class="training-empty-card">Brak wysłanych planów treningowych.</div>`}</div>
                <h4 class="training-subheading">Wykonane treningi</h4><div class="training-history-list">${clientTrainingData.sessions.length ? clientTrainingData.sessions.slice(0, 12).map((session) => `<article class="training-history-card"><span class="training-status-dot green"></span><div><strong>${escapeHtml(session.planName || "Trening")}</strong><small>${escapeHtml(formatDate(sessionDateIso(session)))}</small></div><span>${(session.exercises || []).length} ćwiczeń</span></article>`).join("") : `<div class="training-empty-card">Brak ukończonych treningów.</div>`}</div>`;
            clientTrainingContent.insertAdjacentHTML("afterbegin", `<div class="training-client-selected-bar"><button type="button" data-client-training-action="back-to-roster">‹ Lista klientów</button><span><strong>${escapeHtml(clientTrainingData.selectedMember?.display_name || "Klient")}</strong><small>${escapeHtml(clientTrainingData.selectedMember?.email || "")}</small></span></div>`);
            return;
        }
        const assignment = clientTrainingData.assignment;
        const live = clientTrainingData.live;
        const active = live && live.status !== "finished";
        const liveMarkup = active ? `<section class="training-live-session-card"><header class="training-section-heading"><span class="training-heading-icon live"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">TRENING LIVE</p><h3>${escapeHtml(live.plan_name || "Trening")}</h3><p>Wykonaj serie, a po zakończeniu zapisz trening.</p></div><span class="training-live-badge">LIVE</span></header>${[...new Map((live.sets || []).map((set) => [set.exercise_index, set.exercise_name])).entries()].map(([index, name]) => `<section class="training-live-exercise"><h4>${escapeHtml(name)}</h4><div class="training-live-sets">${(live.sets || []).filter((set) => set.exercise_index === index).map((set) => `<div><span>Seria ${set.set_number} · plan ${set.planned_reps} powt. · ${set.planned_weight_kg == null ? "— kg" : `${escapeHtml(set.planned_weight_kg)} kg`}</span><label class="training-live-actual-reps">Wykonano <input type="number" min="0" max="100" value="${escapeHtml(set.actual_reps ?? set.planned_reps)}" data-remote-set-reps ${set.completed_at ? "disabled" : ""}></label><button type="button" class="${set.completed_at ? "done" : ""}" data-client-training-action="complete-set" data-set-id="${escapeHtml(set.id)}" data-reps="${escapeHtml(set.planned_reps)}" ${set.completed_at ? "disabled" : ""}>${set.completed_at ? "Wykonana ✓" : "Zakończ serię"}</button></div>`).join("")}</div></section>`).join("")}<button class="training-primary-button wide" type="button" data-client-training-action="finish">Zakończ trening LIVE</button></section>` : "";
        const coachCalendar = renderClientWorkoutCalendar(assignment, live, clientTrainingData.sessions);
        clientTrainingContent.innerHTML = `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">WSPÓŁPRACA TRENINGOWA</p><h3>Mój trener</h3><p>Treningi przesłane przez Twojego trenera.</p></div></header>${liveMarkup}${coachCalendar}<h4 class="training-subheading">Historia treningów</h4><div class="training-history-list">${clientTrainingData.sessions.length ? clientTrainingData.sessions.slice(0, 12).map((session) => `<article class="training-history-card"><span class="training-status-dot green"></span><div><strong>${escapeHtml(session.planName || "Trening")}</strong><small>${escapeHtml(formatDate(sessionDateIso(session)))}</small></div><span>${(session.exercises || []).length} ćwiczeń</span></article>`).join("") : `<div class="training-empty-card">Ukończone treningi pojawią się w dzienniku.</div>`}</div>`;
    }
    function clientPlanDraftFor(userId) {
        const saved = data.clientTrainingDraftsByUser?.[userId] || {};
        const selectedDates = Array.isArray(saved.selectedDates) ? [...new Set(saved.selectedDates.filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)))].sort() : [];
        return {
            month: /^\d{4}-\d{2}$/.test(saved.month || "") ? saved.month : monthKey(new Date()),
            selectedDates,
            activeDate: selectedDates.includes(saved.activeDate) ? saved.activeDate : selectedDates[0] || "",
            names: saved.names && typeof saved.names === "object" ? saved.names : {},
            exercises: saved.exercises && typeof saved.exercises === "object" ? saved.exercises : {},
            search: String(saved.search || ""),
            openGroup: String(saved.openGroup || "")
        };
    }
    function saveClientPlanDraft(userId, transform) {
        const current = clientPlanDraftFor(userId);
        const next = transform(current);
        data.clientTrainingDraftsByUser = { ...(data.clientTrainingDraftsByUser || {}), [userId]: next };
        saveState();
        return next;
    }
    function clientDraftCalendar(month, selectedDates, assignedDates) {
        const [year, monthNumber] = month.split("-").map(Number);
        const first = new Date(year, monthNumber - 1, 1);
        const count = new Date(year, monthNumber, 0).getDate();
        const offset = (first.getDay() + 6) % 7;
        const cells = Array.from({ length: offset }, () => `<span class="training-calendar-blank" aria-hidden="true"></span>`);
        for (let day = 1; day <= count; day += 1) {
            const date = isoDate(new Date(year, monthNumber - 1, day));
            const selected = selectedDates.includes(date);
            const assigned = assignedDates.has(date);
            const past = date < todayIso();
            const classes = [selected ? "selected" : "", date === todayIso() ? "today" : "", assigned ? "has-plan" : "", past && !selected ? "past" : ""].filter(Boolean).join(" ");
            cells.push(`<button type="button" class="training-calendar-day ${classes}" data-client-draft-date="${date}" aria-pressed="${selected}" ${past && !selected ? "disabled" : ""}><span>${day}</span>${selected || assigned ? `<i class="${selected ? "planned" : "done"}"></i>` : ""}</button>`);
        }
        const weekdays = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"].map((day) => `<span>${day}</span>`).join("");
        return `<section class="training-calendar-card training-client-draft-calendar"><div class="training-calendar-title"><button type="button" data-client-draft-month="prev" aria-label="Poprzedni miesiąc">‹</button><strong>${escapeHtml(monthTitle(first))}</strong><button type="button" data-client-draft-month="next" aria-label="Następny miesiąc">›</button></div><div class="training-calendar-weekdays">${weekdays}</div><div class="training-calendar-grid">${cells.join("")}</div><div class="training-calendar-legend"><span><i class="done"></i>Wysłany</span><span><i class="planned"></i>Wybrany</span><span><i class="free"></i>Wybierz dzień</span></div></section>`;
    }
    function clientDraftExerciseRows(rows, date) {
        return rows.map((row, index) => {
            const exercise = exerciseById(row.exerciseId || row.exercise_id);
            const name = row.name || row.exerciseName || row.exercise_name || exercise.name || trainingText("Ćwiczenie", "Exercise", "Übung");
            return `<article class="training-client-draft-exercise"><header><span>${index + 1}</span><strong>${escapeHtml(name)}</strong><div><button type="button" data-client-draft-action="move-exercise" data-date="${date}" data-index="${index}" data-direction="up" ${index === 0 ? "disabled" : ""} aria-label="Przesuń wyżej">↑</button><button type="button" data-client-draft-action="move-exercise" data-date="${date}" data-index="${index}" data-direction="down" ${index === rows.length - 1 ? "disabled" : ""} aria-label="Przesuń niżej">↓</button><button type="button" data-client-draft-action="remove-exercise" data-date="${date}" data-index="${index}" aria-label="Usuń ćwiczenie">×</button></div></header><div class="training-client-draft-fields"><label>Serie<input type="number" min="1" max="1000" value="${escapeHtml(row.sets || 3)}" data-client-draft-field="sets" data-date="${date}" data-index="${index}"></label><label>Powtórzenia<input type="number" min="1" max="500" value="${escapeHtml(row.reps || 10)}" data-client-draft-field="reps" data-date="${date}" data-index="${index}"></label><label>Ciężar (kg)<input type="number" min="0" max="999999.99" step="0.5" value="${escapeHtml(row.targetWeightKg ?? row.target_weight_kg ?? "")}" data-client-draft-field="targetWeightKg" data-date="${date}" data-index="${index}"></label><label>Przerwa (s)<input type="number" min="0" max="1800" value="${escapeHtml(row.restSeconds ?? row.rest_seconds ?? 90)}" data-client-draft-field="restSeconds" data-date="${date}" data-index="${index}"></label></div></article>`;
        }).join("");
    }
    function renderClientDraftEditor(userId, currentDays) {
        const draft = clientPlanDraftFor(userId);
        const assignedDates = new Set(currentDays.map((day) => day.scheduled_date).filter(Boolean));
        const selectedDate = draft.activeDate;
        const currentRows = selectedDate ? (draft.exercises[selectedDate] || []) : [];
        const groups = new Map();
        catalog.forEach((exercise) => {
            const group = exercise.group || trainingText("Inne", "Other", "Sonstiges");
            if (!groups.has(group)) groups.set(group, []);
            groups.get(group).push(exercise);
        });
        const normalize = (value) => String(value || "").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const query = normalize(draft.search.trim());
        const favorites = data.favoriteExercises.map(exerciseById).filter((exercise) => exercise.id && (!query || normalize(`${exercise.name} ${exercise.group}`).includes(query)));
        const favoritePlans = data.plans.filter((plan) => data.favoritePlans.includes(plan.id));
        const favoriteCoachWorkouts = [...(data.favoriteCoachWorkouts || [])].sort((a, b) => Number(b.savedAt || 0) - Number(a.savedAt || 0));
        const groupsMarkup = [...groups.entries()].map(([group, exercises]) => {
            const filtered = exercises.filter((exercise) => !query || normalize(`${exercise.name} ${exercise.nameEn || ""} ${exercise.nameDe || ""} ${group}`).includes(query));
            if (!filtered.length) return "";
            return `<details class="training-client-draft-group" ${draft.openGroup === group || query ? "open" : ""}><summary>${escapeHtml(group)}<span>${filtered.length}</span></summary><div>${filtered.map((exercise) => {
                const added = currentRows.some((row) => row.exerciseId === exercise.id);
                return `<article><span class="training-exercise-icon"><img src="${escapeHtml(exercise.image || "./assets/atlas_muscle_full_body.png")}" alt="" loading="lazy"></span><span><strong>${escapeHtml(localizedExerciseName(exercise))}</strong><small>${escapeHtml(exercise.equipment || "")} · ${escapeHtml(exercise.difficulty || "")}</small></span><button type="button" data-client-draft-add-exercise="${escapeHtml(exercise.id)}" data-group="${escapeHtml(group)}" data-date="${selectedDate}" ${added ? "disabled" : ""}>${added ? "Dodano" : "+ Dodaj"}</button></article>`;
            }).join("")}</div></details>`;
        }).join("");
        const favoritesMarkup = favorites.length ? `<details class="training-client-draft-group" ${draft.openGroup === "__favorites__" ? "open" : ""}><summary>Ulubione ćwiczenia<span>${favorites.length}</span></summary><div>${favorites.map((exercise) => {
            const added = currentRows.some((row) => row.exerciseId === exercise.id);
            return `<article><span class="training-exercise-icon"><img src="${escapeHtml(exercise.image || "./assets/atlas_muscle_full_body.png")}" alt="" loading="lazy"></span><span><strong>${escapeHtml(localizedExerciseName(exercise))}</strong><small>${escapeHtml(exercise.group || "")}</small></span><button type="button" data-client-draft-add-exercise="${escapeHtml(exercise.id)}" data-group="__favorites__" data-date="${selectedDate}" ${added ? "disabled" : ""}>${added ? "Dodano" : "+ Dodaj"}</button></article>`;
        }).join("")}</div></details>` : "";
        const favoritePlansMarkup = favoritePlans.length ? `<details class="training-client-draft-group"><summary>Ulubione plany<span>${favoritePlans.length}</span></summary><div>${favoritePlans.map((plan) => `<article class="training-client-draft-template"><span><strong>${escapeHtml(plan.name)}</strong><small>${planExerciseRows(plan).length} ćwiczeń</small></span><button type="button" data-client-draft-add-plan="${escapeHtml(plan.id)}" data-date="${selectedDate}">＋ Dodaj</button></article>`).join("")}</div></details>` : "";
        const favoriteCoachMarkup = favoriteCoachWorkouts.length ? `<details class="training-client-draft-group"><summary>Ulubione treningi od trenera<span>${favoriteCoachWorkouts.length}</span></summary><div>${favoriteCoachWorkouts.map((plan) => `<article class="training-client-draft-template"><span><strong>${escapeHtml(plan.name || "Trening")}</strong><small>${(plan.exercises || []).length} ćwiczeń</small></span><button type="button" data-client-draft-add-coach-plan="${escapeHtml(plan.id)}" data-date="${selectedDate}">＋ Dodaj</button></article>`).join("")}</div></details>` : "";
        const editor = selectedDate ? `<section class="training-client-draft-editor"><header><div><p class="eyebrow">${escapeHtml(formatDate(selectedDate))}</p><h4>Trening dla klienta</h4></div><button type="button" data-client-draft-action="remove-date" data-date="${selectedDate}">Usuń dzień</button></header><label class="training-client-draft-name">Nazwa treningu<input type="text" maxlength="100" value="${escapeHtml(draft.names[selectedDate] || "")}" data-client-draft-name="${selectedDate}" placeholder="np. Trening FBW"></label><div class="training-client-draft-selected">${currentRows.length ? clientDraftExerciseRows(currentRows, selectedDate) : `<p class="training-empty-card">Wybierz ćwiczenia z Atlasu lub ulubionych.</p>`}</div><label class="training-search training-search-client-draft"><svg><use href="#icon-coach"></use></svg><input type="search" data-client-draft-search placeholder="Szukaj ćwiczenia" value="${escapeHtml(draft.search)}" autocomplete="off"></label><div class="training-client-draft-atlas">${favoritesMarkup}${favoritePlansMarkup}${favoriteCoachMarkup}${groupsMarkup || (!favoritesMarkup && !favoritePlansMarkup && !favoriteCoachMarkup ? `<div class="training-empty-card">Nie znaleziono ćwiczeń.</div>` : "")}</div></section>` : `<div class="training-empty-card">Wybierz dzień w kalendarzu, aby ułożyć trening.</div>`;
        const selectedDateBadges = draft.selectedDates.map((date) => `<button type="button" class="training-client-draft-date-chip" data-client-draft-action="select-date" data-date="${date}">${escapeHtml(formatDate(date, { day: "numeric", month: "short" }))} ×</button>`).join("");
        return `<form class="training-admin-plan-form" data-client-training-create-form><div class="training-admin-plan-heading"><strong>UŁÓŻ TRENINGI DLA KLIENTA</strong><small>Zaznacz daty, dodaj ćwiczenia z Atlasu lub ulubionych i wyślij.</small></div>${clientDraftCalendar(draft.month, draft.selectedDates, assignedDates)}<div class="training-client-draft-selection"><strong>Wybrane dni · ${draft.selectedDates.length}/14</strong><div>${selectedDateBadges || `<span>Brak wybranych dat</span>`}</div></div>${editor}<button class="training-primary-button wide" type="submit" ${draft.selectedDates.length && draft.selectedDates.every((date) => (draft.exercises[date] || []).length > 0) ? "" : "disabled"}>Wyślij treningi do klienta</button><p class="training-hint">Wysłane dni trafią do kalendarza klienta. Możesz zaznaczyć maksymalnie 14 dat naraz.</p></form>`;
    }
    function datedClientWorkouts(days) {
        const today = localDate(todayIso());
        const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
        const result = new Map();
        (days || []).forEach((day) => {
            if (day.scheduled_date && day.scheduled_date >= todayIso()) result.set(day.scheduled_date, day);
        });
        for (let offset = 0; offset < 56; offset += 1) {
            const date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + offset);
            const iso = isoDate(date);
            if (iso < todayIso() || result.has(iso)) continue;
            const weekday = date.getDay() || 7;
            const recurring = (days || []).find((day) => !day.scheduled_date && Number(day.day_of_week) === weekday);
            if (recurring) result.set(iso, recurring);
        }
        return [...result.entries()].map(([date, day]) => ({ date, day })).sort((a, b) => a.date.localeCompare(b.date));
    }
    function renderClientWorkoutCalendar(assignment, live, sessions) {
        const days = assignment?.days || [];
        const dated = datedClientWorkouts(days);
        const today = localDate(todayIso());
        const currentMonday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        currentMonday.setDate(currentMonday.getDate() - ((currentMonday.getDay() + 6) % 7));
        const weekStart = new Date(currentMonday.getFullYear(), currentMonday.getMonth(), currentMonday.getDate() + clientTrainingWeekOffset);
        const weekEnd = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 6);
        const weekStartIso = isoDate(weekStart);
        const weekEndIso = isoDate(weekEnd);
        const visible = dated.filter((item) => item.date >= weekStartIso && item.date <= weekEndIso);
        if (!clientTrainingSelectedDate || clientTrainingSelectedDate < weekStartIso || clientTrainingSelectedDate > weekEndIso) {
            clientTrainingSelectedDate = visible[0]?.date || (todayIso() >= weekStartIso && todayIso() <= weekEndIso ? todayIso() : weekStartIso);
        }
        const chosen = visible.find((item) => item.date === clientTrainingSelectedDate) || null;
        const canGoForward = clientTrainingWeekOffset < 49 && dated.some((item) => item.date > weekEndIso);
        const weekdayNames = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];
        const weekLabel = clientTrainingWeekOffset === 0 ? "Bieżące 7 dni" : "Kolejne 7 dni";
        const nav = `<div class="training-calendar-title training-client-week-title"><button type="button" data-client-training-week="prev" aria-label="Poprzednie 7 dni" ${clientTrainingWeekOffset <= 0 ? "disabled" : ""}>‹</button><span><strong>${weekLabel}</strong><small>${escapeHtml(formatDate(weekStartIso, { day: "numeric", month: "short" }))} – ${escapeHtml(formatDate(weekEndIso, { day: "numeric", month: "short" }))}</small></span><button type="button" data-client-training-week="next" aria-label="Kolejne 7 dni" ${canGoForward ? "" : "disabled"}>›</button></div>`;
        const selectorDays = Array.from({ length: 7 }, (_, index) => {
            const date = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + index);
            const iso = isoDate(date);
            const workout = visible.find((item) => item.date === iso);
            const selected = iso === clientTrainingSelectedDate;
            return `<button type="button" class="training-client-week-day${selected ? " selected" : ""}${workout ? " has-workout" : ""}" data-client-training-date="${iso}" aria-pressed="${selected}"><strong>${weekdayNames[index]}</strong><span>${escapeHtml(formatDate(iso, { day: "numeric", month: "short" }))}</span><i class="${workout ? "planned" : "free"}"></i></button>`;
        }).join("");
        const chosenDay = chosen?.day;
        const completed = (sessions || []).some((session) => sessionSource(session) === "COACH_LIVE" && sessionDateIso(session) === clientTrainingSelectedDate && (session.finishedAt || session.finished_at));
        const active = live && live.status !== "finished" && (!live.scheduled_date || live.scheduled_date === clientTrainingSelectedDate);
        const workout = chosenDay ? `<article class="training-calendar-entry coach${completed ? " completed" : ""}"><span class="training-status-dot ${completed ? "green" : "orange"}"></span><div><strong>${escapeHtml(formatDate(clientTrainingSelectedDate))}</strong><small>${escapeHtml(chosenDay.plan?.name || "Trening od trenera")} · ${(chosenDay.plan?.exercises || []).length} ćwiczeń</small></div>${completed ? `<span class="training-completed-badge">✓ Wykonany</span>` : `<button type="button" class="training-primary-button" data-client-training-action="start" data-day="${escapeHtml(chosenDay.day_of_week)}" data-date="${escapeHtml(chosenDay.scheduled_date || clientTrainingSelectedDate)}" ${active ? "disabled" : ""}>▶ Rozpocznij LIVE</button>`}</article>` : `<p class="training-hint">W tym dniu nie ma wysłanego treningu.</p>`;
        return `<section class="training-calendar-card training-client-week-calendar"><header class="training-client-week-heading"><span class="training-heading-icon live"><svg><use href="#icon-event"></use></svg></span><div><p class="eyebrow">KALENDARZ TRENINGÓW</p><h4>Mój trener</h4></div></header>${nav}<div class="training-client-week-days">${selectorDays}</div><p class="training-hint">Wybierz datę, aby otworzyć zaplanowany trening.</p><div class="training-client-week-selected">${visible.length ? workout : `<p class="training-hint">W tym tygodniu nie ma wysłanych treningów.</p>`}</div></section>`;
    }
    function trainingDays() { return remoteWeek?.assignment?.days || []; }
    function trainerWorkoutForDate(iso) {
        const date = localDate(iso);
        const dayNumber = date.getDay() || 7;
        return trainingDays().find((day) => day.scheduled_date === iso) ||
            trainingDays().find((day) => !day.scheduled_date && Number(day.day_of_week) === dayNumber) || null;
    }
    function planById(id) { return data.plans.find((plan) => plan.id === id) || null; }
    function exerciseById(id) {
        const catalogExercise = catalog.find((exercise) => exercise.id === id);
        if (catalogExercise) return catalogExercise;
        const savedExercise = data.plans.flatMap((plan) => planExerciseRows(plan)).find((row) => (row.exerciseId || row.exercise_id) === id);
        const name = data.builderExerciseDetails?.[id]?.customName || savedExercise?.name || savedExercise?.exercise_name || id;
        return { id, name, group: name === id ? "Trening" : "Własne ćwiczenie" };
    }
    function toggleArrayEntry(list, value) { return list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value]; }
    function planExerciseNames(plan) {
        return (plan?.exercises || (plan?.exerciseIds || []).map((exerciseId) => ({ exerciseId })))
            .map((row) => exerciseById(row.exerciseId || row.exercise_id).name || row.exercise_name || row.exercise_id);
    }
    function planExerciseRows(plan) {
        return plan?.exercises || (plan?.exerciseIds || []).map((exerciseId) => ({ exerciseId, sets: 3, reps: 10, targetWeightKg: null, restSeconds: 90, intensity: "", note: "" }));
    }
    function sessionSetRows(exercise) {
        if (Array.isArray(exercise?.sets)) return exercise.sets;
        return Array.from({ length: Math.max(1, Number(exercise?.setCount || exercise?.sets) || 1) }, (_, index) => ({
            setNumber: index + 1, plannedReps: Number(exercise?.reps) || 10, plannedWeightKg: exercise?.weightKg ?? null,
            actualReps: null, actualWeightKg: null, rpe: "", completedAt: exercise?.completed?.includes(index) ? Date.now() : null
        }));
    }
    function ownPlanForDate(iso) {
        const explicit = Object.prototype.hasOwnProperty.call(data.schedule, iso) ? data.schedule[iso] : null;
        if (explicit) return planById(explicit);
        const day = localDate(iso).getDay() || 7;
        return planById(data.weeklyPlanIdsByDay[String(day)]);
    }
    function assignedPlanForDate(iso) {
        if (Object.prototype.hasOwnProperty.call(data.schedule, iso)) return planById(data.schedule[iso]);
        const day = localDate(iso).getDay() || 7;
        return planById(data.weeklyPlanIdsByDay[String(day)]);
    }
    function visibleRemoteHistory() {
        const privateResetAt = Number(data.privateTrainingResetAtMs) || 0;
        const coachHiddenAt = Number(data.clientCoachDataHiddenAtMs) || 0;
        return (Array.isArray(remoteHistory) ? remoteHistory : []).filter((session) => {
            const source = String(session?.source || session?.session_data?.source || "").toUpperCase();
            const timestamp = sessionTimestamp(session, "startedAt", "started_at", "finishedAt", "finished_at");
            if (source === "COACH_LIVE") return !coachHiddenAt || timestamp > coachHiddenAt;
            return !privateResetAt || timestamp > privateResetAt;
        });
    }
    function returnFromBuilder(discard = false) {
        const origin = data.builderOrigin || { main: "plans", sub: "ready", readyMode: "yours", trainerCategory: data.trainerCategory };
        data.main = origin.main || "plans";
        data.sub = origin.sub || "ready";
        data.readyMode = origin.readyMode || "yours";
        data.trainerCategory = origin.trainerCategory || "ALL";
        data.builderOpen = false;
        data.builderChoosingExercises = false;
        data.builderReturnToCalendar = false;
        data.builderOrigin = null;
        if (discard) {
            data.builderPlanId = null;
            data.builderName = "";
            data.builderExerciseIds = [];
            data.builderExerciseDetails = {};
            data.builderSource = "atlas";
            data.builderManualExerciseName = "";
        }
        saveState();
        render();
    }
    function renderTabs() {
        const headerAction = document.getElementById("training-refresh");
        if (headerAction) {
            const showCalendar = data.main === "plans" && !data.builderOpen;
            headerAction.hidden = !showCalendar;
            headerAction.dataset.trainingHeaderAction = showCalendar ? "calendar" : "refresh";
            headerAction.setAttribute("aria-label", showCalendar ? "Otwórz kalendarz treningów" : "Odśwież trening");
            headerAction.innerHTML = `<span><svg aria-hidden="true"><use href="#icon-${showCalendar ? "event" : "refresh"}"></use></svg></span>`;
        }
        root.classList.toggle("training-builder-mode", Boolean(data.builderOpen && !data.builderChoosingExercises));
        root.classList.toggle("training-builder-picker-mode", Boolean(data.builderChoosingExercises));
        root.querySelectorAll("[data-training-main]").forEach((button) => {
            const active = button.dataset.trainingMain === data.main;
            button.classList.toggle("active", active);
            button.setAttribute("aria-selected", String(active));
        });
        root.querySelector(".training-main-tabs").hidden = Boolean(data.builderOpen || data.builderChoosingExercises);
        root.querySelector(".training-plan-tabs").hidden = data.main !== "plans" || Boolean(data.builderOpen || data.builderChoosingExercises);
        root.querySelectorAll("[data-training-sub]").forEach((button) => {
            const active = button.dataset.trainingSub === data.sub;
            button.classList.toggle("active", active);
            button.setAttribute("aria-selected", String(active));
        });
    }
    function render() {
        const previousKey = lastRenderedTrainingKey;
        const container = trainingScrollContainer();
        const previousScrollTop = container?.scrollTop ?? window.scrollY;
        if (previousKey) saveTrainingScroll(previousKey, previousScrollTop);
        loadState();
        const nextKey = trainingPageKey();
        const nextScrollTop = previousKey && nextKey === previousKey
            ? previousScrollTop
            : (trainingScrollPositions.get(nextKey) ?? 0);
        renderTabs();
        if (data.builderOpen && !data.builderChoosingExercises) workspace.innerHTML = renderBuilder();
        else if (data.main === "atlas") workspace.innerHTML = renderAtlas();
        else if (data.main === "articles") workspace.innerHTML = renderArticles();
        else if (data.main === "favorites") workspace.innerHTML = renderFavorites();
        else if (data.sub === "calendar") workspace.innerHTML = renderCalendar();
        else if (data.sub === "ready") workspace.innerHTML = renderReadyPlans();
        else if (data.sub === "live") workspace.innerHTML = renderLive();
        else workspace.innerHTML = renderHistory();
        lastRenderedTrainingKey = nextKey;
        restoreTrainingScroll(nextScrollTop);
        syncTrainingHistoryEntry();
    }
    function renderExerciseCards(list, mode = "atlas") {
        if (!list.length) return `<div class="training-empty-card">Nie znaleziono ćwiczeń. Zmień wyszukiwanie lub filtr.</div>`;
        return `<div class="training-exercise-list">${list.map((exercise) => {
            const favorite = data.favoriteExercises.includes(exercise.id);
            const selected = (data.builderExerciseIds || []).includes(exercise.id);
            const image = groupImage(exercise.group);
            return `<article class="training-exercise-card ${selected ? "selected" : ""}">
                <span class="training-exercise-icon">${image ? `<img src="${image}" alt="" loading="lazy">` : `<svg><use href="#icon-strength"></use></svg>`}</span>
                <span class="training-exercise-copy"><strong>${escapeHtml(exercise.name)}</strong><small>${escapeHtml(exercise.group)} · ${escapeHtml(exercise.equipment)} · ${escapeHtml(exercise.difficulty)}</small></span>
                ${mode === "builder" ? `<button type="button" class="training-select-exercise" data-training-action="select-exercise" data-id="${escapeHtml(exercise.id)}" aria-pressed="${selected}">${selected ? "Dodano" : "+ Dodaj"}</button>` : `<button type="button" class="training-exercise-open" data-training-open-exercise="${escapeHtml(exercise.id)}" aria-label="Otwórz opis: ${escapeHtml(exercise.name)}">›</button><button type="button" class="training-favorite-button ${favorite ? "active" : ""}" data-training-action="favorite-exercise" data-id="${escapeHtml(exercise.id)}" aria-label="${favorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}">${favorite ? "★" : "☆"}</button>`}
            </article>`;
        }).join("")}</div>`;
    }
    function renderAtlasExerciseDetail(exercise) {
        const detail = exercise.details || {};
        const section = (title, value) => value ? `<section class="training-exercise-detail-section"><h4>${escapeHtml(title)}</h4><p>${escapeHtml(value)}</p></section>` : "";
        const image = groupImage(exercise.group);
        const exerciseMedia = window.PWD_TRAINING_MEDIA?.[exercise.id];
        const media = exerciseMedia
            ? `<img class="training-exercise-detail-media" src="./${escapeHtml(exerciseMedia)}" alt="Animacja: ${escapeHtml(exercise.name)}" loading="lazy" decoding="async">`
            : "";
        const mediaNote = exerciseMedia ? "" : section("Materiał instruktażowy", exercise.mediaUrl || "Nie dodano jeszcze zweryfikowanego filmu ani animacji.");
        return `<article class="training-exercise-detail">
            <button type="button" class="training-atlas-back training-exercise-detail-back" data-training-exercise-back>‹ Wróć do listy ćwiczeń</button>
            ${media}
            <header><span class="training-exercise-icon">${image ? `<img src="${image}" alt="" loading="lazy">` : `<svg><use href="#icon-strength"></use></svg>`}</span><div><p class="eyebrow">${escapeHtml(exercise.group)} · ${escapeHtml(exercise.type || "Trening")}</p><h4>${escapeHtml(exercise.name)}</h4><p>${escapeHtml(exercise.equipment)} · ${escapeHtml(exercise.difficulty)}</p></div></header>
            <div class="training-exercise-detail-content">
                ${section("Opis ćwiczenia", exercise.instructions)}
                ${section("Główne mięśnie", detail.primaryMuscles || exercise.muscles)}
                ${section("Mięśnie pomocnicze", detail.assistingMuscles)}
                ${section("Sprzęt", detail.equipmentDetails)}
                ${section("Ustawienie", detail.setupDetails)}
                ${section("Technika wykonania", detail.technique)}
                ${section("Oddychanie", detail.breathing)}
                ${section("Najczęstsze błędy", detail.commonMistakes || exercise.errors)}
                ${section("Wskazówka trenera", detail.coachTip)}
                ${section("Zakres treningowy", detail.trainingRange)}
                ${mediaNote}
            </div>
            <button type="button" class="training-primary-button wide" data-training-action="add-exercise-from-detail" data-id="${escapeHtml(exercise.id)}">＋ Dodaj do własnego treningu</button>
        </article>`;
    }
    function groupImage(group) {
        const files = {
            "Klatka piersiowa": "chest", "Plecy": "back", "Barki": "shoulders", "Biceps": "biceps",
            "Triceps": "triceps", "Nogi i pośladki": "legs", "Nogi": "legs", "Pośladki": "legs",
            "Przedramiona": "forearms", "Brzuch": "abs"
        };
        const image = files[group];
        return image ? `./assets/atlas_muscle_${image}.png` : "./assets/atlas_muscle_full_body.png";
    }
    function renderAtlasGroups(groups) {
        return `<div class="training-atlas-groups">${groups.map((group) => `<button type="button" class="training-atlas-group" data-training-group="${escapeHtml(group)}"><img src="${groupImage(group)}" alt="" loading="lazy"><span>${escapeHtml(group)}</span><b>›</b></button>`).join("")}</div>`;
    }
    function renderAtlas() {
        const groups = [...new Set(catalog.map((exercise) => exercise.group).filter(Boolean))];
        const equipmentOptions = [...new Set(catalog.map((exercise) => exercise.equipment).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pl"));
        const difficultyOptions = [...new Set(catalog.map((exercise) => exercise.difficulty).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pl"));
        const filtered = catalog.filter((exercise) => {
            const matchesGroup = atlasGroup === "ALL" || exercise.group === atlasGroup;
            const query = atlasQuery.trim().toLocaleLowerCase("pl");
            const matchesQuery = !query || `${exercise.name} ${exercise.nameEn || ""} ${exercise.nameDe || ""} ${exercise.group} ${exercise.equipment} ${exercise.muscles || ""}`.toLocaleLowerCase("pl").includes(query);
            const matchesEquipment = atlasEquipment === "ALL" || exercise.equipment === atlasEquipment;
            const matchesDifficulty = atlasDifficulty === "ALL" || exercise.difficulty === atlasDifficulty;
            return matchesGroup && matchesQuery && matchesEquipment && matchesDifficulty;
        });
        const searchField = `<label class="training-search"><svg><use href="#icon-coach"></use></svg><input type="search" data-training-search="atlas" placeholder="Szukaj ćwiczenia" value="${escapeHtml(atlasQuery)}" autocomplete="off"></label>`;
        const filterPanel = atlasFiltersOpen ? `<div class="training-atlas-filter-panel"><label>Sprzęt<select data-training-equipment><option value="ALL">Każdy sprzęt</option>${equipmentOptions.map((item) => `<option value="${escapeHtml(item)}" ${atlasEquipment === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></label><label>Poziom<select data-training-difficulty><option value="ALL">Każdy poziom</option>${difficultyOptions.map((item) => `<option value="${escapeHtml(item)}" ${atlasDifficulty === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></label></div>` : "";
        const showGroups = !atlasExerciseId && atlasGroup === "ALL" && !atlasQuery.trim() && atlasEquipment === "ALL" && atlasDifficulty === "ALL";
        const groupBack = atlasGroup !== "ALL" ? `<button type="button" class="training-atlas-back" data-training-group-back>‹ ${escapeHtml(atlasGroup)}</button>` : "";
        const selectedExercise = catalog.find((exercise) => exercise.id === atlasExerciseId);
        const atlasContent = selectedExercise ? renderAtlasExerciseDetail(selectedExercise) : showGroups ? renderAtlasGroups(groups) : `<p class="training-result-count">${filtered.length} ćwiczeń</p>${renderExerciseCards(filtered, data.builderChoosingExercises ? "builder" : "atlas")}`;
        const selectionBanner = data.builderChoosingExercises ? `<div class="training-atlas-selection-banner"><span><strong>Dodawanie do planu</strong><small>Wybierz partię mięśniową · ${data.builderExerciseIds.length} ćw.</small></span><button type="button" class="training-primary-button" data-training-action="finish-atlas-selection">Gotowe</button></div>` : "";
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">BIBLIOTEKA TRENINGOWA</p><h3>Atlas ćwiczeń</h3><p>${data.builderChoosingExercises ? "Wybierz kategorię, a potem dodaj ćwiczenia do planu." : "Wyszukaj ćwiczenie albo wybierz partię mięśniową."}</p></div></header>${selectionBanner}
            <div class="training-atlas-search-row">${searchField}<button type="button" class="training-atlas-filter-toggle ${atlasFiltersOpen ? "active" : ""}" data-training-filter-toggle aria-label="Filtry sprzętu i poziomu"><svg><use href="#icon-filter"></use></svg></button></div>${filterPanel}${groupBack}
            ${atlasContent}`;
    }
    function renderArticles() {
        const articles = [
            ["warmup", "Rozgrzewka przed treningiem", "Przygotuj ciało do pracy", "Zacznij od kilku minut spokojnego ruchu, a następnie wykonaj lekkie, kontrolowane serie pierwszego ćwiczenia. Rozgrzewka ma przygotować Cię do planowanego wysiłku, a nie zmęczyć przed główną częścią treningu. Dostosuj ją do ćwiczenia i własnego samopoczucia."],
            ["load", "Jak dobrać ciężar", "Zostaw zapas na poprawne powtórzenia", "Wybierz obciążenie, przy którym wykonasz zaplanowane powtórzenia z kontrolą i stabilną techniką. Jeśli po serii czujesz, że bezpiecznie wykonałbyś jeszcze kilka powtórzeń, możesz rozważyć niewielką zmianę przy kolejnym podejściu. Gdy technika się rozpada, zmniejsz ciężar."],
            ["rest", "Przerwy między seriami", "Odpoczywaj tyle, by zachować jakość", "Czas odpoczynku zależy od ćwiczenia, intensywności i celu sesji. Przed kolejną serią poczekaj, aż oddech się uspokoi i będziesz w stanie utrzymać dobrą technikę. Timer w dzienniku pomaga trzymać powtarzalny rytm."],
            ["progress", "Progres bez pośpiechu", "Notuj wyniki i zmieniaj jeden element naraz", "Zapisuj ciężar, powtórzenia i odczuwaną trudność. Porównuj podobne treningi w czasie. Gdy regularnie realizujesz górny zakres powtórzeń z dobrą techniką, możesz stopniowo zwiększyć obciążenie. Nie każda sesja musi być rekordowa."]
        ];
        const selected = articles.find(([id]) => id === openArticleId);
        if (selected) return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-progress"></use></svg></span><div><p class="eyebrow">WIEDZA TRENINGOWA</p><h3>Artykuły</h3></div></header><button type="button" class="training-atlas-back" data-training-article-back>‹ Wszystkie artykuły</button><article class="training-article-detail"><p class="eyebrow">${escapeHtml(selected[2])}</p><h4>${escapeHtml(selected[1])}</h4><p>${escapeHtml(selected[3])}</p></article>`;
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-progress"></use></svg></span><div><p class="eyebrow">WIEDZA TRENINGOWA</p><h3>Artykuły</h3><p>Krótkie wskazówki, które pomogą lepiej korzystać z planu.</p></div></header><div class="training-article-grid">${articles.map(([id, title, summary]) => `<button type="button" class="training-article-card" data-training-article="${id}"><span class="eyebrow">PROJECT WEIGHT DROP</span><h4>${escapeHtml(title)}</h4><p>${escapeHtml(summary)}</p><b>›</b></button>`).join("")}</div>`;
    }
    function renderCalendar() {
        const [year, month] = data.month.split("-").map(Number);
        const first = new Date(year, month - 1, 1);
        const count = new Date(year, month, 0).getDate();
        const offset = (first.getDay() + 6) % 7;
        const days = [];
        const finishedSessions = [
            ...data.sessions.filter((session) => session.finishedAt || session.finished_at),
            ...visibleRemoteHistory().filter((session) => sessionTimestamp(session, "finishedAt", "finished_at"))
        ];
        const monthEntries = [];
        for (let blank = 0; blank < offset; blank += 1) days.push(`<span class="training-calendar-blank" aria-hidden="true"></span>`);
        for (let day = 1; day <= count; day += 1) {
            const date = isoDate(new Date(year, month - 1, day));
            const planForDate = assignedPlanForDate(date);
            const coachForDate = trainerWorkoutForDate(date);
            const assigned = Boolean(planForDate || coachForDate);
            const completedSessionForDate = finishedSessions.find((session) => sessionDateIso(session) === date);
            const done = data.completedDates.includes(date) || Boolean(completedSessionForDate);
            const classes = [date === data.selectedDate ? "selected" : "", date === todayIso() ? "today" : "", assigned ? "has-plan" : "", done ? "completed" : ""].filter(Boolean).join(" ");
            days.push(`<button type="button" class="training-calendar-day ${classes}" data-training-date="${date}" aria-pressed="${date === data.selectedDate}" aria-label="Wybierz ${escapeHtml(formatDate(date))}${assigned ? ", zaplanowany trening" : ""}"><span>${day}</span>${assigned || done ? `<i class="${done ? "done" : "planned"}"></i>` : ""}</button>`);
            if (assigned || done) {
                const status = done ? "Wykonany" : "Do wykonania";
                const title = planForDate?.name || coachForDate?.plan?.name || (completedSessionForDate ? sessionPlanLabel(completedSessionForDate) : "Trening ukończony");
                const meta = planForDate ? `${planExerciseRows(planForDate).length} ćwiczeń · Twój plan` : coachForDate ? `${(coachForDate.plan?.exercises || []).length} ćwiczeń · Plan od trenera` : "Sesja zakończona";
                const startButton = !done && planForDate
                    ? `<button type="button" class="training-primary-button" data-training-action="start-local" data-plan-id="${escapeHtml(planForDate.id)}" data-date="${date}">▶ Rozpocznij</button>`
                    : !done && coachForDate
                        ? `<button type="button" class="training-primary-button" data-training-action="start-coach" data-date="${date}" data-day="${escapeHtml(coachForDate.day_of_week)}">▶ Rozpocznij</button>`
                        : `<span class="training-completed-badge">✓ Wykonany</span>`;
                const secondStartButton = !done && planForDate && coachForDate
                    ? `<button type="button" class="training-outline-button" data-training-action="start-coach" data-date="${date}" data-day="${escapeHtml(coachForDate.day_of_week)}">LIVE</button>`
                    : "";
                monthEntries.push(`<article class="training-month-entry ${done ? "completed" : "pending"}"><div class="training-month-entry-top"><button type="button" class="training-month-date" data-training-date="${date}"><svg><use href="#icon-event"></use></svg><strong>${escapeHtml(formatDate(date))}</strong></button><span class="training-month-status"><i></i>${status}</span></div><div class="training-month-entry-bottom"><span class="training-month-plan"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(meta)}</small></span><div class="training-month-actions">${startButton}${secondStartButton}</div></div></article>`);
            }
        }
        const plan = assignedPlanForDate(data.selectedDate);
        const coachDay = trainerWorkoutForDate(data.selectedDate);
        const completedSession = [
            ...data.sessions.filter((session) => session.finishedAt || session.finished_at),
            ...visibleRemoteHistory().filter((session) => sessionTimestamp(session, "finishedAt", "finished_at"))
        ].find((session) => sessionDateIso(session) === data.selectedDate);
        const completed = data.completedDates.includes(data.selectedDate) || Boolean(completedSession);
        const selectedPlanId = Object.prototype.hasOwnProperty.call(data.schedule, data.selectedDate) ? data.schedule[data.selectedDate] : data.weeklyPlanIdsByDay[String(localDate(data.selectedDate).getDay() || 7)];
        const weeklyDay = String(localDate(data.selectedDate).getDay() || 7);
        const ownPicker = completed ? "" : data.plans.length ? `<div class="training-assign-row"><label for="training-plan-choice">Twój plan</label><select id="training-plan-choice"><option value="">Wybierz zapisany plan</option>${data.plans.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === selectedPlanId ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select><button type="button" class="training-primary-button" data-training-action="assign-plan">Dodaj do dnia</button></div><label class="training-weekly-choice"><input type="checkbox" data-training-weekly ${data.weeklyPlanIdsByDay[weeklyDay] ? "checked" : ""}> Powtarzaj ten plan co tydzień w ten dzień</label>` : `<div class="training-calendar-first-plan"><p>Nie masz jeszcze zapisanego planu. Po zapisaniu trening od razu trafi do <strong>${escapeHtml(formatDate(data.selectedDate))}</strong>.</p><button type="button" class="training-primary-button wide" data-training-action="open-builder">＋ Utwórz i dodaj do dnia</button></div>`;
        const dayCards = [
            plan ? `<article class="training-calendar-entry ${completed ? "completed" : ""}"><span class="training-status-dot ${completed ? "green" : "orange"}"></span><div><strong>${escapeHtml(plan.name)}</strong><small>${planExerciseRows(plan).length} ćwiczeń${data.weeklyPlanIdsByDay[weeklyDay] === plan.id && !Object.prototype.hasOwnProperty.call(data.schedule, data.selectedDate) ? " · Co tydzień" : " · Twój plan"}</small></div>${completed ? `<span class="training-completed-badge">✓ Wykonany</span>` : `<div class="training-entry-actions"><button type="button" class="training-primary-button" data-training-action="start-local" data-plan-id="${escapeHtml(plan.id)}">▶ Rozpocznij</button><button type="button" data-training-action="remove-schedule" aria-label="Usuń plan z dnia">×</button></div>`}</article>` : "",
            coachDay ? `<article class="training-calendar-entry coach ${completed ? "completed" : ""}"><span class="training-status-dot green"></span><div><strong>${escapeHtml(coachDay.plan?.name || "Trening od trenera")}</strong><small>${(coachDay.plan?.exercises || []).length} ćwiczeń · Plan od trenera</small></div>${completed ? `<span class="training-completed-badge">✓ Wykonany</span>` : `<button type="button" class="training-primary-button" data-training-action="start-coach" data-date="${escapeHtml(coachDay.scheduled_date || "")}" data-day="${escapeHtml(coachDay.day_of_week)}">▶ Rozpocznij</button>`}</article>` : "",
            completed && !plan && !coachDay ? `<article class="training-calendar-entry completed"><span class="training-status-dot green"></span><div><strong>${escapeHtml(completedSession ? sessionPlanLabel(completedSession) : "Trening ukończony")}</strong><small>Sesja zakończona · ${escapeHtml(formatDate(data.selectedDate))}</small></div><span class="training-completed-badge">✓ Wykonany</span></article>` : ""
        ].filter(Boolean).join("");
        const trainingResetAction = api()?.isAdmin?.() ? "" : `<section class="training-reset-card"><button type="button" data-open-training-data-reset><span class="training-reset-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5"/></svg></span><span><strong>${trainingText("Wyczyść dane treningowe", "Clear training data", "Trainingsdaten löschen")}</strong><small>${trainingText("Reset planów, historii i rekordów", "Reset plans, history, and records", "Pläne, Verlauf und Rekorde zurücksetzen")}</small></span><b aria-hidden="true">›</b></button><p id="training-data-reset-result" role="status" aria-live="polite"></p></section>`;
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-event"></use></svg></span><div><p class="eyebrow">TWÓJ PLAN TRENINGOWY</p><h3>Kalendarz treningowy</h3><p>Wybierz datę, przypisz plan i rozpocznij sesję.</p></div></header>
            <section class="training-calendar-card"><div class="training-calendar-title"><button type="button" data-training-action="month-prev" aria-label="Poprzedni miesiąc">‹</button><strong>${escapeHtml(monthTitle(first))}</strong><button type="button" data-training-action="month-next" aria-label="Następny miesiąc">›</button></div>
            <div class="training-calendar-weekdays">${weekdayNames.map((day) => `<span>${day}</span>`).join("")}</div><div class="training-calendar-grid">${days.join("")}</div>
            <div class="training-calendar-legend"><span><i class="done"></i>Wykonany</span><span><i class="planned"></i>Do wykonania</span><span><i class="free"></i>Bez planu</span></div></section>
            <section class="training-month-list"><h4>Daty treningów w tym miesiącu</h4>${monthEntries.length ? monthEntries.join("") : `<p class="training-hint">Brak treningów w tym miesiącu. Zaznacz dzień w kalendarzu, aby dodać termin.</p>`}</section>
            <section class="training-selected-day"><h4>${escapeHtml(formatDate(data.selectedDate))}</h4>${dayCards || `<p class="training-hint">Nie masz treningu przypisanego do tego dnia.</p>`}${ownPicker}${!completed && data.plans.length ? `<button type="button" class="training-outline-button training-create-plan-link" data-training-action="open-builder">＋ Utwórz nowy plan treningowy</button>` : ""}</section>${trainingResetAction}`;
    }
    function coachCategory(name) {
        const text = String(name || "").toLocaleLowerCase("pl");
        if (text.includes("fbw")) return "FBW";
        if (text.includes("upper") || text.includes("lower")) return "Upper/Lower";
        if (text.includes("push") || text.includes("pull")) return "Push/Pull";
        if (text.includes("split")) return "Split";
        return "";
    }
    function renderPlanCard(plan, isCoach = false) {
        const isFavorite = data.favoritePlans.includes(plan.id);
        const dateButton = isCoach ? "" : `<button type="button" class="training-icon-action" data-training-action="favorite-plan" data-id="${escapeHtml(plan.id)}" aria-label="${isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}">${isFavorite ? "★" : "☆"}</button>`;
        const scheduleButton = isCoach ? "" : `<button type="button" class="training-outline-button" data-training-action="schedule-plan" data-plan-id="${escapeHtml(plan.id)}">＋ Dodaj do kalendarza</button>`;
        const exercises = isCoach ? (plan.exercises || []).map((exercise) => exercise.exercise_name || exercise.exercise_id) : planExerciseRows(plan).map((row) => `${exerciseById(row.exerciseId).name} · ${row.sets} × ${row.reps}${row.targetWeightKg ? ` · ${row.targetWeightKg} kg` : ""}`);
        const meta = isCoach ? `${exercises.length} ćwiczeń · Od trenera` : `${exercises.length} ćwiczeń · ${planExerciseRows(plan).reduce((sum, row) => sum + Number(row.sets || 0), 0)} serii`;
        const actions = isCoach ? "" : `<div class="training-plan-actions"><button type="button" class="training-outline-button" data-training-action="start-plan" data-plan-id="${escapeHtml(plan.id)}">▶ Rozpocznij</button><button type="button" class="training-outline-button" data-training-action="edit-plan" data-id="${escapeHtml(plan.id)}">Edytuj</button><button type="button" class="training-icon-action" data-training-action="duplicate-plan" data-id="${escapeHtml(plan.id)}" aria-label="Kopiuj plan">▢</button><button type="button" class="training-icon-action danger" data-training-action="delete-plan" data-id="${escapeHtml(plan.id)}" aria-label="Usuń plan">×</button></div>`;
        return `<details class="training-plan-card${isCoach ? " coach-plan-card" : ""}"><summary><span class="training-plan-icon"><svg><use href="#icon-strength"></use></svg></span><span class="training-plan-card-copy"><strong>${escapeHtml(plan.name)}</strong><small>${escapeHtml(meta)}</small></span>${dateButton}<span class="training-chevron">⌄</span></summary><div class="training-plan-details"><ol>${exercises.map((name) => `<li>${escapeHtml(name)}</li>`).join("") || "<li>Plan bez zapisanych ćwiczeń</li>"}</ol>${scheduleButton}${actions}</div></details>`;
    }
    function renderBuilder() {
        const selectedRows = (data.builderExerciseIds || []).map((id, index) => {
            const exercise = exerciseById(id);
            const values = data.builderExerciseDetails[id] || { sets: 3, reps: 10, restSeconds: 90, targetWeightKg: "", intensity: "", note: "" };
            return `<article class="training-builder-row"><header><span class="training-builder-number">${index + 1}</span><strong>${escapeHtml(exercise.name)}</strong><div><button type="button" data-training-action="move-builder" data-id="${escapeHtml(id)}" data-direction="up" ${index === 0 ? "disabled" : ""} aria-label="Przesuń wyżej">↑</button><button type="button" data-training-action="move-builder" data-id="${escapeHtml(id)}" data-direction="down" ${index === data.builderExerciseIds.length - 1 ? "disabled" : ""} aria-label="Przesuń niżej">↓</button><button type="button" data-training-action="remove-builder" data-id="${escapeHtml(id)}" aria-label="Usuń ćwiczenie">×</button></div></header><div class="training-builder-fields"><label>Serie<input type="number" min="1" max="20" name="sets_${index}" value="${escapeHtml(values.sets)}" required></label><label>Powtórzenia<input type="number" min="1" max="100" name="reps_${index}" value="${escapeHtml(values.reps)}" required></label><label>Przerwa (s)<input type="number" min="0" max="600" name="rest_${index}" value="${escapeHtml(values.restSeconds)}" required></label><label>Ciężar (kg)<input type="number" min="0" max="500" step="0.5" name="weight_${index}" value="${escapeHtml(values.targetWeightKg)}" placeholder="—"></label><label>RPE / RIR<input type="text" name="intensity_${index}" value="${escapeHtml(values.intensity)}" placeholder="np. RPE 8"></label><label>Notatka<input type="text" name="note_${index}" value="${escapeHtml(values.note)}" maxlength="120" placeholder="opcjonalnie"></label></div></article>`;
        }).join("");
        const editing = Boolean(data.builderPlanId);
        const source = data.builderSource || "atlas";
        const favoriteExercises = data.favoriteExercises.map(exerciseById);
        const sourceContent = source === "favorites"
            ? (favoriteExercises.length ? renderExerciseCards(favoriteExercises, "builder") : `<div class="training-empty-card">Nie masz jeszcze ulubionych ćwiczeń. Dodaj je gwiazdką w Atlasie.</div>`)
            : source === "manual"
                ? `<div class="training-builder-atlas-picker"><label>Własne ćwiczenie<input type="text" maxlength="80" autocomplete="off" data-training-manual-name value="${escapeHtml(data.builderManualExerciseName || "")}" placeholder="np. Rozciąganie bioder"></label><button type="button" class="training-outline-button" data-training-action="add-manual-exercise">＋ Dodaj własne ćwiczenie</button></div>`
                : `<div class="training-builder-atlas-picker"><p>Wybierz ćwiczenia z kategorii Atlasu. Wrócisz tutaj z zachowanym planem.</p><button type="button" class="training-outline-button" data-training-action="choose-builder-exercises">＋ Otwórz Atlas ćwiczeń</button></div>`;
        return `<form class="training-builder training-builder-screen" data-training-create-form>
            <header class="training-builder-page-heading"><div><p class="eyebrow">${editing ? "EDYCJA PLANU" : "NOWY PLAN TRENINGOWY"}</p><h3>${editing ? "Edytuj plan" : "Utwórz własny plan"}</h3><small>Dodaj ćwiczenia i ustaw parametry każdej serii.</small></div></header>
            <label>Nazwa planu<input name="name" maxlength="60" required placeholder="np. Trening FBW A" value="${escapeHtml(data.builderName || "")}"></label>
            <div class="training-builder-source-tabs" role="tablist" aria-label="Źródło ćwiczeń">
                <button type="button" role="tab" aria-selected="${source === "atlas"}" class="${source === "atlas" ? "active" : ""}" data-training-action="builder-source" data-value="atlas">Z Atlasu</button>
                <button type="button" role="tab" aria-selected="${source === "favorites"}" class="${source === "favorites" ? "active" : ""}" data-training-action="builder-source" data-value="favorites">Ulubione</button>
                <button type="button" role="tab" aria-selected="${source === "manual"}" class="${source === "manual" ? "active" : ""}" data-training-action="builder-source" data-value="manual">Własne</button>
            </div>
            ${sourceContent}
            <h4 class="training-subheading">Dodane ćwiczenia · ${data.builderExerciseIds.length}</h4>
            <div class="training-builder-selected">${selectedRows || `<p class="training-hint">Wybierz ćwiczenia z Atlasu, ulubionych lub dodaj własne.</p>`}</div>
            <div class="training-builder-form-actions"><button class="training-primary-button" type="submit">${editing ? "Zapisz zmiany" : "Zapisz plan"}</button><button type="button" class="training-outline-button" data-training-action="cancel-builder">Anuluj</button></div>
        </form>`;
    }
    function renderReadyPlans() {
        const visibleCoachPlans = [];
        return `<div class="training-ready-heading"><header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">ZAPISANE I GOTOWE DO UŻYCIA</p><h3>Gotowe plany</h3><p>Wybierz własny plan lub sprawdź treningi od trenera.</p></div></header>${data.readyMode === "yours" && !data.builderPlanId ? `<button type="button" class="training-primary-button" data-training-action="open-builder">＋ Utwórz</button>` : ""}</div>
            <div class="training-plan-source-tabs" role="tablist" aria-label="Źródło planów"><button type="button" class="${data.readyMode === "yours" ? "active" : ""}" data-training-action="ready-mode" data-value="yours">Twoje</button><button type="button" class="${data.readyMode === "coach" ? "active" : ""}" data-training-action="ready-mode" data-value="coach">Od trenera</button></div>
            ${data.readyMode === "yours" ? `<div class="training-plan-list">${data.plans.length ? data.plans.map((plan) => renderPlanCard(plan)).join("") : `<div class="training-empty-card">Nie masz jeszcze zapisanych planów. Wybierz „Utwórz”, aby dodać pierwszy.</div>`}</div>` : `<div class="training-category-tabs" role="group" aria-label="Filtr planów od trenera">${categoryNames.map((category) => `<button type="button" class="${data.trainerCategory === category ? "active" : ""}" data-training-category="${category}">${category}</button>`).join("")}</div><p class="training-result-count">Plany od trenera · ${escapeHtml(data.trainerCategory)}</p><div class="training-plan-list">${visibleCoachPlans.length ? visibleCoachPlans.map((plan) => renderPlanCard(plan, true)).join("") : `<div class="training-empty-card">Biblioteka gotowych planów od trenera zostanie udostępniona w aplikacji w późniejszym terminie. Wysłane Ci treningi znajdziesz w Kalendarzu i „Mój trening LIVE”.</div>`}</div>`}`;
    }
    function renderLive() {
        if (remoteLive && remoteLive.status !== "finished") {
            const setGroups = new Map();
            (remoteLive.sets || []).forEach((set) => {
                if (!setGroups.has(set.exercise_index)) setGroups.set(set.exercise_index, []);
                setGroups.get(set.exercise_index).push(set);
            });
            const rows = [...setGroups.entries()].map(([index, sets]) => `<section class="training-live-exercise"><h4>${escapeHtml(sets[0].exercise_name || "Ćwiczenie")}</h4><div class="training-live-sets">${sets.map((set) => `<div><span>Seria ${set.set_number} · plan ${set.planned_reps} powt. · ${set.planned_weight_kg == null ? "— kg" : `${escapeHtml(set.planned_weight_kg)} kg`}</span><label class="training-live-actual-reps">Wykonano <input type="number" min="0" max="100" value="${escapeHtml(set.actual_reps ?? set.planned_reps)}" data-remote-set-reps ${set.completed_at ? "disabled" : ""}></label><button type="button" class="${set.completed_at ? "done" : ""}" data-training-action="complete-remote-set" data-set-id="${escapeHtml(set.id)}" data-reps="${escapeHtml(set.planned_reps)}" ${set.completed_at ? "disabled" : ""}>${set.completed_at ? "Wykonana ✓" : "Zakończ serię"}</button></div>`).join("")}</div></section>`).join("");
            return `<header class="training-section-heading"><span class="training-heading-icon live"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">TRENING LIVE</p><h3>${escapeHtml(remoteLive.plan_name || "Trening")}</h3><p>Sesja przypisana przez trenera</p></div><span class="training-live-badge">LIVE</span></header><div class="training-live-session-card">${rows}<button type="button" class="training-primary-button wide" data-training-action="finish-remote">Zakończ trening LIVE</button></div>`;
        }
        if (data.activeSession) {
            const session = data.activeSession;
            const rows = (session.exercises || []).map((exercise, index) => `<section class="training-live-exercise"><h4>${escapeHtml(exercise.name)}</h4><div class="training-live-sets">${sessionSetRows(exercise).map((set, setIndex) => `<div class="training-local-set-row ${set.completedAt ? "completed" : ""}"><span>Seria ${set.setNumber || setIndex + 1} · plan ${set.plannedReps} powt. · ${set.plannedWeightKg == null ? "—" : `${escapeHtml(set.plannedWeightKg)} kg`}</span><label>Wykonano <input type="number" min="0" max="100" value="${escapeHtml(set.actualReps ?? set.plannedReps)}" data-local-set-input="reps" data-exercise="${index}" data-set="${setIndex}" ${set.completedAt ? "disabled" : ""}></label><label>kg <input type="number" min="0" max="500" step="0.5" value="${escapeHtml(set.actualWeightKg ?? set.plannedWeightKg ?? "")}" data-local-set-input="weight" data-exercise="${index}" data-set="${setIndex}" ${set.completedAt ? "disabled" : ""}></label><button type="button" class="${set.completedAt ? "done" : ""}" data-training-action="complete-local-set" data-exercise="${index}" data-set="${setIndex}" ${set.completedAt ? "disabled" : ""}>${set.completedAt ? "Wykonana ✓" : "Zakończ serię"}</button></div>`).join("")}</div><p class="training-live-rest">Przerwa po ćwiczeniu: ${Number(exercise.restSeconds) || 90} s${exercise.intensity ? ` · ${escapeHtml(exercise.intensity)}` : ""}</p></section>`).join("");
            const elapsedMinutes = Math.max(0, Math.floor((Date.now() - Number(session.startedAt || Date.now())) / 60000));
            return `<header class="training-section-heading"><span class="training-heading-icon live"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">TRENING LIVE</p><h3>${escapeHtml(session.planName)}</h3><p>${escapeHtml(formatDate(sessionDateIso(session)))} · ${elapsedMinutes} min</p></div><span class="training-live-badge">LIVE</span></header><div class="training-live-session-card">${rows}<button type="button" class="training-primary-button wide" data-training-action="finish-local">Zakończ trening</button></div>`;
        }
        const completedSession = [
            ...(Array.isArray(data.sessions) ? data.sessions : []).filter((session) => sessionTimestamp(session, "finishedAt", "finished_at")),
            ...visibleRemoteHistory().filter((session) => sessionTimestamp(session, "finishedAt", "finished_at"))
        ].find((session) => sessionDateIso(session) === data.selectedDate);
        const isCompleted = (data.completedDates || []).includes(data.selectedDate) || Boolean(completedSession);
        if (isCompleted) {
            const completedName = completedSession ? sessionPlanLabel(completedSession) : trainingText("Trening ukończony", "Workout completed", "Training abgeschlossen");
            return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">${trainingText("TRENING WYKONANY", "WORKOUT COMPLETED", "TRAINING ABGESCHLOSSEN")}</p><h3>${escapeHtml(completedName)}</h3><p>${escapeHtml(formatDate(data.selectedDate))}</p></div></header><div class="training-empty-card training-live-completed"><span class="training-completed-badge">✓ ${trainingText("Wykonany", "Completed", "Abgeschlossen")}</span><p>${trainingText("Ten trening jest już zapisany jako wykonany.", "This workout is already saved as completed.", "Dieses Training ist bereits als abgeschlossen gespeichert.")}</p><button type="button" class="training-outline-button" data-training-sub="history">${trainingText("Dziennik treningowy", "Training journal", "Trainingstagebuch")}</button></div>`;
        }
        const coachDay = trainerWorkoutForDate(data.selectedDate);
        const plan = ownPlanForDate(data.selectedDate);
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">GOTOWOŚĆ DO TRENINGU</p><h3>Mój trening LIVE</h3><p>Rozpocznij trening przypisany na ${escapeHtml(formatDate(data.selectedDate))}.</p></div></header><div class="training-live-start-grid">${coachDay ? `<article><span class="eyebrow">OD TRENERA</span><h4>${escapeHtml(coachDay.plan?.name || "Plan treningowy")}</h4><p>${(coachDay.plan?.exercises || []).length} ćwiczeń</p><button type="button" class="training-primary-button" data-training-action="start-coach" data-date="${data.selectedDate}" data-day="${escapeHtml(coachDay.day_of_week)}">▶ Rozpocznij LIVE</button></article>` : ""}${plan ? `<article><span class="eyebrow">TWÓJ PLAN</span><h4>${escapeHtml(plan.name)}</h4><p>${planExerciseNames(plan).length} ćwiczeń</p><button type="button" class="training-primary-button" data-training-action="start-local" data-plan-id="${escapeHtml(plan.id)}">▶ Rozpocznij</button></article>` : ""}${!coachDay && !plan ? `<div class="training-empty-card">Wybierz dzień w kalendarzu i przypisz do niego plan, aby rozpocząć trening.</div>` : ""}</div>`;
    }
    function renderHistoryEditDialog(session) {
        const exercises = sessionExercises(session);
        const exerciseMarkup = exercises.map((exercise, exerciseIndex) => {
            const name = exercise.name || exercise.exercise_name || exercise.exerciseId || exercise.exercise_id || trainingText("Ćwiczenie", "Exercise", "Übung");
            const sets = sessionSetRows(exercise).map((set, setIndex) => {
                const reps = set.actualReps ?? set.actual_reps ?? set.plannedReps ?? set.planned_reps ?? set.reps ?? "";
                const weight = set.actualWeightKg ?? set.actual_weight_kg ?? set.plannedWeightKg ?? set.planned_weight_kg ?? set.weightKg ?? "";
                return `<div class="training-edit-set"><strong>${trainingText("Seria", "Set", "Satz")} ${escapeHtml(set.setNumber ?? set.set_number ?? setIndex + 1)}</strong><label>${trainingText("Powtórzenia", "Reps", "Wiederholungen")}<input type="number" min="0" max="100" name="reps_${exerciseIndex}_${setIndex}" value="${escapeHtml(reps)}"></label><label>${trainingText("Ciężar (kg)", "Weight (kg)", "Gewicht (kg)")}<input type="text" inputmode="decimal" name="weight_${exerciseIndex}_${setIndex}" value="${escapeHtml(weight)}"></label></div>`;
            }).join("");
            return `<section class="training-edit-exercise"><h4>${escapeHtml(name)}</h4>${sets}</section>`;
        }).join("");
        return `<div class="training-edit-overlay"><form class="training-edit-dialog" data-training-session-edit data-session-id="${escapeHtml(sessionId(session))}" role="dialog" aria-modal="true" aria-labelledby="training-edit-title"><header><div><p class="eyebrow">${trainingText("DZIENNIK TRENINGOWY", "TRAINING JOURNAL", "TRAININGSTAGEBUCH")}</p><h3 id="training-edit-title">${trainingText("Edytuj zapis", "Edit workout log", "Trainingseintrag bearbeiten")}</h3></div><button type="button" class="training-icon-action" data-training-action="cancel-history-edit" aria-label="${trainingText("Zamknij", "Close", "Schließen")}">×</button></header><label class="training-edit-label">${trainingText("Nazwa treningu", "Workout name", "Trainingsname")}<input type="text" name="planName" maxlength="100" value="${escapeHtml(sessionPlanLabel(session))}" required></label><label class="training-edit-label">${trainingText("Notatka", "Notes", "Notizen")}<textarea name="notes" rows="3">${escapeHtml(session?.notes || session?.session_data?.notes || "")}</textarea></label><div class="training-edit-exercises">${exerciseMarkup}</div><footer><button type="button" class="training-secondary-button" data-training-action="cancel-history-edit">${trainingText("Anuluj", "Cancel", "Abbrechen")}</button><button type="submit" class="training-primary-button">${trainingText("Zapisz wpis", "Save entry", "Eintrag speichern")}</button></footer></form></div>`;
    }
    function renderHistory() {
        const combinedById = new Map();
        let anonymousIndex = 0;
        for (const session of visibleRemoteHistory()) {
            const key = sessionId(session) || `remote-${anonymousIndex++}`;
            combinedById.set(key, { ...session, sourceLabel: "Trening z konta" });
        }
        for (const session of data.sessions.filter((item) => item.finishedAt || item.finished_at)) {
            const key = sessionId(session) || `local-${anonymousIndex++}`;
            combinedById.set(key, { ...session, sourceLabel: "Twój trening" });
        }
        const combined = [...combinedById.values()].sort((a, b) => sessionTimestamp(b, "finishedAt", "finished_at") - sessionTimestamp(a, "finishedAt", "finished_at"));
        const editingSession = editingSessionId ? combined.find((session) => sessionId(session) === editingSessionId && sessionSource(session) !== "COACH_LIVE") : null;
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-event"></use></svg></span><div><p class="eyebrow">HISTORIA SESJI I SERII</p><h3>Dziennik treningowy</h3><p>Ukończone treningi i zapisane wyniki.</p></div></header><div class="training-history-list">${combined.length ? combined.map((session) => {
            const exercises = sessionExercises(session);
            const sets = exercises.flatMap((exercise) => sessionSetRows(exercise));
            const completedSets = sets.filter((set) => set.completedAt || set.completed_at);
            const setCount = completedSets.length;
            const volumeKg = completedSets.reduce((total, set) => {
                const weight = Number(set.actualWeightKg ?? set.actual_weight_kg);
                const reps = Number(set.actualReps ?? set.actual_reps);
                return total + (Number.isFinite(weight) && Number.isFinite(reps) ? weight * reps : 0);
            }, 0);
            const startedAt = sessionTimestamp(session, "startedAt", "started_at");
            const finishedAt = sessionTimestamp(session, "finishedAt", "finished_at");
            const elapsedMs = finishedAt - startedAt;
            const duration = elapsedMs <= 0
                ? trainingText("czas niedostępny", "duration unavailable", "Dauer nicht verfügbar")
                : elapsedMs < 60_000
                    ? trainingText("poniżej 1 min", "under 1 min", "unter 1 Min.")
                    : trainingText(`${Math.floor(elapsedMs / 60_000)} min`, `${Math.floor(elapsedMs / 60_000)} min`, `${Math.floor(elapsedMs / 60_000)} Min.`);
            const date = formatDate(sessionDateIso(session));
            const completedDetails = exercises.map((exercise, exerciseIndex) => {
                const doneSets = sessionSetRows(exercise).filter((set) => set.completedAt || set.completed_at);
                const name = exercise.name || exercise.exercise_name || exercise.exerciseId || exercise.exercise_id || "Ćwiczenie";
                const rows = doneSets.length
                    ? `<ul>${doneSets.map((set, index) => `<li>Seria ${set.setNumber || set.set_number || index + 1}: ${escapeHtml(set.actualReps ?? set.actual_reps ?? set.plannedReps ?? set.planned_reps ?? set.reps ?? "—")} powt. · ${escapeHtml(set.actualWeightKg ?? set.actual_weight_kg ?? set.plannedWeightKg ?? set.planned_weight_kg ?? set.weightKg ?? "—")} kg${set.rpe ? ` · RPE ${escapeHtml(set.rpe)}` : ""} · przerwa ${escapeHtml(exercise.restSeconds ?? exercise.rest_seconds ?? 90)} s</li>`).join("")}</ul>`
                    : `<p>${trainingText("Brak zapisanych serii.", "No recorded sets.", "Keine gespeicherten Sätze.")}</p>`;
                return `<section><strong>${escapeHtml(exerciseIndex + 1)}. ${escapeHtml(name)}</strong>${rows}</section>`;
            }).join("");
            const planName = sessionPlanLabel(session);
            const notes = session?.notes || session?.session_data?.notes || "";
            const editButton = sessionSource(session) === "COACH_LIVE" ? "" : `<button type="button" class="training-primary-button" data-training-action="edit-history" data-session-id="${escapeHtml(sessionId(session))}">✎ ${trainingText("Edytuj zapis", "Edit workout log", "Eintrag bearbeiten")}</button>`;
            return `<details class="training-history-card training-journal-entry"><summary><span class="training-history-calendar-icon"><svg><use href="#icon-event"></use></svg></span><div class="training-history-copy"><span class="training-history-top"><strong>${escapeHtml(date)}</strong><em>✓ Trening ukończony</em></span><small>${escapeHtml(planName)} · ${exercises.length} ćw. · ${setCount} serii · ${escapeHtml(duration)} · ${Math.trunc(volumeKg)} kg</small></div><b aria-hidden="true">⌄</b></summary><div class="training-history-details">${completedDetails}${notes ? `<p>${escapeHtml(notes)}</p>` : ""}${editButton}</div></details>`;
        }).join("") : `<div class="training-empty-card">Po zakończeniu treningu jego podsumowanie pojawi się tutaj.</div>`}</div>${editingSession ? renderHistoryEditDialog(editingSession) : ""}`;
    }
    function renderFavoritePlanCard(plan) {
        const assigned = assignedPlanForDate(data.selectedDate)?.id === plan.id;
        const exercises = planExerciseRows(plan);
        const exerciseMarkup = exercises.map((row) => {
            const name = row.name || row.exerciseName || row.exercise_name || exerciseById(row.exerciseId || row.exercise_id).name;
            return `<li>${escapeHtml(name)} · ${Number(row.sets) || 3} × ${Number(row.reps) || 10}${row.targetWeightKg ? ` · ${escapeHtml(row.targetWeightKg)} kg` : ""}</li>`;
        }).join("");
        return `<details class="training-plan-card training-favorite-plan-card"><summary><button type="button" class="training-favorite-calendar${assigned ? " assigned" : ""}" data-training-action="schedule-favorite-plan" data-plan-id="${escapeHtml(plan.id)}" aria-label="${assigned ? "Otwórz plan w kalendarzu" : "Dodaj trening do kalendarza"}" title="${assigned ? "Plan przypisany na wybrany dzień" : "Dodaj na wybrany dzień"}"><svg><use href="#icon-event"></use></svg><b>${assigned ? "✓" : "+"}</b></button><span class="training-plan-card-copy"><strong>${escapeHtml(plan.name)}</strong><small>${exercises.length} ćwiczeń · ${exercises.reduce((sum, row) => sum + (Number(row.sets) || 3), 0)} serii${assigned ? " · Dodano do dnia" : ""}</small></span><button type="button" class="training-icon-action active" data-training-action="favorite-plan" data-id="${escapeHtml(plan.id)}" aria-label="Usuń z ulubionych">★</button><span class="training-chevron">⌄</span></summary><div class="training-plan-details"><ol>${exerciseMarkup || "<li>Plan bez zapisanych ćwiczeń</li>"}</ol><button type="button" class="training-primary-button" data-training-action="start-plan" data-plan-id="${escapeHtml(plan.id)}">▶ Rozpocznij</button></div></details>`;
    }
    function renderFavoriteCoachWorkoutCard(favorite) {
        const rows = favorite.exercises || [];
        const list = rows.map((row) => `<li>${escapeHtml(row.exerciseName || row.exercise_name || exerciseById(row.exerciseId || row.exercise_id).name || "Ćwiczenie")} · ${Number(row.sets) || 3} × ${Number(row.reps) || 10}${row.targetWeightKg ?? row.target_weight_kg ? ` · ${escapeHtml(row.targetWeightKg ?? row.target_weight_kg)} kg` : ""}</li>`).join("");
        return `<details class="training-plan-card training-favorite-coach-card"><summary><span class="training-plan-icon"><svg><use href="#icon-event"></use></svg></span><span class="training-plan-card-copy"><strong>${escapeHtml(favorite.name || "Trening od trenera")}</strong><small>Od trenera · ${rows.length} ćwiczeń · ${rows.reduce((sum, row) => sum + (Number(row.sets) || 3), 0)} serii</small></span><button type="button" class="training-icon-action" data-training-action="remove-coach-favorite" data-id="${escapeHtml(favorite.id)}" aria-label="Usuń trening z ulubionych">×</button><span class="training-chevron">⌄</span></summary><div class="training-plan-details"><ol>${list || "<li>Brak zapisanych ćwiczeń</li>"}</ol></div></details>`;
    }
    function renderFavorites() {
        const exercises = data.favoriteExercises.map(exerciseById);
        const plans = data.plans.filter((plan) => data.favoritePlans.includes(plan.id));
        const coachFavorites = [...(data.favoriteCoachWorkouts || [])].sort((a, b) => Number(b.savedAt || 0) - Number(a.savedAt || 0));
        const workoutsSelected = data.favoriteTab === "workouts";
        const tabBar = `<div class="training-favorite-tabs" role="tablist" aria-label="Ulubione"><button type="button" role="tab" aria-selected="${!workoutsSelected}" class="${!workoutsSelected ? "active" : ""}" data-training-action="favorite-tab" data-value="exercises"><svg><use href="#icon-strength"></use></svg>Ćwiczenia</button><button type="button" role="tab" aria-selected="${workoutsSelected}" class="${workoutsSelected ? "active" : ""}" data-training-action="favorite-tab" data-value="workouts"><svg><use href="#icon-event"></use></svg>Treningi</button></div>`;
        const content = workoutsSelected
            ? `<label class="training-favorite-date"><span>Data treningu</span><input type="date" data-training-favorite-date value="${escapeHtml(data.selectedDate)}"></label><div class="training-plan-list">${plans.length || coachFavorites.length ? `${plans.map(renderFavoritePlanCard).join("")}${coachFavorites.length ? `<h4 class="training-subheading">Treningi od trenera</h4>${coachFavorites.map(renderFavoriteCoachWorkoutCard).join("")}` : ""}` : `<div class="training-empty-card">Nie masz jeszcze ulubionych treningów. Zapisz gwiazdką własny plan lub trening od trenera.</div>`}</div>`
            : `${exercises.length ? renderExerciseCards(exercises) : `<div class="training-empty-card">Nie masz jeszcze ulubionych ćwiczeń. Dodaj je gwiazdką w Atlasie.</div>`}`;
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-coach"></use></svg></span><div><p class="eyebrow">ZAPISANE ELEMENTY</p><h3>Ulubione</h3><p>Zapisane ćwiczenia i treningi znajdziesz tutaj.</p></div></header>${tabBar}${content}`;
    }
    async function startCoachWorkout(button) {
        const assignment = remoteWeek?.assignment;
        if (!assignment?.assignment_id) return setStatus("Nie znaleziono aktywnego planu od trenera.", "error");
        const day = Number(button.dataset.day || trainerWorkoutForDate(button.dataset.date)?.day_of_week || 1);
        const date = button.dataset.date || "";
        setStatus("Uruchamiam trening LIVE…");
        try {
            const result = date
                ? await callRpc("start_my_training_live_session_by_date", { p_assignment_id: assignment.assignment_id, p_scheduled_date: date })
                : await callRpc("start_my_training_live_session", { p_assignment_id: assignment.assignment_id, p_day_of_week: day });
            remoteLive = result?.session || (result?.session_id ? result : null);
            if (!remoteLive) throw new Error(result?.error || "Nie udało się uruchomić treningu.");
            data.main = "plans"; data.sub = "live"; saveState(); setStatus(""); render();
        } catch (error) { setStatus(error?.message || "Nie udało się uruchomić treningu LIVE.", "error"); }
    }
    function startLocalWorkout(planId, scheduledDate = data.selectedDate) {
        const plan = planById(planId);
        if (!plan) return;
        const sessionDate = scheduledDate || data.selectedDate;
        data.selectedDate = sessionDate;
        data.month = monthKey(localDate(sessionDate));
        data.activeSession = {
            id: crypto.randomUUID?.() || `${Date.now()}`,
            planId: plan.id, planName: plan.name, scheduledDate: sessionDate,
            startedAt: Date.now(), exercises: planExerciseRows(plan).map((row) => ({
                name: exerciseById(row.exerciseId).name, exerciseId: row.exerciseId,
                restSeconds: Number(row.restSeconds) || 90, intensity: row.intensity || "", note: row.note || "",
                sets: Array.from({ length: Math.max(1, Number(row.sets) || 1) }, (_, index) => ({
                    setNumber: index + 1, plannedReps: Number(row.reps) || 10, plannedWeightKg: row.targetWeightKg ?? null,
                    actualReps: null, actualWeightKg: null, rpe: "", completedAt: null
                }))
            }))
        };
        saveState(); data.main = "plans"; data.sub = "live"; render();
    }
    async function finishRemoteWorkout() {
        if (!remoteLive?.session_id) return;
        const completedDate = remoteLive.scheduled_date || data.selectedDate;
        setStatus("Zapisuję zakończenie treningu…");
        try {
            const result = await callRpc("finish_my_training_live_session", { p_session_id: remoteLive.session_id });
            if (result?.ok === false) throw new Error(result.error || "Nie udało się zakończyć treningu.");
            if (completedDate) data.completedDates = [...new Set([...(data.completedDates || []), completedDate])];
            saveState();
            remoteLive = null;
            await loadRemoteHistory();
            setStatus("Trening oznaczony jako wykonany.", "success");
            render();
        } catch (error) { setStatus(error?.message || "Nie udało się zakończyć treningu.", "error"); }
    }
    async function finishLocalWorkout() {
        if (!data.activeSession) return;
        const finished = { ...data.activeSession, finishedAt: Date.now() };
        data.sessions.unshift(finished);
        if (finished.scheduledDate) data.completedDates = [...new Set([...(data.completedDates || []), finished.scheduledDate])];
        data.activeSession = null;
        saveState(); setStatus("Trening zapisany. Synchronizuję historię…"); render(); notifyProgressDataChanged();
        try {
            await syncLocalTrainingHistory();
            void loadRemoteHistory();
            setStatus("Trening zapisany jako wykonany.", "success");
        } catch (error) {
            setStatus(error?.message || "Trening zapisano na tym urządzeniu, ale synchronizacja historii nie powiodła się.", "error");
        }
        render();
    }
    function handleAction(button) {
        const action = button.dataset.trainingAction;
        if (action === "cancel-history-edit") {
            editingSessionId = null; render();
        } else if (action === "edit-history") {
            const session = [...data.sessions, ...visibleRemoteHistory()].find((item) => sessionId(item) === button.dataset.sessionId);
            if (!session || sessionSource(session) === "COACH_LIVE") return;
            editingSessionId = sessionId(session); render();
            requestAnimationFrame(() => root.querySelector("[data-training-session-edit] input[name='planName']")?.focus());
        } else if (action === "month-prev" || action === "month-next") {
            const [year, month] = data.month.split("-").map(Number);
            const date = new Date(year, month - 1 + (action === "month-prev" ? -1 : 1), 1);
            const selectedDay = Number(String(data.selectedDate).split("-")[2]) || 1;
            const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
            data.month = monthKey(date); data.selectedDate = isoDate(new Date(date.getFullYear(), date.getMonth(), Math.min(selectedDay, lastDay)));
            saveState(); setStatus(""); render();
        } else if (action === "assign-plan") {
            const planId = document.getElementById("training-plan-choice")?.value;
            if (!planId) return setStatus("Wybierz zapisany plan.", "error");
            if (root.querySelector("[data-training-weekly]")?.checked) {
                data.weeklyPlanIdsByDay[String(localDate(data.selectedDate).getDay() || 7)] = planId;
                delete data.schedule[data.selectedDate];
            } else data.schedule[data.selectedDate] = planId;
            saveState(); setStatus("Plan dodany do kalendarza.", "success"); render();
        } else if (action === "remove-schedule") {
            if (Object.prototype.hasOwnProperty.call(data.schedule, data.selectedDate)) delete data.schedule[data.selectedDate];
            else delete data.weeklyPlanIdsByDay[String(localDate(data.selectedDate).getDay() || 7)];
            saveState(); render();
        } else if (action === "ready-mode") {
            data.readyMode = button.dataset.value; saveState(); render();
        } else if (action === "open-builder") {
            data.builderOrigin = { main: data.main, sub: data.sub, readyMode: data.readyMode, trainerCategory: data.trainerCategory };
            data.builderReturnToCalendar = data.main === "plans" && data.sub === "calendar";
            data.builderChoosingExercises = false;
            data.builderPlanId = null; data.builderName = ""; data.builderExerciseIds = []; data.builderExerciseDetails = {};
            data.builderSource = "atlas"; data.builderManualExerciseName = "";
            data.main = "plans"; data.sub = "ready"; data.readyMode = "yours"; data.builderOpen = true;
            saveState(); setStatus(""); render();
            requestAnimationFrame(() => root.querySelector(".training-builder")?.scrollIntoView({ behavior: "smooth", block: "start" }));
        } else if (action === "choose-builder-exercises") {
            data.builderChoosingExercises = true;
            data.main = "atlas"; atlasExerciseId = null; atlasGroup = "ALL"; atlasQuery = ""; atlasEquipment = "ALL"; atlasDifficulty = "ALL"; atlasFiltersOpen = false;
            saveState(); setStatus(""); render();
        } else if (action === "finish-atlas-selection") {
            data.builderChoosingExercises = false; data.main = "plans"; data.sub = "ready"; data.readyMode = "yours"; data.builderOpen = true;
            atlasExerciseId = null; atlasGroup = "ALL"; atlasQuery = ""; atlasEquipment = "ALL"; atlasDifficulty = "ALL"; atlasFiltersOpen = false;
            saveState(); render();
            requestAnimationFrame(() => root.querySelector(".training-builder")?.scrollIntoView({ behavior: "smooth", block: "start" }));
        } else if (action === "builder-source") {
            data.builderSource = button.dataset.value || "atlas";
            saveState(); render();
        } else if (action === "add-manual-exercise") {
            const name = String(data.builderManualExerciseName || "").trim();
            if (!name) return setStatus("Wpisz nazwę własnego ćwiczenia.", "error");
            const id = `custom-${crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`}`;
            data.builderExerciseIds = [...(data.builderExerciseIds || []), id];
            data.builderExerciseDetails[id] = { sets: 3, reps: 10, restSeconds: 90, targetWeightKg: "", intensity: "", note: "", customName: name };
            data.builderManualExerciseName = "";
            setStatus(""); saveState(); render();
        } else if (action === "cancel-builder") {
            returnFromBuilder(true);
        } else if (action === "favorite-exercise") {
            data.favoriteExercises = toggleArrayEntry(data.favoriteExercises, button.dataset.id); saveState(); render();
        } else if (action === "favorite-plan") {
            data.favoritePlans = toggleArrayEntry(data.favoritePlans, button.dataset.id); saveState(); render();
        } else if (action === "remove-coach-favorite") {
            data.favoriteCoachWorkouts = (data.favoriteCoachWorkouts || []).filter((favorite) => favorite.id !== button.dataset.id); saveState(); render();
        } else if (action === "add-exercise-from-detail") {
            const exercise = exerciseById(button.dataset.id);
            if (!exercise) return setStatus("Nie znaleziono tego ćwiczenia w Atlasie.", "error");
            data.builderOrigin = { main: data.main, sub: data.sub, readyMode: data.readyMode, trainerCategory: data.trainerCategory };
            data.builderReturnToCalendar = false;
            data.builderPlanId = null; data.builderName = "Mój trening";
            data.builderExerciseIds = [exercise.id];
            data.builderExerciseDetails = { [exercise.id]: { sets: 3, reps: 10, restSeconds: 90, targetWeightKg: "", intensity: "", note: "" } };
            data.builderSource = "atlas"; data.builderManualExerciseName = "";
            data.builderChoosingExercises = false; data.builderOpen = true;
            data.main = "plans"; data.sub = "ready"; data.readyMode = "yours";
            atlasExerciseId = null; atlasGroup = "ALL"; atlasQuery = ""; atlasEquipment = "ALL"; atlasDifficulty = "ALL"; atlasFiltersOpen = false;
            saveState(); setStatus(""); render();
            requestAnimationFrame(() => root.querySelector(".training-builder")?.scrollIntoView({ behavior: "smooth", block: "start" }));
        } else if (action === "favorite-tab") {
            data.favoriteTab = button.dataset.value === "workouts" ? "workouts" : "exercises"; saveState(); render();
        } else if (action === "schedule-favorite-plan") {
            const plan = planById(button.dataset.planId);
            if (!plan) return setStatus("Tego planu nie można przypisać jako własnego.", "error");
            if (assignedPlanForDate(data.selectedDate)?.id === plan.id) {
                data.main = "plans"; data.sub = "calendar"; saveState(); render();
            } else {
                data.schedule[data.selectedDate] = plan.id; data.month = monthKey(localDate(data.selectedDate)); data.main = "plans"; data.sub = "calendar"; saveState(); setStatus("Plan dodany do wybranego dnia.", "success"); render();
            }
        } else if (action === "select-exercise") {
            data.builderExerciseIds = toggleArrayEntry(data.builderExerciseIds || [], button.dataset.id);
            data.builderExerciseDetails[button.dataset.id] ||= { sets: 3, reps: 10, restSeconds: 90, targetWeightKg: "", intensity: "", note: "" };
            data.builderOpen = true; saveState(); render();
        } else if (action === "move-builder" || action === "remove-builder") {
            const ids = [...(data.builderExerciseIds || [])];
            const index = ids.indexOf(button.dataset.id);
            if (index >= 0 && action === "remove-builder") ids.splice(index, 1);
            else if (index >= 0) {
                const next = index + (button.dataset.direction === "up" ? -1 : 1);
                if (next >= 0 && next < ids.length) [ids[index], ids[next]] = [ids[next], ids[index]];
            }
            data.builderExerciseIds = ids; saveState(); render();
        } else if (action === "edit-plan") {
            const plan = planById(button.dataset.id);
            if (!plan) return;
            data.builderOrigin = { main: data.main, sub: data.sub, readyMode: data.readyMode, trainerCategory: data.trainerCategory };
            data.builderReturnToCalendar = false;
            data.builderPlanId = plan.id; data.builderName = plan.name; data.builderOpen = true;
            data.builderExerciseIds = planExerciseRows(plan).map((row) => row.exerciseId);
            data.builderExerciseDetails = Object.fromEntries(planExerciseRows(plan).map((row) => [row.exerciseId, { sets: row.sets, reps: row.reps, restSeconds: row.restSeconds, targetWeightKg: row.targetWeightKg ?? "", intensity: row.intensity || "", note: row.note || "", customName: row.name || row.exerciseName || row.exercise_name || "" }]));
            data.builderSource = "atlas"; data.builderManualExerciseName = "";
            data.main = "plans"; data.sub = "ready"; data.readyMode = "yours"; saveState(); render();
        } else if (action === "duplicate-plan") {
            const plan = planById(button.dataset.id);
            if (!plan) return;
            const copy = { ...plan, id: crypto.randomUUID?.() || `${Date.now()}`, name: `${plan.name} (kopia)`, createdAt: Date.now(), updatedAt: Date.now(), exercises: planExerciseRows(plan).map((row) => ({ ...row })), exerciseIds: [...(plan.exerciseIds || [])] };
            data.plans.unshift(copy); saveState(); setStatus("Utworzono kopię planu.", "success"); render();
        } else if (action === "cancel-edit") {
            returnFromBuilder(true);
        } else if (action === "schedule-plan") {
            const planId = button.dataset.planId;
            if (!planById(planId)) return setStatus("Tego planu nie można przypisać jako własnego.", "error");
            data.schedule[data.selectedDate] = planId; data.main = "plans"; data.sub = "calendar"; saveState(); setStatus("Plan dodany do wybranego dnia.", "success"); render();
        } else if (action === "start-plan" || action === "start-local") startLocalWorkout(button.dataset.planId, button.dataset.date || data.selectedDate);
        else if (action === "start-coach") void startCoachWorkout(button);
        else if (action === "complete-remote-set") {
            void (async () => {
                button.disabled = true;
                try {
                    const actualReps = Number(button.closest(".training-live-sets > div")?.querySelector("[data-remote-set-reps]")?.value || button.dataset.reps);
                    const result = await callRpc("complete_training_live_set", { p_set_id: button.dataset.setId, p_actual_reps: actualReps });
                    if (result?.ok === false) throw new Error(result.error || "Nie udało się zapisać serii.");
                    const latest = await callRpc("get_my_training_live_session");
                    remoteLive = latest?.session || (latest?.session_id ? latest : null); render();
                } catch (error) { button.disabled = false; setStatus(error?.message || "Nie udało się zapisać serii.", "error"); }
            })();
        } else if (action === "finish-remote") void finishRemoteWorkout();
        else if (action === "complete-local-set") {
            const exercise = data.activeSession?.exercises?.[Number(button.dataset.exercise)];
            const setIndex = Number(button.dataset.set);
            if (exercise) {
                const sets = sessionSetRows(exercise);
                const set = sets[setIndex];
                const repsInput = root.querySelector(`[data-local-set-input="reps"][data-exercise="${button.dataset.exercise}"][data-set="${button.dataset.set}"]`);
                const weightInput = root.querySelector(`[data-local-set-input="weight"][data-exercise="${button.dataset.exercise}"][data-set="${button.dataset.set}"]`);
                set.actualReps = Number(repsInput?.value || set.plannedReps) || set.plannedReps;
                set.actualWeightKg = weightInput?.value === "" ? null : Number(weightInput?.value ?? set.plannedWeightKg);
                set.completedAt = Date.now(); exercise.sets = sets;
            }
            saveState(); render();
        } else if (action === "finish-local") void finishLocalWorkout();
        else if (action === "delete-plan") {
            const id = button.dataset.id;
            if (!window.confirm("Usunąć ten zapisany plan treningowy?")) return;
            data.plans = data.plans.filter((plan) => plan.id !== id);
            data.favoritePlans = data.favoritePlans.filter((planId) => planId !== id);
            Object.keys(data.schedule).forEach((date) => { if (data.schedule[date] === id) delete data.schedule[date]; });
            Object.keys(data.weeklyPlanIdsByDay).forEach((day) => { if (data.weeklyPlanIdsByDay[day] === id) delete data.weeklyPlanIdsByDay[day]; });
            saveState(); render();
        }
    }

    document.addEventListener("click", (event) => {
        const target = event.target instanceof Element ? event.target : event.target?.parentElement;
        if (!target || !root.contains(target)) return;
        if (target.closest("[data-training-back]")) {
            if (goBackWithinTraining()) return;
            document.getElementById("back-home-button")?.click();
            return;
        }
        const headerAction = target.closest("[data-training-header-action]");
        if (headerAction) {
            if (headerAction.dataset.trainingHeaderAction === "calendar") {
                if (data.main !== "plans" || data.sub !== "calendar") rememberTrainingPage();
                data.main = "plans"; data.sub = "calendar"; saveState(); setStatus(""); render();
            }
            void loadRemoteTraining();
            return;
        }
        const main = target.closest("[data-training-main]");
        if (main) {
            const nextMain = main.dataset.trainingMain;
            if (data.main !== nextMain) {
                rememberTrainingPage();
            }
            if (data.builderChoosingExercises && nextMain !== "atlas") data.builderChoosingExercises = false;
            data.main = nextMain;
            saveState(); setStatus(""); render(); return;
        }
        const sub = target.closest("[data-training-sub]");
        if (sub) {
            const nextSub = sub.dataset.trainingSub;
            if (data.main !== "plans" || data.sub !== nextSub) rememberTrainingPage();
            data.builderChoosingExercises = false; data.main = "plans"; data.sub = nextSub; saveState(); setStatus(""); render(); if (data.sub === "history") void loadRemoteHistory().then(render); return;
        }
        const exerciseOpen = target.closest("[data-training-open-exercise]");
        if (exerciseOpen) {
            atlasExerciseId = exerciseOpen.dataset.trainingOpenExercise;
            const selectedExercise = catalog.find((exercise) => exercise.id === atlasExerciseId);
            if (selectedExercise) { data.main = "atlas"; atlasGroup = selectedExercise.group || "ALL"; saveState(); }
            render(); return;
        }
        if (target.closest("[data-training-exercise-back]")) { atlasExerciseId = null; render(); return; }
        const article = target.closest("[data-training-article]");
        if (article) { openArticleId = article.dataset.trainingArticle; render(); return; }
        if (target.closest("[data-training-article-back]")) { openArticleId = null; render(); return; }
        const group = target.closest("[data-training-group]");
        if (group) { atlasExerciseId = null; atlasGroup = group.dataset.trainingGroup; render(); return; }
        if (target.closest("[data-training-group-back]")) { atlasExerciseId = null; atlasGroup = "ALL"; atlasQuery = ""; render(); return; }
        if (target.closest("[data-training-filter-toggle]")) { atlasFiltersOpen = !atlasFiltersOpen; render(); return; }
        const category = target.closest("[data-training-category]");
        if (category) { data.trainerCategory = category.dataset.trainingCategory; saveState(); render(); return; }
        const date = target.closest("[data-training-date]");
        if (date) { event.preventDefault(); event.stopPropagation(); data.selectedDate = date.dataset.trainingDate; saveState(); setStatus(""); render(); return; }
        const action = target.closest("[data-training-action]");
        if (action) {
            event.stopPropagation();
            if (action.matches("button") && action.closest("summary")) event.preventDefault();
            handleAction(action);
        }
    }, true);
    document.addEventListener("input", (event) => {
        if (!(event.target instanceof Element) || !root.contains(event.target)) return;
        const input = event.target;
        if (input.dataset.trainingSearch === "atlas") { atlasExerciseId = null; atlasQuery = input.value; const selection = input.selectionStart; render(); const next = root.querySelector('[data-training-search="atlas"]'); next?.focus(); next?.setSelectionRange(selection, selection); }
        if (input.matches('[data-training-create-form] input[name="name"]')) { data.builderName = input.value; saveState(); }
        if (input.matches("[data-training-manual-name]")) { data.builderManualExerciseName = input.value; saveState(); }
        const builderField = input.closest("[data-training-create-form]") && input.name.match(/^(sets|reps|rest|weight|intensity|note)_(\d+)$/);
        if (builderField) {
            const [, key, indexText] = builderField;
            const id = data.builderExerciseIds[Number(indexText)];
            if (id) {
                const fieldKey = ({ sets: "sets", reps: "reps", rest: "restSeconds", weight: "targetWeightKg", intensity: "intensity", note: "note" })[key];
                data.builderExerciseDetails[id] = { ...(data.builderExerciseDetails[id] || {}), [fieldKey]: input.value };
                saveState();
            }
        }
    }, true);
    document.addEventListener("change", (event) => {
        if (!(event.target instanceof Element) || !root.contains(event.target)) return;
        if (event.target.matches("[data-training-equipment]")) atlasEquipment = event.target.value;
        if (event.target.matches("[data-training-difficulty]")) atlasDifficulty = event.target.value;
        if (event.target.matches("[data-training-favorite-date]")) { data.selectedDate = event.target.value || todayIso(); data.month = monthKey(localDate(data.selectedDate)); saveState(); render(); }
        if (event.target.matches("[data-local-set-input]")) {
            const exercise = data.activeSession?.exercises?.[Number(event.target.dataset.exercise)];
            const setIndex = Number(event.target.dataset.set);
            if (exercise) {
                const rows = sessionSetRows(exercise);
                const value = event.target.value === "" ? null : Number(event.target.value);
                if (event.target.dataset.localSetInput === "reps") rows[setIndex].actualReps = value;
                else rows[setIndex].actualWeightKg = value;
                exercise.sets = rows; saveState();
            }
        }
        if (event.target.matches("[data-training-equipment], [data-training-difficulty]")) render();
    }, true);
    document.addEventListener("submit", async (event) => {
        if (!(event.target instanceof Element) || !root.contains(event.target)) return;
        const editForm = event.target.closest("[data-training-session-edit]");
        if (editForm) {
            event.preventDefault();
            const session = [...data.sessions, ...visibleRemoteHistory()].find((item) => sessionId(item) === editForm.dataset.sessionId);
            if (!session || sessionSource(session) === "COACH_LIVE") return setStatus("Tego treningu nie można edytować.", "error");
            const source = session.session_data && !Array.isArray(session.exercises) ? session.session_data : session;
            const values = new FormData(editForm);
            const planName = String(values.get("planName") || "").trim();
            if (!planName) return setStatus("Wpisz nazwę treningu.", "error");
            const exercises = sessionExercises(source).map((exercise, exerciseIndex) => ({
                ...exercise,
                sets: sessionSetRows(exercise).map((set, setIndex) => {
                    const repsText = String(values.get(`reps_${exerciseIndex}_${setIndex}`) ?? "").trim();
                    const weightText = String(values.get(`weight_${exerciseIndex}_${setIndex}`) ?? "").trim().replace(",", ".");
                    return {
                        ...set,
                        actualReps: repsText === "" ? null : Math.max(0, Number(repsText) || 0),
                        actualWeightKg: weightText === "" ? null : Math.max(0, Number(weightText) || 0)
                    };
                })
            }));
            const updated = { ...source, source: "SELF", planName, notes: String(values.get("notes") || "").trim(), exercises };
            const id = sessionId(updated);
            data.sessions = [updated, ...data.sessions.filter((item) => sessionId(item) !== id)];
            editingSessionId = null;
            saveState(); setStatus("Zapisuję zmiany treningu…"); render(); notifyProgressDataChanged();
            try {
                await syncLocalTrainingHistory();
                void loadRemoteHistory();
                setStatus("Zapis treningu został zaktualizowany.", "success");
            } catch (error) {
                setStatus(error?.message || "Zmiany zapisano na tym urządzeniu, ale synchronizacja nie powiodła się.", "error");
            }
            render();
            return;
        }
        const form = event.target.closest("[data-training-create-form]");
        if (!form) return;
        event.preventDefault();
        const values = new FormData(form);
        const name = values.get("name")?.toString().trim();
        const exerciseIds = data.builderExerciseIds || [];
        if (!name || !exerciseIds.length) return setStatus("Podaj nazwę planu i dodaj przynajmniej jedno ćwiczenie.", "error");
        const exercises = exerciseIds.map((exerciseId, index) => {
            const val = (key, fallback = "") => values.get(`${key}_${index}`)?.toString() ?? fallback;
            return { exerciseId, name: data.builderExerciseDetails[exerciseId]?.customName || "", sets: Math.max(1, Number(val("sets", "3")) || 3), reps: Math.max(1, Number(val("reps", "10")) || 10), restSeconds: Math.max(0, Number(val("rest", "90")) || 0), targetWeightKg: val("weight") === "" ? null : Number(val("weight")), intensity: val("intensity"), note: val("note") };
        });
        const previous = planById(data.builderPlanId);
        const plan = { ...(previous || {}), id: previous?.id || crypto.randomUUID?.() || `${Date.now()}`, name, exercises, exerciseIds: [...exerciseIds], createdAt: previous?.createdAt || Date.now(), updatedAt: Date.now() };
        if (previous) data.plans = data.plans.map((item) => item.id === previous.id ? plan : item);
        else data.plans.unshift(plan);
        const scheduleAfterSave = Boolean(data.builderReturnToCalendar);
        if (scheduleAfterSave) data.schedule[data.selectedDate] = plan.id;
        data.builderPlanId = null; data.builderName = ""; data.builderExerciseIds = []; data.builderExerciseDetails = {}; data.builderOpen = false; data.builderReturnToCalendar = false; data.builderChoosingExercises = false; data.builderOrigin = null; data.builderSource = "atlas"; data.builderManualExerciseName = "";
        data.main = "plans"; data.sub = scheduleAfterSave ? "calendar" : "ready"; data.readyMode = "yours";
        saveState(); setStatus(scheduleAfterSave ? `Plan zapisany i dodany do kalendarza: ${formatDate(data.selectedDate)}.` : previous ? "Zapisano zmiany planu." : "Plan został zapisany.", "success"); render();
    }, true);
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !editingSessionId || !root.contains(document.activeElement)) return;
        editingSessionId = null; render();
    });
    clientsRoot?.addEventListener("click", (event) => {
        const clientChoice = event.target.closest("[data-client-training-select]");
        if (clientChoice) {
            selectedTrainingClientId = clientChoice.dataset.clientTrainingSelect || null;
            void loadClientTrainingPanel();
            return;
        }
        const clientWeek = event.target.closest("[data-client-training-week]");
        if (clientWeek) {
            clientTrainingWeekOffset = Math.max(0, Math.min(49, clientTrainingWeekOffset + (clientWeek.dataset.clientTrainingWeek === "next" ? 7 : -7)));
            clientTrainingSelectedDate = "";
            renderClientTrainingPanel();
            return;
        }
        const clientDate = event.target.closest("[data-client-training-date]");
        if (clientDate) {
            clientTrainingSelectedDate = clientDate.dataset.clientTrainingDate || "";
            renderClientTrainingPanel();
            return;
        }
        const draftDateButton = event.target.closest("[data-client-draft-date]");
        if (draftDateButton && selectedTrainingClientId) {
            const userId = selectedTrainingClientId;
            const date = draftDateButton.dataset.clientDraftDate;
            const existing = (clientTrainingData?.assignments?.[0]?.days || []).find((day) => day.scheduled_date === date || (!day.scheduled_date && Number(day.day_of_week) === (localDate(date).getDay() || 7)));
            saveClientPlanDraft(userId, (draft) => {
                const selectedDates = [...draft.selectedDates];
                if (selectedDates.includes(date)) {
                    const remaining = selectedDates.filter((item) => item !== date);
                    return { ...draft, selectedDates: remaining, activeDate: draft.activeDate === date ? remaining[0] || "" : draft.activeDate };
                }
                if (selectedDates.length >= 14) {
                    setClientTrainingStatus("Możesz wysłać maksymalnie 14 dat naraz.", "error");
                    return draft;
                }
                selectedDates.push(date);
                const next = { ...draft, selectedDates: selectedDates.sort(), activeDate: date };
                if (!Object.prototype.hasOwnProperty.call(next.exercises, date) && existing?.plan?.exercises?.length) {
                    next.exercises = { ...next.exercises, [date]: existing.plan.exercises.map((row) => ({
                        exerciseId: row.exercise_id || row.exerciseId,
                        name: row.exercise_name || row.exerciseName || "",
                        sets: Number(row.sets) || 3,
                        reps: Number(row.reps) || 10,
                        targetWeightKg: row.target_weight_kg ?? row.targetWeightKg ?? null,
                        restSeconds: Number(row.rest_seconds ?? row.restSeconds) || 90,
                        difficulty: row.difficulty || "Początkujący",
                        intensity: row.intensity || null,
                        note: row.note || null
                    })) };
                    next.names = { ...next.names, [date]: existing.plan.name || "" };
                }
                return next;
            });
            setClientTrainingStatus("");
            renderClientTrainingPanel();
            return;
        }
        const draftMonthButton = event.target.closest("[data-client-draft-month]");
        if (draftMonthButton && selectedTrainingClientId) {
            const direction = draftMonthButton.dataset.clientDraftMonth === "next" ? 1 : -1;
            saveClientPlanDraft(selectedTrainingClientId, (draft) => ({ ...draft, month: monthKey(new Date(localDate(`${draft.month}-01`).getFullYear(), localDate(`${draft.month}-01`).getMonth() + direction, 1)) }));
            renderClientTrainingPanel();
            return;
        }
        const draftAction = event.target.closest("[data-client-draft-action]");
        if (draftAction && selectedTrainingClientId) {
            const userId = selectedTrainingClientId;
            const actionName = draftAction.dataset.clientDraftAction;
            const date = draftAction.dataset.date || "";
            if (actionName === "select-date") {
                saveClientPlanDraft(userId, (draft) => ({ ...draft, activeDate: date }));
            } else if (actionName === "remove-date") {
                saveClientPlanDraft(userId, (draft) => {
                    const selectedDates = draft.selectedDates.filter((item) => item !== date);
                    return { ...draft, selectedDates, activeDate: draft.activeDate === date ? selectedDates[0] || "" : draft.activeDate };
                });
            } else if (["remove-exercise", "move-exercise"].includes(actionName)) {
                saveClientPlanDraft(userId, (draft) => {
                    const rows = [...(draft.exercises[date] || [])];
                    const index = Number(draftAction.dataset.index);
                    if (actionName === "remove-exercise") rows.splice(index, 1);
                    else {
                        const nextIndex = index + (draftAction.dataset.direction === "up" ? -1 : 1);
                        if (nextIndex >= 0 && nextIndex < rows.length) [rows[index], rows[nextIndex]] = [rows[nextIndex], rows[index]];
                    }
                    return { ...draft, exercises: { ...draft.exercises, [date]: rows } };
                });
            }
            renderClientTrainingPanel();
            return;
        }
        const addExerciseButton = event.target.closest("[data-client-draft-add-exercise]");
        if (addExerciseButton && selectedTrainingClientId) {
            const exercise = catalog.find((item) => item.id === addExerciseButton.dataset.clientDraftAddExercise);
            const date = addExerciseButton.dataset.date;
            if (!exercise || !date) return;
            saveClientPlanDraft(selectedTrainingClientId, (draft) => {
                const rows = draft.exercises[date] || [];
                if (rows.some((row) => row.exerciseId === exercise.id)) return { ...draft, openGroup: addExerciseButton.dataset.group || "" };
                return {
                    ...draft,
                    openGroup: addExerciseButton.dataset.group || "",
                    exercises: { ...draft.exercises, [date]: [...rows, { exerciseId: exercise.id, name: localizedExerciseName(exercise), sets: 3, reps: 10, targetWeightKg: null, restSeconds: 90, difficulty: exercise.difficulty || "Początkujący" }] }
                };
            });
            renderClientTrainingPanel();
            return;
        }
        const addPlanButton = event.target.closest("[data-client-draft-add-plan]");
        if (addPlanButton && selectedTrainingClientId) {
            const plan = planById(addPlanButton.dataset.clientDraftAddPlan);
            const date = addPlanButton.dataset.date;
            if (!plan || !date) return;
            saveClientPlanDraft(selectedTrainingClientId, (draft) => {
                const rows = planExerciseRows(plan).map((row) => {
                    const exercise = exerciseById(row.exerciseId);
                    return { exerciseId: exercise.id || row.exerciseId, name: exercise.name || row.name || row.exerciseId, sets: row.sets, reps: row.reps, targetWeightKg: row.targetWeightKg, restSeconds: row.restSeconds, difficulty: exercise.difficulty || "Początkujący", intensity: row.intensity || null, note: row.note || null };
                });
                const oldRows = draft.exercises[date] || [];
                const mergedRows = [...oldRows, ...rows.filter((row) => !oldRows.some((existing) => existing.exerciseId === row.exerciseId))];
                return { ...draft, names: { ...draft.names, [date]: draft.names[date] || plan.name }, exercises: { ...draft.exercises, [date]: mergedRows } };
            });
            renderClientTrainingPanel();
            return;
        }
        const addCoachPlanButton = event.target.closest("[data-client-draft-add-coach-plan]");
        if (addCoachPlanButton && selectedTrainingClientId) {
            const plan = (data.favoriteCoachWorkouts || []).find((item) => item.id === addCoachPlanButton.dataset.clientDraftAddCoachPlan);
            const date = addCoachPlanButton.dataset.date;
            if (!plan || !date) return;
            saveClientPlanDraft(selectedTrainingClientId, (draft) => {
                const rows = (plan.exercises || []).map((row) => {
                    const exerciseId = row.exerciseId || row.exercise_id || "";
                    const exercise = exerciseById(exerciseId);
                    return {
                        exerciseId,
                        name: row.exerciseName || row.exercise_name || exercise.name || trainingText("Ćwiczenie", "Exercise", "Übung"),
                        sets: Number(row.sets) || 3,
                        reps: Number(row.reps) || 10,
                        targetWeightKg: row.targetWeightKg ?? row.target_weight_kg ?? null,
                        restSeconds: Number(row.restSeconds ?? row.rest_seconds) || 90,
                        difficulty: row.difficulty || exercise.difficulty || "Początkujący",
                        intensity: row.intensity || null,
                        note: row.note || null
                    };
                });
                const existing = draft.exercises[date] || [];
                const merged = [...existing, ...rows.filter((row) => row.exerciseId && !existing.some((item) => item.exerciseId === row.exerciseId))];
                return { ...draft, names: { ...draft.names, [date]: draft.names[date] || plan.name || "Trening" }, exercises: { ...draft.exercises, [date]: merged } };
            });
            renderClientTrainingPanel();
            return;
        }
        const tab = event.target.closest("[data-client-panel-tab]");
        if (tab) {
            clientPanelTab = tab.dataset.clientPanelTab;
            clientsRoot.querySelectorAll("[data-client-panel-tab]").forEach((button) => {
                const active = button === tab;
                button.classList.toggle("active", active);
                button.setAttribute("aria-selected", String(active));
            });
            clientsRoot.querySelectorAll("[data-client-panel-view]").forEach((view) => { view.hidden = view.dataset.clientPanelView !== clientPanelTab; });
            if (clientPanelTab === "training") void loadClientTrainingPanel();
            return;
        }
        const action = event.target.closest("[data-client-training-action]");
        if (!action) return;
        const kind = action.dataset.clientTrainingAction;
        if (kind === "back-to-roster") {
            selectedTrainingClientId = null;
            void loadClientTrainingPanel();
        } else if (kind === "approve") {
            void (async () => {
                action.disabled = true;
                try {
                    const result = await callRpc("admin_set_training_client_approval", { p_user_id: action.dataset.userId, p_approved: true });
                    if (result?.ok === false) throw new Error(result.error || "Nie udało się zatwierdzić klienta.");
                    setClientTrainingStatus("Dostęp treningowy został zatwierdzony.", "success");
                    await loadClientTrainingPanel();
                } catch (error) {
                    action.disabled = false;
                    setClientTrainingStatus(error?.message || "Nie udało się zatwierdzić klienta.", "error");
                }
            })();
        } else if (kind === "start") {
            void (async () => {
                const assignment = clientTrainingData?.assignment;
                if (!assignment?.assignment_id) return setClientTrainingStatus("Nie znaleziono aktywnego planu.", "error");
                setClientTrainingStatus("Uruchamiam trening LIVE…");
                try {
                    const date = action.dataset.date;
                    const result = date
                        ? await callRpc("start_my_training_live_session_by_date", { p_assignment_id: assignment.assignment_id, p_scheduled_date: date })
                        : await callRpc("start_my_training_live_session", { p_assignment_id: assignment.assignment_id, p_day_of_week: Number(action.dataset.day) });
                    if (!(result?.session || result?.session_id)) throw new Error(result?.error || "Nie udało się uruchomić treningu.");
                    data.main = "plans"; data.sub = "live"; saveState();
                    api()?.navigate?.("training");
                } catch (error) { setClientTrainingStatus(error?.message || "Nie udało się uruchomić treningu LIVE.", "error"); }
            })();
        } else if (kind === "complete-set") {
            void (async () => {
                action.disabled = true;
                try {
                    const actualReps = Number(action.closest(".training-live-sets > div")?.querySelector("[data-remote-set-reps]")?.value || action.dataset.reps);
                    const result = await callRpc("complete_training_live_set", { p_set_id: action.dataset.setId, p_actual_reps: actualReps });
                    if (result?.ok === false) throw new Error(result.error || "Nie udało się zapisać serii.");
                    await loadClientTrainingPanel();
                } catch (error) { action.disabled = false; setClientTrainingStatus(error?.message || "Nie udało się zapisać serii.", "error"); }
            })();
        } else if (kind === "finish") {
            void (async () => {
                const sessionId = clientTrainingData?.live?.session_id;
                if (!sessionId) return;
                try {
                    const result = await callRpc("finish_my_training_live_session", { p_session_id: sessionId });
                    if (result?.ok === false) throw new Error(result.error || "Nie udało się zakończyć treningu.");
                    setClientTrainingStatus("Trening oznaczony jako wykonany.", "success");
                    await loadClientTrainingPanel();
                } catch (error) { setClientTrainingStatus(error?.message || "Nie udało się zakończyć treningu.", "error"); }
            })();
        }
    });
    clientsRoot?.addEventListener("input", (event) => {
        const draftSearch = event.target.closest("[data-client-draft-search]");
        if (draftSearch && selectedTrainingClientId) {
            const selection = draftSearch.selectionStart;
            saveClientPlanDraft(selectedTrainingClientId, (draft) => ({ ...draft, search: draftSearch.value }));
            renderClientTrainingPanel();
            const nextSearch = clientsRoot.querySelector("[data-client-draft-search]");
            nextSearch?.focus();
            nextSearch?.setSelectionRange(selection, selection);
            return;
        }
        const draftName = event.target.closest("[data-client-draft-name]");
        if (draftName && selectedTrainingClientId) {
            const date = draftName.dataset.clientDraftName;
            saveClientPlanDraft(selectedTrainingClientId, (draft) => ({ ...draft, names: { ...draft.names, [date]: draftName.value } }));
            return;
        }
        const draftField = event.target.closest("[data-client-draft-field]");
        if (draftField && selectedTrainingClientId) {
            const date = draftField.dataset.date;
            const index = Number(draftField.dataset.index);
            const field = draftField.dataset.clientDraftField;
            const rawValue = draftField.value.trim();
            saveClientPlanDraft(selectedTrainingClientId, (draft) => {
                const rows = [...(draft.exercises[date] || [])];
                if (!rows[index]) return draft;
                const clearedWeight = rawValue === "" && field === "targetWeightKg";
                const numeric = clearedWeight ? null : Number(rawValue.replace(",", "."));
                rows[index] = { ...rows[index], [field]: clearedWeight ? null : Number.isFinite(numeric) ? numeric : rows[index][field] };
                return { ...draft, exercises: { ...draft.exercises, [date]: rows } };
            });
            return;
        }
        const search = event.target.closest("[data-live-exercise-search]");
        if (!search) return;
        const form = search.closest("[data-coach-live-add-exercise]");
        const select = form?.querySelector("[data-live-exercise-select]");
        if (!select) return;
        const normalize = (value) => String(value || "").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const query = normalize(search.value.trim());
        [...select.querySelectorAll("optgroup")].forEach((group) => {
            [...group.options].forEach((option) => { option.hidden = Boolean(query) && !normalize(option.dataset.searchKey || option.textContent).includes(query); });
            group.hidden = [...group.options].every((option) => option.hidden);
        });
    });
    clientsRoot?.addEventListener("submit", (event) => {
        const form = event.target instanceof Element ? event.target.closest("form") : null;
        if (!form) return;
        const submitButton = form.querySelector('button[type="submit"]');
        const numeric = (name, { min, max, optional = false } = {}) => {
            const raw = String(new FormData(form).get(name) ?? "").trim().replace(",", ".");
            if (optional && !raw) return null;
            const value = Number(raw);
            return Number.isFinite(value) && value >= min && value <= max ? value : NaN;
        };
        const liveSessionId = form.dataset.sessionId;
        const refreshAfterLiveChange = async (rpcName, args, successMessage) => {
            if (!submitButton) return setClientTrainingStatus(trainingText("Nie znaleziono przycisku formularza.", "Could not find the form button.", "Formularschaltfläche nicht gefunden."), "error");
            submitButton.disabled = true;
            setClientTrainingStatus(trainingText("Zapisuję zmianę w treningu LIVE…", "Saving LIVE workout changes…", "LIVE-Änderung wird gespeichert …"));
            try {
                const result = await callRpc(rpcName, args);
                if (result?.ok === false) throw new Error(result.error || trainingText("Nie udało się zmienić treningu LIVE.", "Could not update the LIVE workout.", "Das LIVE-Training konnte nicht geändert werden."));
                await loadClientTrainingPanel();
                setClientTrainingStatus(successMessage, "success");
            } catch (error) {
                submitButton.disabled = false;
                setClientTrainingStatus(error?.message || trainingText("Nie udało się zmienić treningu LIVE.", "Could not update the LIVE workout.", "Das LIVE-Training konnte nicht geändert werden."), "error");
            }
        };
        if (form.matches("[data-coach-live-adjust]")) {
            event.preventDefault();
            const reps = numeric("reps", { min: 1, max: 500 });
            const weightKg = numeric("weightKg", { min: 0, max: 999999.99, optional: true });
            const restSeconds = numeric("restSeconds", { min: 0, max: 1800 });
            if (![reps, restSeconds].every(Number.isFinite) || (weightKg !== null && (!Number.isFinite(weightKg) || weightKg > 999999.99))) return setClientTrainingStatus(trainingText("Sprawdź powtórzenia, ciężar i czas przerwy.", "Check reps, weight, and rest time.", "Prüfe Wiederholungen, Gewicht und Pause."), "error");
            const message = String(new FormData(form).get("message") || "").trim();
            void refreshAfterLiveChange("admin_adjust_remaining_training_live_set_targets_with_message", {
                p_session_id: liveSessionId,
                p_exercise_index: Number(form.dataset.exerciseIndex),
                p_planned_reps: reps,
                p_planned_weight_kg: weightKg,
                p_planned_rest_seconds: restSeconds,
                p_coach_message: message || null
            }, message ? trainingText("Korekta i wiadomość zostały wysłane do klienta.", "The correction and message were sent to the trainee.", "Korrektur und Nachricht wurden gesendet.") : trainingText("Zmieniono cele w niewykonanych seriach.", "Targets for remaining sets were updated.", "Ziele für offene Sätze wurden aktualisiert."));
            return;
        }
        if (form.matches("[data-coach-live-add-set]")) {
            event.preventDefault();
            const reps = numeric("reps", { min: 1, max: 500 });
            const weightKg = numeric("weightKg", { min: 0, max: 999999.99, optional: true });
            const restSeconds = numeric("restSeconds", { min: 0, max: 1800 });
            if (![reps, restSeconds].every(Number.isFinite) || (weightKg !== null && (!Number.isFinite(weightKg) || weightKg > 999999.99))) return setClientTrainingStatus(trainingText("Sprawdź powtórzenia, ciężar i czas przerwy.", "Check reps, weight, and rest time.", "Prüfe Wiederholungen, Gewicht und Pause."), "error");
            void refreshAfterLiveChange("admin_add_training_live_set", {
                p_session_id: liveSessionId,
                p_exercise_index: Number(form.dataset.exerciseIndex),
                p_planned_reps: reps,
                p_planned_weight_kg: weightKg,
                p_planned_rest_seconds: restSeconds
            }, trainingText("Dodano serię do trwającego LIVE.", "Set added to the active LIVE workout.", "Satz zum laufenden LIVE-Training hinzugefügt."));
            return;
        }
        if (form.matches("[data-coach-live-add-exercise]")) {
            event.preventDefault();
            const formData = new FormData(form);
            const exercise = catalog.find((item) => item.id === formData.get("exerciseId"));
            const setCount = numeric("setCount", { min: 1, max: 100 });
            const reps = numeric("reps", { min: 1, max: 500 });
            const weightKg = numeric("weightKg", { min: 0, max: 999999.99, optional: true });
            const restSeconds = numeric("restSeconds", { min: 0, max: 1800 });
            if (!exercise) return setClientTrainingStatus(trainingText("Wybierz ćwiczenie z Atlasu.", "Choose an exercise from the Atlas.", "Wähle eine Übung aus dem Atlas."), "error");
            if (![setCount, reps, restSeconds].every(Number.isFinite) || (weightKg !== null && (!Number.isFinite(weightKg) || weightKg > 999999.99))) return setClientTrainingStatus(trainingText("Sprawdź liczbę serii, powtórzeń, ciężar i przerwę.", "Check the set count, reps, weight, and rest time.", "Prüfe Satzanzahl, Wiederholungen, Gewicht und Pause."), "error");
            void refreshAfterLiveChange("admin_add_training_live_exercise", {
                p_session_id: liveSessionId,
                p_exercise_id: exercise.id,
                p_exercise_name: localizedExerciseName(exercise),
                p_set_count: setCount,
                p_planned_reps: reps,
                p_planned_weight_kg: weightKg,
                p_planned_rest_seconds: restSeconds
            }, trainingText("Dodano ćwiczenie do trwającego LIVE.", "Exercise added to the active LIVE workout.", "Übung zum laufenden LIVE-Training hinzugefügt."));
            return;
        }
        if (form.matches("[data-client-training-create-form]")) {
            event.preventDefault();
            void (async () => {
                const userId = selectedTrainingClientId;
                const draft = userId ? clientPlanDraftFor(userId) : null;
                if (!userId || !clientTrainingData?.staff || !draft?.selectedDates.length) return setClientTrainingStatus("Wybierz klienta i przynajmniej jedną datę.", "error");
                const dayNames = ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"];
                const days = draft.selectedDates.map((date) => {
                    const rows = draft.exercises[date] || [];
                    const dateValue = localDate(date);
                    return {
                        day_of_week: dateValue.getDay() || 7,
                        day_name: dayNames[dateValue.getDay()],
                        scheduled_date: date,
                        plan: {
                            id: `client-plan-${date}`,
                            name: String(draft.names[date] || "").trim() || `${dayNames[dateValue.getDay()]} · trening`,
                            exercises: rows.map((row) => ({
                                exercise_id: String(row.exerciseId || ""),
                                exercise_name: String(row.name || exerciseById(row.exerciseId).name || "").trim(),
                                sets: Math.max(1, Math.min(1000, Number(row.sets) || 3)),
                                reps: Math.max(1, Math.min(500, Number(row.reps) || 10)),
                                target_weight_kg: row.targetWeightKg === "" || row.targetWeightKg == null ? null : Number(row.targetWeightKg),
                                rest_seconds: Math.max(0, Math.min(1800, Number(row.restSeconds) || 0)),
                                difficulty: row.difficulty || null,
                                intensity: row.intensity || null,
                                note: row.note || null
                            }))
                        }
                    };
                });
                if (days.some((day) => !day.plan.exercises.length || day.plan.exercises.some((exercise) => !exercise.exercise_id || !exercise.exercise_name || (exercise.target_weight_kg != null && (!Number.isFinite(exercise.target_weight_kg) || exercise.target_weight_kg < 0))))) {
                    return setClientTrainingStatus("Każdy wybrany dzień musi mieć co najmniej jedno poprawne ćwiczenie.", "error");
                }
                setClientTrainingStatus("Wysyłam treningi do klienta…");
                try {
                    for (let index = 0; index < days.length; index += 14) {
                        const result = await callRpc("admin_send_training_week", { p_user_id: userId, p_days: days.slice(index, index + 14) });
                        if (result?.ok === false) throw new Error(result.error || "Nie udało się wysłać planu.");
                    }
                    saveClientPlanDraft(userId, (current) => ({ ...current, selectedDates: [], activeDate: "", names: {}, exercises: {}, search: "", openGroup: "" }));
                    setClientTrainingStatus("Treningi zostały dodane do kalendarza klienta.", "success");
                    await loadClientTrainingPanel();
                } catch (error) {
                    setClientTrainingStatus(error?.message || "Nie udało się wysłać treningów.", "error");
                }
            })();
            return;
        }
        if (!form.matches("[data-client-training-form]")) return;
        event.preventDefault();
        void (async () => {
            const userId = selectedTrainingClientId;
            if (!userId || !clientTrainingData?.staff) return setClientTrainingStatus("Wybierz klienta w Panelu Trening.", "error");
            const days = [];
            for (let day = 1; day <= 7; day += 1) {
                const plan = planById(new FormData(form).get(`day_${day}`)?.toString() || "");
                if (!plan) continue;
                days.push({
                    day_of_week: day,
                    day_name: ["", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"][day],
                    plan: {
                        id: plan.id,
                        name: plan.name,
                        exercises: planExerciseRows(plan).map((row) => {
                            const exercise = exerciseById(row.exerciseId);
                            return { exercise_id: exercise.id, exercise_name: exercise.name, sets: row.sets, reps: row.reps, target_weight_kg: row.targetWeightKg, rest_seconds: row.restSeconds, difficulty: exercise.difficulty || null, intensity: row.intensity || null, note: row.note || null };
                        })
                    }
                });
            }
            if (!days.length) return setClientTrainingStatus("Wybierz przynajmniej jeden plan na wybrany dzień.", "error");
            setClientTrainingStatus("Wysyłam plan do klienta…");
            try {
                const result = await callRpc("admin_send_training_week", { p_user_id: userId, p_days: days });
                if (result?.ok === false) throw new Error(result.error || "Nie udało się wysłać planu.");
                setClientTrainingStatus("Plan treningowy został wysłany.", "success");
                await loadClientTrainingPanel();
            } catch (error) { setClientTrainingStatus(error?.message || "Nie udało się wysłać planu.", "error"); }
        })();
    });
    fetch(new URL("./training-exercises.json?v=web-parity-20261209-v4", document.baseURI), { cache: "force-cache" })
        .then((response) => response.ok ? response.json() : [])
        .then((items) => { catalog = Array.isArray(items) ? items : []; if (root.classList.contains("active")) render(); if (clientsRoot?.classList.contains("active") && clientTrainingData?.admin) renderClientTrainingPanel(); notifyProgressDataChanged(); })
        .catch(() => { catalog = []; });

    window.PWD_TRAINING_WEB = {
        onNavigate(route, historyState = window.history.state || {}) {
            if (route !== "training") {
                if (appRoute === "training") {
                    pageHistory = [];
                    const container = trainingScrollContainer();
                    if (lastRenderedTrainingKey) saveTrainingScroll(lastRenderedTrainingKey, container?.scrollTop ?? window.scrollY);
                }
                lastRenderedTrainingKey = null;
                appRoute = route;
            } else {
                if (appRoute !== "training") {
                    pageHistory = [];
                    const saved = historyState?.pwdTrainingView;
                    if (saved?.view) {
                        loadState();
                        restoreTrainingPage(saved.view);
                        pageHistory = Array.isArray(saved.history) ? saved.history.filter((item) => item && typeof item === "object") : [];
                        saveState();
                    }
                }
                appRoute = route;
            }
            if (route === "progress") {
                loadState();
                notifyProgressDataChanged();
                void loadRemoteHistory();
                return;
            }
            if (route !== "training") return;
            loadState(); render(); void loadRemoteTraining();
        },
        getNavigationSnapshot() {
            loadState();
            return { view: trainingPageSnapshot(), history: [...pageHistory] };
        },
        handleBrowserBack() {
            return appRoute === "training" && goBackWithinTraining();
        },
        getProgressSnapshot() {
            loadState();
            const sessions = new Map();
            [...(Array.isArray(data.sessions) ? data.sessions : []), ...visibleRemoteHistory()]
                .filter((session) => session?.finishedAt)
                .forEach((session) => sessions.set(session.id || `${session.planName || "workout"}:${session.finishedAt}`, session));
            return {
                sessions: [...sessions.values()],
                manualStrengthRecords: [...data.manualStrengthRecords],
                hiddenAutomaticStrengthRecordExerciseIds: [...data.hiddenAutomaticStrengthRecordExerciseIds],
                exercises: [...catalog]
            };
        },
        async clearPrivateTrainingData() {
            loadState();
            const requestUserId = currentUserId();
            if (!requestUserId || requestUserId === "guest") return { localCleared: false, cloudCleaned: false };
            const localClearAt = Date.now();
            let serverResult = null;
            try { serverResult = await callRpc("delete_my_private_training_data"); } catch (_) { /* Keep the local reset available if the cloud is temporarily unavailable. */ }
            if (requestUserId !== currentUserId()) return { localCleared: false, cloudCleaned: serverResult?.ok === true };
            const serverDeletedAt = Date.parse(serverResult?.training_private_data_deleted_at || "") || 0;
            const resetAt = Math.max(localClearAt, serverDeletedAt);
            data = {
                ...data,
                plans: [], schedule: {}, weeklyPlanIdsByDay: {}, favoriteExercises: [], favoritePlans: [],
                sessions: [], activeSession: null, completedDates: [], manualStrengthRecords: [],
                hiddenAutomaticStrengthRecordExerciseIds: [], builderExerciseIds: [], builderExerciseDetails: {},
                builderName: "", builderPlanId: null, builderOpen: false, builderChoosingExercises: false,
                builderReturnToCalendar: false, builderOrigin: null, builderSource: "atlas", builderManualExerciseName: "",
                privateTrainingResetAtMs: resetAt,
                clientCoachDataHiddenAtMs: resetAt
            };
            saveState();
            notifyProgressDataChanged();
            if (root.classList.contains("active")) render();
            return { localCleared: true, cloudCleaned: serverResult?.ok === true };
        },
        saveStrengthRecord(record) {
            loadState();
            const normalized = {
                id: record.id || crypto.randomUUID?.() || `${Date.now()}`,
                exerciseId: String(record.exerciseId || ""),
                weightKg: record.weightKg === null || record.weightKg === "" ? null : Number(record.weightKg),
                reps: Number(record.reps),
                recordedAt: Number(record.recordedAt) || Date.now()
            };
            if (!normalized.exerciseId || !Number.isInteger(normalized.reps) || normalized.reps < 1 || normalized.reps > 500
                || (normalized.weightKg !== null && (!Number.isFinite(normalized.weightKg) || normalized.weightKg < 0))) return false;
            data.manualStrengthRecords = [...data.manualStrengthRecords.filter((item) => item.id !== normalized.id && item.exerciseId !== normalized.exerciseId), normalized];
            data.hiddenAutomaticStrengthRecordExerciseIds = data.hiddenAutomaticStrengthRecordExerciseIds.filter((id) => id !== normalized.exerciseId);
            saveState(); notifyProgressDataChanged(); return true;
        },
        deleteStrengthRecord(exerciseId, manualRecordId = null) {
            loadState();
            data.manualStrengthRecords = data.manualStrengthRecords.filter((item) => item.id !== manualRecordId && item.exerciseId !== exerciseId);
            if (!data.hiddenAutomaticStrengthRecordExerciseIds.includes(exerciseId)) data.hiddenAutomaticStrengthRecordExerciseIds.push(exerciseId);
            saveState(); notifyProgressDataChanged(); return true;
        },
        openSection(section) {
            loadState();
            pageHistory = [];
            if (section === "atlas") data.main = "atlas";
            else if (section === "favorites") data.main = "favorites";
            else if (section === "history") { data.main = "plans"; data.sub = "history"; }
            saveState(); render();
            if (section === "history") void loadRemoteHistory().then(render);
        },
        onClientPortal() {
            clientPanelTab = "diet";
            clientsRoot?.querySelectorAll("[data-client-panel-tab]").forEach((button) => {
                const active = button.dataset.clientPanelTab === "diet";
                button.classList.toggle("active", active);
                button.setAttribute("aria-selected", String(active));
            });
            clientsRoot?.querySelectorAll("[data-client-panel-view]").forEach((view) => { view.hidden = view.dataset.clientPanelView !== "diet"; });
        },
        onClientIntakeUpdated() {
            if (clientPanelTab === "training" && clientTrainingData?.admin) renderClientTrainingPanel();
        }
    };
})();


