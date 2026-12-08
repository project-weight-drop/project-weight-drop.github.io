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
    const formatDate = (iso, options = { weekday: "long", day: "numeric", month: "short" }) =>
        new Intl.DateTimeFormat("pl-PL", options).format(localDate(iso));
    const monthKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const monthTitle = (date) => new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric" }).format(date);
    const api = () => window.PWD_WEB_APP || null;
    const currentUserId = () => api()?.userId?.() || "guest";
    const defaultState = () => ({
        main: "plans", sub: "calendar", readyMode: "yours", trainerCategory: "ALL",
        selectedDate: todayIso(), month: monthKey(new Date()), plans: [], schedule: {},
        favoriteExercises: [], favoritePlans: [], sessions: [], activeSession: null, completedDates: []
    });
    let data = defaultState();
    let loadedUserId = "";
    let catalog = [];
    let remoteWeek = null;
    let remoteWeekHistory = [];
    let remoteLive = null;
    let remoteHistory = [];
    let remoteBusy = false;
    let clientPanelTab = "diet";
    let clientTrainingData = null;
    let clientTrainingBusy = false;
    let atlasQuery = "";
    let atlasGroup = "ALL";
    let atlasEquipment = "ALL";
    let atlasDifficulty = "ALL";
    let atlasFiltersOpen = false;
    let builderQuery = "";

    function stateKey() { return `pwd-training-web-v1:${currentUserId()}`; }
    function loadState() {
        const userId = currentUserId();
        if (loadedUserId === userId) return;
        loadedUserId = userId;
        try {
            const saved = JSON.parse(localStorage.getItem(stateKey()) || "null");
            data = { ...defaultState(), ...(saved && typeof saved === "object" ? saved : {}) };
        } catch (_) {
            data = defaultState();
        }
        if (!data.selectedDate) data.selectedDate = todayIso();
        if (!data.month) data.month = monthKey(localDate(data.selectedDate));
    }
    function saveState() {
        try { localStorage.setItem(stateKey(), JSON.stringify(data)); } catch (_) { setStatus("Nie udało się zapisać danych treningowych w tej przeglądarce.", "error"); }
    }
    function setStatus(message = "", kind = "") {
        if (!status) return;
        status.textContent = message;
        status.dataset.kind = kind;
        status.hidden = !message;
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
    async function loadRemoteTraining() {
        if (remoteBusy) return;
        remoteBusy = true;
        try {
            const [week, history, live] = await Promise.all([
                callRpc("get_my_training_week"),
                callRpc("get_my_training_week_history"),
                callRpc("get_my_training_live_session")
            ]);
            remoteWeek = week?.assignment ? week : (week?.assignment_id ? { assignment: week } : null);
            remoteWeekHistory = history?.assignments || [];
            remoteLive = live?.session || (live?.session_id ? live : null);
            setStatus("");
        } catch (error) {
            remoteWeek = null;
            remoteWeekHistory = [];
            remoteLive = null;
            setStatus(error?.message || "Nie udało się pobrać treningów od trenera.", "error");
        } finally {
            remoteBusy = false;
            render();
        }
    }
    async function loadRemoteHistory() {
        try {
            const result = await callRpc("get_my_training_progress_sessions");
            remoteHistory = result?.sessions || [];
        } catch (error) {
            remoteHistory = [];
            setStatus(error?.message || "Nie udało się pobrać dziennika treningowego.", "error");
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
            if (api()?.isAdmin?.()) {
                const userId = api()?.selectedClientId?.();
                if (!userId) {
                    clientTrainingData = { admin: true, assignments: [], sessions: [], userId: null };
                } else {
                    const [history, sessions, liveResult] = await Promise.all([
                        callRpc("admin_get_client_training_week_history", { p_user_id: userId }),
                        callRpc("admin_get_client_training_progress_sessions", { p_user_id: userId }),
                        callRpc("admin_get_training_live_session", { p_user_id: userId })
                    ]);
                    clientTrainingData = {
                        admin: true,
                        assignments: history?.assignments || [],
                        sessions: sessions?.sessions || [],
                        live: liveResult?.session || (liveResult?.session_id ? liveResult : null),
                        userId
                    };
                }
            } else {
                const [week, live, sessions] = await Promise.all([
                    callRpc("get_my_training_week"),
                    callRpc("get_my_training_live_session"),
                    callRpc("get_my_training_progress_sessions")
                ]);
                clientTrainingData = {
                    admin: false,
                    assignment: week?.assignment || null,
                    live: live?.session || (live?.session_id ? live : null),
                    sessions: sessions?.sessions || []
                };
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
    function renderClientTrainingPanel() {
        if (!clientTrainingContent || !clientTrainingData) return;
        if (clientTrainingData.admin) {
            const userId = clientTrainingData.userId;
            if (!userId) {
                clientTrainingContent.innerHTML = `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">PANEL TRENING</p><h3>Wybierz klienta</h3><p>Otwórz klienta w Panelu Dieta, a tutaj zobaczysz jego plany i historię.</p></div></header>`;
                return;
            }
            const current = clientTrainingData.assignments[0] || null;
            const live = clientTrainingData.live;
            const liveMarkup = live?.status === "active" ? `<section class="training-live-session-card"><header class="training-section-heading"><span class="training-heading-icon live"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">TRENING KLIENTA · LIVE</p><h3>${escapeHtml(live.plan_name || "Aktywny trening")}</h3><p>Podgląd serii wykonywanych przez klienta.</p></div><span class="training-live-badge">LIVE</span></header>${[...new Map((live.sets || []).map((set) => [set.exercise_index, set.exercise_name])).entries()].map(([index, name]) => `<section class="training-live-exercise"><h4>${escapeHtml(name)}</h4><div class="training-live-sets">${(live.sets || []).filter((set) => set.exercise_index === index).map((set) => `<div><span>Seria ${escapeHtml(set.set_number)} · ${escapeHtml(set.planned_reps)} powt.</span><span>${set.actual_reps == null ? "W trakcie" : `${escapeHtml(set.actual_reps)} powt. wykonane`}</span></div>`).join("")}</div></section>`).join("")}</section>` : "";
            const currentDays = current?.days || [];
            const dayNames = ["", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"];
            const planChoices = data.plans.map((plan) => `<option value="${escapeHtml(plan.id)}">${escapeHtml(plan.name)}</option>`).join("");
            const dayFields = Array.from({ length: 7 }, (_, index) => {
                const day = index + 1;
                const assigned = currentDays.find((item) => Number(item.day_of_week) === day);
                const selectedPlanId = assigned?.plan?.id || "";
                return `<label class="training-admin-day"><span>${dayNames[day]}</span><select name="day_${day}"><option value="">Bez treningu</option>${planChoices.replace(`value="${escapeHtml(selectedPlanId)}"`, `value="${escapeHtml(selectedPlanId)}" selected`)}</select></label>`;
            }).join("");
            const historyCards = clientTrainingData.assignments.map((assignment) => `<article class="training-history-card"><span class="training-status-dot green"></span><div><strong>Plan wysłany ${escapeHtml(formatDate((assignment.sent_at || "").slice(0, 10), { day: "numeric", month: "short", year: "numeric" }))}</strong><small>${(assignment.days || []).length} dni treningowych</small></div><span>${escapeHtml(assignment.assignment_id || "")}</span></article>`).join("");
            clientTrainingContent.innerHTML = `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">WSPÓŁPRACA TRENINGOWA</p><h3>Plan klienta</h3><p>Ustaw tygodniowy plan i śledź wysłane treningi.</p></div></header>${liveMarkup}
                <form class="training-admin-week-form" data-client-training-form><div class="training-admin-week-grid">${dayFields}</div><button class="training-primary-button" type="submit" ${data.plans.length ? "" : "disabled"}>Wyślij plan treningowy</button><p class="training-hint">${data.plans.length ? "Wybierz zapisany plan dla każdego dnia i wyślij cały tydzień." : "Najpierw utwórz własne plany w Trening → Gotowe plany → Twoje."}</p></form>
                <h4 class="training-subheading">Wysłane plany</h4><div class="training-history-list">${historyCards || `<div class="training-empty-card">Brak wysłanych planów treningowych.</div>`}</div>
                <h4 class="training-subheading">Wykonane treningi</h4><div class="training-history-list">${clientTrainingData.sessions.length ? clientTrainingData.sessions.slice(0, 12).map((session) => `<article class="training-history-card"><span class="training-status-dot green"></span><div><strong>${escapeHtml(session.planName || "Trening")}</strong><small>${escapeHtml(formatDate(session.scheduledDate || todayIso()))}</small></div><span>${(session.exercises || []).length} ćwiczeń</span></article>`).join("") : `<div class="training-empty-card">Brak ukończonych treningów.</div>`}</div>`;
            return;
        }
        const assignment = clientTrainingData.assignment;
        const live = clientTrainingData.live;
        const days = assignment?.days || [];
        const active = live && live.status !== "finished";
        const assignedCards = days.map((day) => `<article class="training-calendar-entry coach"><span class="training-status-dot green"></span><div><strong>${escapeHtml(day.day_name || "Trening")}${day.scheduled_date ? ` · ${escapeHtml(formatDate(day.scheduled_date))}` : ""}</strong><small>${escapeHtml(day.plan?.name || "Plan od trenera")} · ${(day.plan?.exercises || []).length} ćwiczeń</small></div><button type="button" class="training-primary-button" data-client-training-action="start" data-day="${escapeHtml(day.day_of_week)}" data-date="${escapeHtml(day.scheduled_date || "")}" ${active ? "disabled" : ""}>▶ Rozpocznij</button></article>`).join("");
        const liveMarkup = active ? `<section class="training-live-session-card"><header class="training-section-heading"><span class="training-heading-icon live"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">TRENING LIVE</p><h3>${escapeHtml(live.plan_name || "Trening")}</h3><p>Wykonaj serie, a po zakończeniu zapisz trening.</p></div><span class="training-live-badge">LIVE</span></header>${[...new Map((live.sets || []).map((set) => [set.exercise_index, set.exercise_name])).entries()].map(([index, name]) => `<section class="training-live-exercise"><h4>${escapeHtml(name)}</h4><div class="training-live-sets">${(live.sets || []).filter((set) => set.exercise_index === index).map((set) => `<div><span>Seria ${set.set_number} · ${set.planned_reps} powt.</span><span>${set.planned_weight_kg == null ? "— kg" : `${escapeHtml(set.planned_weight_kg)} kg`}</span><button type="button" class="${set.completed_at ? "done" : ""}" data-client-training-action="complete-set" data-set-id="${escapeHtml(set.id)}" data-reps="${escapeHtml(set.planned_reps)}" ${set.completed_at ? "disabled" : ""}>${set.completed_at ? "Wykonana ✓" : "Zakończ serię"}</button></div>`).join("")}</div></section>`).join("")}<button class="training-primary-button wide" type="button" data-client-training-action="finish">Zakończ trening LIVE</button></section>` : "";
        clientTrainingContent.innerHTML = `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">WSPÓŁPRACA TRENINGOWA</p><h3>Mój trener</h3><p>Treningi przesłane przez Twojego trenera.</p></div></header>${liveMarkup}<h4 class="training-subheading">Plan treningowy</h4><div class="training-history-list">${assignedCards || `<div class="training-empty-card">Trener nie wysłał jeszcze planu treningowego.</div>`}</div><h4 class="training-subheading">Historia treningów</h4><div class="training-history-list">${clientTrainingData.sessions.length ? clientTrainingData.sessions.slice(0, 12).map((session) => `<article class="training-history-card"><span class="training-status-dot green"></span><div><strong>${escapeHtml(session.planName || "Trening")}</strong><small>${escapeHtml(formatDate(session.scheduledDate || todayIso()))}</small></div><span>${(session.exercises || []).length} ćwiczeń</span></article>`).join("") : `<div class="training-empty-card">Ukończone treningi pojawią się w dzienniku.</div>`}</div>`;
    }
    function trainingDays() { return remoteWeek?.assignment?.days || []; }
    function trainerWorkoutForDate(iso) {
        const date = localDate(iso);
        const dayNumber = date.getDay() || 7;
        return trainingDays().find((day) => day.scheduled_date === iso) ||
            trainingDays().find((day) => !day.scheduled_date && Number(day.day_of_week) === dayNumber) || null;
    }
    function planById(id) { return data.plans.find((plan) => plan.id === id) || null; }
    function exerciseById(id) { return catalog.find((exercise) => exercise.id === id) || { id, name: id, group: "Trening" }; }
    function toggleArrayEntry(list, value) { return list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value]; }
    function planExerciseNames(plan) {
        return (plan?.exerciseIds || []).map((id) => exerciseById(id).name);
    }
    function renderTabs() {
        root.querySelectorAll("[data-training-main]").forEach((button) => {
            const active = button.dataset.trainingMain === data.main;
            button.classList.toggle("active", active);
            button.setAttribute("aria-selected", String(active));
        });
        root.querySelector(".training-plan-tabs").hidden = data.main !== "plans";
        root.querySelectorAll("[data-training-sub]").forEach((button) => {
            const active = button.dataset.trainingSub === data.sub;
            button.classList.toggle("active", active);
            button.setAttribute("aria-selected", String(active));
        });
    }
    function render() {
        loadState();
        renderTabs();
        if (data.main === "atlas") workspace.innerHTML = renderAtlas();
        else if (data.main === "articles") workspace.innerHTML = renderArticles();
        else if (data.main === "favorites") workspace.innerHTML = renderFavorites();
        else if (data.sub === "calendar") workspace.innerHTML = renderCalendar();
        else if (data.sub === "ready") workspace.innerHTML = renderReadyPlans();
        else if (data.sub === "live") workspace.innerHTML = renderLive();
        else workspace.innerHTML = renderHistory();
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
                ${mode === "builder" ? `<button type="button" class="training-select-exercise" data-training-action="select-exercise" data-id="${escapeHtml(exercise.id)}" aria-pressed="${selected}">${selected ? "Dodano" : "+ Dodaj"}</button>` : `<button type="button" class="training-favorite-button ${favorite ? "active" : ""}" data-training-action="favorite-exercise" data-id="${escapeHtml(exercise.id)}" aria-label="${favorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}">${favorite ? "★" : "☆"}</button>`}
            </article>`;
        }).join("")}</div>`;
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
            const matchesQuery = !query || `${exercise.name} ${exercise.group} ${exercise.equipment}`.toLocaleLowerCase("pl").includes(query);
            const matchesEquipment = atlasEquipment === "ALL" || exercise.equipment === atlasEquipment;
            const matchesDifficulty = atlasDifficulty === "ALL" || exercise.difficulty === atlasDifficulty;
            return matchesGroup && matchesQuery && matchesEquipment && matchesDifficulty;
        });
        const searchField = `<label class="training-search"><svg><use href="#icon-coach"></use></svg><input type="search" data-training-search="atlas" placeholder="Szukaj ćwiczenia" value="${escapeHtml(atlasQuery)}" autocomplete="off"></label>`;
        const filterPanel = atlasFiltersOpen ? `<div class="training-atlas-filter-panel"><label>Sprzęt<select data-training-equipment><option value="ALL">Każdy sprzęt</option>${equipmentOptions.map((item) => `<option value="${escapeHtml(item)}" ${atlasEquipment === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></label><label>Poziom<select data-training-difficulty><option value="ALL">Każdy poziom</option>${difficultyOptions.map((item) => `<option value="${escapeHtml(item)}" ${atlasDifficulty === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></label></div>` : "";
        const showGroups = atlasGroup === "ALL" && !atlasQuery.trim() && atlasEquipment === "ALL" && atlasDifficulty === "ALL";
        const groupBack = atlasGroup !== "ALL" ? `<button type="button" class="training-atlas-back" data-training-group-back>‹ ${escapeHtml(atlasGroup)}</button>` : "";
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">BIBLIOTEKA TRENINGOWA</p><h3>Atlas ćwiczeń</h3><p>Wyszukaj ćwiczenie albo wybierz partię mięśniową.</p></div></header>
            <div class="training-atlas-search-row">${searchField}<button type="button" class="training-atlas-filter-toggle ${atlasFiltersOpen ? "active" : ""}" data-training-filter-toggle aria-label="Filtry sprzętu i poziomu"><svg><use href="#icon-filter"></use></svg></button></div>${filterPanel}${groupBack}
            ${showGroups ? renderAtlasGroups(groups) : `<p class="training-result-count">${filtered.length} ćwiczeń</p>${renderExerciseCards(filtered)}`}`;
    }
    function renderArticles() {
        const articles = [
            ["Rozgrzewka przed treningiem", "Krótka rozgrzewka, stopniowe serie wprowadzające i spokojne zwiększanie obciążenia."],
            ["Technika i bezpieczny zakres ruchu", "Dobieraj ciężar do kontroli ruchu. Przerwij ćwiczenie, jeśli pojawi się ostry ból."],
            ["Regeneracja między sesjami", "Sen, przerwy i regularność pomagają utrzymać plan treningowy w dłuższym okresie."]
        ];
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-progress"></use></svg></span><div><p class="eyebrow">WIEDZA TRENINGOWA</p><h3>Artykuły</h3><p>Wskazówki dotyczące planowania i bezpiecznego treningu.</p></div></header><div class="training-article-grid">${articles.map(([title, copy]) => `<article class="training-article-card"><span class="eyebrow">PROJECT WEIGHT DROP</span><h4>${title}</h4><p>${copy}</p></article>`).join("")}</div>`;
    }
    function renderCalendar() {
        const [year, month] = data.month.split("-").map(Number);
        const first = new Date(year, month - 1, 1);
        const count = new Date(year, month, 0).getDate();
        const offset = (first.getDay() + 6) % 7;
        const days = [];
        for (let blank = 0; blank < offset; blank += 1) days.push(`<span class="training-calendar-blank" aria-hidden="true"></span>`);
        for (let day = 1; day <= count; day += 1) {
            const date = isoDate(new Date(year, month - 1, day));
            const assigned = Boolean(data.schedule[date] || trainerWorkoutForDate(date));
            const done = data.completedDates.includes(date) || data.sessions.some((session) => session.scheduledDate === date && session.finishedAt);
            const classes = [date === data.selectedDate ? "selected" : "", date === todayIso() ? "today" : "", assigned ? "has-plan" : "", done ? "completed" : ""].filter(Boolean).join(" ");
            days.push(`<button type="button" class="training-calendar-day ${classes}" data-training-date="${date}" aria-label="${escapeHtml(formatDate(date))}${assigned ? ", zaplanowany trening" : ""}"><span>${day}</span>${assigned || done ? `<i class="${done ? "done" : "planned"}"></i>` : ""}</button>`);
        }
        const plan = planById(data.schedule[data.selectedDate]);
        const coachDay = trainerWorkoutForDate(data.selectedDate);
        const ownPicker = data.plans.length ? `<div class="training-assign-row"><label for="training-plan-choice">Twój plan</label><select id="training-plan-choice"><option value="">Wybierz zapisany plan</option>${data.plans.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === data.schedule[data.selectedDate] ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select><button type="button" class="training-primary-button" data-training-action="assign-plan">Dodaj do dnia</button></div>` : `<p class="training-hint">Utwórz plan w zakładce „Gotowe plany”, a potem przypisz go do wybranego dnia.</p>`;
        const dayCards = [
            plan ? `<article class="training-calendar-entry"><span class="training-status-dot orange"></span><div><strong>${escapeHtml(plan.name)}</strong><small>${planExerciseNames(plan).length} ćwiczeń · Twój plan</small></div><div class="training-entry-actions"><button type="button" class="training-primary-button" data-training-action="start-local" data-plan-id="${escapeHtml(plan.id)}">▶ Rozpocznij</button><button type="button" data-training-action="remove-schedule" aria-label="Usuń plan z dnia">×</button></div></article>` : "",
            coachDay ? `<article class="training-calendar-entry coach"><span class="training-status-dot green"></span><div><strong>${escapeHtml(coachDay.plan?.name || "Trening od trenera")}</strong><small>${(coachDay.plan?.exercises || []).length} ćwiczeń · Plan od trenera</small></div><button type="button" class="training-primary-button" data-training-action="start-coach" data-date="${escapeHtml(coachDay.scheduled_date || "")}" data-day="${escapeHtml(coachDay.day_of_week)}">▶ Rozpocznij</button></article>` : ""
        ].filter(Boolean).join("");
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-event"></use></svg></span><div><p class="eyebrow">TWÓJ PLAN TRENINGOWY</p><h3>Kalendarz treningowy</h3><p>Wybierz datę, przypisz plan i rozpocznij sesję.</p></div></header>
            <section class="training-calendar-card"><div class="training-calendar-title"><button type="button" data-training-action="month-prev" aria-label="Poprzedni miesiąc">‹</button><strong>${escapeHtml(monthTitle(first))}</strong><button type="button" data-training-action="month-next" aria-label="Następny miesiąc">›</button></div>
            <div class="training-calendar-weekdays">${weekdayNames.map((day) => `<span>${day}</span>`).join("")}</div><div class="training-calendar-grid">${days.join("")}</div>
            <div class="training-calendar-legend"><span><i class="done"></i>Wykonany</span><span><i class="planned"></i>Do wykonania</span><span><i class="free"></i>Bez planu</span></div></section>
            <section class="training-selected-day"><h4>${escapeHtml(formatDate(data.selectedDate))}</h4>${dayCards || `<p class="training-hint">Nie masz treningu przypisanego do tego dnia.</p>`}${ownPicker}</section>`;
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
        const exercises = isCoach ? (plan.exercises || []).map((exercise) => exercise.exercise_name || exercise.exercise_id) : planExerciseNames(plan);
        return `<details class="training-plan-card${isCoach ? " coach-plan-card" : ""}"><summary><span class="training-plan-icon"><svg><use href="#icon-strength"></use></svg></span><span class="training-plan-card-copy"><strong>${escapeHtml(plan.name)}</strong><small>${exercises.length} ćwiczeń${isCoach ? " · Od trenera" : " · Twój plan"}</small></span>${dateButton}<span class="training-chevron">⌄</span></summary><div class="training-plan-details"><ol>${exercises.map((name) => `<li>${escapeHtml(name)}</li>`).join("") || "<li>Plan bez zapisanych ćwiczeń</li>"}</ol>${scheduleButton}</div></details>`;
    }
    function renderBuilder() {
        const filtered = catalog.filter((exercise) => {
            const query = builderQuery.trim().toLocaleLowerCase("pl");
            return !query || `${exercise.name} ${exercise.group} ${exercise.equipment}`.toLocaleLowerCase("pl").includes(query);
        });
        return `<details class="training-builder"><summary>＋ Utwórz własny plan</summary><form data-training-create-form><label>Nazwa planu<input name="name" maxlength="60" required placeholder="np. Trening FBW A"></label><label class="training-search compact"><svg><use href="#icon-coach"></use></svg><input type="search" data-training-search="builder" placeholder="Wyszukaj ćwiczenie" value="${escapeHtml(builderQuery)}"></label><div class="training-builder-exercises" data-training-builder-list>${renderExerciseCards(filtered, "builder")}</div><button class="training-primary-button" type="submit">Zapisz plan</button></form></details>`;
    }
    function renderReadyPlans() {
        const days = trainingDays();
        const historicalDays = remoteWeekHistory.flatMap((assignment) => assignment.days || []);
        const distinctCoachPlans = [...new Map([...historicalDays, ...days].map((day) => [day.plan?.id || day.plan?.name, day.plan]).filter((entry) => entry[1])).values()];
        const visibleCoachPlans = distinctCoachPlans.filter((plan) => data.trainerCategory === "ALL" || coachCategory(plan.name) === data.trainerCategory);
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">ZAPISANE I GOTOWE DO UŻYCIA</p><h3>Gotowe plany</h3><p>Wybierz własny plan lub sprawdź treningi od trenera.</p></div></header>
            <div class="training-plan-source-tabs" role="tablist" aria-label="Źródło planów"><button type="button" class="${data.readyMode === "yours" ? "active" : ""}" data-training-action="ready-mode" data-value="yours">Twoje</button><button type="button" class="${data.readyMode === "coach" ? "active" : ""}" data-training-action="ready-mode" data-value="coach">Od trenera</button></div>
            ${data.readyMode === "yours" ? `<div class="training-plan-list">${data.plans.length ? data.plans.map((plan) => renderPlanCard(plan)).join("") : `<div class="training-empty-card">Nie masz jeszcze zapisanych planów. Utwórz pierwszy poniżej.</div>`}</div>${renderBuilder()}` : `<div class="training-category-tabs" role="group" aria-label="Filtr planów od trenera">${categoryNames.map((category) => `<button type="button" class="${data.trainerCategory === category ? "active" : ""}" data-training-category="${category}">${category}</button>`).join("")}</div><p class="training-result-count">Plany od trenera${data.trainerCategory === "ALL" ? " · ALL" : ` · ${escapeHtml(data.trainerCategory)}`}</p><div class="training-plan-list">${visibleCoachPlans.length ? visibleCoachPlans.map((plan) => renderPlanCard(plan, true)).join("") : `<div class="training-empty-card">Nie ma jeszcze przypisanego planu w tej kategorii. Plany wysłane przez trenera pojawią się tutaj.</div>`}</div>`}`;
    }
    function renderLive() {
        if (remoteLive && remoteLive.status !== "finished") {
            const setGroups = new Map();
            (remoteLive.sets || []).forEach((set) => {
                if (!setGroups.has(set.exercise_index)) setGroups.set(set.exercise_index, []);
                setGroups.get(set.exercise_index).push(set);
            });
            const rows = [...setGroups.entries()].map(([index, sets]) => `<section class="training-live-exercise"><h4>${escapeHtml(sets[0].exercise_name || "Ćwiczenie")}</h4><div class="training-live-sets">${sets.map((set) => `<div><span>Seria ${set.set_number} · ${set.planned_reps} powt.</span><span>${set.planned_weight_kg == null ? "— kg" : `${escapeHtml(set.planned_weight_kg)} kg`}</span><button type="button" class="${set.completed_at ? "done" : ""}" data-training-action="complete-remote-set" data-set-id="${escapeHtml(set.id)}" data-reps="${escapeHtml(set.planned_reps)}" ${set.completed_at ? "disabled" : ""}>${set.completed_at ? "Wykonana ✓" : "Zakończ serię"}</button></div>`).join("")}</div></section>`).join("");
            return `<header class="training-section-heading"><span class="training-heading-icon live"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">TRENING LIVE</p><h3>${escapeHtml(remoteLive.plan_name || "Trening")}</h3><p>Sesja przypisana przez trenera</p></div><span class="training-live-badge">LIVE</span></header><div class="training-live-session-card">${rows}<button type="button" class="training-primary-button wide" data-training-action="finish-remote">Zakończ trening LIVE</button></div>`;
        }
        if (data.activeSession) {
            const session = data.activeSession;
            const rows = (session.exercises || []).map((exercise, index) => `<section class="training-live-exercise"><h4>${escapeHtml(exercise.name)}</h4><div class="training-live-sets">${Array.from({ length: exercise.sets }, (_, setIndex) => `<div><span>Seria ${setIndex + 1} · ${exercise.reps} powt.</span><span>${exercise.weightKg ? `${escapeHtml(exercise.weightKg)} kg` : "— kg"}</span><button type="button" class="${exercise.completed?.includes(setIndex) ? "done" : ""}" data-training-action="complete-local-set" data-exercise="${index}" data-set="${setIndex}" ${exercise.completed?.includes(setIndex) ? "disabled" : ""}>${exercise.completed?.includes(setIndex) ? "Wykonana ✓" : "Zakończ serię"}</button></div>`).join("")}</div></section>`).join("");
            return `<header class="training-section-heading"><span class="training-heading-icon live"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">TRENING LIVE</p><h3>${escapeHtml(session.planName)}</h3><p>Rozpoczęto ${escapeHtml(formatDate(session.scheduledDate || todayIso()))}</p></div><span class="training-live-badge">LIVE</span></header><div class="training-live-session-card">${rows}<button type="button" class="training-primary-button wide" data-training-action="finish-local">Zakończ trening</button></div>`;
        }
        const coachDay = trainerWorkoutForDate(data.selectedDate);
        const plan = planById(data.schedule[data.selectedDate]);
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-strength"></use></svg></span><div><p class="eyebrow">GOTOWOŚĆ DO TRENINGU</p><h3>Mój trening LIVE</h3><p>Rozpocznij trening przypisany na ${escapeHtml(formatDate(data.selectedDate))}.</p></div></header><div class="training-live-start-grid">${coachDay ? `<article><span class="eyebrow">OD TRENERA</span><h4>${escapeHtml(coachDay.plan?.name || "Plan treningowy")}</h4><p>${(coachDay.plan?.exercises || []).length} ćwiczeń</p><button type="button" class="training-primary-button" data-training-action="start-coach" data-date="${data.selectedDate}" data-day="${escapeHtml(coachDay.day_of_week)}">▶ Rozpocznij LIVE</button></article>` : ""}${plan ? `<article><span class="eyebrow">TWÓJ PLAN</span><h4>${escapeHtml(plan.name)}</h4><p>${planExerciseNames(plan).length} ćwiczeń</p><button type="button" class="training-primary-button" data-training-action="start-local" data-plan-id="${escapeHtml(plan.id)}">▶ Rozpocznij</button></article>` : ""}${!coachDay && !plan ? `<div class="training-empty-card">Wybierz dzień w kalendarzu i przypisz do niego plan, aby rozpocząć trening.</div>` : ""}</div>`;
    }
    function renderHistory() {
        const combined = [
            ...data.sessions.filter((session) => session.finishedAt).map((session) => ({ ...session, sourceLabel: "Twój trening" })),
            ...remoteHistory.map((session) => ({ ...session, sourceLabel: "Trening z konta" }))
        ].sort((a, b) => Number(b.finishedAt || 0) - Number(a.finishedAt || 0));
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-event"></use></svg></span><div><p class="eyebrow">HISTORIA SESJI I SERII</p><h3>Dziennik treningowy</h3><p>Ukończone treningi i zapisane wyniki.</p></div></header><div class="training-history-list">${combined.length ? combined.map((session) => `<article class="training-history-card"><span class="training-status-dot green"></span><div><strong>${escapeHtml(session.planName || "Trening")}</strong><small>${escapeHtml(formatDate(session.scheduledDate || todayIso()))} · ${escapeHtml(session.sourceLabel)}</small></div><span>${(session.exercises || []).length} ćwiczeń</span></article>`).join("") : `<div class="training-empty-card">Po zakończeniu treningu jego podsumowanie pojawi się tutaj.</div>`}</div>`;
    }
    function renderFavorites() {
        const exercises = data.favoriteExercises.map(exerciseById);
        const plans = data.plans.filter((plan) => data.favoritePlans.includes(plan.id));
        return `<header class="training-section-heading"><span class="training-heading-icon"><svg><use href="#icon-coach"></use></svg></span><div><p class="eyebrow">ZAPISANE ELEMENTY</p><h3>Ulubione</h3><p>Ćwiczenia i plany, do których chcesz szybko wrócić.</p></div></header><h4 class="training-subheading">Ćwiczenia</h4>${renderExerciseCards(exercises)}<h4 class="training-subheading">Plany</h4><div class="training-plan-list">${plans.length ? plans.map((plan) => renderPlanCard(plan)).join("") : `<div class="training-empty-card">Nie masz jeszcze ulubionych własnych planów.</div>`}</div>`;
    }
    function renderBuilderList() {
        const list = workspace.querySelector("[data-training-builder-list]");
        if (!list) return;
        const query = builderQuery.trim().toLocaleLowerCase("pl");
        const filtered = catalog.filter((exercise) => !query || `${exercise.name} ${exercise.group} ${exercise.equipment}`.toLocaleLowerCase("pl").includes(query));
        list.innerHTML = renderExerciseCards(filtered, "builder");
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
    function startLocalWorkout(planId) {
        const plan = planById(planId);
        if (!plan) return;
        data.activeSession = {
            id: crypto.randomUUID?.() || `${Date.now()}`,
            planId: plan.id, planName: plan.name, scheduledDate: data.selectedDate,
            startedAt: Date.now(), exercises: (plan.exerciseIds || []).map((id) => ({ name: exerciseById(id).name, exerciseId: id, sets: 3, reps: 10, weightKg: null, completed: [] }))
        };
        saveState(); data.main = "plans"; data.sub = "live"; render();
    }
    async function finishRemoteWorkout() {
        if (!remoteLive?.session_id) return;
        setStatus("Zapisuję zakończenie treningu…");
        try {
            const result = await callRpc("finish_my_training_live_session", { p_session_id: remoteLive.session_id });
            if (result?.ok === false) throw new Error(result.error || "Nie udało się zakończyć treningu.");
            remoteLive = null;
            await loadRemoteHistory();
            setStatus("Trening oznaczony jako wykonany.", "success");
            render();
        } catch (error) { setStatus(error?.message || "Nie udało się zakończyć treningu.", "error"); }
    }
    function finishLocalWorkout() {
        if (!data.activeSession) return;
        const finished = { ...data.activeSession, finishedAt: Date.now() };
        data.sessions.unshift(finished);
        data.completedDates = toggleArrayEntry(data.completedDates, finished.scheduledDate);
        data.activeSession = null;
        saveState(); setStatus("Trening zapisany jako wykonany.", "success"); render();
    }
    function handleAction(button) {
        const action = button.dataset.trainingAction;
        if (action === "month-prev" || action === "month-next") {
            const [year, month] = data.month.split("-").map(Number);
            const date = new Date(year, month - 1 + (action === "month-prev" ? -1 : 1), 1);
            data.month = monthKey(date); saveState(); render();
        } else if (action === "assign-plan") {
            const planId = document.getElementById("training-plan-choice")?.value;
            if (!planId) return setStatus("Wybierz zapisany plan.", "error");
            data.schedule[data.selectedDate] = planId; saveState(); setStatus("Plan dodany do kalendarza.", "success"); render();
        } else if (action === "remove-schedule") {
            delete data.schedule[data.selectedDate]; saveState(); render();
        } else if (action === "ready-mode") {
            data.readyMode = button.dataset.value; saveState(); render();
        } else if (action === "favorite-exercise") {
            data.favoriteExercises = toggleArrayEntry(data.favoriteExercises, button.dataset.id); saveState(); render();
        } else if (action === "favorite-plan") {
            data.favoritePlans = toggleArrayEntry(data.favoritePlans, button.dataset.id); saveState(); render();
        } else if (action === "select-exercise") {
            data.builderExerciseIds = toggleArrayEntry(data.builderExerciseIds || [], button.dataset.id); saveState(); renderBuilderList();
        } else if (action === "schedule-plan") {
            const planId = button.dataset.planId;
            if (!planById(planId)) return setStatus("Tego planu nie można przypisać jako własnego.", "error");
            data.schedule[data.selectedDate] = planId; data.main = "plans"; data.sub = "calendar"; saveState(); setStatus("Plan dodany do wybranego dnia.", "success"); render();
        } else if (action === "start-local") startLocalWorkout(button.dataset.planId);
        else if (action === "start-coach") void startCoachWorkout(button);
        else if (action === "complete-remote-set") {
            void (async () => {
                button.disabled = true;
                try {
                    const result = await callRpc("complete_training_live_set", { p_set_id: button.dataset.setId, p_actual_reps: Number(button.dataset.reps) });
                    if (result?.ok === false) throw new Error(result.error || "Nie udało się zapisać serii.");
                    const latest = await callRpc("get_my_training_live_session");
                    remoteLive = latest?.session || (latest?.session_id ? latest : null); render();
                } catch (error) { button.disabled = false; setStatus(error?.message || "Nie udało się zapisać serii.", "error"); }
            })();
        } else if (action === "finish-remote") void finishRemoteWorkout();
        else if (action === "complete-local-set") {
            const exercise = data.activeSession?.exercises?.[Number(button.dataset.exercise)];
            const setIndex = Number(button.dataset.set);
            if (exercise) exercise.completed = toggleArrayEntry(exercise.completed || [], setIndex);
            saveState(); render();
        } else if (action === "finish-local") finishLocalWorkout();
        else if (action === "delete-plan") {
            const id = button.dataset.id;
            data.plans = data.plans.filter((plan) => plan.id !== id);
            data.favoritePlans = data.favoritePlans.filter((planId) => planId !== id);
            Object.keys(data.schedule).forEach((date) => { if (data.schedule[date] === id) delete data.schedule[date]; });
            saveState(); render();
        }
    }

    root.addEventListener("click", (event) => {
        const main = event.target.closest("[data-training-main]");
        if (main) { data.main = main.dataset.trainingMain; saveState(); setStatus(""); render(); return; }
        const sub = event.target.closest("[data-training-sub]");
        if (sub) { data.main = "plans"; data.sub = sub.dataset.trainingSub; saveState(); setStatus(""); render(); if (data.sub === "history") void loadRemoteHistory().then(render); return; }
        const group = event.target.closest("[data-training-group]");
        if (group) { atlasGroup = group.dataset.trainingGroup; render(); return; }
        if (event.target.closest("[data-training-group-back]")) { atlasGroup = "ALL"; atlasQuery = ""; render(); return; }
        if (event.target.closest("[data-training-filter-toggle]")) { atlasFiltersOpen = !atlasFiltersOpen; render(); return; }
        const category = event.target.closest("[data-training-category]");
        if (category) { data.trainerCategory = category.dataset.trainingCategory; saveState(); render(); return; }
        const date = event.target.closest("[data-training-date]");
        if (date) { data.selectedDate = date.dataset.trainingDate; saveState(); render(); return; }
        const action = event.target.closest("[data-training-action]");
        if (action) handleAction(action);
    });
    root.addEventListener("input", (event) => {
        const input = event.target;
        if (input.dataset.trainingSearch === "atlas") { atlasQuery = input.value; const selection = input.selectionStart; render(); const next = root.querySelector('[data-training-search="atlas"]'); next?.focus(); next?.setSelectionRange(selection, selection); }
        if (input.dataset.trainingSearch === "builder") { builderQuery = input.value; const selection = input.selectionStart; renderBuilderList(); const next = root.querySelector('[data-training-search="builder"]'); next?.focus(); next?.setSelectionRange(selection, selection); }
    });
    root.addEventListener("change", (event) => {
        if (event.target.matches("[data-training-equipment]")) atlasEquipment = event.target.value;
        if (event.target.matches("[data-training-difficulty]")) atlasDifficulty = event.target.value;
        if (event.target.matches("[data-training-equipment], [data-training-difficulty]")) render();
    });
    root.addEventListener("submit", (event) => {
        const form = event.target.closest("[data-training-create-form]");
        if (!form) return;
        event.preventDefault();
        const name = new FormData(form).get("name")?.toString().trim();
        const exerciseIds = data.builderExerciseIds || [];
        if (!name || !exerciseIds.length) return setStatus("Podaj nazwę planu i dodaj przynajmniej jedno ćwiczenie.", "error");
        data.plans.unshift({ id: crypto.randomUUID?.() || `${Date.now()}`, name, exerciseIds: [...exerciseIds], createdAt: Date.now() });
        data.builderExerciseIds = []; saveState(); setStatus("Plan został zapisany.", "success"); render();
    });
    clientsRoot?.addEventListener("click", (event) => {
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
        if (kind === "start") {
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
                    api()?.navigate?.("training");
                } catch (error) { setClientTrainingStatus(error?.message || "Nie udało się uruchomić treningu LIVE.", "error"); }
            })();
        } else if (kind === "complete-set") {
            void (async () => {
                action.disabled = true;
                try {
                    const result = await callRpc("complete_training_live_set", { p_set_id: action.dataset.setId, p_actual_reps: Number(action.dataset.reps) });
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
    clientsRoot?.addEventListener("submit", (event) => {
        const form = event.target.closest("[data-client-training-form]");
        if (!form) return;
        event.preventDefault();
        void (async () => {
            const userId = api()?.selectedClientId?.();
            if (!userId || !api()?.isAdmin?.()) return setClientTrainingStatus("Wybierz klienta w Panelu Dieta.", "error");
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
                        exercises: (plan.exerciseIds || []).map((id) => {
                            const exercise = exerciseById(id);
                            return { exercise_id: exercise.id, exercise_name: exercise.name, sets: 3, reps: 10, target_weight_kg: null, rest_seconds: 90, difficulty: exercise.difficulty || null };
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
    document.getElementById("training-refresh")?.addEventListener("click", () => { void loadRemoteTraining(); });

    fetch(new URL("./training-exercises.json?v=web-parity-20261208-v3", document.baseURI), { cache: "force-cache" })
        .then((response) => response.ok ? response.json() : [])
        .then((items) => { catalog = Array.isArray(items) ? items : []; if (root.classList.contains("active")) render(); })
        .catch(() => { catalog = []; });

    window.PWD_TRAINING_WEB = {
        onNavigate(route) {
            if (route !== "training") return;
            loadState(); render(); void loadRemoteTraining();
        },
        onClientPortal() {
            clientPanelTab = "diet";
            clientsRoot?.querySelectorAll("[data-client-panel-tab]").forEach((button) => {
                const active = button.dataset.clientPanelTab === "diet";
                button.classList.toggle("active", active);
                button.setAttribute("aria-selected", String(active));
            });
            clientsRoot?.querySelectorAll("[data-client-panel-view]").forEach((view) => { view.hidden = view.dataset.clientPanelView !== "diet"; });
        }
    };
})();


