(() => {
    const root = document.getElementById("profile-training-intake-fields");
    if (!root) return;

    const optionLabels = {
        goals: { fat_loss: "Spalanie tkanki tłuszczowej", fitness: "Ogólna sprawność", return_after_injury: "Powrót po kontuzji", general_health: "Lepsze zdrowie", learn_technique: "Nauka techniki", muscle_building: "Budowanie masy", other: "Inne" },
        muscles: { none: "Brak", chest: "Klatka", shoulders: "Barki", triceps: "Triceps", biceps: "Biceps", back: "Plecy", glutes: "Pośladki", legs: "Nogi" },
        health: { asthma: "Astma / problemy oddechowe", diabetes: "Cukrzyca typu I lub II", recent_surgery: "Zabieg w ostatnich 12 miesiącach", kidney_disease: "Choroby nerek", thyroid: "Problemy z tarczycą", musculoskeletal: "Problemy mięśniowo-stawowe", chest_pain: "Bóle w klatce piersiowej", sleep_issues: "Problemy ze snem", mood_concerns: "Rozdrażnienie / obniżony nastrój", back_pain: "Bóle kręgosłupa", knee_pain: "Ból kolana", ankle_pain: "Ból stawu skokowego", allergies: "Alergie / nietolerancje pokarmowe", other: "Inne", none: "Brak dolegliwości" },
        motivation: { very_high: "Bardzo wysoka", high: "Wysoka", medium: "Średnia", low: "Niska" },
        attitude: { like: "Lubię", neutral: "Neutralnie", dislike: "Nie lubię" },
        yesNo: { yes: "Tak", no: "Nie" },
        work: { sedentary: "Siedząca", light: "Lekka", moderate: "Umiarkowana", heavy: "Ciężka" },
        habits: { home_cooking: "Gotuję w domu", irregular_meals: "Nieregularne pory", irregular_lifestyle: "Nieregularny tryb życia", ready_meals: "Gotowe dania", snacks: "Podjadanie", other: "Inne", none: "Żadne z powyższych" },
        drinks: { water: "Woda", flavoured_water: "Woda smakowa", tea: "Herbata", coffee: "Kawa", soda: "Napoje gazowane", alcohol: "Alkohol", juice: "Soki", other: "Inne" },
        trainingDays: { "2_3": "2–3 razy w tygodniu", "3_4": "3–4 razy w tygodniu", "5": "5 razy w tygodniu" },
        activity: { strength: "Trening siłowy", bodyweight: "Trening z masą ciała", running: "Bieganie", swimming: "Pływanie", roller_skating: "Jazda na rolkach", cycling: "Jazda na rowerze", nordic_walking: "Nordic walking", hiking: "Chodzenie po górach", walking: "Spacery", other: "Inne" },
        cooking: { yes: "Tak", weekends: "W weekendy", no: "Nie" },
        referral: { recommendation: "Polecenie", dietitian_physio: "Dietetyk / fizjoterapeuta", facebook: "Facebook", instagram: "Instagram", advertising: "Portal ogłoszeniowy", trainer_portal: "Portal trenerów", other: "Inne" }
    };

    const questions = [
        "Jaki jest Twój cel treningowy?",
        "Jak oceniasz swoją motywację i co skłoniło Cię do zmiany?",
        "Czy masz dolegliwości lub choroby? Zaznacz wszystkie pasujące.",
        "Jak oceniasz swoją obecną kondycję?",
        "Jaki masz stosunek do aktywności fizycznej?",
        "Czy lekarz wydał przeciwwskazania do aktywności?",
        "Czy przyjmujesz leki lub suplementy? Uwzględnij antykoncepcję.",
        "Kiedy wykonywano ostatnie badania i jaki był wynik?",
        "Jaki jest Twój obecny poziom aktywności i średnia liczba kroków?",
        "Jaki rodzaj pracy wykonujesz?",
        "Jakie nawyki żywieniowe Cię dotyczą?",
        "Co i w jakich ilościach pijesz?",
        "Opisz swoje posiłki i zwykłe pory ich spożywania.",
        "Jakie produkty lubisz, unikasz, których nie próbowałeś(-aś), lub na które masz alergię albo nietolerancję?",
        "Ile posiłków dziennie preferujesz?",
        "Czy chcesz indywidualny plan suplementacji?",
        "Jak często możesz trenować?",
        "Jaką aktywność lubisz najbardziej?",
        "Czy możesz samodzielnie przygotowywać posiłki?",
        "Jakie produkty lub przekąski są dla Ciebie trudne do odstawienia?",
        "Czy współpracowałeś(-aś) wcześniej z trenerem personalnym?",
        "Czego oczekujesz od trenera personalnego?",
        "W które dni i w jakich godzinach możesz trenować?",
        "Skąd dowiedziałeś(-aś) się o Project Weight Drop & Garaż Zdrowia?"
    ];
    const id = (value) => String(value).replace(/[^a-z0-9_-]/gi, "-");
    const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

    function choiceGroup(name, options, { type = "radio", required = false, compact = false } = {}) {
        return `<div class="intake-options ${compact ? "compact" : ""}" role="group">${options.map(([value, label], index) => `<label class="intake-option"><input type="${type}" name="${name}" value="${esc(value)}" ${required && index === 0 ? "data-intake-required=\"true\"" : ""}><span>${esc(label)}</span></label>`).join("")}</div>`;
    }
    function textField(name, label, { multiline = false, placeholder = "Odpowiedź opcjonalna", inherited = false } = {}) {
        const field = multiline
            ? `<textarea id="${id(name)}" name="${name}" maxlength="2000" rows="3" ${inherited ? "readonly" : ""}></textarea>`
            : `<input id="${id(name)}" name="${name}" type="text" maxlength="2000" placeholder="${esc(placeholder)}" ${inherited ? "readonly" : ""}>`;
        return `<label class="intake-field"><span>${esc(label)}</span>${field}</label>`;
    }
    function question(number, content, subtitle = "") {
        return `<fieldset class="intake-question" data-intake-question="${String(number).padStart(2, "0")}"><legend><span>${String(number).padStart(2, "0")}</span>${esc(questions[number - 1])}</legend>${subtitle ? `<p>${esc(subtitle)}</p>` : ""}${content}</fieldset>`;
    }
    const radio = (name, options, required = false) => choiceGroup(name, options, { required });
    const checks = (name, options) => choiceGroup(name, options, { type: "checkbox" });

    const health = Object.entries(optionLabels.health).map(([value, label]) => [value, label]);
    root.innerHTML = [
        question(1, `${radio("q01_goal", Object.entries(optionLabels.goals), true)}<div data-intake-conditional="q01-other" hidden>${textField("q01_other", "Opisz swój cel", { placeholder: "Np. przygotowanie do konkretnego wydarzenia" })}</div><h4>Priorytetowa partia mięśniowa <small>(opcjonalnie)</small></h4>${radio("q01_priority", Object.entries(optionLabels.muscles))}`),
        question(2, `${radio("q02", Object.entries(optionLabels.motivation))}${textField("q02_why", "Co jest głównym powodem?")}`),
        question(3, `${checks("q03_conditions", health)}<div data-intake-conditional="q03-surgery" hidden>${textField("q03_surgery", "Jaki zabieg i kiedy?", { placeholder: "Zabieg w ostatnich 12 miesiącach" })}</div><div data-intake-conditional="q03-other" hidden>${textField("q03_other", "Opisz inne dolegliwości")}</div>`),
        question(4, `${radio("q04", [1, 2, 3, 4, 5].map((value) => [String(value), `${value} / 5`]))}${textField("q04_details", "Krótki opis", { placeholder: "Opcjonalnie" })}`),
        question(5, radio("q05", Object.entries(optionLabels.attitude))),
        question(6, `${radio("q06_yes", [["no", "Nie"], ["yes", "Tak"]], true)}<div data-intake-conditional="q06-details" hidden>${textField("q06", "Jakie przeciwwskazania?", { placeholder: "Wpisz zalecenia lekarza" })}</div>`),
        question(7, textField("q07", "Nazwa i dawkowanie", { placeholder: "Leki, suplementy, antykoncepcja — opcjonalnie" })),
        question(8, textField("q08", "Badania, data i wynik", { placeholder: "Krew, mocz, wątroba lub inne — opcjonalnie" })),
        question(9, `<div class="intake-inherited-answer" id="intake-answer-q09">—</div>`, "Przeniesione z wcześniejszej karty Aktywność."),
        question(10, radio("q10", Object.entries(optionLabels.work))),
        question(11, `${checks("q11", Object.entries(optionLabels.habits))}<div data-intake-conditional="q11-other" hidden>${textField("q11_other", "Opisz inne")}</div>`),
        question(12, `${checks("q12", Object.entries(optionLabels.drinks))}${textField("q12_details", "Ilości i inne napoje", { placeholder: "Np. 2 l wody, 2 kawy dziennie" })}`),
        question(13, textField("q13", "Posiłki i typowe pory", { multiline: true, placeholder: "Śniadanie, obiad, przekąski, kolacja…" })),
        question(14, textField("q14", "Produkty i preferencje", { multiline: true, placeholder: "Napisz, co lubisz, czego unikasz oraz alergie i nietolerancje" })),
        question(15, `<div class="intake-inherited-answer" id="intake-answer-q15">—</div>`, "Przeniesione z wcześniejszej karty planu diety."),
        question(16, radio("q16", Object.entries(optionLabels.yesNo))),
        question(17, radio("q17", Object.entries(optionLabels.trainingDays), true)),
        question(18, `${radio("q18", Object.entries(optionLabels.activity), true)}<div data-intake-conditional="q18-other" hidden>${textField("q18_other", "Jaka aktywność?")}</div>`),
        question(19, radio("q19", Object.entries(optionLabels.cooking))),
        question(20, textField("q20", "Odpowiedź", { placeholder: "Opcjonalnie" })),
        question(21, `${radio("q21", Object.entries(optionLabels.yesNo))}<div data-intake-conditional="q21-details" hidden>${textField("q21_details", "Co udało się osiągnąć i czego zabrakło?")}</div>`),
        question(22, textField("q22", "Odpowiedź", { multiline: true, placeholder: "Opcjonalnie" })),
        question(23, textField("q23", "Dostępne dni i godziny", { placeholder: "Np. wtorek i czwartek po 18:00" })),
        question(24, `${checks("q24", Object.entries(optionLabels.referral))}<div data-intake-conditional="q24-other" hidden>${textField("q24_other", "Inne źródło")}</div>`)
    ].join("");

    const value = (name) => String(root.querySelector(`[name="${name}"]`)?.value || "").trim();
    const picked = (name) => [...root.querySelectorAll(`[name="${name}"]:checked`)].map((input) => input.value);
    const selected = (name) => picked(name)[0] || "";
    const limited = (text) => String(text || "").trim().slice(0, 2000);
    const message = (text) => {
        const status = document.getElementById("profile-setup-status");
        if (status) { status.textContent = text; status.classList.add("error"); }
    };
    function setInvalid(control, text) {
        control?.focus();
        control?.setAttribute("aria-invalid", "true");
        message(text);
        return false;
    }
    function conditional(name, show) {
        const container = root.querySelector(`[data-intake-conditional="${name}"]`);
        if (container) container.hidden = !show;
    }
    function updateConditionals() {
        const goal = selected("q01_goal");
        const conditions = picked("q03_conditions");
        conditional("q01-other", goal === "other");
        conditional("q03-surgery", conditions.includes("recent_surgery"));
        conditional("q03-other", conditions.includes("other"));
        conditional("q06-details", selected("q06_yes") === "yes");
        conditional("q11-other", picked("q11").includes("other"));
        conditional("q18-other", selected("q18") === "other");
        conditional("q21-details", selected("q21") === "yes");
        conditional("q24-other", picked("q24").includes("other"));
        syncInheritedAnswers();
    }
    function syncInheritedAnswers() {
        const activity = document.getElementById("setup-activity")?.value || "moderate";
        const activityLabels = { very_low: "Bardzo niska", low: "Niska", light: "Lekka", moderate: "Średnia", high: "Wysoka", very_high: "Bardzo wysoka" };
        const steps = document.getElementById("setup-average-steps")?.value || "0";
        const meals = document.getElementById("setup-meals")?.value || "3";
        const q09 = document.getElementById("intake-answer-q09");
        const q15 = document.getElementById("intake-answer-q15");
        if (q09) q09.textContent = `${activityLabels[activity] || activity} · ${steps} kroków dziennie`;
        if (q15) q15.textContent = `${meals} posiłki dziennie`;
    }

    root.addEventListener("change", (event) => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement)) return;
        const noneValues = { q03_conditions: "none", q11: "none" };
        const noneValue = noneValues[input.name];
        if (input.checked && noneValue) {
            const group = [...root.querySelectorAll(`[name="${input.name}"]`)];
            if (input.value === noneValue) group.forEach((item) => { if (item !== input) item.checked = false; });
            else group.forEach((item) => { if (item.value === noneValue) item.checked = false; });
        }
        updateConditionals();
        input.removeAttribute("aria-invalid");
    });
    root.addEventListener("input", (event) => event.target?.removeAttribute?.("aria-invalid"));
    document.getElementById("profile-setup-form")?.addEventListener("input", syncInheritedAnswers);
    document.getElementById("profile-setup-form")?.addEventListener("change", syncInheritedAnswers);
    syncInheritedAnswers();

    function validate() {
        const requiredChoices = [
            ["q01_goal", "Wybierz swój cel treningowy."],
            ["q06_yes", "Odpowiedz, czy lekarz wydał przeciwwskazania."],
            ["q17", "Wybierz liczbę treningów w tygodniu."],
            ["q18", "Wybierz lubianą aktywność fizyczną."]
        ];
        for (const [name, text] of requiredChoices) {
            if (!selected(name)) return setInvalid(root.querySelector(`[name="${name}"]`), text);
        }
        const requiredText = [
            [selected("q01_goal") === "other" ? "q01_other" : "", "Opisz swój cel treningowy."],
            [picked("q03_conditions").includes("other") ? "q03_other" : "", "Opisz inne dolegliwości."],
            [picked("q03_conditions").includes("recent_surgery") ? "q03_surgery" : "", "Podaj, jaki zabieg wykonano i kiedy."],
            [selected("q06_yes") === "yes" ? "q06" : "", "Opisz przeciwwskazania podane przez lekarza."],
            [selected("q18") === "other" ? "q18_other" : "", "Wpisz inną ulubioną aktywność."]
        ];
        for (const [name, text] of requiredText) {
            if (name && !value(name)) return setInvalid(root.querySelector(`[name="${name}"]`), text);
        }
        const consent = document.getElementById("profile-training-intake-consent");
        if (!consent?.checked) return setInvalid(consent, "Zaznacz zgodę na zapisanie i udostępnienie odpowiedzi trenerowi.");
        root.querySelectorAll("[aria-invalid=true]").forEach((item) => item.removeAttribute("aria-invalid"));
        return true;
    }

    function buildPayload() {
        const goal = selected("q01_goal");
        const conditions = picked("q03_conditions").filter((entry) => entry !== "none");
        const q17 = selected("q17");
        const activity = selected("q18");
        const q03Base = conditions.join(", ") || "none";
        const q03Details = [
            conditions.includes("recent_surgery") && value("q03_surgery") ? `Surgery details: ${value("q03_surgery")}` : "",
            conditions.includes("other") && value("q03_other") ? `Other: ${value("q03_other")}` : ""
        ].filter(Boolean).join(" · ");
        const answers = {
            q01: `${goal}${goal === "other" ? `: ${value("q01_other")}` : ""}`,
            q02: `${selected("q02")}${value("q02_why") ? ` · ${value("q02_why")}` : ""}`,
            q03: `${q03Base}${q03Details ? ` · ${q03Details}` : ""}`,
            q04: `${selected("q04")}${value("q04_details") ? ` · ${value("q04_details")}` : ""}`,
            q05: selected("q05"),
            q06: `${selected("q06_yes")}${value("q06") ? ` · ${value("q06")}` : ""}`,
            q07: value("q07"),
            q08: value("q08"),
            q09: `${document.getElementById("setup-activity")?.value || "moderate"} · ${document.getElementById("setup-average-steps")?.value || "0"} steps`,
            q10: selected("q10"),
            q11: `${picked("q11").filter((entry) => entry !== "none").join("\u001f")}${picked("q11").includes("other") && value("q11_other") ? `: ${value("q11_other")}` : ""}`,
            q12: `${picked("q12").join("\u001f")}${value("q12_details") ? `: ${value("q12_details")}` : ""}`,
            q13: value("q13"),
            q14: value("q14"),
            q15: `${document.getElementById("setup-meals")?.value || "3"} meals per day`,
            q16: selected("q16"),
            q17,
            q18: `${activity}${activity === "other" ? `: ${value("q18_other")}` : ""}`,
            q19: selected("q19"),
            q20: value("q20"),
            q21: `${selected("q21")}${selected("q21") === "yes" && value("q21_details") ? ` · ${value("q21_details")}` : ""}`,
            q22: value("q22"),
            q23: value("q23"),
            q24: `${picked("q24").join("\u001f")}${picked("q24").includes("other") && value("q24_other") ? ` · Other: ${value("q24_other")}` : ""}`
        };
        Object.keys(answers).forEach((key) => { answers[key] = limited(answers[key]); });
        const priority = selected("q01_priority") || "none";
        const otherActivity = activity === "other" ? value("q18_other") : "";
        return {
            p_training_goal: goal,
            p_health_conditions: conditions,
            p_doctor_contraindication: selected("q06_yes") === "yes",
            p_training_days_per_week: q17 === "2_3" ? 3 : q17 === "3_4" ? 4 : 5,
            p_priority_muscle: priority,
            p_preferred_activity: activity,
            p_other_activity: otherActivity || null,
            p_questionnaire_answers: answers,
            p_sharing_consent: document.getElementById("profile-training-intake-consent")?.checked === true
        };
    }

    async function save() {
        const api = window.PWD_WEB_APP;
        if (!api?.rpc) throw new Error("Nie można połączyć się z aplikacją. Zaloguj się ponownie.");
        const { data, error } = await api.rpc("save_my_training_intake_v2", buildPayload());
        if (error) throw error;
        if (data?.ok !== true) throw new Error(data?.error === "sharing_consent_required" ? "Zaznacz zgodę na udostępnienie odpowiedzi trenerowi." : "Nie udało się zapisać formularza. Spróbuj ponownie.");
        return true;
    }

    function displayValue(key, raw) {
        const valueText = String(raw || "").trim();
        if (!valueText) return "Nie podano";
        const maps = {
            q01: optionLabels.goals, q02: optionLabels.motivation, q04: {}, q05: optionLabels.attitude,
            q06: optionLabels.yesNo, q10: optionLabels.work, q11: optionLabels.habits, q12: optionLabels.drinks,
            q16: optionLabels.yesNo, q17: optionLabels.trainingDays, q18: optionLabels.activity,
            q19: optionLabels.cooking, q24: optionLabels.referral
        };
        const mapping = maps[key] || {};
        if (key === "q03") {
            const [main, ...extra] = valueText.split(" · ");
            const conditions = main.split(", ").map((token) => optionLabels.health[token] || token).join(", ");
            return [conditions, ...extra].filter(Boolean).join(" · ");
        }
        if (["q11", "q12", "q24"].includes(key)) {
            const [main, ...extra] = valueText.split(/(: | · Other: )/);
            const labels = main.split("\u001f").map((token) => mapping[token] || token).join(", ");
            return `${labels}${extra.join("")}`;
        }
        if (key === "q09") {
            const [level, steps] = valueText.split(" · ");
            const levels = { very_low: "Bardzo niska", low: "Niska", light: "Lekka", moderate: "Średnia", high: "Wysoka", very_high: "Bardzo wysoka" };
            return `${levels[level] || level}${steps ? ` · ${steps.replace(" steps", " kroków dziennie")}` : ""}`;
        }
        if (key === "q18" && valueText.startsWith("other: ")) return `Inne: ${valueText.slice(7)}`;
        if (key === "q15") return valueText.replace(" meals per day", " posiłki dziennie");
        const separator = key === "q01" ? ": " : " · ";
        const parts = valueText.split(separator);
        parts[0] = mapping[parts[0]] || parts[0];
        return parts.join(separator);
    }
    function renderSummary(intake) {
        const answers = intake?.questionnaire_answers;
        const hasAnswers = answers && typeof answers === "object" && Object.keys(answers).length > 0;
        const muscleLabels = optionLabels.muscles;
        const goalLabels = optionLabels.goals;
        const activityLabels = optionLabels.activity;
        const healthConditions = intake?.health_conditions ?? intake?.p_health_conditions ?? [];
        const goal = intake?.training_goal ?? intake?.p_training_goal ?? "";
        const priority = intake?.priority_muscle ?? intake?.p_priority_muscle ?? "";
        const activity = intake?.preferred_activity ?? intake?.p_preferred_activity ?? "";
        const otherActivity = intake?.other_activity ?? intake?.p_other_activity ?? "";
        const trainingDays = intake?.training_days_per_week ?? intake?.p_training_days_per_week;
        const contraindication = intake?.doctor_contraindication ?? intake?.p_doctor_contraindication;
        const fallbackRows = [
            ["Cel", goalLabels[goal] || goal || "Nie podano"],
            ["Dolegliwości", Array.isArray(healthConditions) && healthConditions.length ? healthConditions.map((item) => optionLabels.health[item] || item).join(", ") : "Brak zaznaczonych"],
            ["Przeciwwskazania lekarskie", contraindication === true || contraindication === "true" ? "Tak" : "Nie"],
            ["Dni treningowe", trainingDays ? `${esc(trainingDays)} dni w tygodniu` : "Nie podano"],
            ["Ulubiona aktywność", activity === "other" ? (otherActivity || "Inne") : (activityLabels[activity] || activity || "Nie podano")]
        ];
        const content = hasAnswers
            ? `<dl class="client-intake-answer-list">${questions.map((title, index) => {
                const key = `q${String(index + 1).padStart(2, "0")}`;
                return `<div><dt>${index + 1}. ${esc(title)}</dt><dd>${esc(displayValue(key, answers[key]))}</dd></div>`;
            }).join("")}</dl>`
            : `<dl class="client-intake-answer-list">${fallbackRows.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl>`;
        const priorityRow = `<dl class="client-intake-answer-list client-intake-priority"><div><dt>Priorytet mięśniowy</dt><dd>${esc(muscleLabels[priority] || priority || "Nie podano")}</dd></div></dl>`;
        const updated = intake?.updated_at ? `<small>Ostatnia aktualizacja: ${esc(new Intl.DateTimeFormat("pl-PL", { dateStyle: "medium" }).format(new Date(intake.updated_at)))}</small>` : "";
        return `<section class="client-training-intake-summary"><details><summary><span><strong>Profil treningowy i zdrowie</strong><small>${hasAnswers ? "Zapisane odpowiedzi · 24 pytania" : "Formularz dodatkowy"}</small></span><b aria-hidden="true">⌄</b></summary><div class="client-intake-summary-body">${content}${priorityRow}<p class="client-intake-consent">Udostępnianie trenerowi zaakceptowane</p>${updated}</div></details></section>`;
    }

    window.PWD_TRAINING_INTAKE = { validate, save, renderSummary, syncInheritedAnswers };
})();
