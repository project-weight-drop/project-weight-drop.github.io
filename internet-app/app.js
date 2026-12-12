(() => {
    "use strict";

    const REQUIRED_PROJECT_REFS = Object.freeze({ DEV: "iqqiizsehdjwenqowsqc", PROD: "otffqsoiqbscdvgnrrpb" });
    const config = window.PROJECT_WEIGHT_DROP_WEB_CONFIG;
    const REQUIRED_PROJECT_REF = REQUIRED_PROJECT_REFS[config?.environment] || REQUIRED_PROJECT_REFS.PROD;
    const CURRENT_PRIVACY_POLICY_VERSION = "2026-08-26";
    const COMMUNITY_RULES_VERSION = "2026-09-09";
    const WEB_ACTIVITY_TOUCH_INTERVAL_MS = 15 * 60 * 1000;
    const WEB_ACTIVITY_TOUCH_STORAGE_PREFIX = `project-weight-drop-web-activity:${REQUIRED_PROJECT_REF}:`;
    const WEB_APP_VERSION = "web-0.14.12-build28";
    // Consent storage accepts app_version values of at most 40 characters.
    const CONSENT_APP_VERSION = WEB_APP_VERSION.slice(0, 40);
    const LANGUAGE_STORAGE_KEY = "project-weight-drop-web-language";
    const SUPPORTED_LANGUAGES = new Set(["pl", "en", "de"]);
    const LANGUAGE_LOCALES = Object.freeze({ pl: "pl-PL", en: "en-GB", de: "de-DE" });
    const LANGUAGE_COPY = Object.freeze({
        pl: {
            chooseLanguage: "Wybierz język",
            homeMenuButton: "Menu",
            homeMenuAria: "Menu aplikacji",
            homeMenuWebsite: "Strona internetowa",
            homeMenuInstagram: "Instagram",
            homeMenuInstagramGarage: "Instagram Garaż Zdrowia",
            homeMenuPwdWhatsapp: "Project Weight Drop",
            homeMenuGarageWhatsapp: "Garaż Zdrowia",
            homeMenuAbout: "O nas",
            homeMenuTagline: "Lepsza wersja Ciebie<br>każdego dnia",
            backWebsite: "Wróć do strony głównej",
            webApp: "Aplikacja internetowa",
            signIn: "Logowanie",
            signUp: "Rejestracja",
            displayName: "Nazwa użytkownika",
            displayNamePlaceholder: "Jak mamy się do Ciebie zwracać?",
            password: "Hasło",
            passwordPlaceholder: "Minimum 8 znaków",
            repeatPassword: "Powtórz hasło",
            repeatPasswordPlaceholder: "Powtórz hasło",
            showPassword: "Pokaż",
            hidePassword: "Ukryj",
            signupNote: "Po rejestracji sprawdź pocztę oraz folder Spam i potwierdź adres e-mail.",
            welcome: "Witaj ponownie",
            createAccount: "Utwórz konto",
            signInCopy: "Zaloguj się kontem Project Weight Drop.",
            signUpCopy: "Utwórz konto Project Weight Drop albo zaloguj się do istniejącego.",
            signingIn: "Logowanie…",
            creatingAccount: "Tworzenie konta…",
            signingInAction: "Logując się",
            creatingAction: "Tworząc konto",
            signInStatus: "Połączenie z kontem Project Weight Drop",
            signUpStatus: "Rejestracja konta Project Weight Drop",
            back: "Wróć",
            logout: "Wyloguj",
            loggingOut: "Wylogowywanie…",
            logoutFailed: "Nie udało się wylogować. Spróbuj ponownie.",
            resetProfileProgress: "Zresetuj profil i postępy",
            adminActions: "Akcje administratora",
            readOnly: "Odczyt",
            routes: { home: "Home", meals: "Posiłki", training: "Trening", fridge: "Lodówka", coach: "Coach", progress: "Progres", clients: "Klienci", myCoach: "Mój trener", profile: "Profil", supplements: "Suplementacja", "client-portal": "Klienci" },
            supportChat: "Czat z Przemalą",
            clientPanel: "Panel podopiecznego",
            individualCoaching: "Prowadzenie indywidualne",
            clientPanelTitle: "Panel podopiecznego",
            clientsAdmin: "Podopieczni",
            clientReportsSubtitle: "Tygodniowe pomiary i raporty",
            adminReportsSubtitle: "Raporty i historia pomiarów",
            adminListSubtitle: "Aktywowane PIN-em panele i raporty podopiecznych.",
            adminUsersTitle: "Użytkownicy aplikacji",
            adminPanelTitle: "Panel administratora",
            adminUsersProfileSubtitle: "Wszystkie konta zarejestrowane w aplikacji.",
            adminUsersLoading: "Wczytywanie kont aplikacji…",
            adminUsersRefresh: "Odśwież listę",
            adminUsersEmpty: "Brak użytkowników do wyświetlenia.",
            adminUsersUnavailable: "Nie udało się wczytać listy użytkowników.",
            adminClientsTitle: "Podopieczni z aktywnym panelem",
            clientPortalNoMembers: "Jeszcze nikt nie aktywował panelu PIN-em.",
            firstLogin: "Pierwsze logowanie",
            lastActivity: "Ostatnia aktywność",
            noData: "Brak danych",
            noDataShort: "—",
            tryAgain: "Spróbuj ponownie",
            backToClients: "Wróć do podopiecznych",
            clientNameFallback: "Podopieczny",
            emailMissing: "Brak e-maila",
            adminUserSearchLabel: "Szukaj konta po adresie e-mail",
            adminUserSearchPlaceholder: "Wpisz adres e-mail",
            adminUserSearchNoResults: "Nie znaleziono konta o takim adresie e-mail.",
            adminProActive: "PRO aktywne",
            adminProAdminSource: "PRO przyznane przez administratora",
            adminProGooglePlaySource: "PRO z Google Play",
            adminProGenericSource: "Aktywny dostęp PRO",
            adminFree: "FREE",
            adminGrantPro: "Przyznaj PRO",
            adminRevokePro: "Odbierz admin. PRO",
            adminGrantProConfirm: "Czy przyznać PRO temu kontu?",
            adminRevokeProConfirm: "Czy odebrać temu kontu dostęp PRO przyznany przez administratora?",
            adminProGranted: "Dostęp PRO przyznany.",
            adminProRevoked: "Adminowe PRO odebrane. Dostęp z Google Play pozostaje bez zmian.",
            adminProChangeFailed: "Nie udało się zmienić dostępu PRO. Spróbuj ponownie.",
            adminProChanging: "Zapisywanie…",
            adminProStoreManaged: "Ten dostęp PRO jest zarządzany przez Google Play.",
            reportDate: "Data raportu",
            reportWeekOf: "Raport z {date}",
            reportDateWithValue: "Data wysłania: {date}",
            reportCount: "Raporty",
            clientReportHistory: "Historia raportów",
            clientNoReports: "Nie wysłano jeszcze raportu.",
            reportAlreadySent: "Raport za ten tydzień jest już zapisany.",
            comparisonTitle: "Porównanie z poprzednim raportem",
            comparisonDates: "Daty raportów",
            comparisonValues: "Poprzedni → obecny",
            comparisonChange: "Zmiana",
            noPreviousReport: "Brak wcześniejszego raportu do porównania.",
            weeklyReportTitle: "Raport tygodniowy",
            weeklyReportDueCopy: "Wyślij raport za bieżący tydzień. Formularz jest dostępny do końca tygodnia.",
            weeklyReportSentCopy: "Raport za ten tydzień został już wysłany. Nowy formularz pojawi się w poniedziałek.",
            weeklyReportCurrentWeek: "Tydzień od",
            reportNotDue: "Raport za ten tydzień jest już zapisany.",
            reportDataInvalid: "Sprawdź wagę (35–350 kg) i pomiary. Wartości obwodów muszą mieścić się w podanych zakresach.",
            reportConsentRequired: "Zaznacz zgodę na przekazanie raportu Przemali.",
            pinAttemptsExceeded: "Za dużo prób wpisania PIN-u. Spróbuj ponownie za godzinę.",
            pinInvalid: "PIN jest nieprawidłowy. Sprawdź go i spróbuj ponownie.",
            adminRequired: "Brak uprawnień administratora do raportów podopiecznych.",
            clientPortalUnavailable: "Funkcja panelu podopiecznego jest chwilowo niedostępna. Odśwież stronę lub spróbuj ponownie później.",
            clientNetworkError: "Nie udało się połączyć z serwisem. Sprawdź internet i spróbuj ponownie.",
            clientPortalSaveFailed: "Nie udało się wczytać lub zapisać danych panelu. Spróbuj ponownie.",
            reportSaveFailed: "Nie udało się zapisać raportu. Spróbuj ponownie.",
            reportSent: "WYSŁANO",
            reportMissing: "BRAK",
            reportUpcoming: "NIE TERAZ",
            clientPortalAccessEyebrow: "DOSTĘP DLA PODOPIECZNYCH",
            clientPortalOpenTitle: "Otwórz swój panel",
            clientPortalPinPrompt: "Wpisz jeden 6-cyfrowy PIN od trenera, aby odblokować wspólny Panel Dieta i Panel Trening.",
            pinLabel: "PIN",
            pinNotStored: "PIN nie jest zapisywany w przeglądarce ani w profilu.",
            checkingPin: "SPRAWDZANIE PIN-U…",
            openPanel: "OTWÓRZ PANEL",
            weightExample: "np. 85,5",
            reportFormQuestion: "Jak minął Ci ten tydzień?",
            dietFieldLabel: "Dieta",
            optionalMeasurements: "Pomiary ciała · opcjonalnie",
            reportRatingPrompt: "Jak się czujesz? Oceń od 1 do 10.",
            coachNoteOptional: "Notatka dla Przemali · opcjonalnie",
            reportNotePlaceholder: "Możesz dopisać ważne informacje z tego tygodnia.",
            reportConsentCopy: "Zgadzam się przekazać Przemali ten raport, w tym dane o wadze, pomiarach i samopoczuciu. Raport zostanie zapisany w aplikacji i będzie widoczny dla administratora programu.",
            weeklyReportFormHint: "Jeden raport możesz wysłać w każdym tygodniu. Nowy tydzień raportowy zaczyna się w poniedziałek, a historia pozostaje na Twoim koncie.",
            sendReportToCoach: "WYŚLIJ RAPORT DO PRZEMALI",
            savingReport: "ZAPISYWANIE RAPORTU…",
            clientPanelIntro: "Wpisz PIN od Przemali, aby otworzyć panel i wysyłać cotygodniowe pomiary oraz raporty.",
            clientPanelLoading: "Wczytywanie danych panelu…",
            dietLabel: "Rodzaj diety",
            weightLabel: "Waga (kg)",
            reportNote: "Notatka",
            waistLabel: "Talia (cm)",
            hipsLabel: "Biodra (cm)",
            chestLabel: "Klatka (cm)",
            armLabel: "Ramię (cm)",
            thighLabel: "Udo (cm)",
            wellbeingLabel: "Samopoczucie (1–10)",
            energyLabel: "Energia (1–10)",
            strengthLabel: "Siła (1–10)",
            managedPlanTitle: "Plan od Przemali",
            managedPlanHeading: "Podopieczny jest prowadzony przez Przemysława",
            managedPlanCopy: "Indywidualne wyliczenia kalorii i makro są dobierane przez człowieka. Plan jest aktualizowany po pełnym miesiącu współpracy.",
            managedPlanAuto: "Zmiany zapisane przez Przemysława pojawią się tutaj automatycznie.",
            caloriesLabel: "Kalorie",
            proteinLabel: "Białko",
            fatLabel: "Tłuszcz",
            carbsLabel: "Węglowodany",
            managedMondayTitle: "Jesteś podopiecznym Przemysława",
            managedMondayNoWeekly: "Nie musisz wypełniać cotygodniowego formularza — raport jest dostępny raz na miesiąc.",
            managedMondayHuman: "Kalorie i makro są wyliczane indywidualnie i dopasowywane przez człowieka.",
            managedMondayMonth: "Aktualizacja planu następuje po pełnym miesiącu współpracy. Każda zmiana zapisana przez Przemysława pojawi się w aplikacji automatycznie.",
            close: "Zamknij",
            adminPlanTitle: "Plan kalorii i makro",
            adminPlanHint: "Ten plan ustala administrator. Zapisane wartości pojawią się u podopiecznego w aplikacji.",
            savePlan: "ZATWIERDŹ I WYŚLIJ PLAN",
            savingPlan: "ZAPISYWANIE PLANU…",
            planSaved: "Plan został zapisany. Nowe wartości będą synchronizowane z aplikacją podopiecznego.",
            reportUpdated: "Raport został poprawiony.",
            reportDeleted: "Raport został usunięty.",
            memberRemoved: "Podopieczny został usunięty. Dane prowadzenia skasowano, a konto wróciło do automatycznych ustawień aplikacji.",
            memberRemovedRegenerate: "Podopieczny został usunięty. Dane prowadzenia skasowano, przywrócono automatyczne kalorie i makro. Nowy jadłospis należy wygenerować ponownie.",
            adminReportEdit: "Edytuj raport",
            adminReportDelete: "Usuń raport",
            adminMemberDelete: "Usuń podopiecznego",
            saveChanges: "ZAPISZ ZMIANY",
            cancel: "Anuluj",
            adminReportEditTitle: "Popraw raport",
            adminReportDeleteConfirm: "Czy na pewno usunąć ten raport? Tej operacji nie można cofnąć.",
            adminMemberDeleteConfirm: "Usunąć podopiecznego? Z Supabase zostaną trwale usunięte wyłącznie dane prowadzenia: dostęp PIN, raporty i indywidualny plan. Konto, profil, postępy, pomiary i dziennik posiłków zostaną zachowane. Aplikacja przywróci automatyczne kalorie i makro, a jadłospis z planu indywidualnego trzeba będzie wygenerować ponownie. Tej operacji nie można cofnąć.",
            automaticPlanRestoreFailed: "Nie można bezpiecznie przywrócić automatycznego planu. Żadne dane nie zostały usunięte.",
            reportSavedProduction: "Raport został zapisany i jest widoczny w panelu administratora.",
            activationSuccess: "Panel został aktywowany i przypisany do Twojego konta.",
            invalidPlanValues: "Sprawdź wartości planu. Dozwolone zakresy: 1000–6000 kcal, białko 20–400 g, tłuszcz 10–400 g, węglowodany 0–800 g.",
            ketoCarbLimit: "Dla aktywnego planu KETO limit węglowodanów wynosi 45 g. Zmień wartość albo najpierw ustaw inną dietę.",
            invalidReportValues: "Sprawdź wagę i oceny. Waga musi wynosić 35–350 kg, a każda ocena 1–10.",
            trialActiveHeading: "2 DNI PRO ZA DARMO — TEST JEST AKTYWNY",
            trialInactiveHeading: "OKRES TESTOWY PRO: 2 DNI OD REJESTRACJI",
            accessRefreshFailedHeading: "Status dostępu chwilowo niedostępny",
            trialActiveCopy: "Masz teraz aktywny pełny dostęp próbny. Trwa przez pierwsze 2 dni od utworzenia konta — bez karty i bez automatycznej opłaty. Potem możesz korzystać z FREE albo ręcznie aktywować PRO.",
            trialAdminCopy: "Podgląd oferty dla klientów: nowe konto otrzymuje przez pierwsze 2 dni pełny dostęp PRO, bez karty i bez automatycznej opłaty.",
            trialExpiredCopy: "Dostęp próbny jest liczony od utworzenia konta. Jeśli minęły już 2 dni, konto działa w FREE; nic nie pobiera się automatycznie.",
            accessRefreshFailedCopy: "Nie udało się odświeżyć statusu dostępu PRO. Spróbuj ponownie.",
            profileTrialHeading: "2 dni PRO za darmo — aktywne",
            profileTrialUntil: "Pełny dostęp PRO jest aktywny do {date}. Bez karty i bez automatycznej opłaty.",
            profileTrialFallback: "Pełny dostęp PRO jest aktywny przez pierwsze 2 dni od rejestracji. Bez karty i bez automatycznej opłaty.",
            planReady: "Twój plan jest gotowy",
            planReadyIntro: "To punkt startowy. Plan będzie później dopasowywany na podstawie zapisanych postępów.",
            generationSummary: "Dostępne generowania i zmiany planu",
            dayChanges: "Zmiany dnia",
            mealSwaps: "Zamiany posiłków",
            availableLimits: "Dostępne generowania i limity",
            limitsNote: "Jadłospis obejmuje 7 dni, a każdy dzień generujesz osobno. Limity poniżej są pobierane z Twojego konta.",
            paidPro: "PŁATNE PRO",
            activateRevolut: "Aktywacja przez Revolut",
            perMonth: "/ miesiąc",
            paymentInstructions: "Po przelewie napisz do mnie przez WhatsApp albo w aplikacji wybierz AI Coach → Czat z Przemalą. Sprawdzę wpłatę i ręcznie aktywuję PRO. Płatność nie odnawia się automatycznie.",
            whatsapp: "Napisz przez WhatsApp",
            openSupportChat: "Otwórz Czat z Przemalą",
            payRevolut: "Przejdź do płatności Revolut",
            continueFree: "PRZEJDŹ DO WERSJI FREE",
            languageSaved: "Język aplikacji: polski"
        },
        en: {
            chooseLanguage: "Choose language",
            homeMenuButton: "Menu",
            homeMenuAria: "App menu",
            homeMenuWebsite: "Website",
            homeMenuInstagram: "Instagram",
            homeMenuInstagramGarage: "Instagram Garage Zdrowia",
            homeMenuPwdWhatsapp: "Project Weight Drop",
            homeMenuGarageWhatsapp: "Garage Zdrowia",
            homeMenuAbout: "About us",
            homeMenuTagline: "A better you,<br>every day",
            backWebsite: "Back to the website",
            webApp: "Web application",
            signIn: "Sign in",
            signUp: "Create account",
            displayName: "Display name",
            displayNamePlaceholder: "What should we call you?",
            password: "Password",
            passwordPlaceholder: "At least 8 characters",
            repeatPassword: "Repeat password",
            repeatPasswordPlaceholder: "Repeat password",
            showPassword: "Show",
            hidePassword: "Hide",
            signupNote: "After registration, check your inbox and Spam folder and confirm your email address.",
            welcome: "Welcome back",
            createAccount: "Create account",
            signInCopy: "Sign in to your Project Weight Drop account.",
            signUpCopy: "Create a Project Weight Drop account or sign in to an existing one.",
            signingIn: "Signing in…",
            creatingAccount: "Creating account…",
            signingInAction: "By signing in",
            creatingAction: "By creating an account",
            signInStatus: "Connected to your Project Weight Drop account",
            signUpStatus: "Create a Project Weight Drop account",
            back: "Back",
            logout: "Sign out",
            loggingOut: "Signing out…",
            logoutFailed: "Could not sign out. Please try again.",
            resetProfileProgress: "Reset profile and progress",
            adminActions: "Administrator actions",
            readOnly: "View",
            routes: { home: "Home", meals: "Meals", training: "Training", fridge: "Fridge", coach: "Coach", progress: "Progress", clients: "Clients", myCoach: "My coach", profile: "Profile", supplements: "Supplements", "client-portal": "Clients" },
            supportChat: "Chat with Przemala",
            clientPanel: "Client panel",
            individualCoaching: "Individual coaching",
            clientPanelTitle: "Client panel",
            clientsAdmin: "Clients",
            clientReportsSubtitle: "Weekly measurements and reports",
            adminReportsSubtitle: "Reports and measurement history",
            adminListSubtitle: "PIN-activated panels and client reports.",
            adminUsersTitle: "App users",
            adminPanelTitle: "Administrator panel",
            adminUsersProfileSubtitle: "All accounts registered in the app.",
            adminUsersLoading: "Loading app accounts…",
            adminUsersRefresh: "Refresh list",
            adminUsersEmpty: "No users to display.",
            adminUsersUnavailable: "Could not load the user list.",
            adminClientsTitle: "Clients with an active panel",
            clientPortalNoMembers: "No one has activated the PIN panel yet.",
            firstLogin: "First login",
            lastActivity: "Last activity",
            noData: "No data",
            noDataShort: "—",
            tryAgain: "Try again",
            backToClients: "Back to clients",
            clientNameFallback: "Client",
            emailMissing: "No email",
            adminUserSearchLabel: "Find an account by email",
            adminUserSearchPlaceholder: "Enter an email address",
            adminUserSearchNoResults: "No account found with that email address.",
            adminProActive: "PRO active",
            adminProAdminSource: "PRO granted by administrator",
            adminProGooglePlaySource: "PRO from Google Play",
            adminProGenericSource: "Active PRO access",
            adminFree: "FREE",
            adminGrantPro: "Grant PRO",
            adminRevokePro: "Revoke admin PRO",
            adminGrantProConfirm: "Grant PRO to this account?",
            adminRevokeProConfirm: "Revoke the administrator-granted PRO access for this account?",
            adminProGranted: "PRO access granted.",
            adminProRevoked: "Admin PRO revoked. Google Play access is unchanged.",
            adminProChangeFailed: "Could not change PRO access. Please try again.",
            adminProChanging: "Saving…",
            adminProStoreManaged: "This PRO access is managed by Google Play.",
            reportDate: "Report date",
            reportWeekOf: "Report on {date}",
            reportDateWithValue: "Sent: {date}",
            reportCount: "Reports",
            clientReportHistory: "Report history",
            clientNoReports: "No report has been submitted yet.",
            reportAlreadySent: "This week's report has already been saved.",
            comparisonTitle: "Compare with the previous report",
            comparisonDates: "Report dates",
            comparisonValues: "Previous → current",
            comparisonChange: "Change",
            noPreviousReport: "There is no earlier report to compare.",
            weeklyReportTitle: "Weekly report",
            weeklyReportDueCopy: "Send your report for this week. The form stays available until the end of the week.",
            weeklyReportSentCopy: "This week's report has already been sent. A new form will appear on Monday.",
            weeklyReportCurrentWeek: "Week starting",
            reportNotDue: "This week's report has already been saved.",
            reportDataInvalid: "Check the weight (35–350 kg) and measurements. Circumferences must be within the displayed ranges.",
            reportConsentRequired: "Please consent to sharing the report with Przemala.",
            pinAttemptsExceeded: "Too many PIN attempts. Please try again in an hour.",
            pinInvalid: "The PIN is incorrect. Check it and try again.",
            adminRequired: "You do not have administrator access to client reports.",
            clientPortalUnavailable: "The client panel is temporarily unavailable. Refresh the page or try again later.",
            clientNetworkError: "Could not connect to the service. Check your internet connection and try again.",
            clientPortalSaveFailed: "Could not load or save the client panel data. Please try again.",
            reportSaveFailed: "Could not save the report. Please try again.",
            reportSent: "SENT",
            reportMissing: "MISSING",
            reportUpcoming: "NOT DUE",
            clientPortalAccessEyebrow: "CLIENT ACCESS",
            clientPortalOpenTitle: "Open your panel",
            clientPortalPinPrompt: "Enter your coach's 6-digit PIN once to unlock both the Nutrition and Training panels.",
            pinLabel: "PIN",
            pinNotStored: "The PIN is not stored in your browser or profile.",
            checkingPin: "CHECKING PIN…",
            openPanel: "OPEN PANEL",
            weightExample: "e.g. 85.5",
            reportFormQuestion: "How has your week been?",
            dietFieldLabel: "Diet",
            optionalMeasurements: "Body measurements · optional",
            reportRatingPrompt: "How do you feel? Rate from 1 to 10.",
            coachNoteOptional: "Note for Przemala · optional",
            reportNotePlaceholder: "Add any important information from this week.",
            reportConsentCopy: "I agree to share this report with Przemala, including weight, measurements and wellbeing data. The report will be saved in the app and visible to the programme administrator.",
            weeklyReportFormHint: "You can send one report each week. A new report week starts on Monday, and your history stays on your account.",
            sendReportToCoach: "SEND REPORT TO PRZEMALA",
            savingReport: "SAVING REPORT…",
            clientPanelIntro: "Enter the PIN from Przemala to open your panel and send weekly measurements and reports.",
            clientPanelLoading: "Loading panel data…",
            dietLabel: "Diet type",
            weightLabel: "Weight (kg)",
            reportNote: "Note",
            waistLabel: "Waist (cm)",
            hipsLabel: "Hips (cm)",
            chestLabel: "Chest (cm)",
            armLabel: "Arm (cm)",
            thighLabel: "Thigh (cm)",
            wellbeingLabel: "Wellbeing (1–10)",
            energyLabel: "Energy (1–10)",
            strengthLabel: "Strength (1–10)",
            managedPlanTitle: "Plan from Przemala",
            managedPlanHeading: "You are personally coached by Przemysław",
            managedPlanCopy: "Your calories and macros are individually set by a person. Your plan is updated after a full month of coaching.",
            managedPlanAuto: "Changes saved by Przemysław will appear here automatically.",
            caloriesLabel: "Calories",
            proteinLabel: "Protein",
            fatLabel: "Fat",
            carbsLabel: "Carbohydrates",
            managedMondayTitle: "You are coached by Przemysław",
            managedMondayNoWeekly: "You do not need a weekly form — reports are available once a month.",
            managedMondayHuman: "Your calories and macros are calculated individually and adjusted by a person.",
            managedMondayMonth: "Your plan is updated after a full month of coaching. Any change saved by Przemysław will appear in the app automatically.",
            close: "Close",
            adminPlanTitle: "Calorie and macro plan",
            adminPlanHint: "This plan is set by the administrator. Saved values will appear in the client’s app.",
            savePlan: "APPROVE AND SEND PLAN",
            savingPlan: "SAVING PLAN…",
            planSaved: "The plan was saved. New values will sync to the client’s app.",
            reportUpdated: "The report was updated.",
            reportDeleted: "The report was deleted.",
            memberRemoved: "The client was removed. Coaching data was deleted and the account returned to the app’s automatic settings.",
            memberRemovedRegenerate: "The client was removed. Coaching data was deleted and automatic calories and macros were restored. A new meal plan must be generated.",
            adminReportEdit: "Edit report",
            adminReportDelete: "Delete report",
            adminMemberDelete: "Remove client",
            saveChanges: "SAVE CHANGES",
            cancel: "Cancel",
            adminReportEditTitle: "Edit report",
            adminReportDeleteConfirm: "Delete this report? This action cannot be undone.",
            adminMemberDeleteConfirm: "Remove this client? Only coaching data will be permanently deleted from Supabase: PIN access, reports and the individual plan. The account, profile, progress, measurements and meal diary will remain. Automatic calories and macros will be restored, and the individual meal plan will need to be generated again. This cannot be undone.",
            automaticPlanRestoreFailed: "The automatic plan cannot be restored safely. No data was deleted.",
            reportSavedProduction: "The report was saved and is visible in the administrator panel.",
            activationSuccess: "The panel is active and linked to your account.",
            invalidPlanValues: "Check the plan values. Allowed ranges: 1,000–6,000 kcal, protein 20–400 g, fat 10–400 g, carbohydrates 0–800 g.",
            ketoCarbLimit: "The active KETO plan allows up to 45 g of carbohydrates. Change the value or switch the diet first.",
            invalidReportValues: "Check the weight and scores. Weight must be 35–350 kg and each score 1–10.",
            trialActiveHeading: "2 DAYS OF PRO FREE — TRIAL ACTIVE",
            trialInactiveHeading: "PRO TRIAL: 2 DAYS FROM REGISTRATION",
            accessRefreshFailedHeading: "Access status temporarily unavailable",
            trialActiveCopy: "Your full PRO trial is active for the first 2 days after account creation — no card and no automatic charge. Afterwards you can use FREE or activate PRO manually.",
            trialAdminCopy: "Customer offer preview: every new account receives full PRO access for the first 2 days, with no card and no automatic charge.",
            trialExpiredCopy: "The trial is counted from account creation. If 2 days have already passed, the account runs on FREE; nothing is charged automatically.",
            accessRefreshFailedCopy: "Could not refresh your PRO access status. Try again.",
            profileTrialHeading: "2 days of PRO free — active",
            profileTrialUntil: "Full PRO access is active until {date}. No card and no automatic charge.",
            profileTrialFallback: "Full PRO access is active for the first 2 days after registration. No card and no automatic charge.",
            planReady: "Your plan is ready",
            planReadyIntro: "This is your starting point. Your plan will be adjusted later using your saved progress.",
            generationSummary: "Available plan generations and changes",
            dayChanges: "Day changes",
            mealSwaps: "Meal swaps",
            availableLimits: "Available generations and limits",
            limitsNote: "The meal plan covers 7 days and each day is generated separately. The limits below come directly from your account.",
            paidPro: "PAID PRO",
            activateRevolut: "Activate via Revolut",
            perMonth: "/ month",
            paymentInstructions: "After the transfer, message me on WhatsApp or choose AI Coach → Chat with Przemala in the app. I will verify the payment and activate PRO manually. The payment does not renew automatically.",
            whatsapp: "Message on WhatsApp",
            openSupportChat: "Open Chat with Przemala",
            payRevolut: "Continue to Revolut payment",
            continueFree: "CONTINUE WITH FREE",
            languageSaved: "Application language: English"
        },
        de: {
            chooseLanguage: "Sprache wählen",
            homeMenuButton: "Menü",
            homeMenuAria: "App-Menü",
            homeMenuWebsite: "Website",
            homeMenuInstagram: "Instagram",
            homeMenuInstagramGarage: "Instagram Garaż Zdrowia",
            homeMenuPwdWhatsapp: "Project Weight Drop",
            homeMenuGarageWhatsapp: "Garaż Zdrowia",
            homeMenuAbout: "Über uns",
            homeMenuTagline: "Jeden Tag eine<br>bessere Version von dir",
            backWebsite: "Zurück zur Website",
            webApp: "Web-Anwendung",
            signIn: "Anmelden",
            signUp: "Registrieren",
            displayName: "Benutzername",
            displayNamePlaceholder: "Wie dürfen wir dich nennen?",
            password: "Passwort",
            passwordPlaceholder: "Mindestens 8 Zeichen",
            repeatPassword: "Passwort wiederholen",
            repeatPasswordPlaceholder: "Passwort wiederholen",
            showPassword: "Anzeigen",
            hidePassword: "Ausblenden",
            signupNote: "Prüfe nach der Registrierung deinen Posteingang und Spam-Ordner und bestätige deine E-Mail-Adresse.",
            welcome: "Willkommen zurück",
            createAccount: "Konto erstellen",
            signInCopy: "Melde dich bei deinem Project-Weight-Drop-Konto an.",
            signUpCopy: "Erstelle ein Project-Weight-Drop-Konto oder melde dich mit einem bestehenden an.",
            signingIn: "Anmeldung…",
            creatingAccount: "Konto wird erstellt…",
            signingInAction: "Mit der Anmeldung",
            creatingAction: "Mit der Kontoerstellung",
            signInStatus: "Mit deinem Project-Weight-Drop-Konto verbunden",
            signUpStatus: "Project-Weight-Drop-Konto erstellen",
            back: "Zurück",
            logout: "Abmelden",
            loggingOut: "Abmeldung läuft…",
            logoutFailed: "Abmeldung fehlgeschlagen. Bitte versuche es erneut.",
            resetProfileProgress: "Profil und Fortschritt zurücksetzen",
            adminActions: "Administratoraktionen",
            readOnly: "Ansicht",
            routes: { home: "Start", meals: "Mahlzeiten", training: "Training", fridge: "Kühlschrank", coach: "Coach", progress: "Fortschritt", clients: "Kunden", myCoach: "Mein Trainer", profile: "Profil", supplements: "Supplemente", "client-portal": "Kunden" },
            supportChat: "Chat mit Przemala",
            clientPanel: "Klientenbereich",
            individualCoaching: "Individuelle Betreuung",
            clientPanelTitle: "Klientenbereich",
            clientsAdmin: "Klienten",
            clientReportsSubtitle: "Wöchentliche Messungen und Berichte",
            adminReportsSubtitle: "Berichte und Messverlauf",
            adminListSubtitle: "Mit PIN aktivierte Bereiche und Klientenberichte.",
            adminUsersTitle: "App-Nutzer",
            adminPanelTitle: "Administrationsbereich",
            adminUsersProfileSubtitle: "Alle in der App registrierten Konten.",
            adminUsersLoading: "App-Konten werden geladen…",
            adminUsersRefresh: "Liste aktualisieren",
            adminUsersEmpty: "Keine Nutzer zum Anzeigen.",
            adminUsersUnavailable: "Die Nutzerliste konnte nicht geladen werden.",
            adminClientsTitle: "Klienten mit aktivem Panel",
            clientPortalNoMembers: "Noch niemand hat das PIN-Panel aktiviert.",
            firstLogin: "Erster Login",
            lastActivity: "Letzte Aktivität",
            noData: "Keine Daten",
            noDataShort: "—",
            tryAgain: "Erneut versuchen",
            backToClients: "Zurück zu den Klienten",
            clientNameFallback: "Klient",
            emailMissing: "Keine E-Mail",
            adminUserSearchLabel: "Konto per E-Mail suchen",
            adminUserSearchPlaceholder: "E-Mail-Adresse eingeben",
            adminUserSearchNoResults: "Kein Konto mit dieser E-Mail-Adresse gefunden.",
            adminProActive: "PRO aktiv",
            adminProAdminSource: "PRO vom Administrator gewährt",
            adminProGooglePlaySource: "PRO über Google Play",
            adminProGenericSource: "PRO-Zugang aktiv",
            adminFree: "FREE",
            adminGrantPro: "PRO gewähren",
            adminRevokePro: "Admin-PRO entziehen",
            adminGrantProConfirm: "PRO für dieses Konto gewähren?",
            adminRevokeProConfirm: "Den vom Administrator gewährten PRO-Zugang für dieses Konto entziehen?",
            adminProGranted: "PRO-Zugang gewährt.",
            adminProRevoked: "Admin-PRO entzogen. Google-Play-Zugang bleibt unverändert.",
            adminProChangeFailed: "PRO-Zugang konnte nicht geändert werden. Bitte erneut versuchen.",
            adminProChanging: "Wird gespeichert…",
            adminProStoreManaged: "Dieser PRO-Zugang wird über Google Play verwaltet.",
            reportDate: "Berichtsdatum",
            reportWeekOf: "Bericht vom {date}",
            reportDateWithValue: "Gesendet: {date}",
            reportCount: "Berichte",
            clientReportHistory: "Berichtsverlauf",
            clientNoReports: "Es wurde noch kein Bericht gesendet.",
            reportAlreadySent: "Der Bericht für diese Woche wurde bereits gespeichert.",
            comparisonTitle: "Vergleich mit dem vorherigen Bericht",
            comparisonDates: "Berichtszeitpunkte",
            comparisonValues: "Vorherig → aktuell",
            comparisonChange: "Änderung",
            noPreviousReport: "Kein früherer Bericht zum Vergleichen vorhanden.",
            weeklyReportTitle: "Wochenbericht",
            weeklyReportDueCopy: "Sende deinen Bericht für diese Woche. Das Formular bleibt bis zum Ende der Woche verfügbar.",
            weeklyReportSentCopy: "Der Bericht für diese Woche wurde bereits gesendet. Ein neues Formular erscheint am Montag.",
            weeklyReportCurrentWeek: "Woche ab",
            reportNotDue: "Der Bericht für diese Woche wurde bereits gespeichert.",
            reportDataInvalid: "Prüfe Gewicht (35–350 kg) und Messwerte. Die Umfänge müssen innerhalb der angezeigten Bereiche liegen.",
            reportConsentRequired: "Bitte stimme der Weitergabe des Berichts an Przemala zu.",
            pinAttemptsExceeded: "Zu viele PIN-Versuche. Bitte in einer Stunde erneut versuchen.",
            pinInvalid: "Die PIN ist falsch. Bitte prüfen und erneut versuchen.",
            adminRequired: "Du hast keine Administratorberechtigung für Klientenberichte.",
            clientPortalUnavailable: "Der Klientenbereich ist vorübergehend nicht verfügbar. Bitte Seite aktualisieren oder später erneut versuchen.",
            clientNetworkError: "Verbindung zum Dienst fehlgeschlagen. Prüfe deine Internetverbindung und versuche es erneut.",
            clientPortalSaveFailed: "Die Daten des Klientenbereichs konnten nicht geladen oder gespeichert werden. Bitte erneut versuchen.",
            reportSaveFailed: "Der Bericht konnte nicht gespeichert werden. Bitte erneut versuchen.",
            reportSent: "GESENDET",
            reportMissing: "FEHLT",
            reportUpcoming: "NOCH NICHT",
            clientPortalAccessEyebrow: "KLIENTENZUGANG",
            clientPortalOpenTitle: "Bereich öffnen",
            clientPortalPinPrompt: "Gib einmal die 6-stellige PIN deines Trainers ein, um Ernährungs- und Trainingsbereich freizuschalten.",
            pinLabel: "PIN",
            pinNotStored: "Die PIN wird weder im Browser noch im Profil gespeichert.",
            checkingPin: "PIN WIRD GEPRÜFT…",
            openPanel: "BEREICH ÖFFNEN",
            weightExample: "z. B. 85,5",
            reportFormQuestion: "Wie war deine Woche?",
            dietFieldLabel: "Ernährungsform",
            optionalMeasurements: "Körpermaße · optional",
            reportRatingPrompt: "Wie fühlst du dich? Bewertung von 1 bis 10.",
            coachNoteOptional: "Notiz für Przemala · optional",
            reportNotePlaceholder: "Ergänze wichtige Informationen aus dieser Woche.",
            reportConsentCopy: "Ich bin einverstanden, diesen Bericht mit Przemala zu teilen, einschließlich Gewicht, Messwerten und Wohlbefinden. Der Bericht wird in der App gespeichert und ist für den Programmadministrator sichtbar.",
            weeklyReportFormHint: "Du kannst jede Woche einen Bericht senden. Eine neue Berichtswoche beginnt am Montag. Dein Verlauf bleibt im Konto.",
            sendReportToCoach: "BERICHT AN PRZEMALA SENDEN",
            savingReport: "BERICHT WIRD GESPEICHERT…",
            clientPanelIntro: "Gib die von Przemala erhaltene PIN ein, um den Bereich zu öffnen und wöchentliche Messwerte und Berichte zu senden.",
            clientPanelLoading: "Paneldaten werden geladen…",
            dietLabel: "Ernährungsform",
            weightLabel: "Gewicht (kg)",
            reportNote: "Notiz",
            waistLabel: "Taille (cm)",
            hipsLabel: "Hüfte (cm)",
            chestLabel: "Brust (cm)",
            armLabel: "Arm (cm)",
            thighLabel: "Oberschenkel (cm)",
            wellbeingLabel: "Wohlbefinden (1–10)",
            energyLabel: "Energie (1–10)",
            strengthLabel: "Kraft (1–10)",
            managedPlanTitle: "Plan von Przemala",
            managedPlanHeading: "Du wirst persönlich von Przemysław betreut",
            managedPlanCopy: "Kalorien und Makros werden individuell von einem Menschen festgelegt. Der Plan wird nach einem vollen Monat Betreuung aktualisiert.",
            managedPlanAuto: "Von Przemysław gespeicherte Änderungen erscheinen automatisch hier.",
            caloriesLabel: "Kalorien",
            proteinLabel: "Eiweiß",
            fatLabel: "Fett",
            carbsLabel: "Kohlenhydrate",
            managedMondayTitle: "Du wirst von Przemysław betreut",
            managedMondayNoWeekly: "Du brauchst kein wöchentliches Formular — Berichte sind einmal im Monat möglich.",
            managedMondayHuman: "Kalorien und Makros werden individuell berechnet und von einem Menschen angepasst.",
            managedMondayMonth: "Dein Plan wird nach einem vollen Monat Betreuung aktualisiert. Jede von Przemysław gespeicherte Änderung erscheint automatisch in der App.",
            close: "Schließen",
            adminPlanTitle: "Kalorien- und Makroplan",
            adminPlanHint: "Dieser Plan wird vom Administrator festgelegt. Gespeicherte Werte erscheinen in der App des Klienten.",
            savePlan: "PLAN BESTÄTIGEN UND SENDEN",
            savingPlan: "PLAN WIRD GESPEICHERT…",
            planSaved: "Der Plan wurde gespeichert. Neue Werte werden mit der App des Klienten synchronisiert.",
            reportUpdated: "Der Bericht wurde aktualisiert.",
            reportDeleted: "Der Bericht wurde gelöscht.",
            memberRemoved: "Der Betreute wurde entfernt. Die Betreuungsdaten wurden gelöscht und das Konto verwendet wieder die automatischen App-Einstellungen.",
            memberRemovedRegenerate: "Der Betreute wurde entfernt. Die Betreuungsdaten wurden gelöscht und automatische Kalorien und Makros wurden wiederhergestellt. Ein neuer Ernährungsplan muss erstellt werden.",
            adminReportEdit: "Bericht bearbeiten",
            adminReportDelete: "Bericht löschen",
            adminMemberDelete: "Klienten entfernen",
            saveChanges: "ÄNDERUNGEN SPEICHERN",
            cancel: "Abbrechen",
            adminReportEditTitle: "Bericht korrigieren",
            adminReportDeleteConfirm: "Diesen Bericht wirklich löschen? Dieser Vorgang kann nicht rückgängig gemacht werden.",
            adminMemberDeleteConfirm: "Diesen Betreuten entfernen? Nur die Betreuungsdaten werden dauerhaft aus Supabase gelöscht: PIN-Zugang, Berichte und individueller Plan. Konto, Profil, Fortschritt, Messwerte und Ernährungstagebuch bleiben erhalten. Automatische Kalorien und Makros werden wiederhergestellt; der individuelle Ernährungsplan muss neu erstellt werden. Dies kann nicht rückgängig gemacht werden.",
            automaticPlanRestoreFailed: "Der automatische Plan kann nicht sicher wiederhergestellt werden. Es wurden keine Daten gelöscht.",
            reportSavedProduction: "Der Bericht wurde gespeichert und ist im Administratorbereich sichtbar.",
            activationSuccess: "Der Bereich ist aktiviert und deinem Konto zugeordnet.",
            invalidPlanValues: "Prüfe die Planwerte. Zulässige Bereiche: 1.000–6.000 kcal, Eiweiß 20–400 g, Fett 10–400 g, Kohlenhydrate 0–800 g.",
            ketoCarbLimit: "Beim aktiven KETO-Plan sind höchstens 45 g Kohlenhydrate erlaubt. Ändere den Wert oder stelle zuerst die Ernährungsform um.",
            invalidReportValues: "Prüfe Gewicht und Bewertungen. Das Gewicht muss 35–350 kg und jede Bewertung 1–10 betragen.",
            trialActiveHeading: "2 TAGE PRO KOSTENLOS — TEST AKTIV",
            trialInactiveHeading: "PRO-TEST: 2 TAGE AB REGISTRIERUNG",
            accessRefreshFailedHeading: "Zugriffsstatus vorübergehend nicht verfügbar",
            trialActiveCopy: "Dein vollständiger PRO-Test ist in den ersten 2 Tagen nach der Kontoerstellung aktiv — ohne Karte und ohne automatische Abbuchung. Danach kannst du FREE nutzen oder PRO manuell aktivieren.",
            trialAdminCopy: "Vorschau des Kundenangebots: Jedes neue Konto erhält in den ersten 2 Tagen vollständigen PRO-Zugang, ohne Karte und ohne automatische Abbuchung.",
            trialExpiredCopy: "Der Testzeitraum beginnt mit der Kontoerstellung. Sind bereits 2 Tage vergangen, läuft das Konto als FREE; es wird nichts automatisch berechnet.",
            accessRefreshFailedCopy: "Der PRO-Zugriffsstatus konnte nicht aktualisiert werden. Bitte versuche es erneut.",
            profileTrialHeading: "2 Tage PRO kostenlos — aktiv",
            profileTrialUntil: "Der vollständige PRO-Zugang ist bis {date} aktiv. Keine Karte und keine automatische Abbuchung.",
            profileTrialFallback: "Der vollständige PRO-Zugang ist in den ersten 2 Tagen nach der Registrierung aktiv. Keine Karte und keine automatische Abbuchung.",
            planReady: "Dein Plan ist fertig",
            planReadyIntro: "Das ist dein Ausgangspunkt. Später wird dein Plan anhand deiner gespeicherten Fortschritte angepasst.",
            generationSummary: "Verfügbare Generierungen und Planänderungen",
            dayChanges: "Tagesänderungen",
            mealSwaps: "Mahlzeiten tauschen",
            availableLimits: "Verfügbare Generierungen und Limits",
            limitsNote: "Der Ernährungsplan umfasst 7 Tage; jeder Tag wird einzeln generiert. Die Limits unten werden direkt aus deinem Konto geladen.",
            paidPro: "KOSTENPFLICHTIGES PRO",
            activateRevolut: "Aktivierung über Revolut",
            perMonth: "/ Monat",
            paymentInstructions: "Schreibe mir nach der Überweisung über WhatsApp oder wähle in der App AI Coach → Chat mit Przemala. Ich prüfe die Zahlung und aktiviere PRO manuell. Die Zahlung verlängert sich nicht automatisch.",
            whatsapp: "Über WhatsApp schreiben",
            openSupportChat: "Chat mit Przemala öffnen",
            payRevolut: "Zur Revolut-Zahlung",
            continueFree: "MIT FREE FORTFAHREN",
            languageSaved: "App-Sprache: Deutsch"
        }
    });

    const WEB_UX_COPY = Object.freeze({
        pl: {
            shortcutsTitle: "Skróty", calculatorTitle: "Kalkulatory", shortcutBack: "Wróć do skrótów", openShortcuts: "Otwórz skróty", closeShortcuts: "Zamknij skróty",
            shortcutCalculators: "Kalkulatory", shortcutDiary: "Dziennik", shortcutTrainingJournal: "Dziennik treningowy", shortcutAtlas: "Atlas ćwiczeń", shortcutFridge: "Lodówka", shortcutBodyScan: "AI Body Scan", shortcutCoach: "Coach", shortcutWatch: "Pomiary z zegarka", shortcutLiveChat: "Czat live", shortcutChallenges: "Wyzwanie 30 dni", shortcutTeamChallenge: "Challenge Team", shortcutCommunity: "Społeczność", watchNoHealthConnect: "Przeglądarka WWW nie łączy się z Health Connect. Kroki możesz wpisać ręcznie.",
            diaryDayEmpty: "Brak wpisów", diaryDayOpen: "Dzień otwarty", diaryDayClosed: "Dzień zamknięty", diaryDayIncomplete: "Niepełne dane",
            diaryLoading: "Wczytuję historię…", diaryUnavailable: "Nie udało się pobrać historii. Spróbuj ponownie.",
            diaryNoMeals: "Brak zapisanych posiłków w tym dniu.", diaryWeekLabel: "Tydzień", diaryWeekComplete: "dni zamknięte", diaryWeekEntries: "dni z wpisami",
            diaryToday: "Dzisiaj", diaryYesterday: "Wczoraj", diaryPastReadOnly: "Starszy dzień — historia jest tylko do odczytu.",
            diaryTitleToday: "Dzisiejszy dziennik", diaryTitleOther: "Dziennik", diaryAdd: "Dodaj posiłek", diaryLogTitle: "Zapisane posiłki", diaryEmpty: "Wybierz dzień, aby zobaczyć zapisane posiłki.", diaryClose: "Zamknij dzisiejszy dziennik", diaryClosed: "Dziennik zamknięty", diaryClosing: "Zamykanie…", diaryStatusOpen: "Otwarty", diaryReadOnly: "Starsze dni są tylko do odczytu.", diaryWeekPrevious: "Poprzedni tydzień", diaryWeekNext: "Następny tydzień", diaryDateSelect: "Wybór dnia w dzienniku", diaryWeekDays: "Dni wybranego tygodnia", diarySummary: "Podsumowanie wybranego dnia", diaryCalories: "Kalorie", diaryProtein: "Białko", diaryFat: "Tłuszcz", diaryCarbs: "Węglowodany", diaryBreakfast: "Śniadanie", diaryLunch: "Obiad", diaryDinner: "Kolacja", diarySnack: "Przekąska", bodyScanEyebrow: "ANALIZA INFORMACYJNA",
            mealAddToToday: "Dodaj do dzisiaj", mealEaten: "Zjedzone",
            mealPhotoTitle: "Dodaj posiłek ze zdjęcia", mealPhotoIntro: "AI rozpozna widoczne składniki i oszacuje porcje. Sprawdź wynik przed zapisaniem — to przybliżenie, nie dokładny pomiar.", mealPhotoCameraHelp: "Aparat uruchomi się po Twoim wyborze. Jeśli przeglądarka odmówi dostępu lub go nie obsługuje, wybierz zdjęcie z galerii.", mealPhotoOpenCamera: "Otwórz aparat", mealPhotoOpenGallery: "Wybierz z galerii", mealPhotoCapture: "Zrób zdjęcie", mealPhotoCancelCamera: "Anuluj aparat", mealPhotoRemove: "Usuń zdjęcie", mealPhotoNote: "Dodatkowa informacja (opcjonalnie)", mealPhotoNotePlaceholder: "np. sos pod spodem", mealPhotoConsent: "Zgadzam się wysłać wybrane zdjęcie do jednorazowej analizy AI. Zdjęcie nie zostanie zapisane w historii aplikacji.", mealPhotoAnalyze: "Oszacuj składniki ze zdjęcia", mealPhotoAnalyzing: "Analizuję zdjęcie i szacuję składniki…", mealPhotoPreparing: "Przygotowuję zdjęcie…", mealPhotoCameraStart: "Uruchamiam aparat…", mealPhotoCameraActive: "Aparat gotowy. Zrób zdjęcie posiłku.", mealPhotoCameraHttps: "Aparat wymaga bezpiecznego połączenia HTTPS. Wybierz zdjęcie z galerii.", mealPhotoCameraDenied: "Brak dostępu do aparatu. Możesz wybrać zdjęcie z galerii.", mealPhotoCameraUnavailable: "Aparat jest niedostępny w tej przeglądarce. Wybierz zdjęcie z galerii.", mealPhotoCameraError: "Nie udało się uruchomić aparatu. Wybierz zdjęcie z galerii.", mealPhotoImageError: "Nie udało się odczytać zdjęcia. Spróbuj wybrać inny plik.", mealPhotoImageType: "Wybierz plik obrazu.", mealPhotoImageLarge: "Zdjęcie jest zbyt duże do analizy. Wybierz mniejsze.", mealPhotoConsentRequired: "Zaznacz zgodę przed wysłaniem zdjęcia do analizy.", mealPhotoChooseImage: "Najpierw zrób lub wybierz zdjęcie.", mealPhotoUnavailable: "Analiza zdjęcia jest chwilowo niedostępna. Spróbuj ponownie później.", mealPhotoEstimateInvalid: "Nie udało się przygotować poprawnego szacunku. Spróbuj zrobić wyraźniejsze zdjęcie.", mealPhotoQuota: "Wykorzystano dzisiejszy limit analiz zdjęć.", mealPhotoProRequired: "Analiza posiłku ze zdjęcia wymaga aktywnego dostępu PRO.", mealPhotoReviewTitle: "Sprawdź szacunek AI", mealPhotoReviewEyebrow: "POSIŁEK ZE ZDJĘCIA", mealPhotoReviewHelp: "Popraw nazwy i gramatury. Wartości odżywcze są przybliżone; zmiana nazwy nie przelicza ich automatycznie.", mealPhotoIngredient: "Składnik", mealPhotoPortion: "Porcja (g)", mealPhotoCalories: "Kalorie", mealPhotoProtein: "Białko", mealPhotoFat: "Tłuszcz", mealPhotoCarbs: "Węglowodany", mealPhotoFiber: "Błonnik", mealPhotoTotal: "Podsumowanie szacunku", mealPhotoRemaining: "Pozostałe analizy dziś", mealPhotoRemoveIngredient: "Usuń składnik", mealPhotoSave: "Zapisz posiłek", mealPhotoCancel: "Anuluj", mealPhotoSaving: "Zapisuję posiłek…", mealPhotoInvalidFields: "Sprawdź nazwy składników i gramatury (1–3000 g).", mealPhotoSaved: "Posiłek zapisano w dzienniku. Wartości pozostają szacunkowe.", mealPhotoSaveFailed: "Nie udało się zapisać szacunku. Spróbuj ponownie.", mealPhotoEstimateInfo: "Zmiana nazwy składnika nie zmienia automatycznie jego wartości odżywczych.", mealPhotoCloseReview: "Zamknij podgląd szacunku", mealPhotoRetryConsent: "Aby spróbować ponownie, potwierdź zgodę przed wysłaniem zdjęcia.",
            supportChatLocked: "Czat z Przemalą jest dostępny dla aktywnego PRO lub podopiecznych po potwierdzeniu PIN-u.",
            bodyScanTitle: "AI Body Scan", bodyScanFront: "Przód", bodyScanSide: "Bok", bodyScanBack: "Tył",
            bodyScanGallery: "Wybierz zdjęcie", bodyScanCamera: "Otwórz aparat", bodyScanCameraUnavailable: "Aparat jest niedostępny. Wybierz zdjęcie z galerii.",
            bodyScanCameraDenied: "Brak dostępu do aparatu. Możesz wybrać zdjęcie z galerii.", bodyScanCameraSecure: "Aparat działa w bezpiecznym połączeniu HTTPS. Wybierz zdjęcie z galerii.",
            bodyScanCameraStart: "Uruchamiam aparat…", bodyScanAnalyzing: "Analizuję zdjęcia. To może chwilę potrwać…",
            bodyScanConsentRequired: "Zaznacz zgodę przed wysłaniem zdjęć do analizy.", bodyScanSelectThree: "Dodaj trzy zdjęcia: przód, bok i tył.",
            bodyScanResultConfidence: "Pewność analizy: bardzo niska. Wynik ma charakter informacyjny.", bodyScanUnavailable: "Nie udało się przeprowadzić analizy. Spróbuj ponownie później.",
            bodyScanCameraLabel: "Podgląd aparatu", bodyScanErrorImage: "Wybierz poprawne zdjęcie JPG, PNG lub WebP.",
            bodyScanClear: "Wyczyść zdjęcia", bodyScanMuscle: "Widoczny zarys mięśni", bodyScanFat: "Orientacyjny zakres tkanki tłuszczowej",
            bodyScanHydration: "Nawodnienie", bodyScanSummary: "Podsumowanie", bodyScanIntro: "Dodaj zdjęcie przodu, boku i tyłu. Wynik jest orientacyjny i nie zastępuje pomiarów ani konsultacji medycznej.", bodyScanPrivacy: "Zdjęcia zostaną przesłane do usługi analizy AI tylko po Twoim zatwierdzeniu. Nie zapisujemy ich w historii konta.", bodyScanConsent: "Rozumiem, że wybrane zdjęcia zostaną jednorazowo wysłane do analizy AI i nie będą zapisywane w aplikacji.", bodyScanAnalyze: "Analizuj sylwetkę", bodyScanCapture: "Zrób zdjęcie", bodyScanCancelCamera: "Anuluj aparat", bodyScanBack: "Wróć do progresu", bodyScanBackHome: "Wróć do Home", bodyScanPlaceholder: "Dodaj zdjęcie", bodyScanNeedsHttps: "Aparat wymaga bezpiecznego połączenia. Wybierz zdjęcie z galerii.", bodyScanMeasurements: "Użyj zapisanych obwodów jako kontekstu"
        },
        en: {
            shortcutsTitle: "Shortcuts", calculatorTitle: "Calculators", shortcutBack: "Back to shortcuts", openShortcuts: "Open shortcuts", closeShortcuts: "Close shortcuts",
            shortcutCalculators: "Calculators", shortcutDiary: "Diary", shortcutTrainingJournal: "Training journal", shortcutAtlas: "Exercise atlas", shortcutFridge: "Fridge", shortcutBodyScan: "AI Body Scan", shortcutCoach: "Coach", shortcutWatch: "Watch measurements", shortcutLiveChat: "Live chat", shortcutChallenges: "30-day challenge", shortcutTeamChallenge: "Team Challenge", shortcutCommunity: "Community", watchNoHealthConnect: "The browser does not connect to Health Connect. You can enter your steps manually.",
            diaryDayEmpty: "No entries", diaryDayOpen: "Day open", diaryDayClosed: "Day closed", diaryDayIncomplete: "Incomplete data",
            diaryLoading: "Loading history…", diaryUnavailable: "Could not load history. Try again.",
            diaryNoMeals: "No meals recorded for this day.", diaryWeekLabel: "Week", diaryWeekComplete: "days closed", diaryWeekEntries: "days with entries",
            diaryToday: "Today", diaryYesterday: "Yesterday", diaryPastReadOnly: "Earlier day — history is read-only.",
            diaryTitleToday: "Today's diary", diaryTitleOther: "Diary", diaryAdd: "Add a meal", diaryLogTitle: "Saved meals", diaryEmpty: "Choose a day to view saved meals.", diaryClose: "Close today's diary", diaryClosed: "Diary closed", diaryClosing: "Closing…", diaryStatusOpen: "Open", diaryReadOnly: "Earlier days are read-only.", diaryWeekPrevious: "Previous week", diaryWeekNext: "Next week", diaryDateSelect: "Choose a diary date", diaryWeekDays: "Days in selected week", diarySummary: "Selected day summary", diaryCalories: "Calories", diaryProtein: "Protein", diaryFat: "Fat", diaryCarbs: "Carbohydrates", diaryBreakfast: "Breakfast", diaryLunch: "Lunch", diaryDinner: "Dinner", diarySnack: "Snack", bodyScanEyebrow: "INFORMATIONAL ANALYSIS",
            mealAddToToday: "Add to today", mealEaten: "Eaten",
            mealPhotoTitle: "Add a meal from a photo", mealPhotoIntro: "AI identifies visible ingredients and estimates portions. Review the result before saving — it is an estimate, not an exact measurement.", mealPhotoCameraHelp: "The camera opens only after you choose it. If the browser denies access or does not support it, choose a photo from your gallery.", mealPhotoOpenCamera: "Open camera", mealPhotoOpenGallery: "Choose from gallery", mealPhotoCapture: "Take photo", mealPhotoCancelCamera: "Cancel camera", mealPhotoRemove: "Remove photo", mealPhotoNote: "Extra detail (optional)", mealPhotoNotePlaceholder: "e.g. sauce underneath", mealPhotoConsent: "I agree to send the selected photo for one-time AI analysis. The photo will not be saved in the app history.", mealPhotoAnalyze: "Estimate ingredients from photo", mealPhotoAnalyzing: "Analyzing the photo and estimating ingredients…", mealPhotoPreparing: "Preparing photo…", mealPhotoCameraStart: "Starting camera…", mealPhotoCameraActive: "Camera ready. Take a photo of your meal.", mealPhotoCameraHttps: "Camera access requires a secure HTTPS connection. Choose a photo from your gallery.", mealPhotoCameraDenied: "Camera access was denied. You can choose a photo from your gallery.", mealPhotoCameraUnavailable: "The camera is unavailable in this browser. Choose a photo from your gallery.", mealPhotoCameraError: "The camera could not be started. Choose a photo from your gallery.", mealPhotoImageError: "The photo could not be read. Try choosing another file.", mealPhotoImageType: "Choose an image file.", mealPhotoImageLarge: "The photo is too large to analyze. Choose a smaller one.", mealPhotoConsentRequired: "Check the consent box before sending the photo for analysis.", mealPhotoChooseImage: "Take or choose a photo first.", mealPhotoUnavailable: "Photo analysis is temporarily unavailable. Please try again later.", mealPhotoEstimateInvalid: "A valid estimate could not be prepared. Try a clearer photo.", mealPhotoQuota: "Today's photo analysis limit has been reached.", mealPhotoProRequired: "Meal photo analysis requires active PRO access.", mealPhotoReviewTitle: "Review AI estimate", mealPhotoReviewEyebrow: "PHOTO MEAL", mealPhotoReviewHelp: "Correct names and weights. Nutrition values are estimates; changing a name does not recalculate them automatically.", mealPhotoIngredient: "Ingredient", mealPhotoPortion: "Portion (g)", mealPhotoCalories: "Calories", mealPhotoProtein: "Protein", mealPhotoFat: "Fat", mealPhotoCarbs: "Carbohydrates", mealPhotoFiber: "Fiber", mealPhotoTotal: "Estimated summary", mealPhotoRemaining: "Photo analyses left today", mealPhotoRemoveIngredient: "Remove ingredient", mealPhotoSave: "Save meal", mealPhotoCancel: "Cancel", mealPhotoSaving: "Saving meal…", mealPhotoInvalidFields: "Check ingredient names and weights (1–3000 g).", mealPhotoSaved: "Meal saved to your diary. Nutrition values remain estimates.", mealPhotoSaveFailed: "Could not save the estimate. Please try again.", mealPhotoEstimateInfo: "Changing an ingredient name does not automatically change its nutrition values.", mealPhotoCloseReview: "Close estimate review", mealPhotoRetryConsent: "To retry, confirm consent before sending the photo again.",
            supportChatLocked: "Chat with Przemala is available to active PRO members and clients after PIN verification.",
            bodyScanTitle: "AI Body Scan", bodyScanFront: "Front", bodyScanSide: "Side", bodyScanBack: "Back",
            bodyScanGallery: "Choose photo", bodyScanCamera: "Open camera", bodyScanCameraUnavailable: "Camera is unavailable. Choose a photo from your gallery.",
            bodyScanCameraDenied: "Camera access was denied. You can choose a photo from your gallery.", bodyScanCameraSecure: "Camera access requires a secure HTTPS connection. Choose a gallery photo.",
            bodyScanCameraStart: "Starting camera…", bodyScanAnalyzing: "Analyzing photos. This may take a moment…",
            bodyScanConsentRequired: "Check the consent box before sending photos for analysis.", bodyScanSelectThree: "Add three photos: front, side and back.",
            bodyScanResultConfidence: "Analysis confidence: very low. This result is informational.", bodyScanUnavailable: "Analysis failed. Please try again later.",
            bodyScanCameraLabel: "Camera preview", bodyScanErrorImage: "Choose a valid JPG, PNG or WebP image.",
            bodyScanClear: "Clear photos", bodyScanMuscle: "Visible muscle definition", bodyScanFat: "Approximate body-fat range",
            bodyScanHydration: "Hydration", bodyScanSummary: "Summary", bodyScanIntro: "Add front, side and back photos. Results are informational and do not replace measurements or medical advice.", bodyScanPrivacy: "Photos are sent to the AI analysis service only after you confirm. They are not saved to your account history.", bodyScanConsent: "I understand the selected photos will be sent once for AI analysis and will not be saved in the app.", bodyScanAnalyze: "Analyze body scan", bodyScanCapture: "Take photo", bodyScanCancelCamera: "Close camera", bodyScanBack: "Back to Progress", bodyScanBackHome: "Back to Home", bodyScanPlaceholder: "Add a photo", bodyScanNeedsHttps: "Camera access requires a secure HTTPS connection. Choose a photo from your gallery.", bodyScanMeasurements: "Use saved measurements as context"
        },
        de: {
            shortcutsTitle: "Kurzbefehle", calculatorTitle: "Rechner", shortcutBack: "Zurück zu Kurzbefehlen", openShortcuts: "Kurzbefehle öffnen", closeShortcuts: "Kurzbefehle schließen",
            shortcutCalculators: "Rechner", shortcutDiary: "Tagebuch", shortcutTrainingJournal: "Trainingsprotokoll", shortcutAtlas: "Übungsatlas", shortcutFridge: "Kühlschrank", shortcutBodyScan: "AI Body Scan", shortcutCoach: "Coach", shortcutWatch: "Uhrmesswerte", shortcutLiveChat: "Live-Chat", shortcutChallenges: "30-Tage-Challenge", shortcutTeamChallenge: "Team Challenge", shortcutCommunity: "Community", watchNoHealthConnect: "Der Browser verbindet sich nicht mit Health Connect. Schritte kannst du manuell eintragen.",
            diaryDayEmpty: "Keine Einträge", diaryDayOpen: "Tag offen", diaryDayClosed: "Tag abgeschlossen", diaryDayIncomplete: "Unvollständige Daten",
            diaryLoading: "Verlauf wird geladen…", diaryUnavailable: "Der Verlauf konnte nicht geladen werden. Bitte erneut versuchen.",
            diaryNoMeals: "Für diesen Tag sind keine Mahlzeiten gespeichert.", diaryWeekLabel: "Woche", diaryWeekComplete: "Tage abgeschlossen", diaryWeekEntries: "Tage mit Einträgen",
            diaryToday: "Heute", diaryYesterday: "Gestern", diaryPastReadOnly: "Früherer Tag — Verlauf ist schreibgeschützt.",
            diaryTitleToday: "Heutiges Tagebuch", diaryTitleOther: "Tagebuch", diaryAdd: "Mahlzeit hinzufügen", diaryLogTitle: "Gespeicherte Mahlzeiten", diaryEmpty: "Wähle einen Tag, um gespeicherte Mahlzeiten anzuzeigen.", diaryClose: "Heutiges Tagebuch abschließen", diaryClosed: "Tagebuch abgeschlossen", diaryClosing: "Wird abgeschlossen…", diaryStatusOpen: "Offen", diaryReadOnly: "Frühere Tage sind schreibgeschützt.", diaryWeekPrevious: "Vorherige Woche", diaryWeekNext: "Nächste Woche", diaryDateSelect: "Tagebuchdatum wählen", diaryWeekDays: "Tage der ausgewählten Woche", diarySummary: "Zusammenfassung des gewählten Tages", diaryCalories: "Kalorien", diaryProtein: "Protein", diaryFat: "Fett", diaryCarbs: "Kohlenhydrate", diaryBreakfast: "Frühstück", diaryLunch: "Mittagessen", diaryDinner: "Abendessen", diarySnack: "Snack", bodyScanEyebrow: "INFORMATIVE ANALYSE",
            mealAddToToday: "Für heute hinzufügen", mealEaten: "Gegessen",
            mealPhotoTitle: "Mahlzeit per Foto hinzufügen", mealPhotoIntro: "Die KI erkennt sichtbare Zutaten und schätzt Portionen. Prüfe das Ergebnis vor dem Speichern — es ist eine Schätzung, keine genaue Messung.", mealPhotoCameraHelp: "Die Kamera startet erst nach deiner Auswahl. Wenn der Browser den Zugriff verweigert oder die Kamera nicht unterstützt, wähle ein Foto aus der Galerie.", mealPhotoOpenCamera: "Kamera öffnen", mealPhotoOpenGallery: "Aus Galerie wählen", mealPhotoCapture: "Foto aufnehmen", mealPhotoCancelCamera: "Kamera abbrechen", mealPhotoRemove: "Foto entfernen", mealPhotoNote: "Zusätzliche Angabe (optional)", mealPhotoNotePlaceholder: "z. B. Soße darunter", mealPhotoConsent: "Ich stimme zu, das ausgewählte Foto einmalig zur KI-Analyse zu senden. Das Foto wird nicht im App-Verlauf gespeichert.", mealPhotoAnalyze: "Zutaten auf dem Foto schätzen", mealPhotoAnalyzing: "Foto wird analysiert und Zutaten werden geschätzt…", mealPhotoPreparing: "Foto wird vorbereitet…", mealPhotoCameraStart: "Kamera wird gestartet…", mealPhotoCameraActive: "Kamera bereit. Nimm ein Foto der Mahlzeit auf.", mealPhotoCameraHttps: "Der Kamerazugriff erfordert eine sichere HTTPS-Verbindung. Wähle ein Foto aus der Galerie.", mealPhotoCameraDenied: "Der Kamerazugriff wurde verweigert. Du kannst ein Foto aus der Galerie wählen.", mealPhotoCameraUnavailable: "Die Kamera ist in diesem Browser nicht verfügbar. Wähle ein Foto aus der Galerie.", mealPhotoCameraError: "Die Kamera konnte nicht gestartet werden. Wähle ein Foto aus der Galerie.", mealPhotoImageError: "Das Foto konnte nicht gelesen werden. Wähle eine andere Datei.", mealPhotoImageType: "Wähle eine Bilddatei aus.", mealPhotoImageLarge: "Das Foto ist zu groß für die Analyse. Wähle ein kleineres Foto.", mealPhotoConsentRequired: "Bestätige die Einwilligung, bevor du das Foto zur Analyse sendest.", mealPhotoChooseImage: "Nimm zuerst ein Foto auf oder wähle eines aus.", mealPhotoUnavailable: "Die Fotoanalyse ist vorübergehend nicht verfügbar. Bitte später erneut versuchen.", mealPhotoEstimateInvalid: "Es konnte keine gültige Schätzung erstellt werden. Versuche ein schärferes Foto.", mealPhotoQuota: "Das heutige Limit für Fotoanalysen wurde erreicht.", mealPhotoProRequired: "Die Fotoanalyse einer Mahlzeit erfordert aktiven PRO-Zugang.", mealPhotoReviewTitle: "KI-Schätzung prüfen", mealPhotoReviewEyebrow: "MAHLZEIT PER FOTO", mealPhotoReviewHelp: "Korrigiere Namen und Mengen. Nährwerte sind Schätzungen; eine Namensänderung berechnet sie nicht automatisch neu.", mealPhotoIngredient: "Zutat", mealPhotoPortion: "Portion (g)", mealPhotoCalories: "Kalorien", mealPhotoProtein: "Eiweiß", mealPhotoFat: "Fett", mealPhotoCarbs: "Kohlenhydrate", mealPhotoFiber: "Ballaststoffe", mealPhotoTotal: "Geschätzte Zusammenfassung", mealPhotoRemaining: "Fotoanalysen heute übrig", mealPhotoRemoveIngredient: "Zutat entfernen", mealPhotoSave: "Mahlzeit speichern", mealPhotoCancel: "Abbrechen", mealPhotoSaving: "Mahlzeit wird gespeichert…", mealPhotoInvalidFields: "Prüfe die Zutatennamen und Mengen (1–3000 g).", mealPhotoSaved: "Mahlzeit im Tagebuch gespeichert. Die Nährwerte bleiben Schätzungen.", mealPhotoSaveFailed: "Die Schätzung konnte nicht gespeichert werden. Bitte erneut versuchen.", mealPhotoEstimateInfo: "Eine Änderung des Zutatennamens ändert die Nährwerte nicht automatisch.", mealPhotoCloseReview: "Schätzungsprüfung schließen", mealPhotoRetryConsent: "Bestätige die Einwilligung erneut, um es noch einmal zu versuchen.",
            supportChatLocked: "Der Chat mit Przemala ist für aktive PRO-Mitglieder und nach PIN-Bestätigung verfügbar.",
            bodyScanTitle: "AI Body Scan", bodyScanFront: "Vorn", bodyScanSide: "Seite", bodyScanBack: "Hinten",
            bodyScanGallery: "Foto auswählen", bodyScanCamera: "Kamera öffnen", bodyScanCameraUnavailable: "Die Kamera ist nicht verfügbar. Wähle ein Foto aus der Galerie.",
            bodyScanCameraDenied: "Der Kamerazugriff wurde verweigert. Du kannst ein Foto aus der Galerie wählen.", bodyScanCameraSecure: "Der Kamerazugriff benötigt eine sichere HTTPS-Verbindung. Wähle ein Galeriefoto.",
            bodyScanCameraStart: "Kamera wird gestartet…", bodyScanAnalyzing: "Fotos werden analysiert. Das kann einen Moment dauern…",
            bodyScanConsentRequired: "Bestätige die Einwilligung, bevor du Fotos zur Analyse sendest.", bodyScanSelectThree: "Füge drei Fotos hinzu: vorn, Seite und hinten.",
            bodyScanResultConfidence: "Analyse-Sicherheit: sehr niedrig. Das Ergebnis dient nur der Information.", bodyScanUnavailable: "Die Analyse ist fehlgeschlagen. Bitte später erneut versuchen.",
            bodyScanCameraLabel: "Kameravorschau", bodyScanErrorImage: "Wähle ein gültiges JPG-, PNG- oder WebP-Bild.",
            bodyScanClear: "Fotos entfernen", bodyScanMuscle: "Sichtbare Muskelkontur", bodyScanFat: "Ungefährer Körperfettbereich",
            bodyScanHydration: "Flüssigkeitshaushalt", bodyScanSummary: "Zusammenfassung", bodyScanIntro: "Füge Fotos von vorn, von der Seite und von hinten hinzu. Das Ergebnis ist informativ und ersetzt keine Messungen oder ärztliche Beratung.", bodyScanPrivacy: "Die Fotos werden erst nach deiner Bestätigung an den KI-Analysedienst gesendet. Sie werden nicht im Kontoverlauf gespeichert.", bodyScanConsent: "Ich verstehe, dass die ausgewählten Fotos einmalig zur KI-Analyse gesendet und nicht in der App gespeichert werden.", bodyScanAnalyze: "Körperscan analysieren", bodyScanCapture: "Foto aufnehmen", bodyScanCancelCamera: "Kamera schließen", bodyScanBack: "Zurück zum Fortschritt", bodyScanBackHome: "Zurück zum Start", bodyScanPlaceholder: "Foto hinzufügen", bodyScanNeedsHttps: "Der Kamerazugriff erfordert eine sichere Verbindung. Wähle ein Galeriefoto.", bodyScanMeasurements: "Gespeicherte Messungen als Kontext verwenden"
        }
    });

    function storedLanguage() {
        try {
            const value = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
            return SUPPORTED_LANGUAGES.has(value) ? value : "pl";
        } catch {
            return "pl";
        }
    }

    let currentLanguage = storedLanguage();

    function currentLocale() {
        return LANGUAGE_LOCALES[currentLanguage] || LANGUAGE_LOCALES.pl;
    }

    function languageText(key) {
        return WEB_UX_COPY[currentLanguage]?.[key] ?? LANGUAGE_COPY[currentLanguage]?.[key] ?? LANGUAGE_COPY.pl[key] ?? key;
    }

    const WATCH_PANEL_COPY = Object.freeze({
        pl: { title: "Pomiary z zegarka", subtitle: "Dane udostępnione przez Health Connect", heartRate: "Puls", steps: "Kroki dziś", activeCalories: "Kalorie aktywne", kcal: "kcal", lastReading: "Ostatni odczyt", noData: "brak danych", deviceData: "z urządzenia", sleep: "Sen", pulseTrend: "Historia pulsu", weeklySteps: "Kroki w tym tygodniu", noReadings: "Brak odczytów z Health Connect.", browserTitle: "Health Connect niedostępny w przeglądarce", browserBody: "Strona nie może odczytywać danych z zegarka. Połączenie i automatyczne pomiary są dostępne w aplikacji Android.", manualSteps: "Wpisz kroki ręcznie", close: "Zamknij pomiary z zegarka" },
        en: { title: "Watch measurements", subtitle: "Data shared through Health Connect", heartRate: "Heart rate", steps: "Steps today", activeCalories: "Active calories", kcal: "kcal", lastReading: "Last reading", noData: "no data", deviceData: "from device", sleep: "Sleep", pulseTrend: "Heart rate history", weeklySteps: "Steps this week", noReadings: "No Health Connect readings.", browserTitle: "Health Connect is unavailable in this browser", browserBody: "This website cannot read watch data. Watch connection and automatic measurements are available in the Android app.", manualSteps: "Enter steps manually", close: "Close watch measurements" },
        de: { title: "Uhrmesswerte", subtitle: "Über Health Connect bereitgestellte Daten", heartRate: "Puls", steps: "Schritte heute", activeCalories: "Aktive Kalorien", kcal: "kcal", lastReading: "Letzter Messwert", noData: "keine Daten", deviceData: "vom Gerät", sleep: "Schlaf", pulseTrend: "Pulsverlauf", weeklySteps: "Schritte diese Woche", noReadings: "Keine Health-Connect-Messwerte.", browserTitle: "Health Connect ist im Browser nicht verfügbar", browserBody: "Diese Website kann keine Uhrdaten lesen. Die Verbindung und automatische Messungen sind in der Android-App verfügbar.", manualSteps: "Schritte manuell eintragen", close: "Uhrmesswerte schließen" }
    });

    function renderWatchPanelCopy() {
        const copy = WATCH_PANEL_COPY[currentLanguage] || WATCH_PANEL_COPY.pl;
        document.querySelectorAll("[data-watch-copy]").forEach((element) => {
            const value = copy[element.dataset.watchCopy];
            if (value) element.textContent = value;
        });
        document.querySelectorAll("[data-watch-close]").forEach((element) => {
            element.setAttribute("aria-label", copy.close);
        });
    }

    const MEAL_BROWSER_COPY = Object.freeze({
        pl: {
            quickScan: "Skanuj", quickScanHint: "Kod kreskowy", quickVoice: "Głosem", quickPhoto: "Zdjęcie", quickManual: "Ręcznie", scanTitle: "Zeskanuj produkt", scanHelp: "Zeskanuj kod kreskowy lub wpisz go ręcznie.", cameraReady: "Aparat gotowy. Ustaw kod kreskowy w kadrze.", barcodeLabel: "Kod kreskowy", barcodePlaceholder: "np. 5901234123457", search: "Szukaj", cameraStart: "Uruchom aparat", cameraStop: "Zamknij aparat", cameraUnsupported: "Ta przeglądarka nie obsługuje skanowania aparatem. Wpisz kod ręcznie.", cameraSecure: "Skanowanie wymaga strony HTTPS. Wpisz kod kreskowy ręcznie.", cameraDenied: "Brak dostępu do aparatu. Sprawdź uprawnienia lub wpisz kod ręcznie.", cameraError: "Nie udało się uruchomić aparatu. Wpisz kod ręcznie.", barcodeInvalid: "Wpisz poprawny kod kreskowy (4–20 cyfr).", barcodeLoading: "Szukam produktu…", barcodeMissing: "Nie znaleziono produktu z kompletnymi wartościami odżywczymi. Wyszukaj nazwę produktu.", barcodeFailed: "Nie udało się pobrać produktu. Spróbuj ponownie lub wyszukaj go po nazwie.", barcodeFound: "Produkt znaleziony. Podaj gramaturę.", foodSearchTitle: "Dodaj ręcznie", foodSearchLabel: "Szukaj produktu", foodSearchPlaceholder: "np. jajka, awokado", foodSearchIdle: "Wpisz co najmniej 2 znaki.", foodSearchLoading: "Szukam w katalogu i Open Food Facts…", foodSearchFailed: "Nie udało się wyszukać produktów.", foodSearchEmpty: "Brak produktów pasujących do wyszukiwania.", foodSearchCount: "Znaleziono: {count}.", foodSearchRemotePartial: "Znaleziono: {count}. Zewnętrzna baza jest chwilowo niedostępna.", foodAdd: "Dodaj", foodVoiceAria: "Wyszukaj głosem", voiceStart: "Nasłuchuję…", voiceUnsupported: "Dyktowanie nie jest obsługiwane w tej przeglądarce. Wpisz tekst ręcznie.", voiceDenied: "Brak dostępu do mikrofonu. Sprawdź uprawnienia przeglądarki.", voiceError: "Nie udało się rozpoznać mowy. Spróbuj ponownie lub wpisz tekst.", voiceEmpty: "Nie rozpoznano wypowiedzi. Spróbuj ponownie.", voiceSearchDone: "Rozpoznano: {text}", fridgeVoiceAria: "Dodaj produkty głosem", fridgeVoiceTitle: "Podyktuj produkty do Lodówki", barcodeClose: "Zamknij"
        },
        en: {
            quickScan: "Scan", quickScanHint: "Barcode", quickVoice: "Voice", quickPhoto: "Photo", quickManual: "Manual", scanTitle: "Scan a product", scanHelp: "Scan a barcode or enter it manually.", cameraReady: "Camera ready. Position the barcode in the frame.", barcodeLabel: "Barcode", barcodePlaceholder: "e.g. 5901234123457", search: "Search", cameraStart: "Open camera", cameraStop: "Close camera", cameraUnsupported: "This browser cannot scan with the camera. Enter the barcode manually.", cameraSecure: "Camera scanning requires HTTPS. Enter the barcode manually.", cameraDenied: "Camera access was denied. Check browser permissions or enter the barcode manually.", cameraError: "The camera could not be started. Enter the barcode manually.", barcodeInvalid: "Enter a valid barcode (4–20 digits).", barcodeLoading: "Looking up product…", barcodeMissing: "No product with complete nutrition data was found. Search by product name.", barcodeFailed: "Could not load the product. Try again or search by name.", barcodeFound: "Product found. Enter the amount.", foodSearchTitle: "Add manually", foodSearchLabel: "Search food", foodSearchPlaceholder: "e.g. eggs, avocado", foodSearchIdle: "Enter at least 2 characters.", foodSearchLoading: "Searching the catalogue and Open Food Facts…", foodSearchFailed: "Could not search for products.", foodSearchEmpty: "No matching products found.", foodSearchCount: "Found: {count}.", foodSearchRemotePartial: "Found: {count}. The external catalogue is temporarily unavailable.", foodAdd: "Add", foodVoiceAria: "Search by voice", voiceStart: "Listening…", voiceUnsupported: "Dictation is not supported in this browser. Type your text instead.", voiceDenied: "Microphone access was denied. Check browser permissions.", voiceError: "Speech could not be recognized. Try again or type your text.", voiceEmpty: "No speech was recognized. Please try again.", voiceSearchDone: "Recognized: {text}", fridgeVoiceAria: "Add products by voice", fridgeVoiceTitle: "Dictate products for the Fridge", barcodeClose: "Close"
        },
        de: {
            quickScan: "Scannen", quickScanHint: "Strichcode", quickVoice: "Sprache", quickPhoto: "Foto", quickManual: "Manuell", scanTitle: "Produkt scannen", scanHelp: "Scanne den Strichcode oder gib ihn manuell ein.", cameraReady: "Kamera bereit. Positioniere den Strichcode im Bild.", barcodeLabel: "Strichcode", barcodePlaceholder: "z. B. 5901234123457", search: "Suchen", cameraStart: "Kamera öffnen", cameraStop: "Kamera schließen", cameraUnsupported: "Dieser Browser unterstützt kein Scannen mit der Kamera. Gib den Strichcode manuell ein.", cameraSecure: "Das Scannen mit der Kamera erfordert HTTPS. Gib den Strichcode manuell ein.", cameraDenied: "Kein Zugriff auf die Kamera. Prüfe die Browserberechtigungen oder gib den Strichcode manuell ein.", cameraError: "Die Kamera konnte nicht gestartet werden. Gib den Strichcode manuell ein.", barcodeInvalid: "Gib einen gültigen Strichcode ein (4–20 Ziffern).", barcodeLoading: "Produkt wird gesucht…", barcodeMissing: "Kein Produkt mit vollständigen Nährwerten gefunden. Suche nach dem Produktnamen.", barcodeFailed: "Das Produkt konnte nicht geladen werden. Versuche es erneut oder suche nach dem Namen.", barcodeFound: "Produkt gefunden. Gib die Menge ein.", foodSearchTitle: "Manuell hinzufügen", foodSearchLabel: "Produkt suchen", foodSearchPlaceholder: "z. B. Eier, Avocado", foodSearchIdle: "Gib mindestens 2 Zeichen ein.", foodSearchLoading: "Suche im Katalog und bei Open Food Facts…", foodSearchFailed: "Produkte konnten nicht gesucht werden.", foodSearchEmpty: "Keine passenden Produkte gefunden.", foodSearchCount: "Gefunden: {count}.", foodSearchRemotePartial: "Gefunden: {count}. Der externe Katalog ist vorübergehend nicht verfügbar.", foodAdd: "Hinzufügen", foodVoiceAria: "Per Sprache suchen", voiceStart: "Höre zu…", voiceUnsupported: "Diktieren wird in diesem Browser nicht unterstützt. Gib den Text manuell ein.", voiceDenied: "Kein Zugriff auf das Mikrofon. Prüfe die Browserberechtigungen.", voiceError: "Die Sprache konnte nicht erkannt werden. Versuche es erneut oder gib den Text ein.", voiceEmpty: "Es wurde keine Sprache erkannt. Bitte versuche es erneut.", voiceSearchDone: "Erkannt: {text}", fridgeVoiceAria: "Produkte per Sprache hinzufügen", fridgeVoiceTitle: "Produkte für den Kühlschrank diktieren", barcodeClose: "Schließen"
        }
    });

    function mealBrowserText(key) {
        return MEAL_BROWSER_COPY[currentLanguage]?.[key] ?? MEAL_BROWSER_COPY.pl[key] ?? key;
    }

    function applyMealBrowserLanguage() {
        const set = (id, key) => setText(id, mealBrowserText(key));
        set("quick-scan-food-label", "quickScan");
        set("quick-scan-food-hint", "quickScanHint");
        set("quick-voice-food-label", "quickVoice");
        set("quick-photo-food-label", "quickPhoto");
        set("quick-manual-food-label", "quickManual");
        set("food-barcode-heading", "scanTitle");
        set("food-barcode-help", "scanHelp");
        set("food-barcode-label", "barcodeLabel");
        set("food-barcode-lookup", "search");
        set("food-barcode-camera-label", "cameraStart");
        set("food-barcode-camera-cancel", "cameraStop");
        document.getElementById("food-barcode-close")?.setAttribute("aria-label", mealBrowserText("barcodeClose"));
        set("food-search-heading", "foodSearchTitle");
        const foodLabel = document.querySelector("label[for='food-search-input']");
        if (foodLabel) foodLabel.textContent = mealBrowserText("foodSearchLabel");
        set("food-search-submit", "search");
        foodSearchInput?.setAttribute("placeholder", mealBrowserText("foodSearchPlaceholder"));
        foodSearchInput?.setAttribute("aria-label", mealBrowserText("foodSearchLabel"));
        if (!foodSearchInput?.value.trim()) setText("food-search-status", mealBrowserText("foodSearchIdle"));
        document.getElementById("food-barcode-input")?.setAttribute("placeholder", mealBrowserText("barcodePlaceholder"));
        document.getElementById("food-search-voice")?.setAttribute("aria-label", mealBrowserText("foodVoiceAria"));
        document.getElementById("food-search-voice")?.setAttribute("title", mealBrowserText("foodVoiceAria"));
        document.getElementById("fridge-voice-button")?.setAttribute("aria-label", mealBrowserText("fridgeVoiceAria"));
        document.getElementById("fridge-voice-button")?.setAttribute("title", mealBrowserText("fridgeVoiceTitle"));
    }

    function languageTemplate(key, values = {}) {
        return Object.entries(values).reduce(
            (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
            String(languageText(key))
        );
    }

    function localizedField(record, key, fallback = "") {
        const localized = record?.[`${key}_${currentLanguage}`];
        if (currentLanguage !== "pl" && typeof localized === "string" && localized.trim()) return localized;
        return record?.[`${key}_pl`] || fallback;
    }
    const authView = document.getElementById("auth-view");
    const appView = document.getElementById("app-view");
    const appShell = document.getElementById("app-view");
    const loginForm = document.getElementById("login-form");
    const loginButton = document.getElementById("login-button");
    const authStatus = document.getElementById("auth-status");
    const configurationAlert = document.getElementById("configuration-alert");
    const authHeadingTitle = document.getElementById("auth-heading-title");
    const authHeadingCopy = document.getElementById("auth-heading-copy");
    const authModeButtons = [...document.querySelectorAll("[data-auth-mode]")];
    const signupOnlyElements = [...document.querySelectorAll("[data-signup-only]")];
    const privacyAction = document.getElementById("privacy-action");
    const displayNameInput = document.getElementById("display-name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const passwordConfirmInput = document.getElementById("password-confirm");
    const passwordToggle = document.getElementById("password-toggle");
    const routeTitle = document.getElementById("route-title");
    const backHomeButton = document.getElementById("back-home-button");
    const dashboardOverview = document.getElementById("dashboard-overview");
    const profileDataPanel = document.getElementById("profile-data-panel");
    const foodSearchForm = document.getElementById("food-search-form");
    const foodSearchInput = document.getElementById("food-search-input");
    const foodSearchVoiceButton = document.getElementById("food-search-voice");
    const quickScanFoodButton = document.getElementById("quick-scan-food");
    const quickVoiceFoodButton = document.getElementById("quick-voice-food");
    const quickPhotoFoodButton = document.getElementById("quick-photo-food");
    const foodBarcodePanel = document.getElementById("food-barcode-panel");
    const foodBarcodeForm = document.getElementById("food-barcode-form");
    const foodBarcodeInput = document.getElementById("food-barcode-input");
    const foodBarcodeCameraButton = document.getElementById("food-barcode-camera-button");
    const foodBarcodeCameraPanel = document.getElementById("food-barcode-camera");
    const foodBarcodeVideo = document.getElementById("food-barcode-video");
    const foodBarcodeCameraCancelButton = document.getElementById("food-barcode-camera-cancel");
    const foodBarcodeCloseButton = document.getElementById("food-barcode-close");
    const fridgeVoiceButton = document.getElementById("fridge-voice-button");
    const fridgeForm = document.getElementById("fridge-form");
    const fridgeProducts = document.getElementById("fridge-products");
    const fridgeGenerateButton = document.getElementById("fridge-generate-button");
    const fridgeEmptyState = document.getElementById("fridge-empty-state");
    const fridgeResetButton = document.getElementById("fridge-reset-button");
    const fridgeQuota = document.getElementById("fridge-quota");
    const fridgeCustomCalories = document.getElementById("fridge-custom-calories");
    const fridgeCustomPanel = document.getElementById("fridge-custom-panel");
    const fridgeAddTodayButton = document.getElementById("fridge-add-today-button");
    const fridgeRegenerateButton = document.getElementById("fridge-regenerate-button");
    const fridgeChangeProductsButton = document.getElementById("fridge-change-products-button");
    const fridgeReportButton = document.getElementById("fridge-report-button");
    const coachForm = document.getElementById("coach-form");
    const coachInput = document.getElementById("coach-input");
    const coachSendButton = document.getElementById("coach-send-button");
    const coachHistoryButton = document.getElementById("coach-history-button");
    const coachResetButton = document.getElementById("coach-reset-button");
    const coachHeading = document.getElementById("coach-heading");
    const coachAiPanel = document.getElementById("coach-ai-panel");
    const supportChatPanel = document.getElementById("support-chat-panel");
    const supportChatInbox = document.getElementById("support-chat-inbox");
    const supportChatConversations = document.getElementById("support-chat-conversations");
    const supportChatMessages = document.getElementById("support-chat-messages");
    const supportChatForm = document.getElementById("support-chat-form");
    const supportChatInput = document.getElementById("support-chat-input");
    const supportChatSendButton = document.getElementById("support-chat-send");
    const supportChatRefreshButton = document.getElementById("support-chat-refresh");
    const profileResetModal = document.getElementById("profile-reset-modal");
    const trainingDataResetModal = document.getElementById("training-data-reset-modal");
    const profileCompletionModal = document.getElementById("profile-completion-modal");
    const profileCompletionCloseButton = document.getElementById("profile-completion-close");
    const profileCompletionContinueButton = document.getElementById("profile-completion-continue-free");
    const profileAccessLink = document.getElementById("profile-access-link");
    const managedMondayModal = document.getElementById("managed-monday-modal");
    const managedMondayCloseButton = document.getElementById("managed-monday-close");
    const clientPortalContent = document.getElementById("client-portal-content");
    const clientPortalRefreshButton = document.getElementById("client-portal-refresh");
    const profileAdminUsersContent = document.getElementById("profile-admin-users-content");
    const profileAdminUsersRefreshButton = document.getElementById("profile-admin-users-refresh");
    const shortcutHandle = document.getElementById("shortcut-handle");
    const shortcutDrawer = document.getElementById("shortcut-drawer");
    const shortcutMainLinks = document.getElementById("shortcut-main-links");
    const shortcutCalculatorPanel = document.getElementById("shortcut-calculators");
    const shortcutEnergyForm = document.getElementById("shortcut-energy-form");
    const shortcutScrim = document.getElementById("shortcut-scrim");
    const webWatchScreen = document.getElementById("web-watch-screen");
    const webCalculatorScreen = document.getElementById("web-calculator-screen");
    const webCalculatorBackButton = document.getElementById("web-calculator-back");
    const webRunningForm = document.getElementById("web-running-form");
    const webRunningResults = document.getElementById("web-running-results");
    const webRunningStatus = document.getElementById("web-running-status");
    const webSwimResultForm = document.getElementById("web-swim-result-form");
    const webSwimCssForm = document.getElementById("web-swim-css-form");
    const webCyclingForm = document.getElementById("web-cycling-form");
    const webCyclingPowerForm = document.getElementById("web-cycling-power-form");
    const webStrengthForm = document.getElementById("web-strength-form");
    const diaryDatePicker = document.getElementById("diary-date-picker");
    const diaryWeekPrevious = document.getElementById("diary-week-previous");
    const diaryWeekNext = document.getElementById("diary-week-next");
    const diaryWeekDays = document.getElementById("diary-week-days");
    const diaryDayState = document.getElementById("diary-day-state");
    const diaryManualEntry = document.querySelector(".meals-add-section");
    const diaryCloseDayButton = document.getElementById("close-food-day");
    const mealPhotoOpenCameraButton = document.getElementById("meal-photo-open-camera");
    const mealPhotoEntryDialog = document.getElementById("meal-photo-entry-dialog");
    const mealPhotoEntryCloseButton = document.getElementById("meal-photo-entry-close");
    const mealPhotoOpenGalleryButton = document.getElementById("meal-photo-open-gallery");
    const mealPhotoCameraPanel = document.getElementById("meal-photo-camera");
    const mealPhotoCameraVideo = document.getElementById("meal-photo-camera-video");
    const mealPhotoCaptureButton = document.getElementById("meal-photo-capture");
    const mealPhotoCameraCancelButton = document.getElementById("meal-photo-camera-cancel");
    const mealPhotoFileInput = document.getElementById("meal-photo-file-input");
    const mealPhotoPreview = document.getElementById("meal-photo-preview");
    const mealPhotoPreviewImage = document.getElementById("meal-photo-preview-image");
    const mealPhotoFileName = document.getElementById("meal-photo-file-name");
    const mealPhotoRemoveButton = document.getElementById("meal-photo-remove");
    const mealPhotoNote = document.getElementById("meal-photo-note");
    const mealPhotoConsent = document.getElementById("meal-photo-consent");
    const mealPhotoAnalyzeButton = document.getElementById("meal-photo-analyze");
    const mealPhotoStatus = document.getElementById("meal-photo-status");
    const mealPhotoReviewDialog = document.getElementById("meal-photo-review-dialog");
    const mealPhotoReviewList = document.getElementById("meal-photo-review-list");
    const mealPhotoReviewSaveButton = document.getElementById("meal-photo-review-save");
    const mealPhotoReviewCancelButton = document.getElementById("meal-photo-review-cancel");
    const mealPhotoReviewCloseButton = document.getElementById("meal-photo-review-close");
    const mealPhotoReviewStatus = document.getElementById("meal-photo-review-status");
    const mealPhotoQuota = document.getElementById("meal-photo-quota");
    const bodyScanSection = document.getElementById("progress-body-scan");
    const bodyScanPhotoSlots = document.getElementById("body-scan-photo-slots");
    const bodyScanFileInput = document.getElementById("body-scan-file-input");
    const bodyScanConsent = document.getElementById("body-scan-consent");
    const bodyScanAnalyzeButton = document.getElementById("body-scan-analyze");
    const bodyScanClearButton = document.getElementById("body-scan-clear");
    const bodyScanStatus = document.getElementById("body-scan-status");
    const bodyScanCameraPanel = document.getElementById("body-scan-camera");
    const bodyScanCameraVideo = document.getElementById("body-scan-camera-video");
    const bodyScanCaptureButton = document.getElementById("body-scan-capture");
    const bodyScanCameraCancelButton = document.getElementById("body-scan-camera-cancel");
    const openProfileResetButton = document.getElementById("open-profile-reset");
    const cancelProfileResetButton = document.getElementById("cancel-profile-reset");
    const confirmProfileResetButton = document.getElementById("confirm-profile-reset");
    const profileResetConfirmation = document.getElementById("profile-reset-confirmation");
    const profileResetStatus = document.getElementById("profile-reset-status");
    const profileResetResult = document.getElementById("profile-reset-result");
    const openTrainingDataResetButton = document.getElementById("open-training-data-reset");
    const cancelTrainingDataResetButton = document.getElementById("cancel-training-data-reset");
    const confirmTrainingDataResetButton = document.getElementById("confirm-training-data-reset");
    const trainingDataResetConfirmation = document.getElementById("training-data-reset-confirmation");
    const trainingDataResetStatus = document.getElementById("training-data-reset-status");
    const profileTrainingResetResult = document.getElementById("profile-training-reset-result");
    const deleteAccountModal = document.getElementById("delete-account-modal");
    const openDeleteAccountButton = document.getElementById("open-delete-account");
    const cancelDeleteAccountButton = document.getElementById("cancel-delete-account");
    const confirmDeleteAccountButton = document.getElementById("confirm-delete-account");
    const deleteAccountConfirmation = document.getElementById("delete-account-confirmation");
    const deleteAccountUnderstood = document.getElementById("delete-account-understand");
    const deleteAccountStatus = document.getElementById("delete-account-status");
    const healthConsentPanel = document.getElementById("health-consent-panel");
    const healthConsentCheckbox = document.getElementById("health-consent-checkbox");
    const healthConsentButton = document.getElementById("health-consent-button");
    const progressHealthConsentPanel = document.getElementById("progress-health-consent");
    const progressHealthConsentCheckbox = document.getElementById("progress-health-consent-checkbox");
    const progressHealthConsentButton = document.getElementById("progress-health-consent-button");
    const progressDetailView = document.getElementById("progress-detail-view");
    const progressDetailEntryForm = document.getElementById("progress-detail-entry-form");
    const healthToolsContent = document.getElementById("health-tools-content");
    const waterForm = document.getElementById("water-form");
    const waterAmountInput = document.getElementById("water-amount");
    const stepsForm = document.getElementById("steps-form");
    const stepsAmountInput = document.getElementById("steps-amount");
    const measurementsForm = document.getElementById("measurements-form");
    const eventForm = document.getElementById("event-form");
    const eventDeleteButton = document.getElementById("event-delete-button");
    const eventCurrentWeightInput = document.getElementById("event-current-weight");
    const eventGoalWeightInput = document.getElementById("event-goal-weight");
    const eventProjection = document.getElementById("event-projection");
    const safetyForm = document.getElementById("safety-form");
    const preferencesForm = document.getElementById("preferences-form");
    const preferenceFoodList = document.getElementById("preference-food-list");
    const homeRefreshButton = document.getElementById("home-refresh-button");
    const homeBrandMenuButton = document.getElementById("home-brand-menu-button");
    const homeBrandMenu = document.getElementById("home-brand-menu");
    const weightEntryModal = document.getElementById("weight-entry-modal");
    const openWeightEntryButton = document.getElementById("open-weight-entry");
    const cancelWeightEntryButton = document.getElementById("cancel-weight-entry");
    const weightEntryForm = document.getElementById("weight-entry-form");
    const weightEntryValue = document.getElementById("weight-entry-value");
    const saveWeightEntryButton = document.getElementById("save-weight-entry");
    const profileSetupPanel = document.getElementById("profile-setup-panel");
    const profileSetupForm = document.getElementById("profile-setup-form");
    const profileBootstrapGate = document.getElementById("profile-bootstrap-gate");
    const profileBootstrapHeading = document.getElementById("profile-bootstrap-heading");
    const profileBootstrapMessage = document.getElementById("profile-bootstrap-message");
    const profileBootstrapRetry = document.getElementById("profile-bootstrap-retry");
    const profileSetupSubmit = document.getElementById("profile-setup-submit");
    const profileSetupHeading = document.getElementById("profile-setup-heading");
    const profileSetupDescription = document.getElementById("profile-setup-description");
    const profileSetupStepCount = document.getElementById("profile-setup-step-count");
    const profileSetupProgressFill = document.getElementById("profile-setup-progress-fill");
    const profileSetupProgressTrack = document.querySelector(".profile-setup-progress-track");
    const profileSetupPrevious = document.getElementById("profile-setup-previous");
    const profileSetupNext = document.getElementById("profile-setup-next");
    const profileSetupConsent = document.getElementById("profile-setup-health-consent");
    const profileSetupGoalType = document.getElementById("setup-goal-type");
    const profileSetupAdjustmentField = document.getElementById("setup-adjustment-field");
    const profileSetupAdjustment = document.getElementById("setup-energy-adjustment");
    const mealGramsModal = document.getElementById("meal-grams-modal");
    const mealGramsForm = document.getElementById("meal-grams-form");
    const mealGramsValue = document.getElementById("meal-grams-value");
    const cancelMealGramsButton = document.getElementById("cancel-meal-grams");
    const saveMealDraftButton = document.getElementById("save-meal-draft");
    const closeFoodDayButton = document.getElementById("close-food-day");
    const communityComposeOpen = document.getElementById("community-compose-open");
    const communityComposeForm = document.getElementById("community-compose-form");
    const communityPostImageInput = document.getElementById("community-post-image");
    const communityPostPreview = document.getElementById("community-post-preview");
    const communityPostPreviewImage = document.getElementById("community-post-preview-image");
    const communityComposeSubmit = document.getElementById("community-compose-submit");
    const communityComposerCancel = document.getElementById("community-compose-cancel");
    const communityPostImageRemove = document.getElementById("community-post-image-remove");

    const routeLabels = {
        home: "Home",
        meals: "Posiłki",
        training: "Trening",
        supplements: "Suplementacja",
        fridge: "Lodówka",
        coach: "AI Coach",
        progress: "Progres",
        profile: "Profil",
        "client-portal": "Klienci"
    };

    const profileSetupSteps = [
        { title: "Od czego zaczynamy?", description: "Podaj aktualną masę i wybierz cel energetyczny." },
        { title: "Podstawowe dane", description: "Służą wyłącznie do obliczenia startowego zapotrzebowania." },
        { title: "Jak chcesz się odżywiać?", description: "Plan i makro dopasujemy do wybranego stylu." },
        { title: "Jak wygląda Twój dzień?", description: "Wybierz poziom, który najlepiej opisuje Twoją codzienną aktywność." },
        { title: "Ruch i trening", description: "Te dane pomagają dobrać startowe białko i aktywność." },
        { title: "Ile posiłków Ci odpowiada?", description: "Plan ma pasować do Twojego dnia, a nie odwrotnie." },
        { title: "Dopasujmy plan do życia", description: "Wybierz największą trudność, żeby plan i Coach lepiej pasowały do Twojej codzienności." },
        { title: "Twój profil startowy", description: "Sprawdź dane, a potem wybierz sposób kontynuacji." },
        { title: "Wybierz dalszą ścieżkę", description: "Możesz od razu utworzyć dietę albo dobrowolnie uzupełnić dodatkowy formularz." },
        { title: "Formularz startowy · 24 pytania", description: "Odpowiedzi zostaną udostępnione trenerowi po wyrażeniu zgody." }
    ];

    const profileSetupChoiceCatalog = {
        "setup-goal-type": [
            { value: "reduction", label: "Redukcja", description: "Deficyt energetyczny" },
            { value: "maintenance", label: "Utrzymanie", description: "Stabilizacja masy" },
            { value: "gain", label: "Budowanie", description: "Nadwyżka energetyczna" }
        ],
        "setup-energy-adjustment": ["10", "15", "20"].map((value) => ({ value, label: `${value}%` })),
        "setup-sex": [
            { value: "male", label: "Mężczyzna" },
            { value: "female", label: "Kobieta" }
        ],
        "setup-diet": [
            { value: "keto", label: "Keto", description: "Bardzo mało węglowodanów" },
            { value: "low_carb", label: "Low carb", description: "Ograniczone węglowodany, bez ścisłego KETO" },
            { value: "balanced", label: "Zbilansowana", description: "Zbilansowany rozkład makroskładników" },
            { value: "balance_sport", label: "Balance Sport", description: "2 g białka/kg · 0,8 g tłuszczu/kg · reszta węglowodany" },
            { value: "balance_sport_pro", label: "Balance Sport Pro", description: "2,6 g białka/kg · 0,8 g tłuszczu/kg · reszta węglowodany" },
            { value: "low_gi", label: "Dieta o niskim indeksie glikemicznym", description: "Styl żywienia oparty na produktach o niskim IG" }
        ],
        "setup-activity": [
            { value: "very_low", label: "Bardzo niska", description: "Praca siedząca, mało ruchu", badge: "PAL 1.2" },
            { value: "low", label: "Niska", description: "Mało ruchu, krótkie spacery", badge: "PAL 1.3" },
            { value: "light", label: "Lekka", description: "Spacery lub lekkie treningi", badge: "PAL 1.4" },
            { value: "moderate", label: "Średnia", description: "Regularny ruch i treningi", badge: "PAL 1.5" },
            { value: "high", label: "Wysoka", description: "Aktywna praca lub częste treningi", badge: "PAL 1.6" },
            { value: "very_high", label: "Bardzo wysoka", description: "Ciężka praca lub intensywne treningi", badge: "PAL 1.7" }
        ],
        "setup-strength-days": Array.from({ length: 8 }, (_, value) => ({ value: String(value), label: String(value), description: value === 1 ? "dzień / tydzień" : "dni / tydzień" })),
        "setup-meals": [2, 3, 4, 5].map((value) => ({ value: String(value), label: String(value), description: value === 1 ? "posiłek dziennie" : "posiłki dziennie" })),
        "setup-main-challenge": [
            { value: "weekend", label: "Weekendy" },
            { value: "evening_hunger", label: "Wieczorny głód" },
            { value: "sweets", label: "Słodycze" },
            { value: "time", label: "Brak czasu" },
            { value: "eating_out", label: "Jedzenie na mieście" }
        ]
    };

    let client = null;
    let activeUserId = null;
    let dataLoadSequence = 0;
    let currentMealPlan = null;
    let selectedMealPlanDay = 0;
    let currentCoachConversationId = null;
    let coachHistorySequence = 0;
    let coachChatGeneration = 0;
    let coachRequestSequence = 0;
    let coachBusy = false;
    let currentAppRoute = null;
    let appRouteHistory = [];
    let bodyScanOpenedFromHome = window.history.state?.pwdBodyScanReturnHome === true;
    let activeCoachSection = "coach";
    let supportChatIsAdmin = false;
    let supportChatConversationId = null;
    let supportChatSelectedConversation = null;
    let supportChatConversationList = [];
    let supportChatLoadSequence = 0;
    let supportChatBusy = false;
    let supportChatRefreshTimer = null;
    let clientPortalLoadSequence = 0;
    let clientPortalLoading = false;
    let clientPortalStatus = null;
    let clientPortalNutritionPlanState = null;
    let clientPortalAdminNutritionPlanState = null;
    let clientPortalMyReports = [];
    let clientPortalMembers = [];
    let adminAccountUsers = [];
    let adminAccountUsersError = null;
    let adminAccountUsersLoading = false;
    let adminAccountUserFeedback = "";
    let adminAccountUserQuery = "";
    let adminProBusyUserId = null;
    let clientPortalSelectedMember = null;
    let clientPortalMemberHistory = [];
    let clientPortalTrainingIntake = null;
    let clientPortalPin = "";
    let clientPortalError = null;
    let clientPortalSuccess = null;
    let clientPortalSubmitting = false;
    let clientPortalActivating = false;
    let clientPortalAdminBusy = false;
    let clientPortalEditingReportId = null;
    let managedPlanSyncTimer = null;
    let managedPlanSyncBusy = false;
    let managedMondayPreviousFocus = null;
    let managedMondayNoticeSessionKey = null;
    let authMode = "sign-in";
    let profileResetBusy = false;
    let profileResetPreviousFocus = null;
    let trainingDataResetBusy = false;
    let trainingDataResetPreviousFocus = null;
    let profileCompletionPreviousFocus = null;
    let deleteAccountBusy = false;
    let deleteAccountPreviousFocus = null;
    let healthConsentGranted = false;
    let profileReadyForWrites = false;
    let profileBootstrapState = "idle";
    let profileSetupRequired = false;
    let currentMealPreferences = null;
    let currentPreferenceCatalog = [];
    let currentSafetyProfileComplete = false;
    let currentUserIsAdmin = false;
    window.PWD_WEB_APP = {
        rpc: (name, args = {}) => client ? client.rpc(name, args) : Promise.reject(new Error("Sesja aplikacji nie jest gotowa.")),
        userId: () => activeUserId,
        isAdmin: () => currentUserIsAdmin,
        selectedClientId: () => clientPortalSelectedMember?.user_id || null,
        clientTrainingIntakeSummary: () => window.PWD_TRAINING_INTAKE?.renderSummary(clientPortalTrainingIntake?.intake) || "",
        navigate: (route) => navigateTo(route)
    };
    let currentPremiumSnapshot = null;
    let premiumSnapshotUnavailable = false;
    let premiumSnapshotRefreshPromise = null;
    let premiumSnapshotRefreshedAt = 0;
    let profileCompletionOfferMode = "plan";
    let currentNutritionPlan = null;
    let mealPlanGenerating = false;
    let mealPlanSwappingId = null;
    let mealPlanLoggingId = null;
    let mealPlanShoppingOpen = false;
    let expandedMealPlanIds = new Set();
    let lockedMealPlanIds = new Set();
    let profileSetupBusy = false;
    let activeProfileSetupStep = 0;
    let currentDashboardSnapshot = null;
    let currentWeeklyProgressReport = null;
    let activeProgressSection = "hub";
    let activeProgressDestination = null;
    let checkInHistoryDays = 7;
    let trainingProgressRangeDays = 30;
    let strengthRecordDraft = null;
    let currentProgressData = { profile: null, daily: [], weights: [], measurements: [], event: null, firstPlanDate: null, latestCheckIn: null };
    let currentCommunitySnapshots = { community: null, system: null, przemala: null };
    let communityImagePreviewUrl = null;
    let communityPublishBusy = false;
    let challengeDaySelection = new Map();
    let currentCoachMemories = [];
    let coachMemorySavingId = null;
    let weightEntryBusy = false;
    let weightEntryPreviousFocus = null;
    let weightEntryHistoryEntry = false;
    let activeMealsView = "plan";
    let selectedManualMealType = "breakfast";
    let mealDraftItems = [];
    let selectedFoodForGrams = null;
    let mealDraftBusy = false;
    let mealGramsPreviousFocus = null;
    let mealVoiceRecognition = null;
    let foodBarcodeStream = null;
    let foodBarcodeFrame = 0;
    let foodBarcodeLookupBusy = false;
    let foodSearchSequence = 0;
    let currentTodayMeals = [];
    let selectedDiaryDate = localToday();
    let diaryHistoryWeek = [];
    let diaryHistorySequence = 0;
    let diaryDateSummaries = new Map();
    let diarySummaryAvailable = true;
    let diaryUserId = null;
    let bodyScanPhotos = { front: null, side: null, back: null };
    let bodyScanPendingAngle = null;
    let bodyScanCameraStream = null;
    let bodyScanBusy = false;
    let mealPhotoObjectUrl = null;
    let mealPhotoBase64 = null;
    let mealPhotoCameraStream = null;
    let mealPhotoEstimate = [];
    let mealPhotoRemainingToday = null;
    let mealPhotoDailyLimit = null;
    let mealPhotoBusy = false;
    let mealPhotoSaving = false;
    let mealPhotoSequence = 0;
    let activeWeightChartRange = 30;
    let shortcutPreviousFocus = null;
    let shortcutHistoryEntry = false;
    let watchPanelHistoryEntry = false;
    let activeWebCalculator = null;
    let webCalculatorHistoryEntry = false;
    let runningDatasetsPromise = null;
    let runningLastResult = null;
    let swimmingLastResult = null;
    let cyclingLastResult = null;
    let cyclingHasCalculated = false;
    let strengthExercises = [];
    let strengthCurrentResult = null;
    let strengthRankData = null;
    let strengthStandardsData = null;
    let strengthPopulation = "gym";
    let activeFridgeMode = "remaining";
    let currentFridgeProposal = null;
    let currentFridgeProducts = "";
    let fridgeActionBusy = false;
    let fridgeReportBusy = false;

    let numberFormatter = new Intl.NumberFormat(currentLocale(), { maximumFractionDigits: 0 });
    let weightFormatter = new Intl.NumberFormat(currentLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 2 });
    let macroFormatter = new Intl.NumberFormat(currentLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });

    function validConfiguration() {
        if (!config || !Object.hasOwn(REQUIRED_PROJECT_REFS, config.environment) || config.projectRef !== REQUIRED_PROJECT_REFS[config.environment]) return false;
        if (config.supabaseUrl !== `https://${REQUIRED_PROJECT_REF}.supabase.co`) return false;
        return typeof config.supabasePublishableKey === "string" &&
            config.supabasePublishableKey.startsWith("sb_publishable_");
    }

    function setAuthStatus(message, kind = "neutral") {
        authStatus.className = `auth-status ${kind}`;
        authStatus.innerHTML = "";
        const dot = document.createElement("span");
        dot.className = "status-dot";
        authStatus.append(dot, document.createTextNode(message));
    }

    function resetPasswordVisibility() {
        passwordInput.type = "password";
        passwordToggle.textContent = languageText("showPassword");
        passwordToggle.setAttribute("aria-label", languageText("showPassword"));
    }

    function setAuthMode(mode, { resetStatus = true } = {}) {
        authMode = mode === "sign-up" ? "sign-up" : "sign-in";
        const signingUp = authMode === "sign-up";
        authModeButtons.forEach((button) => {
            const active = button.dataset.authMode === authMode;
            button.classList.toggle("active", active);
            button.setAttribute("aria-selected", String(active));
            button.tabIndex = active ? 0 : -1;
        });
        signupOnlyElements.forEach((element) => { element.hidden = !signingUp; });
        displayNameInput.disabled = !signingUp;
        displayNameInput.required = signingUp;
        passwordConfirmInput.disabled = !signingUp;
        passwordConfirmInput.required = signingUp;
        emailInput.autocomplete = signingUp ? "email" : "username";
        passwordInput.autocomplete = signingUp ? "new-password" : "current-password";
        authHeadingTitle.textContent = signingUp ? languageText("createAccount") : languageText("welcome");
        authHeadingCopy.textContent = signingUp
            ? languageText("signUpCopy")
            : languageText("signInCopy");
        privacyAction.textContent = signingUp ? languageText("creatingAction") : languageText("signingInAction");
        loginButton.querySelector("span").textContent = signingUp ? languageText("createAccount") : languageText("signIn");
        resetPasswordVisibility();
        if (resetStatus) {
            setAuthStatus(signingUp
                ? languageText("signUpStatus")
                : languageText("signInStatus"));
        }
    }

    function setAuthBusy(busy) {
        loginButton.disabled = busy;
        authModeButtons.forEach((button) => { button.disabled = busy; });
        displayNameInput.disabled = busy || authMode !== "sign-up";
        emailInput.disabled = busy;
        passwordInput.disabled = busy;
        passwordConfirmInput.disabled = busy || authMode !== "sign-up";
        loginButton.classList.toggle("loading", busy);
        loginButton.querySelector("span").textContent = busy
            ? (authMode === "sign-up" ? languageText("creatingAccount") : languageText("signingIn"))
            : (authMode === "sign-up" ? languageText("createAccount") : languageText("signIn"));
    }

    function friendlyAuthError(error, mode = authMode) {
        const message = String(error?.message || "").toLowerCase();
        if (message.includes("email not confirmed")) return "Najpierw potwierdź adres e-mail.";
        if (message.includes("invalid login credentials")) return "Nieprawidłowy e-mail lub hasło.";
        if (message.includes("user already registered")) return "Konto z tym adresem już istnieje. Przejdź do logowania.";
        if (message.includes("invalid email") || message.includes("email address is invalid")) return "Podaj poprawny adres e-mail.";
        if (message.includes("password") && (message.includes("weak") || message.includes("at least"))) return "Hasło musi mieć co najmniej 8 znaków.";
        if (message.includes("rate limit") || message.includes("too many")) return "Zbyt wiele prób. Odczekaj chwilę i spróbuj ponownie.";
        if (message.includes("failed to fetch") || message.includes("network")) return "Brak połączenia z usługą logowania Project Weight Drop.";
        return mode === "sign-up"
            ? "Nie udało się utworzyć konta. Spróbuj ponownie."
            : "Nie udało się zalogować. Spróbuj ponownie.";
    }

    function normalizeDisplayName(value) {
        return value.trim().replace(/\s+/g, " ");
    }

    function validDisplayName(value) {
        const normalized = normalizeDisplayName(value);
        return normalized.length >= 2 &&
            normalized.length <= 30 &&
            !/[\u0000-\u001f\u007f]/.test(normalized) &&
            /[\p{L}\p{N}]/u.test(normalized);
    }

    function userDisplayName(user) {
        const metadataName = typeof user?.user_metadata?.display_name === "string"
            ? user.user_metadata.display_name.trim()
            : "";
        if (metadataName) return metadataName;
        const emailPrefix = user?.email?.split("@")[0]?.trim();
        return emailPrefix || "Użytkowniku";
    }

    function avatarLetter(name) {
        const letter = name.trim().charAt(0).toLocaleUpperCase(currentLocale());
        return letter || "U";
    }

    function setText(id, value) {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    }

    function applyLanguage(language, { persist = true, announce = false } = {}) {
        currentLanguage = SUPPORTED_LANGUAGES.has(language) ? language : "pl";
        const copy = LANGUAGE_COPY[currentLanguage];
        const locale = currentLocale();
        document.documentElement.lang = currentLanguage;
        renderWatchPanelCopy();
        numberFormatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
        weightFormatter = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 2 });
        macroFormatter = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        Object.assign(routeLabels, copy.routes);
        renderSupplementHomeSummary();
        if (currentAppRoute === "supplements") renderSupplementScreen();
        shortcutHandle?.setAttribute("aria-label", languageText(shortcutDrawer?.classList.contains("open") ? "closeShortcuts" : "openShortcuts"));
        const calculatorMode = shortcutDrawer?.classList.contains("calculator-mode");
        const currentDrawerTitle = languageText(calculatorMode ? "calculatorTitle" : "shortcutsTitle");
        shortcutDrawer?.setAttribute("aria-label", currentDrawerTitle);
        if (shortcutDrawer?.querySelector(":scope > .eyebrow")) shortcutDrawer.querySelector(":scope > .eyebrow").textContent = currentDrawerTitle.toLocaleUpperCase(locale);
        const shortcutBackLabel = shortcutDrawer?.querySelector("[data-shortcut-back] span");
        if (shortcutBackLabel) shortcutBackLabel.textContent = languageText("shortcutBack");
        document.querySelectorAll("[data-shortcut]").forEach((button) => {
            const labels = { calculators: "shortcutCalculators", diary: "shortcutDiary", "training-journal": "shortcutTrainingJournal", "training-atlas": "shortcutAtlas", fridge: "shortcutFridge", "body-scan": "shortcutBodyScan", coach: "shortcutCoach", watch: "shortcutWatch", support: "shortcutLiveChat", challenges: "shortcutChallenges", "team-challenge": "shortcutTeamChallenge", community: "shortcutCommunity" };
            const label = button.querySelector("[data-shortcut-label]");
            if (label && labels[button.dataset.shortcut]) label.textContent = languageText(labels[button.dataset.shortcut]);
        });
        setText("saved-today-heading", languageText("diaryLogTitle"));
        setText("diary-week-previous", "‹");
        setText("diary-week-next", "›");
        document.querySelector(".diary-history-controls")?.setAttribute("aria-label", languageText("diaryDateSelect"));
        document.querySelector(".diary-week-days")?.setAttribute("aria-label", languageText("diaryWeekDays"));
        document.querySelector(".diary-day-summary")?.setAttribute("aria-label", languageText("diarySummary"));
        diaryWeekPrevious?.setAttribute("aria-label", languageText("diaryWeekPrevious"));
        diaryWeekNext?.setAttribute("aria-label", languageText("diaryWeekNext"));
        document.querySelectorAll(".diary-day-summary small").forEach((element, index) => {
            element.textContent = [languageText("diaryCalories"), languageText("diaryProtein"), languageText("diaryFat"), languageText("diaryCarbs")][index] || element.textContent;
        });
        document.querySelectorAll("[data-meal-type]").forEach((button) => {
            const keys = { breakfast: "diaryBreakfast", lunch: "diaryLunch", dinner: "diaryDinner", snack: "diarySnack" };
            if (keys[button.dataset.mealType]) button.textContent = languageText(keys[button.dataset.mealType]);
        });
        setText("meal-photo-heading", languageText("mealPhotoTitle"));
        setText("meal-photo-intro", languageText("mealPhotoIntro"));
        setText("meal-photo-camera-help", languageText("mealPhotoCameraHelp"));
        setText("meal-photo-open-camera", languageText("mealPhotoOpenCamera"));
        setText("meal-photo-open-gallery", languageText("mealPhotoOpenGallery"));
        setText("meal-photo-capture", languageText("mealPhotoCapture"));
        setText("meal-photo-camera-cancel", languageText("mealPhotoCancelCamera"));
        applyMealBrowserLanguage();
        setText("meal-photo-remove", languageText("mealPhotoRemove"));
        setText("meal-photo-note-label", languageText("mealPhotoNote"));
        setText("meal-photo-consent-copy", languageText("mealPhotoConsent"));
        setText("meal-photo-analyze", mealPhotoBusy ? languageText("mealPhotoAnalyzing") : languageText("mealPhotoAnalyze"));
        setText("meal-photo-review-eyebrow", languageText("mealPhotoReviewEyebrow"));
        setText("meal-photo-review-title", languageText("mealPhotoReviewTitle"));
        setText("meal-photo-review-help", languageText("mealPhotoReviewHelp"));
        setText("meal-photo-total-title", languageText("mealPhotoTotal"));
        setText("meal-photo-calories-label", languageText("mealPhotoCalories"));
        setText("meal-photo-protein-label", languageText("mealPhotoProtein"));
        setText("meal-photo-fat-label", languageText("mealPhotoFat"));
        setText("meal-photo-carbs-label", languageText("mealPhotoCarbs"));
        setText("meal-photo-fiber-label", languageText("mealPhotoFiber"));
        setText("meal-photo-review-save", mealPhotoSaving ? languageText("mealPhotoSaving") : languageText("mealPhotoSave"));
        setText("meal-photo-review-cancel", languageText("mealPhotoCancel"));
        mealPhotoNote?.setAttribute("placeholder", languageText("mealPhotoNotePlaceholder"));
        mealPhotoPreviewImage?.setAttribute("alt", languageText("mealPhotoTitle"));
        mealPhotoReviewCloseButton?.setAttribute("aria-label", languageText("mealPhotoCloseReview"));
        renderMealPhotoReview();
        setText("close-food-day", languageText("diaryClose"));
        setText("body-scan-heading", languageText("bodyScanTitle"));
        const bodyScanEyebrow = document.querySelector(".body-scan-intro .eyebrow");
        if (bodyScanEyebrow) bodyScanEyebrow.textContent = languageText("bodyScanEyebrow");
        const bodyScanIntroCopy = document.querySelector(".body-scan-intro > p:last-child");
        if (bodyScanIntroCopy) bodyScanIntroCopy.textContent = languageText("bodyScanIntro");
        const bodyScanPrivacyCopy = document.querySelector(".body-scan-privacy-note");
        if (bodyScanPrivacyCopy) bodyScanPrivacyCopy.textContent = languageText("bodyScanPrivacy");
        const bodyScanConsentCopy = document.querySelector(".body-scan-consent span");
        if (bodyScanConsentCopy) bodyScanConsentCopy.textContent = languageText("bodyScanConsent");
        setText("body-scan-analyze", languageText("bodyScanAnalyze"));
        setText("body-scan-clear", languageText("bodyScanClear"));
        setText("body-scan-capture", languageText("bodyScanCapture"));
        setText("body-scan-camera-cancel", languageText("bodyScanCancelCamera"));

        if (persist) {
            try {
                window.localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
            } catch {
                // The language still applies for the current session when storage is unavailable.
            }
        }

        document.querySelectorAll(".language-switcher").forEach((group) => {
            group.setAttribute("aria-label", copy.chooseLanguage);
        });
        document.querySelectorAll("[data-home-menu-copy]").forEach((element) => {
            const key = element.dataset.homeMenuCopy;
            if (copy[key]) element.innerHTML = copy[key];
        });
        homeBrandMenuButton?.setAttribute("aria-label", copy.homeMenuButton);
        homeBrandMenu?.setAttribute("aria-label", copy.homeMenuAria);
        document.querySelectorAll("[data-language]").forEach((button) => {
            const active = button.dataset.language === currentLanguage;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        const backLink = document.querySelector(".back-link");
        if (backLink) backLink.innerHTML = `<span aria-hidden="true">←</span> ${copy.backWebsite}`;
        document.querySelector(".auth-heading .eyebrow")?.replaceChildren(document.createTextNode(copy.webApp.toLocaleUpperCase(locale)));
        const signInTab = document.querySelector('[data-auth-mode="sign-in"]');
        const signUpTab = document.querySelector('[data-auth-mode="sign-up"]');
        if (signInTab) signInTab.textContent = copy.signIn;
        if (signUpTab) signUpTab.textContent = copy.signUp;
        const displayNameLabel = document.querySelector('label[for="display-name"]');
        const passwordLabel = document.querySelector('label[for="password"]');
        const passwordConfirmLabel = document.querySelector('label[for="password-confirm"]');
        if (displayNameLabel) displayNameLabel.textContent = copy.displayName;
        if (passwordLabel) passwordLabel.textContent = copy.password;
        if (passwordConfirmLabel) passwordConfirmLabel.textContent = copy.repeatPassword;
        if (displayNameInput) displayNameInput.placeholder = copy.displayNamePlaceholder;
        if (passwordInput) passwordInput.placeholder = copy.passwordPlaceholder;
        if (passwordConfirmInput) passwordConfirmInput.placeholder = copy.repeatPasswordPlaceholder;
        const signupNote = document.querySelector(".signup-note");
        if (signupNote) signupNote.textContent = copy.signupNote;

        document.querySelectorAll('[data-route="home"] span').forEach((element) => { element.textContent = copy.routes.home; });
        document.querySelectorAll('[data-route="meals"] span').forEach((element) => { element.textContent = copy.routes.meals; });
        document.querySelectorAll('[data-route="fridge"] span').forEach((element) => { element.textContent = copy.routes.fridge; });
        document.querySelectorAll('[data-route="coach"] span').forEach((element) => { element.textContent = copy.routes.coach; });
        document.querySelectorAll('[data-route="training"] span').forEach((element) => { element.textContent = copy.routes.training; });
        document.querySelectorAll('[data-route="client-portal"] span').forEach((element) => { element.textContent = currentUserIsAdmin ? copy.routes.clients : copy.routes.myCoach; });
        document.querySelectorAll('[data-route="progress"] span').forEach((element) => { element.textContent = copy.routes.progress; });
        document.querySelectorAll('[data-route="profile"] span').forEach((element) => { element.textContent = copy.routes.profile; });
        document.querySelectorAll('[data-route="meals"] small').forEach((element) => { element.textContent = copy.readOnly; });
        const backLabel = backHomeButton?.querySelector("span");
        if (backLabel) backLabel.textContent = copy.back;
        document.querySelectorAll(".header-logout span").forEach((element) => { element.textContent = copy.logout; });
        document.querySelectorAll("[data-sign-out]").forEach((button) => button.setAttribute("aria-label", copy.logout));

        setText("profile-completion-heading", copy.planReady);
        setText("profile-completion-copy", copy.planReadyIntro);
        setText("profile-completion-generation-heading", copy.generationSummary);
        const generationLabels = document.querySelectorAll(".profile-completion-generation-summary > div > span");
        if (generationLabels[0]) generationLabels[0].textContent = copy.dayChanges;
        if (generationLabels[1]) generationLabels[1].textContent = copy.mealSwaps;
        setText("profile-completion-quotas-heading", copy.availableLimits);
        const quotaNote = document.querySelector(".profile-completion-quota-note");
        if (quotaNote) quotaNote.textContent = copy.limitsNote;
        const paidProEyebrow = document.querySelector("#profile-pro-offer .profile-pro-offer-copy > .eyebrow");
        if (paidProEyebrow) paidProEyebrow.textContent = copy.paidPro;
        setText("profile-pro-offer-heading", copy.activateRevolut);
        const perMonth = document.querySelector("#profile-pro-offer .profile-pro-offer-title small");
        if (perMonth) perMonth.textContent = copy.perMonth;
        const paymentInstructions = document.querySelector("#profile-pro-offer .profile-pro-offer-copy > p:last-child");
        if (paymentInstructions) paymentInstructions.textContent = copy.paymentInstructions;
        const whatsappLink = document.querySelector("#profile-pro-offer .profile-pro-whatsapp");
        const revolutLink = document.querySelector("#profile-pro-offer .profile-pro-revolut");
        if (whatsappLink) whatsappLink.innerHTML = `${copy.whatsapp} <span>↗</span>`;
        setText("profile-pro-support-chat", copy.openSupportChat);
        if (revolutLink) revolutLink.innerHTML = `${copy.payRevolut} <span>↗</span>`;
        setText("profile-completion-continue-free", copy.continueFree);

        setAuthMode(authMode, { resetStatus: !appView || appView.hidden });
        if (currentAppRoute) {
            const pageTitle = currentAppRoute === "coach" && activeCoachSection === "support"
                ? copy.supportChat
                : currentAppRoute === "client-portal"
                    ? copy.routes[currentUserIsAdmin ? "clients" : "myCoach"]
                    : copy.routes[currentAppRoute] || routeLabels[currentAppRoute] || routeLabels.home;
            if (routeTitle) routeTitle.textContent = pageTitle;
            document.title = `${pageTitle} — Project Weight Drop`;
            updateBackHomeButtonLabel();
        }
        if (currentPremiumSnapshot) {
            renderProfileAccess(currentPremiumSnapshot, currentDashboardSnapshot, currentNutritionPlan);
            if (profileCompletionModal && !profileCompletionModal.hidden) renderProfileCompletionOffer();
        }
        renderHomeDate();
        window.PWD_UI_I18N?.setLanguage(currentLanguage);
        updateClientPortalEntry();
        renderManagedPlanCard();
        if (currentAppRoute === "client-portal" && !clientPortalLoading) renderClientPortal();
        if (currentCommunitySnapshots.system) renderChallengeList("system-challenge-list", currentCommunitySnapshots.system, "system");
        if (currentCommunitySnapshots.przemala) renderChallengeList("przemala-challenge-list", currentCommunitySnapshots.przemala, "przemala");
        if (announce) setAuthStatus(copy.languageSaved);
    }

    function finiteNumber(value) {
        if (value === null || value === undefined || value === "") return null;
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : null;
    }

    function formatNumber(value) {
        const parsed = finiteNumber(value);
        return parsed === null ? "—" : numberFormatter.format(Math.round(parsed));
    }

    function formatWeight(value) {
        const parsed = finiteNumber(value);
        return parsed === null ? "—" : weightFormatter.format(parsed);
    }

    function formatMacro(value) {
        const parsed = finiteNumber(value);
        return parsed === null ? "—" : macroFormatter.format(parsed);
    }

    function formatDate(value, includesTime = false) {
        if (!value) return "—";
        let date;
        if (!includesTime && /^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
            const [year, month, day] = String(value).split("-").map(Number);
            date = new Date(year, month - 1, day);
        } else {
            date = new Date(value);
        }
        if (Number.isNaN(date.getTime())) return "—";
        return new Intl.DateTimeFormat(currentLocale(), includesTime
            ? { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }
            : { day: "2-digit", month: "short" }).format(date);
    }

    function formatActivityDate(value) {
        if (!value) return languageText("noData");
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return languageText("noData");
        return new Intl.DateTimeFormat(currentLocale(), { dateStyle: "medium", timeStyle: "short" }).format(date);
    }

    const webActivityTouchAttempts = new Map();

    async function touchInternetActivity(userId = activeUserId) {
        const targetUserId = String(userId || "");
        if (!client || !targetUserId || targetUserId !== activeUserId) return;

        const now = Date.now();
        const storageKey = `${WEB_ACTIVITY_TOUCH_STORAGE_PREFIX}${targetUserId}`;
        let lastAttempt = webActivityTouchAttempts.get(targetUserId) || 0;
        try {
            const persistedAttempt = Number(window.localStorage.getItem(storageKey));
            if (Number.isFinite(persistedAttempt) && persistedAttempt > 0 && persistedAttempt <= now) {
                lastAttempt = Math.max(lastAttempt, persistedAttempt);
            }
        } catch {
            // The in-memory throttle still protects this page if browser storage is unavailable.
        }
        if (now - lastAttempt < WEB_ACTIVITY_TOUCH_INTERVAL_MS) return;

        webActivityTouchAttempts.set(targetUserId, now);
        try {
            window.localStorage.setItem(storageKey, String(now));
        } catch {
            // Activity recording must never block login or normal app use.
        }
        try {
            await client.rpc("touch_user_app_activity", { p_source: "internet" });
        } catch {
            // Activity recording is best-effort and must not block the app.
        }
    }

    function setProgress(id, value, max) {
        const element = document.getElementById(id);
        if (!element) return;
        const safeValue = finiteNumber(value) ?? 0;
        const safeMax = finiteNumber(max) ?? 0;
        const percent = safeMax > 0 ? Math.max(0, Math.min(100, (safeValue / safeMax) * 100)) : 0;
        element.style.width = `${percent}%`;
        element.parentElement?.setAttribute("role", "progressbar");
        element.parentElement?.setAttribute("aria-valuemin", "0");
        element.parentElement?.setAttribute("aria-valuemax", "100");
        element.parentElement?.setAttribute("aria-valuenow", String(Math.round(percent)));
    }

    function setStatusCard(cardId, state) {
        const card = document.getElementById(cardId);
        if (!card) return;
        card.classList.toggle("ready", state === "ready");
        card.classList.toggle("error", state === "error");
    }

    function setProfileBootstrapState(state, message = "") {
        profileBootstrapState = state;
        profileSetupRequired = state === "required" || state === "checking" || state === "error";
        if (!profileBootstrapGate) return;
        profileBootstrapGate.dataset.state = state;
        profileBootstrapGate.hidden = state !== "checking" && state !== "error";
        if (profileBootstrapHeading) {
            profileBootstrapHeading.textContent = state === "error"
                ? "Nie udało się sprawdzić profilu"
                : "Sprawdzamy profil startowy";
        }
        if (profileBootstrapMessage && message) profileBootstrapMessage.textContent = message;
        if (profileBootstrapRetry) profileBootstrapRetry.hidden = state !== "error";
    }

    function resetAccountViews() {
        clientPortalLoadSequence += 1;
        if (managedPlanSyncTimer !== null) window.clearInterval(managedPlanSyncTimer);
        managedPlanSyncTimer = null;
        managedPlanSyncBusy = false;
        if (managedMondayModal) managedMondayModal.hidden = true;
        document.body.classList.remove("modal-open");
        clientPortalLoading = false;
        clientPortalStatus = null;
        clientPortalNutritionPlanState = null;
        clientPortalAdminNutritionPlanState = null;
        clientPortalMyReports = [];
        clientPortalMembers = [];
        adminAccountUsers = [];
        adminAccountUsersError = null;
        adminAccountUsersLoading = false;
        adminAccountUserFeedback = null;
        adminAccountUserQuery = "";
        adminProBusyUserId = null;
        clientPortalSelectedMember = null;
        clientPortalMemberHistory = [];
        clientPortalTrainingIntake = null;
        clientPortalPin = "";
        clientPortalError = null;
        clientPortalSuccess = null;
        clientPortalSubmitting = false;
        clientPortalActivating = false;
        clientPortalAdminBusy = false;
        clientPortalEditingReportId = null;
        currentMealPlan = null;
        selectedMealPlanDay = 0;
        currentCoachConversationId = null;
        coachHistorySequence += 1;
        coachChatGeneration += 1;
        coachRequestSequence += 1;
        coachBusy = false;
        supportChatLoadSequence += 1;
        if (supportChatRefreshTimer !== null) window.clearInterval(supportChatRefreshTimer);
        supportChatRefreshTimer = null;
        supportChatIsAdmin = false;
        supportChatConversationId = null;
        supportChatSelectedConversation = null;
        supportChatConversationList = [];
        supportChatBusy = false;
        activeCoachSection = "coach";
        healthConsentGranted = false;
        profileReadyForWrites = false;
        setProfileBootstrapState("idle");
        currentMealPreferences = null;
        currentPreferenceCatalog = [];
        currentSafetyProfileComplete = false;
        currentUserIsAdmin = false;
        updateClientPortalEntry();
        renderAdminUserActivitySection();
        clientPortalContent?.replaceChildren();
        const deleteAccountZone = document.getElementById("profile-delete-account-zone");
        if (deleteAccountZone) deleteAccountZone.hidden = true;
        currentPremiumSnapshot = null;
        premiumSnapshotUnavailable = false;
        premiumSnapshotRefreshPromise = null;
        premiumSnapshotRefreshedAt = 0;
        updateFridgeQuota();
        currentNutritionPlan = null;
        mealPlanGenerating = false;
        mealPlanSwappingId = null;
        mealPlanLoggingId = null;
        mealPlanShoppingOpen = false;
        expandedMealPlanIds = new Set();
        lockedMealPlanIds = new Set();
        profileSetupBusy = false;
        currentDashboardSnapshot = null;
        currentWeeklyProgressReport = null;
        currentCoachMemories = [];
        coachMemorySavingId = null;
        weightEntryBusy = false;
        activeMealsView = "plan";
        selectedManualMealType = "breakfast";
        mealDraftItems = [];
        selectedFoodForGrams = null;
        mealDraftBusy = false;
        currentTodayMeals = [];
        if (weightEntryModal) weightEntryModal.hidden = true;
        if (mealGramsModal) mealGramsModal.hidden = true;
        dashboardOverview?.setAttribute("aria-busy", "true");
        profileDataPanel?.setAttribute("aria-busy", "true");
        setText("dashboard-message", "Pobieranie danych…");
        setText("profile-data-message", "Pobieranie własnego profilu…");
        setText("home-profile-status", "Ładowanie…");
        setText("home-profile-detail", "Sprawdzanie własnego rekordu");
        setText("home-data-status", "Ładowanie…");
        setText("home-data-detail", "Bez danych przykładowych.");
        setStatusCard("profile-status-card", "loading");
        setStatusCard("dashboard-status-card", "loading");
        [
            "home-calories-remaining", "home-calories-detail", "home-current-weight", "home-goal-weight",
            "home-water", "home-steps", "home-protein", "home-fat", "home-carbs",
            "home-calories-target", "home-calories-consumed", "home-calories-total",
            "home-protein-percent", "home-fat-percent", "home-carbs-percent",
            "meals-today-consumed", "meals-today-target", "meals-today-protein", "meals-today-fat", "meals-today-carbs",
            "home-weight-progress", "home-weight-detail", "home-next-milestone",
            "home-start-weight", "home-average-weight", "home-weight-change", "profile-onboarding", "profile-diet",
            "profile-goal", "profile-meals", "profile-start-weight", "profile-current-weight",
            "profile-goal-weight", "profile-activity", "profile-strength", "profile-average-steps",
            "profile-timezone", "profile-plan-status", "progress-data-days", "progress-meals",
            "progress-calories", "progress-steps", "progress-water", "progress-weight-change",
            "weight-history-count", "steps-history-count", "measurement-history-count",
            "progress-hub-weight", "progress-hub-water", "progress-hub-steps", "progress-hub-body",
            "progress-hub-macros", "progress-hub-report", "progress-hub-event",
            "progress-macro-calories", "progress-macro-protein", "progress-macro-fat", "progress-macro-carbs",
            "profile-plan-calories", "profile-plan-protein", "profile-plan-fat", "profile-plan-carbs",
            "profile-plan-tdee", "profile-plan-rmr", "profile-today-steps",
            "progress-report-weight", "progress-report-weight-meta", "progress-report-meals",
            "progress-report-meals-meta", "progress-report-hydration", "progress-report-hydration-meta",
            "progress-report-steps", "progress-report-steps-meta", "progress-report-wellbeing",
            "progress-report-wellbeing-meta", "progress-report-calories-adherence",
            "progress-report-protein-adherence", "progress-report-fat-adherence", "progress-report-carbs-adherence"
        ].forEach((id) => setText(id, "—"));
        document.getElementById("progress-weekly-update")?.setAttribute("hidden", "");
        document.getElementById("profile-admin-badge")?.setAttribute("hidden", "");
        document.getElementById("profile-access-link")?.removeAttribute("hidden");
        setText("profile-access-heading", "Project Weight Drop FREE");
        setText("profile-access-detail", "Sprawdzanie pakietu…");
        setText("profile-memory-status", "Sprawdzanie dostępu…");
        document.getElementById("profile-memory-list")?.replaceChildren();
        const progressNotice = document.getElementById("progress-action-notice");
        if (progressNotice) { progressNotice.hidden = true; progressNotice.textContent = ""; }
        [
            "home-calories-bar", "home-protein-bar", "home-fat-bar", "home-carbs-bar",
            "meals-today-calorie-bar", "meals-today-protein-bar", "meals-today-fat-bar", "meals-today-carbs-bar",
            "home-weight-progress-bar", "fridge-target-bar"
        ].forEach((id) => setProgress(id, 0, 100));
        document.getElementById("progress-summary")?.setAttribute("aria-busy", "true");
        setText("progress-message", "Pobieranie raportu…");
        const weightHistory = document.getElementById("weight-history-list");
        const stepsHistory = document.getElementById("steps-history-list");
        const todayMeals = document.getElementById("today-meals-list");
        const mealPlanList = document.getElementById("meal-plan-list");
        if (weightHistory) weightHistory.innerHTML = '<p class="empty-history">Pobieranie…</p>';
        if (stepsHistory) stepsHistory.innerHTML = '<p class="empty-history">Pobieranie…</p>';
        if (todayMeals) todayMeals.innerHTML = '<p class="empty-history">Pobieranie…</p>';
        if (mealPlanList) mealPlanList.innerHTML = '<p class="empty-history">Pobieranie…</p>';
        document.getElementById("meal-day-tabs")?.replaceChildren();
        document.getElementById("food-search-results")?.replaceChildren();
        if (foodSearchInput) foodSearchInput.value = "";
        setText("meals-message", "Pobieranie dziennika…");
        setText("today-meals-count", "—");
        setText("meal-plan-generated-count", "0 z 7");
        setText("meal-plan-message", "Pobieranie aktywnego planu…");
        setText("meal-plan-access-title", "Sprawdzanie dostępu…");
        setText("meal-plan-access-copy", "Plan korzysta z aktywnej diety, kalorii, makro i zabezpieczeń konta.");
        setText("meal-plan-quota", "—");
        setToolStatus("meal-plan-action-status", "");
        setText("food-search-status", mealBrowserText("foodSearchIdle"));
        setMealsView("plan");
        renderMealDraft();
        if (fridgeProducts) fridgeProducts.value = "";
        if (fridgeCustomCalories) fridgeCustomCalories.value = "";
        currentFridgeProposal = null;
        currentFridgeProducts = "";
        setFridgeMode("remaining", { focus: false });
        document.getElementById("fridge-result")?.setAttribute("hidden", "");
        setText("fridge-target-remaining", "—");
        setText("fridge-target-total", "—");
        setText("fridge-target-label", "Pozostało dziś");
        setText("fridge-assistant-copy", "Napisz, jakie produkty masz pod ręką. Dobiorę z nich najbliższy posiłek do Twojego dzisiejszego celu.");
        if (fridgeEmptyState) fridgeEmptyState.hidden = false;
        setFridgeStatus("Gotowe do wygenerowania.");
        updateFridgeQuota();
        if (coachInput) coachInput.value = "";
        const coachMessages = document.getElementById("coach-messages");
        if (coachMessages) coachMessages.innerHTML = '<p class="empty-history">Pobieranie…</p>';
        if (coachInput) coachInput.disabled = false;
        if (coachSendButton) coachSendButton.disabled = false;
        if (coachHistoryButton) coachHistoryButton.disabled = false;
        if (coachResetButton) coachResetButton.disabled = false;
        setText("coach-status", "Nowy czat. Historia rozmów pozostaje zapisana.");
        if (supportChatInput) supportChatInput.value = "";
        if (supportChatInput) supportChatInput.disabled = false;
        if (supportChatSendButton) supportChatSendButton.disabled = false;
        if (supportChatRefreshButton) supportChatRefreshButton.disabled = false;
        if (supportChatMessages) supportChatMessages.innerHTML = '<p class="empty-history">Otwórz czat, aby pobrać historię.</p>';
        if (supportChatConversations) supportChatConversations.innerHTML = '<p class="empty-history">Pobieranie rozmów…</p>';
        if (supportChatPanel) supportChatPanel.hidden = true;
        if (coachAiPanel) coachAiPanel.hidden = false;
        if (supportChatInbox) supportChatInbox.hidden = true;
        if (supportChatForm) supportChatForm.hidden = true;
        document.querySelectorAll("[data-coach-section]").forEach((item) => {
            const selected = item.dataset.coachSection === "coach";
            item.classList.toggle("active", selected);
            item.setAttribute("aria-selected", String(selected));
        });
        if (coachHeading) coachHeading.textContent = "AI Coach";
        setText("support-chat-title", "Czat z Przemalą");
        setText("support-chat-role", "Kontakt z zespołem");
        setText("support-chat-subtitle", "Wiadomości zapisują się na Twoim koncie.");
        setText("support-chat-status", "Otwórz czat, aby pobrać historię.");
        setText("coach-limit", "Limit sprawdzany przy wysłaniu");
        setText("coach-access-badge", "PRO");
        setText("coach-context-calories", "Pozostało — kcal");
        setText("coach-context-macros", "B — g · T — g · W — g");
        ["community-points", "community-rank", "leaderboard-count", "posts-count", "system-challenge-points", "system-challenge-rank", "przemala-challenge-points", "przemala-challenge-rank"]
            .forEach((id) => setText(id, "—"));
        setText("community-message", "Pobieranie danych…");
        ["system-challenge-list", "system-leaderboard-list", "system-achievements-list", "przemala-challenge-list", "przemala-leaderboard-list", "przemala-achievements-list", "leaderboard-list", "community-posts"]
            .forEach((id) => {
                const list = document.getElementById(id);
                if (list) list.innerHTML = '<p class="empty-history">Pobieranie…</p>';
            });
        waterForm?.reset();
        stepsForm?.reset();
        measurementsForm?.reset();
        eventForm?.reset();
        safetyForm?.reset();
        preferencesForm?.reset();
        profileSetupForm?.reset();
        if (profileSetupForm) delete profileSetupForm.dataset.prefilledFor;
        if (profileSetupPanel) profileSetupPanel.hidden = true;
        setToolStatus("profile-setup-status", "");
        if (eventDeleteButton) eventDeleteButton.hidden = true;
        if (eventProjection) eventProjection.hidden = true;
        if (preferenceFoodList) preferenceFoodList.innerHTML = '<p class="empty-history">Pobieranie katalogu…</p>';
        if (healthConsentCheckbox) healthConsentCheckbox.checked = false;
        if (healthConsentButton) healthConsentButton.disabled = true;
        if (progressHealthConsentCheckbox) progressHealthConsentCheckbox.checked = false;
        if (progressHealthConsentButton) progressHealthConsentButton.disabled = true;
        if (healthConsentPanel) healthConsentPanel.hidden = true;
        setHomeTool(null);
        setText("water-tool-summary", "Dzisiejszy zapis");
        setText("steps-tool-summary", "Dzisiejszy wynik");
        setText("measurements-tool-summary", "Ostatni pomiar");
        setText("event-tool-summary", "Ustaw cel z datą");
        setText("safety-profile-state", "Pobieranie…");
        setText("preferences-state", "Pobieranie…");
        ["health-consent-status", "water-form-status", "steps-form-status", "measurements-form-status", "event-form-status", "safety-form-status", "preferences-form-status"]
            .forEach((id) => setToolStatus(id, ""));
        updateHealthToolsAvailability();
    }

    function friendlyDataError(error) {
        const message = String(error?.message || error?.details || "").toLowerCase();
        if (message.includes("profile_not_found")) return "Najpierw dokończ konfigurację profilu.";
        if (message.includes("authentication_required") || message.includes("jwt")) return "Sesja wygasła. Zaloguj się ponownie.";
        if (message.includes("failed to fetch") || message.includes("network")) return "Nie udało się połączyć z danymi.";
        return "Nie udało się pobrać danych. Spróbuj ponownie później.";
    }

    async function edgeFunctionErrorPayload(error, data) {
        if (data && typeof data === "object") return data;
        const response = error?.context;
        if (response && typeof response.clone === "function") {
            try {
                const payload = await response.clone().json();
                if (payload && typeof payload === "object") return payload;
            } catch {
                // Odpowiedź bez JSON — pokaż bezpieczny komunikat ogólny.
            }
        }
        return null;
    }

    async function edgeFunctionErrorCode(error, data) {
        const payload = await edgeFunctionErrorPayload(error, data);
        return typeof payload?.error === "string" ? payload.error : "unknown_error";
    }

    function setProfileResetStatus(message = "", kind = "error") {
        if (!profileResetStatus) return;
        profileResetStatus.textContent = message;
        profileResetStatus.classList.toggle("success", kind === "success");
    }

    function setProfileResetBusy(busy) {
        profileResetBusy = busy;
        if (profileResetConfirmation) profileResetConfirmation.disabled = busy;
        if (cancelProfileResetButton) cancelProfileResetButton.disabled = busy;
        if (confirmProfileResetButton) {
            confirmProfileResetButton.disabled = busy || profileResetConfirmation?.value !== "RESET";
            confirmProfileResetButton.textContent = busy ? "Resetowanie…" : "Zacznij od nowa";
        }
    }

    function setDeleteAccountStatus(message = "", kind = "error") {
        if (!deleteAccountStatus) return;
        deleteAccountStatus.textContent = message;
        deleteAccountStatus.classList.toggle("success", kind === "success");
    }

    function setDeleteAccountBusy(busy) {
        deleteAccountBusy = busy;
        if (deleteAccountConfirmation) deleteAccountConfirmation.disabled = busy;
        if (deleteAccountUnderstood) deleteAccountUnderstood.disabled = busy;
        if (cancelDeleteAccountButton) cancelDeleteAccountButton.disabled = busy;
        if (confirmDeleteAccountButton) {
            const confirmed = deleteAccountConfirmation?.value === "DELETE" && deleteAccountUnderstood?.checked === true;
            confirmDeleteAccountButton.disabled = busy || !confirmed;
            confirmDeleteAccountButton.textContent = busy ? "Usuwanie…" : "Trwale usuń konto i dane";
        }
    }

    function openDeleteAccount() {
        if (!deleteAccountModal || !activeUserId || currentUserIsAdmin) return;
        deleteAccountPreviousFocus = document.activeElement;
        deleteAccountConfirmation.value = "";
        deleteAccountUnderstood.checked = false;
        setDeleteAccountStatus();
        setDeleteAccountBusy(false);
        deleteAccountModal.hidden = false;
        document.body.classList.add("modal-open");
        window.setTimeout(() => deleteAccountConfirmation?.focus(), 0);
    }

    function closeDeleteAccount() {
        if (!deleteAccountModal || deleteAccountBusy) return;
        deleteAccountModal.hidden = true;
        document.body.classList.remove("modal-open");
        deleteAccountConfirmation.value = "";
        deleteAccountUnderstood.checked = false;
        setDeleteAccountStatus();
        setDeleteAccountBusy(false);
        if (deleteAccountPreviousFocus instanceof HTMLElement) deleteAccountPreviousFocus.focus();
        deleteAccountPreviousFocus = null;
    }

    function deleteAccountErrorMessage(code) {
        const messages = {
            authentication_required: "Sesja wygasła. Zaloguj się ponownie.",
            delete_confirmation_required: "Zaznacz zgodę i wpisz dokładnie DELETE.",
            cannot_delete_admin_account: "Konto administratora nie może zostać usunięte tą opcją.",
            account_status_unavailable: "Nie udało się sprawdzić uprawnień konta. Spróbuj ponownie później.",
            self_account_delete_failed: "Usuwanie nie zostało potwierdzone. Część danych mogła już zostać usunięta; skontaktuj się z pomocą techniczną przed ponowieniem."
        };
        return messages[code] || "Nie udało się trwale usunąć konta. Spróbuj ponownie później.";
    }

    async function deleteOwnAccount() {
        if (!client || !activeUserId) {
            setDeleteAccountStatus("Sesja wygasła. Zaloguj się ponownie.");
            return;
        }
        if (deleteAccountConfirmation?.value !== "DELETE" || deleteAccountUnderstood?.checked !== true) {
            setDeleteAccountStatus("Zaznacz zgodę i wpisz dokładnie DELETE.");
            deleteAccountConfirmation?.focus();
            return;
        }

        setDeleteAccountBusy(true);
        setDeleteAccountStatus("Trwa trwałe usuwanie konta i powiązanych danych…", "success");
        try {
            const { data, error } = await client.functions.invoke("delete-my-account", {
                body: { confirmation: "DELETE", understands_data_loss: true }
            });
            if (error || data?.deleted !== true) {
                const code = await edgeFunctionErrorCode(error, data);
                setDeleteAccountBusy(false);
                setDeleteAccountStatus(deleteAccountErrorMessage(code));
                return;
            }

            setDeleteAccountBusy(false);
            deleteAccountModal.hidden = true;
            document.body.classList.remove("modal-open");
            await client.auth.signOut({ scope: "local" }).catch(() => {});
            showSignedOut("Konto i powiązane dane zostały trwale usunięte.", "success");
        } catch {
            setDeleteAccountBusy(false);
            setDeleteAccountStatus("Nie udało się połączyć z usługą usuwania konta. Spróbuj ponownie później.");
        }
    }

    function openProfileReset() {
        if (!profileResetModal || !activeUserId) return;
        profileResetPreviousFocus = document.activeElement;
        profileResetConfirmation.value = "";
        setProfileResetStatus();
        setProfileResetBusy(false);
        profileResetModal.hidden = false;
        document.body.classList.add("modal-open");
        window.setTimeout(() => profileResetConfirmation?.focus(), 0);
    }

    function closeProfileReset() {
        if (!profileResetModal || profileResetBusy) return;
        profileResetModal.hidden = true;
        document.body.classList.remove("modal-open");
        profileResetConfirmation.value = "";
        setProfileResetStatus();
        if (profileResetPreviousFocus instanceof HTMLElement) profileResetPreviousFocus.focus();
        profileResetPreviousFocus = null;
    }

    function setTrainingDataResetStatus(message = "", kind = "error") {
        if (!trainingDataResetStatus) return;
        trainingDataResetStatus.textContent = message;
        trainingDataResetStatus.classList.toggle("success", kind === "success");
    }

    function setTrainingDataResetBusy(busy) {
        trainingDataResetBusy = busy;
        if (trainingDataResetConfirmation) trainingDataResetConfirmation.disabled = busy;
        if (cancelTrainingDataResetButton) cancelTrainingDataResetButton.disabled = busy;
        if (confirmTrainingDataResetButton) {
            confirmTrainingDataResetButton.disabled = busy || trainingDataResetConfirmation?.value !== "TRENING";
            confirmTrainingDataResetButton.textContent = busy ? "Czyszczenie…" : "Wyczyść treningi";
        }
    }

    function openTrainingDataReset() {
        if (!trainingDataResetModal || !activeUserId) return;
        trainingDataResetPreviousFocus = document.activeElement;
        trainingDataResetConfirmation.value = "";
        setTrainingDataResetStatus();
        setTrainingDataResetBusy(false);
        trainingDataResetModal.hidden = false;
        document.body.classList.add("modal-open");
        window.setTimeout(() => trainingDataResetConfirmation?.focus(), 0);
    }

    function closeTrainingDataReset() {
        if (!trainingDataResetModal || trainingDataResetBusy) return;
        trainingDataResetModal.hidden = true;
        document.body.classList.remove("modal-open");
        trainingDataResetConfirmation.value = "";
        setTrainingDataResetStatus();
        if (trainingDataResetPreviousFocus instanceof HTMLElement) trainingDataResetPreviousFocus.focus();
        trainingDataResetPreviousFocus = null;
    }

    async function clearTrainingData() {
        if (!activeUserId) {
            setTrainingDataResetStatus("Sesja wygasła. Zaloguj się ponownie.");
            return;
        }
        if (trainingDataResetConfirmation?.value !== "TRENING") {
            setTrainingDataResetStatus("Wpisz dokładnie TRENING, aby potwierdzić.");
            trainingDataResetConfirmation?.focus();
            return;
        }
        setTrainingDataResetBusy(true);
        setTrainingDataResetStatus("Czyszczę własne dane treningowe…", "success");
        try {
            const result = await window.PWD_TRAINING_WEB?.clearPrivateTrainingData?.();
            if (!result?.localCleared) throw new Error("Nie udało się wyczyścić danych treningowych w tej przeglądarce.");
            const message = result.cloudCleaned
                ? "Dane treningowe zostały wyczyszczone. Dieta i konto pozostały bez zmian."
                : "Dane treningowe na tym urządzeniu zostały wyczyszczone, ale serwer nie potwierdził synchronizacji. Sprawdź połączenie przed ponownym użyciem dziennika.";
            const kind = result.cloudCleaned ? "success" : "error";
            setTrainingDataResetBusy(false);
            setTrainingDataResetStatus(message, kind);
            document.querySelectorAll("#training-data-reset-result, #profile-training-reset-result").forEach((trainingResetResult) => {
                trainingResetResult.textContent = message;
                trainingResetResult.classList.toggle("error", !result.cloudCleaned);
            });
        } catch (error) {
            setTrainingDataResetBusy(false);
            setTrainingDataResetStatus(error?.message || "Nie udało się wyczyścić danych treningowych.");
        }
    }

    function quotaText(remaining, limit, hasAccess) {
        if (currentUserIsAdmin) return "Bez limitu (ADMIN)";
        if (premiumSnapshotUnavailable || !currentPremiumSnapshot) return "Nie udało się pobrać limitu";
        const numericLimit = finiteNumber(limit);
        const numericRemaining = finiteNumber(remaining);
        if (!hasAccess) return "0 — wymaga aktywnego PRO";
        if (numericLimit === null || numericRemaining === null) return "Nie udało się pobrać limitu";
        if (numericLimit <= 0) return "0 — wymaga aktywnego PRO";
        return `${formatNumber(Math.max(0, numericRemaining))} z ${formatNumber(numericLimit)} dziś`;
    }

    function generationCounterText(remaining, limit, hasAccess) {
        if (currentUserIsAdmin) return "∞";
        if (premiumSnapshotUnavailable || !currentPremiumSnapshot) return "—";
        if (!hasAccess) return "0 / 0";
        const numericLimit = finiteNumber(limit);
        const numericRemaining = finiteNumber(remaining);
        if (numericLimit === null || numericRemaining === null) return "—";
        return `${formatNumber(Math.max(0, numericRemaining))} / ${formatNumber(Math.max(0, numericLimit))}`;
    }

    function renderProfileCompletionOffer() {
        const premium = currentPremiumSnapshot;
        const trialActive = premium?.coach_trial_active === true;
        const paidPro = !currentUserIsAdmin && premium?.is_pro === true && !trialActive;
        const heading = document.getElementById("profile-completion-heading");
        const intro = document.getElementById("profile-completion-copy");
        if (profileCompletionOfferMode === "access") {
            if (heading) heading.textContent = "Dostęp do Project Weight Drop PRO";
            if (intro) intro.textContent = premiumSnapshotUnavailable
                ? "Nie udało się potwierdzić statusu PRO. Odśwież stronę i sprawdź dostęp ponownie przed aktywacją."
                : "Ta część aplikacji wymaga aktywnego dostępu PRO. Możesz sprawdzić dostępne opcje albo wrócić do darmowego panelu.";
        } else {
            if (heading) heading.textContent = "Twój plan jest gotowy";
            if (intro) intro.textContent = "To punkt startowy. Plan będzie później dopasowywany na podstawie zapisanych postępów.";
        }
        const trialHeading = document.getElementById("profile-completion-trial-heading");
        const trialCopy = document.getElementById("profile-completion-trial-copy");

        if (trialHeading) {
            trialHeading.textContent = premiumSnapshotUnavailable
                ? languageText("accessRefreshFailedHeading")
                : trialActive || currentUserIsAdmin
                    ? languageText("trialActiveHeading")
                    : languageText("trialInactiveHeading");
        }
        if (trialCopy) {
            trialCopy.textContent = premiumSnapshotUnavailable
                ? languageText("accessRefreshFailedCopy")
                : trialActive
                    ? languageText("trialActiveCopy")
                    : currentUserIsAdmin
                        ? languageText("trialAdminCopy")
                        : languageText("trialExpiredCopy");
        }

        const plan = currentNutritionPlan;
        setText("profile-completion-calories", plan ? formatNumber(plan.calories_target) : "—");
        setText("profile-completion-protein", plan ? `${formatNumber(plan.protein_g)} g` : "—");
        setText("profile-completion-fat", plan ? `${formatNumber(plan.fat_g)} g` : "—");
        setText("profile-completion-carbs", plan ? `${formatNumber(plan.carbs_g)} g` : "—");
        setText("profile-completion-diet", plan ? formatDiet(plan.diet_type) : "—");

        setText("profile-completion-generation-days", generationCounterText(
            premium?.meal_day_regeneration_remaining,
            premium?.meal_day_regeneration_limit,
            premium?.is_pro === true
        ));
        setText("profile-completion-generation-swaps", generationCounterText(
            premium?.meal_swap_remaining,
            premium?.meal_swap_limit,
            premium?.is_pro === true
        ));
        const generationNote = currentUserIsAdmin
            ? "Konto ADMIN — bez limitu."
            : premiumSnapshotUnavailable || !premium
                ? "Nie udało się pobrać aktualnych limitów. Spróbuj odświeżyć stronę."
                : premium.is_pro !== true
                    ? "Wersja FREE: generowanie i zmiany planu wymagają aktywnego PRO lub trwającego testu."
                    : "Pozostałe zmiany dnia i zamiany posiłków w aktywnym PRO — limit odnawia się codziennie.";
        setText("profile-completion-generation-note", generationNote);

        if (premiumSnapshotUnavailable || !premium) {
            ["profile-completion-day-quota", "profile-completion-swap-quota", "profile-completion-coach-quota", "profile-completion-fridge-quota"]
                .forEach((id) => setText(id, "Nie udało się pobrać limitu"));
        } else {
            setText("profile-completion-day-quota", quotaText(
                premium.meal_day_regeneration_remaining,
                premium.meal_day_regeneration_limit,
                premium.is_pro === true
            ));
            setText("profile-completion-swap-quota", quotaText(
                premium.meal_swap_remaining,
                premium.meal_swap_limit,
                premium.is_pro === true
            ));
            setText("profile-completion-coach-quota", quotaText(
                premium.coach_remaining,
                premium.coach_limit,
                premium.is_pro === true
            ));
            setText("profile-completion-fridge-quota", quotaText(
                premium.fridge_generation_remaining,
                premium.fridge_generation_limit,
                premium.is_pro === true
            ));
        }

        const offer = document.getElementById("profile-pro-offer");
        if (offer) offer.hidden = paidPro || (profileCompletionOfferMode === "access" && premiumSnapshotUnavailable);
    }

    function openProfileCompletionOffer(mode = "plan") {
        if (!profileCompletionModal || !activeUserId) return;
        profileCompletionOfferMode = mode === "access" ? "access" : "plan";
        profileCompletionPreviousFocus = document.activeElement;
        renderProfileCompletionOffer();
        profileCompletionModal.hidden = false;
        document.body.classList.add("modal-open");
        window.setTimeout(() => profileCompletionCloseButton?.focus(), 0);
    }

    function closeProfileCompletionOffer() {
        if (!profileCompletionModal) return;
        profileCompletionModal.hidden = true;
        document.body.classList.remove("modal-open");
        if (profileCompletionPreviousFocus instanceof HTMLElement && !profileCompletionPreviousFocus.closest("[hidden]")) {
            profileCompletionPreviousFocus.focus();
        }
        profileCompletionPreviousFocus = null;
    }

    function setWeightEntryBusy(busy) {
        weightEntryBusy = busy;
        if (weightEntryValue) weightEntryValue.disabled = busy;
        if (cancelWeightEntryButton) cancelWeightEntryButton.disabled = busy;
        if (saveWeightEntryButton) {
            saveWeightEntryButton.disabled = busy;
            saveWeightEntryButton.textContent = busy ? "Zapisywanie…" : "Zapisz";
        }
    }

    function openWeightEntry({ pushHistory = true } = {}) {
        if (!weightEntryModal || !weightEntryModal.hidden) return;
        weightEntryPreviousFocus = document.activeElement;
        const currentWeight = finiteNumber(currentDashboardSnapshot?.current_weight_kg);
        if (weightEntryValue) weightEntryValue.value = currentWeight === null ? "" : String(currentWeight);
        setToolStatus("weight-entry-status", "");
        setWeightEntryBusy(false);
        weightEntryModal.hidden = false;
        document.body.classList.add("modal-open");
        if (pushHistory) {
            weightEntryHistoryEntry = true;
            window.history.pushState({ ...(window.history.state || {}), pwdOverlay: "weight-entry" }, "", window.location.href);
        } else {
            weightEntryHistoryEntry = window.history.state?.pwdOverlay === "weight-entry";
        }
        window.setTimeout(() => {
            weightEntryValue?.focus();
            weightEntryValue?.select();
        }, 0);
    }

    function closeWeightEntry({ clearHistory = true } = {}) {
        if (!weightEntryModal || weightEntryBusy) return;
        const hadHistoryEntry = weightEntryHistoryEntry;
        weightEntryHistoryEntry = false;
        weightEntryModal.hidden = true;
        document.body.classList.remove("modal-open");
        setToolStatus("weight-entry-status", "");
        if (weightEntryPreviousFocus instanceof HTMLElement) weightEntryPreviousFocus.focus();
        weightEntryPreviousFocus = null;
        if (clearHistory && hadHistoryEntry && window.history.state?.pwdOverlay === "weight-entry") window.history.back();
    }

    async function saveWeightEntry() {
        if (!requireHealthWrite("weight-entry-status")) return;
        const value = decimalInputValue(weightEntryValue);
        if (value === null || value < 35 || value > 350) {
            setToolStatus("weight-entry-status", "Wpisz wagę od 35 do 350 kg.", "error");
            weightEntryValue?.focus();
            return;
        }

        setWeightEntryBusy(true);
        setToolStatus("weight-entry-status", "Zapisywanie w aplikacji…");
        const { error } = await client.rpc("log_weight", {
            p_weight_kg: value,
            p_measured_at: new Date().toISOString()
        });
        if (error) {
            setWeightEntryBusy(false);
            setToolStatus("weight-entry-status", healthWriteError(error, "Nie udało się zapisać wagi w aplikacji."), "error");
            return;
        }

        setWeightEntryBusy(false);
        closeWeightEntry();
        const { data, error: userError } = await client.auth.getUser();
        if (!userError && data.user) await loadAccountData(data.user);
    }

    function profileResetErrorMessage(code) {
        const messages = {
            authentication_required: "Sesja wygasła. Zaloguj się ponownie.",
            reset_confirmation_required: "Wpisz dokładnie RESET, aby potwierdzić.",
            self_profile_reset_failed: "Nie udało się zresetować danych. Spróbuj ponownie później."
        };
        return messages[code] || "Nie udało się zresetować danych. Spróbuj ponownie.";
    }

    async function resetOwnProfile() {
        if (!client || !activeUserId) {
            setProfileResetStatus("Sesja wygasła. Zaloguj się ponownie.");
            return;
        }
        if (profileResetConfirmation?.value !== "RESET") {
            setProfileResetStatus("Wpisz dokładnie RESET, aby potwierdzić.");
            profileResetConfirmation?.focus();
            return;
        }

        setProfileResetBusy(true);
        setProfileResetStatus("Trwa bezpieczne resetowanie danych…", "success");
        const { data, error } = await client.functions.invoke("reset-my-profile", {
            body: { confirmation: "RESET", understands_data_loss: true }
        });

        if (error || data?.reset !== true) {
            const code = await edgeFunctionErrorCode(error, data);
            setProfileResetBusy(false);
            setProfileResetStatus(profileResetErrorMessage(code));
            return;
        }

        setProfileResetBusy(false);
        closeProfileReset();
        if (profileResetResult) {
            profileResetResult.classList.remove("error");
            profileResetResult.textContent = "Profil i postępy zostały zresetowane. Formularz konfiguracji startowej jest gotowy w Profilu.";
        }
        const { data: userData, error: userError } = await client.auth.getUser();
        if (!userError && userData.user) {
            activeUserId = null;
            showSignedIn(userData.user);
            navigateTo("profile");
        }
    }

    function featureErrorMessage(code, feature) {
        const normalizedCode = String(code || "unknown_error").toLowerCase();
        const messages = {
            authentication_required: "Sesja wygasła. Zaloguj się ponownie.",
            invalid_fridge_products: "Podaj produkty i ilości (od 3 do 2000 znaków).",
            invalid_fridge_target: "Cel posiłku ma nieprawidłowe wartości.",
            fridge_daily_target_complete: "Dzisiejszy cel został już zrealizowany.",
            fridge_premium_required: "Ta funkcja Lodówki wymaga aktywnego dostępu PRO.",
            pro_required: "Ta funkcja wymaga aktywnego dostępu PRO.",
            daily_quota_exhausted: "Dzisiejszy limit generowania został wykorzystany.",
            pro_fridge_daily_limit_reached: "Dzisiejszy limit generowania posiłków z Lodówki został wykorzystany.",
            pro_meal_photo_analysis_daily_limit_reached: "Dzisiejszy limit analiz zdjęć posiłków został wykorzystany.",
            fridge_service_unavailable: "Lodówka jest chwilowo niedostępna.",
            generation_quota_unavailable: "Nie udało się sprawdzić limitu generowania.",
            coach_daily_quota_exhausted: "Dzisiejszy limit AI Coacha został wykorzystany.",
            coach_free_quota_exhausted: "Wykorzystano dostępny limit AI Coacha.",
            coach_pro_required: "AI Coach wymaga aktywnego dostępu PRO.",
            premium_state_unavailable: "Nie udało się sprawdzić dostępu PRO.",
            coach_context_unavailable: "Dane potrzebne Coachowi są chwilowo niedostępne.",
            coach_meal_context_unavailable: "Dziennik posiłków jest chwilowo niedostępny dla Coacha.",
            ai_service_error: "Usługa AI nie odpowiedziała poprawnie. Spróbuj ponownie.",
            invalid_message: "Wiadomość jest pusta albo zbyt długa.",
            premium_required: "Generowanie planu posiłków wymaga aktywnego dostępu PRO.",
            meal_preferences_required: "Najpierw zapisz alergie i preferencje na Home — również wtedy, gdy nie masz alergii.",
            meal_preferences_unavailable: "Nie udało się pobrać alergii i preferencji.",
            profile_not_found: "Najpierw dokończ profil Project Weight Drop.",
            active_plan_not_found: "Brak aktywnego planu kalorii i makro. Najpierw dokończ konfigurację planu.",
            meal_plan_unavailable: "Nie udało się pobrać aktualnego planu posiłków.",
            invalid_day_index: "Wybrano nieprawidłowy dzień planu.",
            keto_target_not_validated: "Cel KETO wymaga ponownej walidacji w aplikacji.",
            low_carb_target_not_validated: "Cel LOW CARB wymaga ponownej walidacji w aplikacji.",
            balanced_target_not_validated: "Cel BALANCE wymaga ponownej walidacji w aplikacji.",
            meal_day_regeneration_quota_exhausted: "Dzisiejszy limit ponownego generowania dni został wykorzystany.",
            pro_day_regeneration_daily_limit_reached: "Dzisiejszy limit ponownego generowania dni został wykorzystany.",
            meal_swap_quota_exhausted: "Dzisiejszy limit zamian posiłków został wykorzystany.",
            pro_meal_swap_daily_limit_reached: "Dzisiejszy limit zamian posiłków został wykorzystany.",
            trial_meal_swap_limit_reached: "Dzisiejszy limit zamian posiłków został wykorzystany.",
            invalid_meal_id: "Nie udało się rozpoznać wybranego posiłku.",
            meal_not_found: "Wybrany posiłek nie należy już do aktywnego planu.",
            meal_plan_not_found: "Nie znaleziono aktywnego planu posiłków.",
            meal_plan_day_unavailable: "Nie udało się pobrać wybranego dnia planu.",
            meal_items_unavailable: "Nie udało się pobrać składników wybranego posiłku.",
            meal_swap_target_unavailable: "Nie udało się bezpiecznie dopasować zamiany do celu dnia.",
            meal_swap_unavailable: "Nie udało się przygotować poprawnej zamiany. Spróbuj ponownie.",
            meal_swap_store_failed: "Nowy posiłek nie został zapisany. Spróbuj ponownie.",
            meal_plan_readback_failed: "Zmiana została wysłana, ale nie udało się odświeżyć planu.",
            no_valid_day: "Generator nie przygotował poprawnego dnia. Spróbuj ponownie.",
            build_failed: "Generator nie zbudował poprawnego dnia. Spróbuj ponownie.",
            day_validation_failed: "Wygenerowany dzień nie przeszedł kontroli kalorii, makro lub składników. Spróbuj ponownie.",
            keto_day_validation_failed: "Wygenerowany dzień KETO nie przeszedł kontroli kalorii, makro lub składników. Spróbuj ponownie.",
            food_store_failed: "Nie udało się zapisać produktów wygenerowanego dnia.",
            day_store_failed: "Nie udało się zapisać wygenerowanego dnia.",
            meal_planner_not_configured: "Generator planów jest chwilowo niedostępny."
        };
        return messages[normalizedCode] || `Nie udało się uruchomić funkcji ${feature} w aplikacji.`;
    }

    function setToolStatus(id, message, kind = "neutral") {
        const element = document.getElementById(id);
        if (!element) return;
        element.textContent = message;
        element.classList.toggle("success", kind === "success");
        element.classList.toggle("error", kind === "error");
    }

    function renderHomeDate() {
        const target = document.getElementById("home-today-date");
        if (!target) return;
        target.dateTime = localToday();
        target.textContent = new Intl.DateTimeFormat(currentLocale(), {
            weekday: "short", day: "numeric", month: "short"
        }).format(new Date()).replace(/\.$/, "");
    }

    function setHomeTool(tool) {
        const selectedTool = String(tool || "");
        document.querySelectorAll("[data-home-tool]").forEach((button) => {
            const selected = button.dataset.homeTool === selectedTool;
            button.setAttribute("aria-selected", String(selected));
            button.tabIndex = 0;
        });
        document.querySelectorAll("[data-home-tool-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.homeToolPanel !== selectedTool;
        });
    }

    function openHomeTool(tool) {
        const normalized = String(tool || "");
        const button = document.querySelector(`[data-home-tool="${normalized}"]`);
        if (!button) return;
        const alreadySelected = button.getAttribute("aria-selected") === "true";
        setHomeTool(alreadySelected ? null : normalized);
        if (!alreadySelected) {
            document.getElementById(`home-${normalized}-panel`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }

    function healthForms() {
        return [waterForm, stepsForm, measurementsForm, eventForm, safetyForm, preferencesForm].filter(Boolean);
    }

    function updateHealthToolsAvailability() {
        const available = healthConsentGranted && profileReadyForWrites;
        healthToolsContent?.classList.toggle("is-disabled", !available);
        document.querySelector(".safety-grid")?.classList.toggle("is-disabled", !available);
        healthForms().forEach((form) => {
            const busy = form.dataset.busy === "true";
            form.querySelectorAll("input, select, button").forEach((control) => {
                control.disabled = !available || busy;
            });
        });
    }

    function setToolFormBusy(form, busy) {
        if (!form) return;
        form.dataset.busy = String(busy);
        updateHealthToolsAvailability();
    }

    function requireHealthWrite(statusId) {
        if (!client || !activeUserId) {
            setToolStatus(statusId, "Sesja wygasła. Zaloguj się ponownie.", "error");
            return false;
        }
        if (!healthConsentGranted) {
            setToolStatus(statusId, "Najpierw zapisz zgodę na przetwarzanie danych zdrowotnych.", "error");
            if (statusId.startsWith("progress-")) {
                if (progressHealthConsentPanel) progressHealthConsentPanel.hidden = false;
                progressHealthConsentPanel?.scrollIntoView({ behavior: "smooth", block: "center" });
            } else {
                healthConsentPanel?.scrollIntoView({ behavior: "smooth", block: "center" });
            }
            return false;
        }
        if (!profileReadyForWrites) {
            setToolStatus(statusId, "Najpierw dokończ konfigurację profilu i planu w zakładce Profil.", "error");
            return false;
        }
        return true;
    }

    function healthWriteError(error, fallback) {
        const message = String(error?.message || error?.details || error?.hint || "").toLowerCase();
        if (message.includes("authentication_required") || message.includes("jwt")) return "Sesja wygasła. Zaloguj się ponownie.";
        if (message.includes("profile_not_found")) return "Najpierw dokończ profil w aplikacji Android.";
        if (message.includes("checkin_not_due")) return "Aktualizacja tygodnia nie jest jeszcze dostępna. Odśwież dane i sprawdź termin.";
        if (message.includes("weekly_recalibration_pro_required")) return "Cotygodniowa aktualizacja wymaga aktywnego PRO.";
        if (message.includes("health_data_consent_required")) return "Najpierw zapisz zgodę na przetwarzanie danych zdrowotnych.";
        if (message.includes("invalid_app_version")) return "Wersja aplikacji jest nieprawidłowa. Odśwież stronę i spróbuj ponownie.";
        if (message.includes("invalid_water_amount")) return "Wpisz od 50 do 2000 ml.";
        if (message.includes("invalid_steps")) return "Wpisz liczbę kroków od 0 do 200 000.";
        if (message.includes("body_measurement_required")) return "Wpisz przynajmniej jeden obwód.";
        if (message.includes("invalid_body_measurement")) return "Każdy obwód musi mieścić się w zakresie 10–300 cm.";
        if (message.includes("invalid_event_name")) return "Nazwa wydarzenia musi mieć od 1 do 80 znaków.";
        if (message.includes("event_date_in_past")) return "Data wydarzenia nie może być wcześniejsza niż dzisiaj.";
        if (message.includes("invalid_allergen_key") || message.includes("invalid_food_preference")) return "Jedna z wybranych preferencji jest nieprawidłowa.";
        if (message.includes("invalid_max_cook_minutes")) return "Wybierz prawidłowy czas przygotowania.";
        if (message.includes("health_data_consent")) return "Najpierw zapisz zgodę na przetwarzanie danych zdrowotnych.";
        if (message.includes("invalid_community_display_name")) return "Pseudonim musi mieć od 2 do 30 znaków i nie może zawierać nowych linii.";
        if (message.includes("community_rules_version_required")) return "Zasady Społeczności uległy zmianie. Odśwież stronę i zaakceptuj aktualną wersję.";
        if (message.includes("community_rules_required")) return "Najpierw zaakceptuj zasady i ustaw pseudonim w zakładce Społeczność.";
        if (message.includes("profile_required")) return "Najpierw dokończ profil i konfigurację startową.";
        if (message.includes("failed to fetch") || message.includes("network")) return "Brak połączenia z bazą.";
        return fallback;
    }

    function localToday() {
        const now = new Date();
        return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    }

    function localDateOffset(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    }

    function userLocalToday() {
        const timezone = currentProgressData?.profile?.timezone;
        if (!timezone) return localToday();
        try {
            const parts = new Intl.DateTimeFormat("en-CA", {
                timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit"
            }).formatToParts(new Date());
            const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
            return `${values.year}-${values.month}-${values.day}`;
        } catch {
            return localToday();
        }
    }

    function shiftIsoDate(isoDate, days) {
        const date = new Date(`${isoDate}T00:00:00Z`);
        date.setUTCDate(date.getUTCDate() + days);
        return date.toISOString().slice(0, 10);
    }

    function mondayOfIsoDate(isoDate) {
        const date = new Date(`${isoDate}T00:00:00Z`);
        const day = (date.getUTCDay() + 6) % 7;
        date.setUTCDate(date.getUTCDate() - day);
        return date.toISOString().slice(0, 10);
    }

    function formatIsoDate(isoDate, options = { day: "numeric", month: "short" }) {
        const date = new Date(`${isoDate}T12:00:00Z`);
        return new Intl.DateTimeFormat(currentLocale(), { ...options, timeZone: "UTC" }).format(date);
    }

    function decimalInputValue(input) {
        const raw = input?.value.trim().replace(",", ".") || "";
        if (!raw) return null;
        const value = Number(raw);
        return Number.isFinite(value) ? value : null;
    }

    function eventProjectionResult(eventDate, currentWeightKg, goalWeightKg) {
        const eventTime = Date.parse(`${eventDate}T00:00:00Z`);
        const todayTime = Date.parse(`${localToday()}T00:00:00Z`);
        const days = Math.round((eventTime - todayTime) / 86400000);
        if (!Number.isFinite(currentWeightKg) || !Number.isFinite(goalWeightKg) ||
            !Number.isInteger(days) || days <= 0 || currentWeightKg < 30 || currentWeightKg > 350 ||
            goalWeightKg < 30 || goalWeightKg > 350 || currentWeightKg <= goalWeightKg) return null;
        const weeks = days / 7;
        const targetLossKg = currentWeightKg - goalWeightKg;
        const minimumLossKg = Math.min(targetLossKg, weeks * 0.5);
        const maximumLossKg = Math.min(targetLossKg, weeks * 1);
        return {
            days,
            minimumLossKg,
            maximumLossKg,
            requiredWeeklyLossKg: targetLossKg / weeks,
            targetLossKg,
            minimumEstimatedWeightKg: currentWeightKg - maximumLossKg,
            maximumEstimatedWeightKg: currentWeightKg - minimumLossKg
        };
    }

    function renderEventProjection() {
        if (!eventProjection) return null;
        const date = document.getElementById("event-date")?.value || "";
        const projection = eventProjectionResult(
            date,
            decimalInputValue(eventCurrentWeightInput),
            decimalInputValue(eventGoalWeightInput)
        );
        eventProjection.hidden = !projection;
        if (!projection) return null;
        const oneDecimal = (value) => value.toLocaleString(currentLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        setText("event-days", String(projection.days));
        setText("event-loss-range", `${oneDecimal(projection.minimumLossKg)}–${oneDecimal(projection.maximumLossKg)} kg`);
        setText("event-weight-range", `${oneDecimal(projection.minimumEstimatedWeightKg)}–${oneDecimal(projection.maximumEstimatedWeightKg)} kg`);
        setText("event-target-loss", `${oneDecimal(projection.targetLossKg)} kg`);
        setText("event-required-pace", `${projection.requiredWeeklyLossKg.toLocaleString(currentLocale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg/tydzień`);
        const warning = document.getElementById("event-pace-warning");
        if (warning) warning.hidden = projection.requiredWeeklyLossKg <= 1;
        return projection;
    }

    function renderHealthConsent(consent, error = null) {
        healthConsentGranted = Boolean(consent?.explicit_health_data_consent);
        if (healthConsentPanel) healthConsentPanel.hidden = healthConsentGranted;
        if (progressHealthConsentPanel) progressHealthConsentPanel.hidden = healthConsentGranted;
        if (progressHealthConsentCheckbox) progressHealthConsentCheckbox.checked = false;
        if (progressHealthConsentButton) progressHealthConsentButton.disabled = true;
        if (profileSetupConsent) {
            profileSetupConsent.checked = healthConsentGranted || profileSetupConsent.checked;
            profileSetupConsent.disabled = healthConsentGranted || profileSetupBusy;
        }
        if (error) {
            setToolStatus("health-consent-status", "Nie udało się sprawdzić zgody. Odśwież stronę.", "error");
        } else {
            setToolStatus("health-consent-status", "");
        }
        updateHealthToolsAvailability();
    }

    function renderBodyMeasurement(entry, error = null) {
        if (error) {
            setText("measurements-tool-summary", "Odczyt niedostępny");
            return;
        }
        const fields = [
            ["measurement-waist", entry?.waist_cm], ["measurement-hips", entry?.hips_cm],
            ["measurement-chest", entry?.chest_cm], ["measurement-arm", entry?.arm_cm],
            ["measurement-thigh", entry?.thigh_cm]
        ];
        fields.forEach(([id, value]) => {
            const input = document.getElementById(id);
            if (input) input.value = finiteNumber(value) === null ? "" : String(value);
        });
        const values = fields.filter(([, value]) => finiteNumber(value) !== null).length;
        setText("measurements-tool-summary", entry
            ? `${entry.measurement_date || "Ostatni pomiar"} · ${values} ${values === 1 ? "wartość" : "wartości"}`
            : "Brak zapisanych obwodów");
    }

    function renderEventGoal(goal, profile, error = null) {
        const name = document.getElementById("event-name");
        const date = document.getElementById("event-date");
        if (date) date.min = localDateOffset(1);
        if (error) {
            setText("event-tool-summary", "Odczyt niedostępny");
            if (eventProjection) eventProjection.hidden = true;
            return;
        }
        if (name) name.value = goal?.event_name || "";
        if (date) date.value = goal?.event_date || "";
        if (eventCurrentWeightInput) eventCurrentWeightInput.value = finiteNumber(profile?.current_weight_kg) === null ? "" : String(profile.current_weight_kg);
        if (eventGoalWeightInput) eventGoalWeightInput.value = finiteNumber(profile?.goal_weight_kg) === null ? "" : String(profile.goal_weight_kg);
        if (eventDeleteButton) eventDeleteButton.hidden = !goal;
        const projection = renderEventProjection();
        setText("event-tool-summary", goal
            ? `${goal.event_name} · ${projection ? `${projection.days} dni` : goal.event_date}`
            : "Ustaw cel z datą");
    }

    function setTriState(id, value) {
        const select = document.getElementById(id);
        if (select) select.value = value === true ? "true" : value === false ? "false" : "unknown";
    }

    function triStateValue(id) {
        const value = document.getElementById(id)?.value;
        return value === "true" ? true : value === "false" ? false : null;
    }

    function setCompletionState(id, complete, error = false) {
        const element = document.getElementById(id);
        if (!element) return;
        element.classList.toggle("complete", Boolean(complete) && !error);
        element.classList.toggle("state-error", Boolean(error));
    }

    function renderSafetyProfile(profile, error = null) {
        if (error) {
            currentSafetyProfileComplete = false;
            setText("safety-profile-state", "Odczyt niedostępny");
            setCompletionState("safety-profile-state", false, true);
            updateMealGenerationAccess();
            return;
        }
        setTriState("safety-pregnant", profile?.pregnant);
        setTriState("safety-breastfeeding", profile?.breastfeeding);
        setTriState("safety-eating-disorder", profile?.eating_disorder_risk);
        setTriState("safety-hypoglycemia", profile?.uses_hypoglycemia_medication);
        setTriState("safety-sglt2", profile?.uses_sglt2_inhibitor);
        const values = [profile?.pregnant, profile?.breastfeeding, profile?.eating_disorder_risk,
            profile?.uses_hypoglycemia_medication, profile?.uses_sglt2_inhibitor];
        const complete = Boolean(profile?.confirmed_at) && values.every((value) => typeof value === "boolean");
        currentSafetyProfileComplete = complete;
        setText("safety-profile-state", complete ? "Uzupełniony" : "Wymaga uzupełnienia");
        setCompletionState("safety-profile-state", complete);
        updateMealGenerationAccess();
    }

    function renderPreferenceFoods(preferences, catalog) {
        if (!preferenceFoodList) return;
        preferenceFoodList.replaceChildren();
        const foods = Array.isArray(catalog) ? catalog : [];
        if (!foods.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = "Katalog produktów jest chwilowo niedostępny.";
            preferenceFoodList.append(empty);
            return;
        }
        const disliked = new Set(Array.isArray(preferences?.disliked_food_ids) ? preferences.disliked_food_ids : []);
        const preferred = new Set(Array.isArray(preferences?.preferred_food_ids) ? preferences.preferred_food_ids : []);
        foods.forEach((food, index) => {
            const row = document.createElement("div");
            row.className = "preference-food-row";
            const title = document.createElement("strong");
            title.textContent = food.name || "Produkt";
            row.append(title);
            const selected = disliked.has(food.id) ? "disliked" : preferred.has(food.id) ? "preferred" : "neutral";
            [["neutral", "Neutralny"], ["disliked", "Nie lubię"], ["preferred", "Lubię"]].forEach(([value, labelText]) => {
                const label = document.createElement("label");
                const input = document.createElement("input");
                input.type = "radio";
                input.name = `food-preference-${index}`;
                input.value = value;
                input.dataset.foodPreference = "";
                input.dataset.foodId = food.id;
                input.checked = selected === value;
                label.append(input, document.createTextNode(labelText));
                row.append(label);
            });
            preferenceFoodList.append(row);
        });
    }

    function renderMealPreferences(preferences, catalog, error = null) {
        currentMealPreferences = preferences || null;
        currentPreferenceCatalog = Array.isArray(catalog) ? catalog : [];
        if (error) {
            setText("preferences-state", "Odczyt niedostępny");
            setCompletionState("preferences-state", false, true);
            renderPreferenceFoods(null, []);
            updateMealGenerationAccess();
            return;
        }
        const allergens = new Set(Array.isArray(preferences?.allergen_keys) ? preferences.allergen_keys : []);
        document.querySelectorAll("[data-allergen]").forEach((input) => {
            input.checked = allergens.has(input.value);
        });
        const cook = document.getElementById("max-cook-minutes");
        if (cook) cook.value = finiteNumber(preferences?.max_cook_minutes) === null ? "" : String(preferences.max_cook_minutes);
        renderPreferenceFoods(preferences, currentPreferenceCatalog);
        setText("preferences-state", preferences?.complete ? "Uzupełnione" : "Wymagają uzupełnienia");
        setCompletionState("preferences-state", Boolean(preferences?.complete));
        updateMealGenerationAccess();
    }

    async function refreshAccountData() {
        if (!client || !activeUserId) return false;
        if (homeRefreshButton) {
            homeRefreshButton.disabled = true;
            homeRefreshButton.classList.add("loading");
        }
        const { data, error } = await client.auth.getUser();
        if (error || !data.user || data.user.id !== activeUserId) {
            if (homeRefreshButton) {
                homeRefreshButton.disabled = false;
                homeRefreshButton.classList.remove("loading");
            }
            return false;
        }
        await loadAccountData(data.user);
        if (homeRefreshButton) {
            homeRefreshButton.disabled = false;
            homeRefreshButton.classList.remove("loading");
        }
        return true;
    }

    async function recordHealthConsent(checkbox = healthConsentCheckbox, button = healthConsentButton, statusId = "health-consent-status") {
        if (!client || !activeUserId || !checkbox?.checked || !button) return;
        button.disabled = true;
        button.textContent = "Zapisywanie…";
        setToolStatus(statusId, "Zapisywanie zgody w aplikacji…");
        const { data, error } = await client.rpc("record_explicit_health_data_consent", {
            p_policy_version: CURRENT_PRIVACY_POLICY_VERSION,
            p_app_version: CONSENT_APP_VERSION,
            p_locale: currentLocale()
        });
        button.textContent = "Zapisz zgodę";
        if (error || data?.recorded !== true) {
            button.disabled = false;
            setToolStatus(statusId, healthWriteError(error, "Nie udało się zapisać zgody."), "error");
            return;
        }
        healthConsentGranted = true;
        if (healthConsentPanel) healthConsentPanel.hidden = true;
        if (progressHealthConsentPanel) progressHealthConsentPanel.hidden = true;
        if (profileSetupConsent) {
            profileSetupConsent.checked = true;
            profileSetupConsent.disabled = true;
        }
        updateHealthToolsAvailability();
        setToolStatus(statusId, "Zgoda została zapisana. Możesz uzupełniać dane.", "success");
        if (statusId === "progress-health-consent-status") {
            setToolStatus("progress-detail-status", "Zgoda zapisana. Możesz teraz zapisać wpis w Postępach.", "success");
        }
    }

    async function saveWater(amount) {
        if (!requireHealthWrite("water-form-status")) return;
        if (!Number.isInteger(amount) || amount < 50 || amount > 2000) {
            setToolStatus("water-form-status", "Wpisz od 50 do 2000 ml.", "error");
            return;
        }
        setToolFormBusy(waterForm, true);
        setToolStatus("water-form-status", "Zapisywanie wody w aplikacji…");
        const { error } = await client.rpc("log_water", { p_amount_ml: amount });
        if (error) {
            setToolFormBusy(waterForm, false);
            setToolStatus("water-form-status", healthWriteError(error, "Nie udało się zapisać wody."), "error");
            return;
        }
        await refreshAccountData();
        setToolFormBusy(waterForm, false);
        if (waterAmountInput) waterAmountInput.value = "";
        setToolStatus("water-form-status", `Dodano ${amount} ml wody.`, "success");
    }

    async function saveSteps(steps) {
        if (!requireHealthWrite("steps-form-status")) return;
        if (!Number.isInteger(steps) || steps < 0 || steps > 200000) {
            setToolStatus("steps-form-status", "Wpisz liczbę kroków od 0 do 200 000.", "error");
            return;
        }
        setToolFormBusy(stepsForm, true);
        setToolStatus("steps-form-status", "Zapisywanie kroków w aplikacji…");
        const { error } = await client.rpc("log_steps", { p_steps: steps });
        if (error) {
            setToolFormBusy(stepsForm, false);
            setToolStatus("steps-form-status", healthWriteError(error, "Nie udało się zapisać kroków."), "error");
            return;
        }
        await refreshAccountData();
        setToolFormBusy(stepsForm, false);
        setToolStatus("steps-form-status", `Zapisano ${numberFormatter.format(steps)} kroków na dzisiaj.`, "success");
    }

    function optionalMeasurement(id) {
        const value = document.getElementById(id)?.value.trim();
        if (!value) return null;
        const parsed = Number(value.replace(",", "."));
        return Number.isFinite(parsed) ? parsed : NaN;
    }

    async function saveMeasurements() {
        if (!requireHealthWrite("measurements-form-status")) return;
        const values = {
            p_waist_cm: optionalMeasurement("measurement-waist"),
            p_hips_cm: optionalMeasurement("measurement-hips"),
            p_chest_cm: optionalMeasurement("measurement-chest"),
            p_arm_cm: optionalMeasurement("measurement-arm"),
            p_thigh_cm: optionalMeasurement("measurement-thigh")
        };
        const entries = Object.values(values).filter((value) => value !== null);
        if (!entries.length) {
            setToolStatus("measurements-form-status", "Wpisz przynajmniej jeden obwód.", "error");
            return;
        }
        if (entries.some((value) => !Number.isFinite(value) || value < 10 || value > 300)) {
            setToolStatus("measurements-form-status", "Każdy obwód musi mieścić się w zakresie 10–300 cm.", "error");
            return;
        }
        setToolFormBusy(measurementsForm, true);
        setToolStatus("measurements-form-status", "Zapisywanie obwodów w aplikacji…");
        const { error } = await client.rpc("save_body_measurements", values);
        if (error) {
            setToolFormBusy(measurementsForm, false);
            setToolStatus("measurements-form-status", healthWriteError(error, "Nie udało się zapisać obwodów."), "error");
            return;
        }
        await refreshAccountData();
        setToolFormBusy(measurementsForm, false);
        setToolStatus("measurements-form-status", "Dzisiejsze obwody zostały zapisane.", "success");
    }

    async function saveEventGoal() {
        if (!requireHealthWrite("event-form-status")) return;
        const name = document.getElementById("event-name")?.value.trim() || "";
        const date = document.getElementById("event-date")?.value || "";
        const currentWeightKg = decimalInputValue(eventCurrentWeightInput);
        const goalWeightKg = decimalInputValue(eventGoalWeightInput);
        if (!name || name.length > 80 || !date) {
            setToolStatus("event-form-status", "Podaj nazwę wydarzenia i prawidłową datę.", "error");
            return;
        }
        if (date <= localToday()) {
            setToolStatus("event-form-status", "Data wydarzenia musi być późniejsza niż dzisiaj.", "error");
            return;
        }
        if (!eventProjectionResult(date, currentWeightKg, goalWeightKg)) {
            setToolStatus("event-form-status", "Podaj aktualną i docelową wagę od 30 do 350 kg. Aktualna waga musi być wyższa od docelowej.", "error");
            return;
        }
        setToolFormBusy(eventForm, true);
        setToolStatus("event-form-status", "Zapisywanie wydarzenia w aplikacji…");
        const { error } = await client.rpc("save_event_goal", { p_event_name: name, p_event_date: date });
        if (error) {
            setToolFormBusy(eventForm, false);
            setToolStatus("event-form-status", healthWriteError(error, "Nie udało się zapisać wydarzenia."), "error");
            return;
        }
        await refreshAccountData();
        if (eventCurrentWeightInput) eventCurrentWeightInput.value = String(currentWeightKg);
        if (eventGoalWeightInput) eventGoalWeightInput.value = String(goalWeightKg);
        renderEventProjection();
        setToolFormBusy(eventForm, false);
        setToolStatus("event-form-status", "Wydarzenie zapisano i obliczono orientacyjny wynik.", "success");
    }

    async function deleteEventGoal() {
        if (!requireHealthWrite("event-form-status")) return;
        setToolFormBusy(eventForm, true);
        setToolStatus("event-form-status", "Usuwanie wydarzenia z aplikacji…");
        const { error } = await client.rpc("delete_event_goal");
        if (error) {
            setToolFormBusy(eventForm, false);
            setToolStatus("event-form-status", healthWriteError(error, "Nie udało się usunąć wydarzenia."), "error");
            return;
        }
        await refreshAccountData();
        setToolFormBusy(eventForm, false);
        setToolStatus("event-form-status", "Wydarzenie zostało usunięte.", "success");
    }

    async function saveSafetyProfile() {
        if (!requireHealthWrite("safety-form-status")) return;
        setToolFormBusy(safetyForm, true);
        setToolStatus("safety-form-status", "Zapisywanie profilu bezpieczeństwa w aplikacji…");
        const { data, error } = await client.rpc("save_safety_profile", {
            p_pregnant: triStateValue("safety-pregnant"),
            p_breastfeeding: triStateValue("safety-breastfeeding"),
            p_eating_disorder_risk: triStateValue("safety-eating-disorder"),
            p_uses_hypoglycemia_medication: triStateValue("safety-hypoglycemia"),
            p_uses_sglt2_inhibitor: triStateValue("safety-sglt2")
        });
        if (error) {
            setToolFormBusy(safetyForm, false);
            setToolStatus("safety-form-status", healthWriteError(error, "Nie udało się zapisać profilu bezpieczeństwa."), "error");
            return;
        }
        await refreshAccountData();
        setToolFormBusy(safetyForm, false);
        setToolStatus("safety-form-status", data?.complete
            ? "Profil bezpieczeństwa został potwierdzony."
            : "Zapisano. Odpowiedź „Nie wiem” pozostawia profil niekompletny.", "success");
    }

    async function saveMealPreferences() {
        if (!requireHealthWrite("preferences-form-status")) return;
        const allergens = [...document.querySelectorAll("[data-allergen]:checked")].map((input) => input.value).sort();
        const selections = [...document.querySelectorAll("[data-food-preference]:checked")];
        const disliked = selections.filter((input) => input.value === "disliked").map((input) => input.dataset.foodId).sort();
        const preferred = selections.filter((input) => input.value === "preferred").map((input) => input.dataset.foodId).sort();
        const cookValue = document.getElementById("max-cook-minutes")?.value || "";
        const maxCook = cookValue ? Number(cookValue) : null;
        setToolFormBusy(preferencesForm, true);
        setToolStatus("preferences-form-status", "Zapisywanie alergii i preferencji w aplikacji…");
        const { data, error } = await client.rpc("save_meal_preferences", {
            p_allergen_keys: allergens,
            p_disliked_food_ids: disliked,
            p_preferred_food_ids: preferred,
            p_max_cook_minutes: maxCook
        });
        if (error) {
            setToolFormBusy(preferencesForm, false);
            setToolStatus("preferences-form-status", healthWriteError(error, "Nie udało się zapisać preferencji."), "error");
            return;
        }
        await refreshAccountData();
        setToolFormBusy(preferencesForm, false);
        setToolStatus("preferences-form-status", data?.archived_conflicting_plan
            ? "Preferencje zapisano. Poprzedni plan został wyłączony, ponieważ zawierał konflikt."
            : "Alergie i preferencje zostały zapisane.", "success");
    }

    function formatDiet(value) {
        const labels = { keto: "KETO", low_carb: "LOW CARB", balanced: "BALANCE", balance_sport: "BALANCE SPORT", balance_sport_pro: "BALANCE SPORT PRO", low_gi: "NISKI IG" };
        return labels[String(value || "").toLowerCase()] || "—";
    }

    function formatGoal(value) {
        const labels = { reduction: "Redukcja", maintenance: "Utrzymanie", gain: "Budowa masy" };
        return labels[String(value || "").toLowerCase()] || "—";
    }

    function formatActivity(value) {
        const labels = {
            sedentary: "Niska", light: "Lekka", moderate: "Umiarkowana",
            active: "Wysoka", very_active: "Bardzo wysoka"
        };
        return labels[String(value || "").toLowerCase()] || String(value || "—");
    }

    function formatMealType(value) {
        const labels = {
            breakfast: "Śniadanie", lunch: "Obiad", dinner: "Kolacja",
            snack: "Przekąska", supper: "Kolacja"
        };
        return labels[String(value || "").toLowerCase()] || "Posiłek";
    }

    function remainingValue(consumed, target) {
        const targetValue = finiteNumber(target);
        const consumedValue = finiteNumber(consumed) ?? 0;
        return targetValue === null ? null : Math.max(0, targetValue - consumedValue);
    }

    function setFridgeStatus(message, error = false) {
        const status = document.getElementById("fridge-status");
        if (!status) return;
        status.textContent = message || "";
        status.classList.toggle("error", error);
        status.hidden = !message || message === "Gotowe do wygenerowania.";
    }

    function updateFridgeQuota() {
        if (!fridgeQuota) return;
        const premium = currentPremiumSnapshot;
        if (premiumSnapshotUnavailable || !premium) {
            fridgeQuota.textContent = "";
            fridgeQuota.hidden = true;
            return;
        }
        if (currentUserIsAdmin) {
            fridgeQuota.textContent = "Lodówka dzisiaj: bez limitu";
            fridgeQuota.hidden = false;
            return;
        }
        const limit = finiteNumber(premium?.fridge_generation_limit);
        if (limit !== null) {
            fridgeQuota.textContent = `Lodówka dzisiaj: ${formatNumber(premium?.fridge_generation_remaining)}/${formatNumber(limit)}`;
            fridgeQuota.hidden = false;
            return;
        }
        fridgeQuota.textContent = "";
        fridgeQuota.hidden = true;
    }

    async function refreshPremiumSnapshot({ force = false } = {}) {
        if (!client || !activeUserId || profileBootstrapState !== "ready") return false;
        const userId = activeUserId;
        if (premiumSnapshotRefreshPromise) {
            const pendingRefresh = premiumSnapshotRefreshPromise;
            const refreshed = await pendingRefresh;
            if (!force || userId !== activeUserId) return refreshed;
            // A quota-consuming request may finish after the pending read started.
            // Forced refreshes need a new server snapshot after that read completes.
            if (premiumSnapshotRefreshPromise === pendingRefresh) premiumSnapshotRefreshPromise = null;
            return refreshPremiumSnapshot({ force: true });
        }
        if (!force && Date.now() - premiumSnapshotRefreshedAt < 15_000) return false;

        const accountSequence = dataLoadSequence;
        const refreshPromise = Promise.resolve().then(async () => {
            const renderAccessState = () => {
                updateFridgeQuota();
                updateMealGenerationAccess();
                updateCoachContextCard();
                renderProfileAccess(currentPremiumSnapshot, currentDashboardSnapshot, currentNutritionPlan);
                if (profileCompletionModal && !profileCompletionModal.hidden) renderProfileCompletionOffer();
                if (!hasFullMealsAccess() && (currentAppRoute === "meals" || currentAppRoute === "fridge")) {
                    returnHomeAfterMealsAccessLoss();
                    openProfileCompletionOffer("access");
                }
            };
            try {
                const { data, error } = await client.rpc("get_premium_snapshot");
                if (userId !== activeUserId || accountSequence !== dataLoadSequence) return false;
                if (error || !data || typeof data !== "object") {
                    premiumSnapshotUnavailable = true;
                    renderAccessState();
                    return false;
                }

                currentPremiumSnapshot = data;
                premiumSnapshotUnavailable = false;
                premiumSnapshotRefreshedAt = Date.now();
                renderAccessState();
                return true;
            } catch {
                if (userId === activeUserId && accountSequence === dataLoadSequence) {
                    premiumSnapshotUnavailable = true;
                    renderAccessState();
                }
                return false;
            } finally {
                if (premiumSnapshotRefreshPromise === refreshPromise) premiumSnapshotRefreshPromise = null;
            }
        });
        premiumSnapshotRefreshPromise = refreshPromise;
        return refreshPromise;
    }

    function setFridgeMode(mode, { focus = true } = {}) {
        activeFridgeMode = mode === "custom" ? "custom" : "remaining";
        document.querySelectorAll("[data-fridge-mode]").forEach((button) => {
            const selected = button.dataset.fridgeMode === activeFridgeMode;
            button.classList.toggle("active", selected);
            button.setAttribute("aria-selected", String(selected));
        });
        if (fridgeCustomPanel) fridgeCustomPanel.hidden = activeFridgeMode !== "custom";
        setText("fridge-target-label", activeFridgeMode === "custom" ? "Własne kcal" : "Pozostało dziś");
        setText("fridge-assistant-copy", activeFridgeMode === "custom"
            ? "Dobiorę posiłek z Twoich produktów pod wskazaną kaloryczność."
            : "Napisz, jakie produkty masz pod ręką. Dobiorę z nich najbliższy posiłek do Twojego dzisiejszego celu.");
        updateFridgeTargetCard();
        if (focus && activeFridgeMode === "custom") fridgeCustomCalories?.focus();
    }

    function updateFridgeTargetCard() {
        const caloriesTarget = finiteNumber(currentDashboardSnapshot?.calories_target);
        const caloriesConsumed = finiteNumber(currentDashboardSnapshot?.calories_consumed) ?? 0;
        const remaining = remainingValue(caloriesConsumed, caloriesTarget);
        const customCalories = finiteNumber(fridgeCustomCalories?.value);
        if (activeFridgeMode === "custom") {
            setText("fridge-target-remaining", customCalories === null ? "—" : formatNumber(customCalories));
            setText("fridge-target-total", customCalories === null ? "—" : formatNumber(customCalories));
            setProgress("fridge-target-bar", customCalories === null ? 0 : customCalories, customCalories || 100);
            return;
        }
        setText("fridge-target-remaining", formatNumber(remaining));
        setText("fridge-target-total", formatNumber(caloriesTarget));
        setProgress("fridge-target-bar", caloriesConsumed, caloriesTarget);
    }

    function coachAccessBadge(premium) {
        if (premiumSnapshotUnavailable || !premium) return "—";
        if (currentUserIsAdmin) return "ADMIN ∞";
        const remaining = premium.coach_remaining;
        const limit = premium.coach_limit;
        if (premium.coach_trial_active) return `TEST ${formatNumber(remaining)} / ${formatNumber(limit)}`;
        if (premium.is_pro) return `PRO ${formatNumber(remaining)} / ${formatNumber(limit)}`;
        return "FREE";
    }

    function coachAccessBlockMessage() {
        if (premiumSnapshotUnavailable || !currentPremiumSnapshot) {
            return "Nie udało się sprawdzić dostępu PRO. Odśwież stronę i spróbuj ponownie.";
        }
        if (currentPremiumSnapshot.coach_allowed === true) return null;
        return currentPremiumSnapshot.is_pro === true
            ? featureErrorMessage("coach_daily_quota_exhausted", "AI Coacha")
            : "AI Coach wymaga aktywnego dostępu PRO.";
    }

    function updateCoachContextCard() {
        const remainingCalories = remainingValue(currentDashboardSnapshot?.calories_consumed, currentDashboardSnapshot?.calories_target);
        const proteinRemaining = remainingValue(currentDashboardSnapshot?.protein_consumed, currentDashboardSnapshot?.protein_target);
        const fatRemaining = remainingValue(currentDashboardSnapshot?.fat_consumed, currentDashboardSnapshot?.fat_target);
        const carbsRemaining = remainingValue(currentDashboardSnapshot?.carbs_consumed, currentDashboardSnapshot?.carbs_target);
        setText("coach-context-calories", `Pozostało ${formatNumber(remainingCalories)} kcal`);
        setText("coach-context-macros", `B ${formatNumber(proteinRemaining)} g · T ${formatNumber(fatRemaining)} g · W ${formatNumber(carbsRemaining)} g`);
        setText("coach-access-badge", coachAccessBadge(currentPremiumSnapshot));
        setText("coach-limit", premiumSnapshotUnavailable
            ? "Limit chwilowo niedostępny"
            : currentPremiumSnapshot?.coach_remaining === null || currentPremiumSnapshot?.coach_remaining === undefined
            ? `Pakiet: ${currentUserIsAdmin ? "ADMIN ∞" : currentPremiumSnapshot?.is_pro ? "PRO" : "FREE"}`
            : `Pozostało odpowiedzi: ${formatNumber(currentPremiumSnapshot.coach_remaining)}`);
        const allowed = coachAccessBlockMessage() === null;
        document.querySelectorAll("[data-coach-prompt]").forEach((button) => { button.disabled = !allowed || coachBusy; });
        if (coachInput && document.activeElement !== coachInput) {
            coachInput.placeholder = allowed ? "Napisz wiadomość…"
                : premiumSnapshotUnavailable || !currentPremiumSnapshot ? "Limit chwilowo niedostępny"
                : currentPremiumSnapshot.is_pro === true ? "Dzisiejszy limit AI Coacha został wykorzystany."
                : "AI Coach wymaga PRO";
        }
        if (coachSendButton) coachSendButton.disabled = !allowed || coachBusy;
    }

    function renderManagedPlanCard() {
        const card = document.getElementById("home-managed-plan");
        const active = clientPortalStatus?.activated === true;
        if (!card) return;
        card.hidden = !active;
        if (!active) return;
        setText("home-managed-plan-calories", formatNumber(currentNutritionPlan?.calories_target));
        setText("home-managed-plan-protein", formatNumber(currentNutritionPlan?.protein_g));
        setText("home-managed-plan-fat", formatNumber(currentNutritionPlan?.fat_g));
        setText("home-managed-plan-carbs", formatNumber(currentNutritionPlan?.carbs_g));
    }

    function renderDashboard(data) {
        currentDashboardSnapshot = data || null;
        const caloriesTarget = finiteNumber(data?.calories_target) ?? finiteNumber(currentNutritionPlan?.calories_target);
        const caloriesConsumed = finiteNumber(data?.calories_consumed) ?? 0;
        const remaining = caloriesTarget === null ? null : Math.max(0, caloriesTarget - caloriesConsumed);
        setText("home-calories-remaining", formatNumber(remaining));
        setText("home-calories-target", formatNumber(caloriesTarget));
        setText("home-calories-consumed", formatNumber(caloriesConsumed));
        setText("home-calories-total", formatNumber(caloriesTarget));
        setText("home-calories-detail", caloriesTarget === null ? "Brak celu" : `/ ${formatNumber(caloriesTarget)} kcal`);
        setProgress("home-calories-bar", caloriesConsumed, caloriesTarget);
        setText("meals-today-consumed", formatNumber(caloriesConsumed));
        setText("meals-today-target", formatNumber(caloriesTarget));
        setProgress("meals-today-calorie-bar", caloriesConsumed, caloriesTarget);

        const profile = currentProgressData.profile;
        const water = finiteNumber(data?.water_ml) ?? 0;
        const steps = finiteNumber(data?.steps) ?? 0;
        const currentWeight = finiteNumber(data?.current_weight_kg) ?? finiteNumber(profile?.current_weight_kg);
        const goalWeight = finiteNumber(data?.goal_weight_kg) ?? finiteNumber(profile?.goal_weight_kg);
        setText("home-current-weight", formatWeight(currentWeight));
        setText("home-goal-weight", formatWeight(goalWeight));
        setText("home-next-milestone", formatWeight(data?.first_milestone_kg ?? goalWeight));
        setText("home-water", formatNumber(water));
        setText("home-steps", formatNumber(steps));
        setText("water-tool-summary", `${formatNumber(water)} ml dzisiaj`);
        setText("steps-tool-summary", `${formatNumber(steps)} kroków dzisiaj`);
        if (stepsAmountInput && document.activeElement !== stepsAmountInput) {
            stepsAmountInput.value = String(steps);
        }

        const macroRows = [
            ["protein", data?.protein_consumed, data?.protein_target, currentNutritionPlan?.protein_g],
            ["fat", data?.fat_consumed, data?.fat_target, currentNutritionPlan?.fat_g],
            ["carbs", data?.carbs_consumed, data?.carbs_target, currentNutritionPlan?.carbs_g]
        ];
        macroRows.forEach(([name, consumed, snapshotTarget, planTarget]) => {
            const consumedValue = finiteNumber(consumed) ?? 0;
            const targetValue = finiteNumber(snapshotTarget) ?? finiteNumber(planTarget);
            setText(`home-${name}`, `${formatNumber(consumedValue)} / ${formatNumber(targetValue)} g`);
            setText(`meals-today-${name}`, `${formatMacro(consumedValue)} / ${formatMacro(targetValue)} g`);
            const percent = consumedValue === null || targetValue === null || targetValue <= 0
                ? null
                : Math.round((consumedValue / targetValue) * 100);
            setText(`home-${name}-percent`, percent === null ? "—" : `${percent}%`);
            setProgress(`home-${name}-bar`, consumedValue, targetValue);
            setProgress(`meals-today-${name}-bar`, consumedValue, targetValue);
        });

        const weightProgress = finiteNumber(data?.goal_progress_percent);
        setText("home-weight-progress", weightProgress === null ? "—" : `${formatNumber(weightProgress)}%`);
        setProgress("home-weight-progress-bar", weightProgress, 100);
        const change = finiteNumber(data?.change_from_start_kg);
        const average = finiteNumber(data?.average_7d);
        const start = finiteNumber(data?.start_weight_kg);
        setText("home-start-weight", start === null ? "—" : `${formatWeight(start)} kg`);
        setText("home-average-weight", average === null ? "—" : `${formatWeight(average)} kg`);
        setText("home-weight-change", change === null
            ? "—"
            : change > 0
                ? `−${formatWeight(change)} kg`
                : change < 0
                    ? `+${formatWeight(-change)} kg`
                    : "0,0 kg");
        const details = [];
        if (change !== null) details.push(`Zmiana od startu: ${weightFormatter.format(change)} kg`);
        if (average !== null) details.push(`Średnia 7 dni: ${weightFormatter.format(average)} kg`);
        setText("home-weight-detail", details.join(" · ") || "Brak zapisów wagi z ostatnich 7 dni");

        dashboardOverview?.setAttribute("aria-busy", "false");
        updateFridgeTargetCard();
        updateFridgeQuota();
        updateCoachContextCard();
        setText("dashboard-message", "");
        setText("home-data-status", "Połączono");
        setText("home-data-detail", "Aktualne dane własnego konta");
        setStatusCard("dashboard-status-card", "ready");
        renderManagedPlanCard();
    }

    function profileSetupValue(id, fallback = "") {
        const element = document.getElementById(id);
        return element ? element.value : fallback;
    }

    function setProfileSetupValue(id, value, fallback = "") {
        const element = document.getElementById(id);
        if (element) element.value = value === null || value === undefined || value === "" ? fallback : String(value);
    }

    function syncProfileSetupChoice(selectId) {
        const select = document.getElementById(selectId);
        if (!select) return;
        document.querySelectorAll(`[data-profile-choice-option="${selectId}"]`).forEach((button) => {
            const selected = button.dataset.value === select.value;
            button.setAttribute("aria-checked", String(selected));
            button.classList.toggle("active", selected);
        });
    }

    function initializeProfileSetupChoices() {
        Object.entries(profileSetupChoiceCatalog).forEach(([selectId, choices]) => {
            const select = document.getElementById(selectId);
            const label = select?.closest("label");
            if (!select || !label || label.nextElementSibling?.dataset.profileChoiceFor === selectId) return;
            const group = document.createElement("div");
            group.className = "profile-setup-options";
            group.dataset.profileChoiceFor = selectId;
            group.setAttribute("role", "radiogroup");
            group.setAttribute("aria-label", label.childNodes[0]?.textContent?.trim() || label.textContent.trim());
            select.classList.add("profile-setup-native-select");
            select.setAttribute("aria-hidden", "true");
            select.tabIndex = -1;
            choices.forEach((choice) => {
                const button = document.createElement("button");
                button.className = "profile-setup-option";
                button.type = "button";
                button.setAttribute("role", "radio");
                button.setAttribute("aria-checked", String(select.value === choice.value));
                button.dataset.profileChoiceOption = selectId;
                button.dataset.value = choice.value;
                const title = document.createElement("strong");
                title.textContent = choice.label;
                button.append(title);
                if (choice.badge) {
                    const badge = document.createElement("span");
                    badge.className = "profile-setup-option-badge";
                    badge.textContent = choice.badge;
                    button.append(badge);
                }
                if (choice.description) {
                    const detail = document.createElement("small");
                    detail.textContent = choice.description;
                    button.append(detail);
                }
                button.addEventListener("click", () => {
                    select.value = choice.value;
                    select.dispatchEvent(new Event("change", { bubbles: true }));
                    syncProfileSetupChoice(selectId);
                    setToolStatus("profile-setup-status", "");
                    renderProfileSetupSummary();
                });
                group.append(button);
            });
            label.after(group);
            select.addEventListener("change", () => syncProfileSetupChoice(selectId));
        });
    }

    function selectedProfileSetupLabel(id) {
        const select = document.getElementById(id);
        return select?.selectedOptions?.[0]?.textContent?.trim() || "—";
    }

    function renderProfileSetupSummary() {
        const currentWeight = profileSetupValue("setup-current-weight", "—");
        const goalWeight = profileSetupValue("setup-goal-weight", "—");
        const goalType = profileSetupValue("setup-goal-type");
        const adjustment = profileSetupValue("setup-energy-adjustment");
        const energy = goalType === "maintenance" ? "Utrzymanie" : `${selectedProfileSetupLabel("setup-goal-type")} · ${adjustment}%`;
        setText("profile-setup-review-weight", `${currentWeight || "—"} kg → ${goalWeight || "—"} kg`);
        setText("profile-setup-review-energy", energy);
        setText("profile-setup-review-diet", `${selectedProfileSetupLabel("setup-diet")} · ${profileSetupValue("setup-meals")} posiłki dziennie`);
        setText("profile-setup-review-activity", selectedProfileSetupLabel("setup-activity"));
        setText("profile-setup-review-movement", `${profileSetupValue("setup-strength-days")} treningów / tydz. · ${profileSetupValue("setup-average-steps")} kroków · ${selectedProfileSetupLabel("setup-main-challenge")}`);
    }

    function setProfileSetupStep(step, scrollIntoView = false) {
        const steps = [...(profileSetupForm?.querySelectorAll("[data-profile-setup-step]") || [])];
        if (!steps.length) return;
        activeProfileSetupStep = Math.max(0, Math.min(steps.length - 1, Number(step) || 0));
        const activeStep = steps[activeProfileSetupStep];
        steps.forEach((stepElement, index) => { stepElement.hidden = index !== activeProfileSetupStep; });
        profileSetupForm.querySelectorAll("input, select").forEach((control) => {
            if (control.required && !control.dataset.setupOriginalRequired) control.dataset.setupOriginalRequired = "true";
            if (control.dataset.setupOriginalRequired === "true") control.required = activeStep.contains(control);
        });
        const stepSpec = profileSetupSteps[activeProfileSetupStep];
        if (profileSetupStepCount) profileSetupStepCount.textContent = `${activeProfileSetupStep + 1} / ${steps.length}`;
        if (profileSetupProgressFill) profileSetupProgressFill.style.width = `${((activeProfileSetupStep + 1) / steps.length) * 100}%`;
        if (profileSetupProgressTrack) profileSetupProgressTrack.setAttribute("aria-valuenow", String(activeProfileSetupStep + 1));
        if (profileSetupHeading && stepSpec) profileSetupHeading.textContent = stepSpec.title;
        if (profileSetupDescription && stepSpec) profileSetupDescription.textContent = stepSpec.description;
        if (profileSetupPrevious) profileSetupPrevious.hidden = activeProfileSetupStep === 0;
        if (profileSetupNext) profileSetupNext.hidden = activeProfileSetupStep >= steps.length - 2;
        if (profileSetupSubmit) profileSetupSubmit.hidden = activeProfileSetupStep !== steps.length - 1;
        if (profileSetupProgressTrack) profileSetupProgressTrack.setAttribute("aria-valuemax", String(steps.length));
        window.PWD_TRAINING_INTAKE?.syncInheritedAnswers?.();
        renderProfileSetupSummary();
        if (scrollIntoView) profileSetupPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function advanceProfileSetup() {
        const currentStep = profileSetupForm?.querySelector(`[data-profile-setup-step="${activeProfileSetupStep}"]`);
        const invalidControl = [...(currentStep?.querySelectorAll("input, select") || [])]
            .find((control) => control.required && !control.checkValidity());
        if (invalidControl) {
            invalidControl.reportValidity();
            return;
        }
        if (activeProfileSetupStep < profileSetupSteps.length - 1) setProfileSetupStep(activeProfileSetupStep + 1, true);
    }

    function syncProfileSetupGoal() {
        const maintenance = profileSetupGoalType?.value === "maintenance";
        if (profileSetupAdjustmentField) profileSetupAdjustmentField.hidden = maintenance;
        if (profileSetupAdjustment) profileSetupAdjustment.disabled = maintenance || profileSetupBusy;
        const adjustmentOptions = document.querySelector('[data-profile-choice-for="setup-energy-adjustment"]');
        if (adjustmentOptions) adjustmentOptions.hidden = maintenance;
        syncProfileSetupChoice("setup-goal-type");
        syncProfileSetupChoice("setup-energy-adjustment");
    }

    function setProfileSetupBusy(busy) {
        profileSetupBusy = busy;
        profileSetupForm?.querySelectorAll("input, select, button, .profile-setup-options button").forEach((control) => {
            control.disabled = busy;
        });
        if (profileSetupSubmit) profileSetupSubmit.textContent = busy ? "ZAPISUJĘ I TWORZĘ PLAN…" : "GENERUJ PLAN I ZAPISZ FORMULARZ";
        if (profileSetupConsent) profileSetupConsent.disabled = busy || healthConsentGranted;
        syncProfileSetupGoal();
    }

    function profileHasRequiredSetupData(profile) {
        if (!profile?.onboarding_completed) return false;
        const requiredNumbers = [
            profile.start_weight_kg, profile.current_weight_kg, profile.goal_weight_kg,
            profile.age_years, profile.height_cm, profile.meals_per_day
        ];
        const requiredNonnegativeNumbers = [profile.strength_training_days, profile.average_steps];
        return requiredNumbers.every((value) => finiteNumber(value) !== null && finiteNumber(value) > 0) &&
            requiredNonnegativeNumbers.every((value) => finiteNumber(value) !== null && finiteNumber(value) >= 0) &&
            ["male", "female"].includes(profile.sex_for_calculations) &&
            ["keto", "low_carb", "balanced", "balance_sport", "balance_sport_pro", "low_gi"].includes(profile.diet_type) &&
            ["reduction", "maintenance", "gain"].includes(profile.goal_type) &&
            ["very_low", "low", "light", "moderate", "high", "very_high"].includes(profile.activity_level) &&
            typeof profile.main_challenge === "string" && profile.main_challenge.trim().length > 0;
    }

    function planHasRequiredTargets(plan) {
        if (!plan) return false;
        return [plan.calories_target, plan.protein_g, plan.fat_g, plan.carbs_g]
            .every((value) => finiteNumber(value) !== null && finiteNumber(value) > 0);
    }

    function renderProfileSetup(profile, plan) {
        if (!profileSetupPanel || !profileSetupForm) return false;
        const needsSetup = !profileHasRequiredSetupData(profile) || !planHasRequiredTargets(plan);
        profileSetupPanel.hidden = !needsSetup;
        document.querySelector('[data-page="profile"]')?.classList.toggle("profile-setup-required", needsSetup);
        appShell?.classList.toggle("profile-onboarding-active", needsSetup);
        setProfileBootstrapState(needsSetup ? "required" : "ready");
        if (!needsSetup) return false;
        const profileHeader = document.querySelector(".profile-card");
        if (profileHeader && profileHeader.nextElementSibling !== profileSetupPanel) profileHeader.after(profileSetupPanel);

        if (profileSetupForm.dataset.prefilledFor !== activeUserId) {
            setProfileSetupValue("setup-current-weight", profile?.current_weight_kg);
            setProfileSetupValue("setup-goal-weight", profile?.goal_weight_kg);
            setProfileSetupValue("setup-goal-type", profile?.goal_type, "reduction");
            const adjustment = [10, 15, 20].includes(Number(profile?.energy_adjustment_percent))
                ? Number(profile.energy_adjustment_percent)
                : 15;
            setProfileSetupValue("setup-energy-adjustment", adjustment, "15");
            setProfileSetupValue("setup-sex", profile?.sex_for_calculations, "male");
            setProfileSetupValue("setup-age", profile?.age_years);
            setProfileSetupValue("setup-height", profile?.height_cm);
            setProfileSetupValue("setup-diet", profile?.diet_type, "keto");
            setProfileSetupValue("setup-meals", profile?.meals_per_day, "3");
            setProfileSetupValue("setup-activity", profile?.activity_level, "moderate");
            setProfileSetupValue("setup-strength-days", profile?.strength_training_days, "3");
            setProfileSetupValue("setup-average-steps", profile?.average_steps, "8000");
            setProfileSetupValue("setup-main-challenge", profile?.main_challenge, "weekend");
            profileSetupForm.dataset.prefilledFor = activeUserId || "signed-in";
            setProfileSetupStep(0);
        }
        if (profileSetupConsent) profileSetupConsent.checked = healthConsentGranted || profileSetupConsent.checked;
        Object.keys(profileSetupChoiceCatalog).forEach(syncProfileSetupChoice);
        setProfileSetupBusy(false);
        setProfileSetupStep(activeProfileSetupStep);
        setToolStatus("profile-setup-status", profile
            ? "Uzupełnij brakujące dane i utwórz aktywny plan."
            : "Uzupełnij wszystkie pola. Po zatwierdzeniu utworzymy profil i aktywny plan.");
        return true;
    }

    function initialPlanErrorMessage(code) {
        const normalized = String(code || "unknown_error").toLowerCase();
        const messages = {
            unauthorized: "Sesja wygasła. Zaloguj się ponownie.",
            authentication_required: "Sesja wygasła. Zaloguj się ponownie.",
            invalid_payload: "Sprawdź dane formularza.",
            invalid_sex: "Wybierz płeć używaną do obliczeń.",
            invalid_age: "Wiek musi mieścić się w zakresie 18–99 lat.",
            invalid_height: "Wzrost musi mieścić się w zakresie 120–230 cm.",
            invalid_weight: "Aktualna waga musi mieścić się w zakresie 35–350 kg.",
            invalid_goal: "Waga docelowa musi mieścić się w zakresie 35–350 kg.",
            invalid_diet: "Wybierz KETO, LOW CARB, BALANCE, BALANCE SPORT, BALANCE SPORT PRO albo NISKI IG.",
            invalid_activity: "Wybierz poziom codziennej aktywności.",
            invalid_meals: "Wybierz od 2 do 5 posiłków dziennie.",
            invalid_training: "Podaj od 0 do 7 treningów siłowych tygodniowo.",
            invalid_goal_type: "Wybierz prawidłowy cel energetyczny.",
            invalid_energy_adjustment: "Wybierz 10%, 15% albo 20%.",
            safety_lock: "Tego planu nie można utworzyć automatycznie ze względów bezpieczeństwa. Sprawdź dane i nie obniżaj samodzielnie kalorii.",
            macro_target_conflict: "Nie udało się bezpiecznie dopasować makro do podanych danych.",
            balance_sport_macro_target_conflict: "Cel kalorii jest zbyt niski, aby wyliczyć dodatnią ilość węglowodanów dla BALANCE SPORT.",
            balance_sport_pro_macro_target_conflict: "Cel kalorii jest zbyt niski, aby wyliczyć dodatnią ilość węglowodanów dla BALANCE SPORT PRO.",
            low_gi_macro_target_conflict: "Cel kalorii jest zbyt niski, aby wyliczyć dodatnią ilość węglowodanów dla diety o niskim IG.",
            keto_target_service_unavailable: "Wyliczenie celu KETO jest chwilowo niedostępne.",
            low_carb_target_service_unavailable: "Wyliczenie celu LOW CARB jest chwilowo niedostępne.",
            balanced_target_service_unavailable: "Wyliczenie celu BALANCE jest chwilowo niedostępne.",
            nutrition_plan_unavailable: "Nie udało się utworzyć aktywnego planu."
        };
        return messages[normalized] || "Nie udało się utworzyć profilu i planu. Spróbuj ponownie.";
    }

    function initialProfilePayload() {
        const goalType = profileSetupValue("setup-goal-type");
        return {
            sex: profileSetupValue("setup-sex"),
            age: Number(profileSetupValue("setup-age")),
            height_cm: Number(profileSetupValue("setup-height")),
            current_weight_kg: Number(profileSetupValue("setup-current-weight")),
            goal_weight_kg: Number(profileSetupValue("setup-goal-weight")),
            diet_type: profileSetupValue("setup-diet"),
            meals_per_day: Number(profileSetupValue("setup-meals")),
            activity_level: profileSetupValue("setup-activity"),
            strength_training_days: Number(profileSetupValue("setup-strength-days")),
            average_steps: Number(profileSetupValue("setup-average-steps")),
            weekly_budget_eur: null,
            main_challenge: profileSetupValue("setup-main-challenge"),
            goal_type: goalType,
            energy_adjustment_percent: goalType === "maintenance" ? 0 : Number(profileSetupValue("setup-energy-adjustment")),
            carb_limit_g: null,
            coach_reference_weight_kg: null,
            meal_calorie_tolerance_percent: 8,
            meal_macro_tolerance_percent: 4,
            clinical_override_required: false,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
        };
    }

    function validInitialProfilePayload(payload) {
        return ["male", "female"].includes(payload.sex) &&
            Number.isInteger(payload.age) && payload.age >= 18 && payload.age <= 99 &&
            Number.isFinite(payload.height_cm) && payload.height_cm >= 120 && payload.height_cm <= 230 &&
            Number.isFinite(payload.current_weight_kg) && payload.current_weight_kg >= 35 && payload.current_weight_kg <= 350 &&
            Number.isFinite(payload.goal_weight_kg) && payload.goal_weight_kg >= 35 && payload.goal_weight_kg <= 350 &&
            ["keto", "low_carb", "balanced", "balance_sport", "balance_sport_pro", "low_gi"].includes(payload.diet_type) &&
            Number.isInteger(payload.meals_per_day) && payload.meals_per_day >= 2 && payload.meals_per_day <= 5 &&
            ["very_low", "low", "light", "moderate", "high", "very_high"].includes(payload.activity_level) &&
            Number.isInteger(payload.strength_training_days) && payload.strength_training_days >= 0 && payload.strength_training_days <= 7 &&
            Number.isInteger(payload.average_steps) && payload.average_steps >= 0 && payload.average_steps <= 100000 &&
            ["weekend", "evening_hunger", "sweets", "time", "eating_out"].includes(payload.main_challenge) &&
            ["reduction", "maintenance", "gain"].includes(payload.goal_type) &&
            (payload.goal_type === "maintenance" || [10, 15, 20].includes(payload.energy_adjustment_percent));
    }

    async function recoverInitialPlan() {
        const [profileResult, planResult] = await Promise.all([
            client.from("profiles").select("onboarding_completed").eq("user_id", activeUserId).maybeSingle(),
            client.from("nutrition_plans").select("calories_target,protein_g,fat_g,carbs_g,diet_type,status,version")
                .eq("user_id", activeUserId).eq("status", "active").order("version", { ascending: false }).limit(1).maybeSingle()
        ]);
        if (profileResult.error || planResult.error || !profileResult.data?.onboarding_completed || !planResult.data) return null;
        return planResult.data;
    }

    async function createInitialPlanWithRecovery(payload) {
        let lastCode = "unknown_error";
        for (let attempt = 0; attempt < 3; attempt += 1) {
            const { data, error } = await client.functions.invoke("create-initial-plan", { body: payload });
            if (!error && !data?.error) return { data, recovered: false };
            lastCode = await edgeFunctionErrorCode(error, data);
            const recoveredPlan = await recoverInitialPlan();
            if (recoveredPlan) return { data: recoveredPlan, recovered: true };
            if (attempt < 2) await new Promise((resolve) => window.setTimeout(resolve, 1200));
        }
        return { errorCode: lastCode };
    }

    async function submitInitialProfile({ includeTrainingIntake = activeProfileSetupStep === profileSetupSteps.length - 1 } = {}) {
        if (!client || !activeUserId || profileSetupBusy) return;
        if (includeTrainingIntake && !window.PWD_TRAINING_INTAKE?.validate?.()) return;
        if (!profileSetupForm?.reportValidity()) return;
        const payload = initialProfilePayload();
        if (!validInitialProfilePayload(payload)) {
            setToolStatus("profile-setup-status", "Sprawdź wszystkie pola konfiguracji startowej.", "error");
            return;
        }
        if (!healthConsentGranted && !profileSetupConsent?.checked) {
            setToolStatus("profile-setup-status", "Zaznacz zgodę na przetwarzanie danych potrzebnych do utworzenia planu.", "error");
            return;
        }

        setProfileSetupBusy(true);
        setToolStatus("profile-setup-status", includeTrainingIntake
            ? "Zapisuję formularz i wyliczam plan. To może potrwać kilkadziesiąt sekund…"
            : "Zapisywanie zgody i wyliczanie planu. To może potrwać kilkadziesiąt sekund…");
        if (!healthConsentGranted) {
            const consentResult = await client.rpc("record_explicit_health_data_consent", {
                p_policy_version: CURRENT_PRIVACY_POLICY_VERSION,
                p_app_version: CONSENT_APP_VERSION,
                p_locale: currentLocale()
            });
            if (consentResult.error || consentResult.data?.recorded !== true) {
                setProfileSetupBusy(false);
                setToolStatus("profile-setup-status", healthWriteError(consentResult.error, "Nie udało się zapisać zgody."), "error");
                return;
            }
            healthConsentGranted = true;
            if (healthConsentPanel) healthConsentPanel.hidden = true;
            if (healthConsentCheckbox) healthConsentCheckbox.checked = true;
        }

        if (includeTrainingIntake) {
            try {
                await window.PWD_TRAINING_INTAKE.save();
            } catch (error) {
                setProfileSetupBusy(false);
                setToolStatus("profile-setup-status", error?.message || "Nie udało się zapisać formularza. Spróbuj ponownie.", "error");
                return;
            }
        }

        const result = await createInitialPlanWithRecovery(payload);
        if (result.errorCode) {
            setProfileSetupBusy(false);
            setToolStatus("profile-setup-status", initialPlanErrorMessage(result.errorCode), "error");
            return;
        }

        const refreshed = await refreshAccountData();
        setProfileSetupBusy(false);
        if (!refreshed) {
            setToolStatus("profile-setup-status", "Plan został wysłany do wyliczenia, ale sesja wymaga odświeżenia.", "error");
            return;
        }
        if (profileBootstrapState !== "ready" || !profileReadyForWrites || !currentNutritionPlan) {
            setProfileBootstrapState("error", "Profil lub aktywny plan nie pojawił się jeszcze w zapisanych danych. Sprawdź ponownie za chwilę.");
            setToolStatus("profile-setup-status", "Nie udało się jeszcze potwierdzić zapisanego profilu i aktywnego planu. Sprawdź ponownie za chwilę.", "error");
            return;
        }
        const calories = finiteNumber(result.data?.target_kcal ?? result.data?.calories ?? result.data?.calories_target);
        const detail = calories === null ? "Profil i aktywny plan są gotowe." : `Profil i aktywny plan są gotowe: ${formatNumber(calories)} kcal.`;
        setText("profile-data-message", detail);
        setText("home-profile-detail", detail);
        navigateTo("home");
        if (currentUserIsAdmin || !(currentPremiumSnapshot?.is_pro === true && currentPremiumSnapshot?.coach_trial_active !== true)) {
            openProfileCompletionOffer();
        }
    }

    function renderProfile(profile, plan) {
        renderAdminUserActivitySection();
        if (!profile) {
            profileReadyForWrites = false;
            updateHealthToolsAvailability();
            profileDataPanel?.setAttribute("aria-busy", "false");
            setText("profile-data-message", "Brak profilu. Uzupełnij konfigurację startową powyżej.");
            setText("home-profile-status", "Brak profilu");
            setText("home-profile-detail", "Wymagane dokończenie konfiguracji");
            setStatusCard("profile-status-card", "error");
            return;
        }

        profileReadyForWrites = Boolean(profile.onboarding_completed);
        updateHealthToolsAvailability();

        setText("profile-onboarding", profile.onboarding_completed ? "Ukończony" : "Niedokończony");
        setText("profile-diet", formatDiet(profile.diet_type));
        setText("profile-goal", formatGoal(profile.goal_type));
        setText("profile-meals", formatNumber(profile.meals_per_day));
        setText("profile-start-weight", `${formatWeight(profile.start_weight_kg)} kg`);
        setText("profile-current-weight", `${formatWeight(profile.current_weight_kg)} kg`);
        setText("profile-goal-weight", `${formatWeight(profile.goal_weight_kg)} kg`);
        setText("profile-activity", formatActivity(profile.activity_level));
        setText("profile-strength", `${formatNumber(profile.strength_training_days)} dni / tydz.`);
        setText("profile-average-steps", formatNumber(profile.average_steps));
        setText("profile-timezone", profile.timezone || "—");
        setText("profile-plan-status", plan
            ? `${formatDiet(plan.diet_type)} · ${formatNumber(plan.calories_target)} kcal · B ${formatNumber(plan.protein_g)} / T ${formatNumber(plan.fat_g)} / W ${formatNumber(plan.carbs_g)} g`
            : "Brak aktywnego planu");
        profileDataPanel?.setAttribute("aria-busy", "false");
        setText("profile-data-message", "Dane tylko do odczytu, chronione polityką RLS.");
        setText("home-profile-status", profile.onboarding_completed ? "Gotowy" : "Nieukończony");
        setText("home-profile-detail", profile.onboarding_completed
            ? `${formatDiet(profile.diet_type)} · ${formatGoal(profile.goal_type)}`
            : "Dokończ konfigurację profilu");
        setStatusCard("profile-status-card", profile.onboarding_completed ? "ready" : "error");
    }

    function renderProfileAccess(premium, dashboard, plan) {
        const admin = currentUserIsAdmin;
        const isPro = premium?.is_pro === true;
        const trialActive = premium?.coach_trial_active === true;
        const trialExpiry = trialActive && premium?.coach_trial_expires_at
            ? formatDate(premium.coach_trial_expires_at, true)
            : "";
        const heading = document.getElementById("profile-access-heading");
        const detail = document.getElementById("profile-access-detail");
        if (heading) {
            heading.textContent = premiumSnapshotUnavailable
                ? "Status pakietu niedostępny"
                : trialActive
                    ? languageText("profileTrialHeading")
                    : isPro
                        ? admin ? "Dostęp administratora" : "Project Weight Drop PRO"
                        : "Project Weight Drop FREE";
        }
        if (detail) {
            detail.textContent = premiumSnapshotUnavailable
                ? "Nie udało się odświeżyć statusu dostępu PRO. Spróbuj ponownie."
                : trialActive
                    ? trialExpiry && trialExpiry !== "—"
                        ? languageTemplate("profileTrialUntil", { date: trialExpiry })
                        : languageText("profileTrialFallback")
                    : isPro
                        ? "Pełny pakiet PRO jest aktywny na tym koncie."
                        : "Nowe konto ma 2 dni PRO bez automatycznej opłaty. Później możesz ręcznie aktywować PRO przez Revolut za 15,99 € miesięcznie.";
        }
        const adminBadge = document.getElementById("profile-admin-badge");
        if (adminBadge) adminBadge.hidden = !admin;
        const deleteAccountZone = document.getElementById("profile-delete-account-zone");
        if (deleteAccountZone) deleteAccountZone.hidden = admin;
        const accessLink = profileAccessLink;
        if (accessLink) accessLink.hidden = (!admin && isPro && !trialActive) || premiumSnapshotUnavailable;

        setText("profile-plan-calories", plan ? formatNumber(plan.calories_target) : "—");
        setText("profile-plan-protein", plan ? `${formatNumber(plan.protein_g)} g` : "—");
        setText("profile-plan-fat", plan ? `${formatNumber(plan.fat_g)} g` : "—");
        setText("profile-plan-carbs", plan ? `${formatNumber(plan.carbs_g)} g` : "—");
        setText("profile-plan-tdee", formatNumber(plan?.estimated_tdee));
        setText("profile-plan-rmr", formatNumber(plan?.estimated_rmr));
        setText("profile-today-steps", formatNumber(dashboard?.steps));
    }

    function renderCoachMemories(memories, message = "") {
        const list = document.getElementById("profile-memory-list");
        if (!list) return;
        list.replaceChildren();
        setText("profile-memory-status", message || "Pamięć Coacha");
        if (!Array.isArray(memories) || memories.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = message.startsWith("Pobieranie") || message.includes("Android") ||
                message.includes("niedostęp") || message.startsWith("Nie udało")
                ? message
                : "Brak aktywnych pamięci. Pojedyncza obserwacja nie jest traktowana jako stała cecha.";
            list.append(empty);
            return;
        }

        memories.forEach((memory) => {
            const row = document.createElement("article");
            row.className = "profile-memory-row";
            const copy = document.createElement("div");
            const title = document.createElement("strong");
            title.textContent = memory.display_text || memory.memory_key || "Obserwacja Coacha";
            const meta = document.createElement("small");
            const confidence = finiteNumber(memory.confidence);
            const confidenceLabel = confidence === null ? "—" : `${Math.round(confidence * 100)}%`;
            const statusLabel = memory.status === "confirmed" ? "Potwierdzone" : "Do potwierdzenia";
            meta.textContent = `${statusLabel} · ${formatNumber(memory.evidence_count)} obserwacje · pewność ${confidenceLabel}`;
            copy.append(title, meta);
            const actions = document.createElement("div");
            actions.className = "profile-memory-actions";
            if (memory.status === "candidate") {
                const confirm = document.createElement("button");
                confirm.type = "button";
                confirm.textContent = "Potwierdź";
                confirm.dataset.memoryAction = "confirm";
                confirm.dataset.memoryId = memory.id;
                confirm.disabled = coachMemorySavingId === memory.id;
                actions.append(confirm);
            }
            const reject = document.createElement("button");
            reject.type = "button";
            reject.textContent = "Usuń";
            reject.dataset.memoryAction = "reject";
            reject.dataset.memoryId = memory.id;
            reject.disabled = coachMemorySavingId === memory.id;
            actions.append(reject);
            row.append(copy, actions);
            list.append(row);
        });
    }

    async function loadProfileCoachMemories(userId, sequence) {
        if (!client || !userId || sequence !== dataLoadSequence || userId !== activeUserId) return;
        renderCoachMemories([], "Pobieranie pamięci Coacha…");
        const { data, error } = await client.from("coach_memory")
            .select("id,memory_type,memory_key,display_text,confidence,status,evidence_count,user_confirmed,first_observed_at,last_observed_at,created_at")
            .eq("user_id", userId)
            .neq("status", "rejected")
            .order("status", { ascending: true })
            .order("confidence", { ascending: false });
        if (sequence !== dataLoadSequence || userId !== activeUserId) return;
        if (error) {
            currentCoachMemories = [];
            renderCoachMemories([], `Odczyt pamięci Coacha niedostępny: ${friendlyDataError(error)}`);
            return;
        }
        currentCoachMemories = Array.isArray(data) ? data : [];
        renderCoachMemories(currentCoachMemories, "Tylko wzorce potwierdzone lub oczekujące na potwierdzenie.");
    }

    async function reviewProfileCoachMemory(memoryId, action) {
        if (!client || !activeUserId || !memoryId || !["confirm", "reject"].includes(action)) return;
        coachMemorySavingId = memoryId;
        renderCoachMemories(currentCoachMemories, "Zapisywanie zmian w aplikacji…");
        const { error } = await client.rpc("review_coach_memory", {
            p_memory_id: memoryId,
            p_action: action
        });
        if (error) {
            coachMemorySavingId = null;
            renderCoachMemories(currentCoachMemories, `Nie udało się zmienić pamięci: ${friendlyDataError(error)}`);
            return;
        }
        coachMemorySavingId = null;
        const { data: userResult } = await client.auth.getUser();
        if (userResult?.user) await loadAccountData(userResult.user);
    }

    function historyRow(title, subtitle, value) {
        const row = document.createElement("div");
        row.className = "history-row";
        const copy = document.createElement("div");
        const strong = document.createElement("strong");
        const small = document.createElement("small");
        const result = document.createElement("span");
        strong.textContent = title;
        small.textContent = subtitle;
        result.textContent = value;
        copy.append(strong, small);
        row.append(copy, result);
        return row;
    }

    function renderWeightHistory(rows) {
        const list = document.getElementById("weight-history-list");
        if (!list) return;
        list.replaceChildren();
        const entries = Array.isArray(rows) ? rows : [];
        setText("weight-history-count", formatNumber(entries.length));
        if (!entries.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = "Brak zapisów wagi na koncie.";
            list.append(empty);
            return;
        }
        entries.slice(0, 12).forEach((entry) => {
            list.append(historyRow(
                formatDate(entry.measured_at, true),
                entry.source === "manual" ? "Pomiar ręczny" : "Źródło: aplikacja",
                `${formatWeight(entry.weight_kg)} kg`
            ));
        });
    }

    function renderStepsHistory(rows) {
        const list = document.getElementById("steps-history-list");
        if (!list) return;
        list.replaceChildren();
        const entries = (Array.isArray(rows) ? rows : []).filter((entry) =>
            (finiteNumber(entry.steps) ?? 0) > 0 || (finiteNumber(entry.water_ml) ?? 0) > 0 || entry.wellbeing_score !== null
        );
        setText("steps-history-count", formatNumber(entries.length));
        if (!entries.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = "Brak zapisanej aktywności z ostatnich 7 dni.";
            list.append(empty);
            return;
        }
        entries.forEach((entry) => {
            const details = [];
            if ((finiteNumber(entry.water_ml) ?? 0) > 0) details.push(`${formatNumber(entry.water_ml)} ml wody`);
            if (entry.wellbeing_score !== null) details.push(`samopoczucie ${formatNumber(entry.wellbeing_score)}/5`);
            list.append(historyRow(
                formatDate(entry.summary_date),
                details.join(" · ") || "Dane aktywności",
                `${formatNumber(entry.steps)} kroków`
            ));
        });
    }

    const WEEKLY_REPORT_TIP_COPY = {
        pl: {
            addWeight: ["Dodaj drugi pomiar wagi", "Dwa pomiary w tygodniu pokażą kierunek zmiany."], logMeals: ["Zapisuj posiłki regularnie", "Uzupełnij dziennik przez co najmniej 4 dni."], closeDiary: ["Zamykaj dziennik", "Po ostatnim posiłku oznacz dzień jako zakończony."],
            calories: ["Wyrównaj realizację kalorii", "Staraj się kończyć dzień bliżej ustawionego celu."], protein: ["Pilnuj białka", "Rozłóż źródła białka równiej między posiłki."], hydration: ["Uzupełniaj wodę", "Dodawaj wodę codziennie, aby zobaczyć wiarygodną średnią."], steps: ["Zapisuj kroki", "Uzupełnij kroki przez co najmniej 5 dni."], wellbeing: ["Zadbaj o regenerację", "Obserwuj sen, energię i samopoczucie przed zwiększaniem obciążenia."],
            keepRecording: ["Utrzymaj regularność zapisów", "Pełniejsze dane dają czytelniejsze porównanie tygodnia."], keepCourse: ["Kontynuuj obrany kierunek", "W tym tygodniu najważniejsza jest dalsza regularność."], planAhead: ["Zaplanuj następny tydzień", "Wybierz jeden prosty cel, który utrzymasz przez kolejne 7 dni."]
        },
        en: {
            addWeight: ["Add a second weight entry", "Two entries per week will show the direction of change."], logMeals: ["Log meals regularly", "Complete the diary on at least 4 days."], closeDiary: ["Close the diary", "After your last meal, mark the day as complete."],
            calories: ["Improve calorie consistency", "Try to finish each day closer to your set target."], protein: ["Watch your protein", "Spread protein sources more evenly across meals."], hydration: ["Track your water", "Log water daily to see a reliable average."], steps: ["Track your steps", "Add steps for at least 5 days."], wellbeing: ["Prioritize recovery", "Watch sleep, energy and wellbeing before increasing your workload."],
            keepRecording: ["Keep recording consistently", "More complete data makes the weekly comparison clearer."], keepCourse: ["Stay on course", "Consistency remains the main focus for the next week."], planAhead: ["Plan the next week", "Choose one simple goal you can maintain for the next 7 days."]
        },
        de: {
            addWeight: ["Füge eine zweite Gewichtsmessung hinzu", "Zwei Messungen pro Woche zeigen die Veränderungsrichtung."], logMeals: ["Erfasse Mahlzeiten regelmäßig", "Führe das Tagebuch an mindestens 4 Tagen."], closeDiary: ["Schließe das Tagebuch", "Markiere den Tag nach der letzten Mahlzeit als abgeschlossen."],
            calories: ["Verbessere die Kalorienkonstanz", "Versuche, jeden Tag näher am festgelegten Ziel abzuschließen."], protein: ["Achte auf Eiweiß", "Verteile Eiweißquellen gleichmäßiger auf die Mahlzeiten."], hydration: ["Erfasse dein Wasser", "Erfasse täglich Wasser, um einen verlässlichen Durchschnitt zu sehen."], steps: ["Erfasse deine Schritte", "Erfasse Schritte an mindestens 5 Tagen."], wellbeing: ["Achte auf Erholung", "Beobachte Schlaf, Energie und Wohlbefinden, bevor du die Belastung erhöhst."],
            keepRecording: ["Bleib bei regelmäßigen Einträgen", "Vollständigere Daten machen den Wochenvergleich klarer."], keepCourse: ["Bleib auf Kurs", "Regelmäßigkeit bleibt in der nächsten Woche der wichtigste Fokus."], planAhead: ["Plane die nächste Woche", "Wähle ein einfaches Ziel, das du in den nächsten 7 Tagen beibehalten kannst."]
        }
    };

    function renderWeeklyReportTips(report) {
        const container = document.getElementById("progress-report-tips");
        if (!container) return;
        const priorities = [];
        if (Number(report?.weight_days || 0) < 2) priorities.push("addWeight");
        if (Number(report?.nutrition_days || 0) < 4) priorities.push("logMeals");
        else if (Number(report?.complete_nutrition_days || 0) < 4) priorities.push("closeDiary");
        if (Number(report?.calorie_adherence_percent ?? 100) < 80) priorities.push("calories");
        if (Number(report?.protein_adherence_percent ?? 100) < 80) priorities.push("protein");
        if (Number(report?.hydration_days || 0) < 5 || Number(report?.average_water_ml || 0) < 1500) priorities.push("hydration");
        if (Number(report?.steps_days || 0) < 5) priorities.push("steps");
        if (report?.average_wellbeing_score != null && Number(report.average_wellbeing_score) <= 2.5) priorities.push("wellbeing");
        priorities.push("keepRecording", "keepCourse", "planAhead");
        const copy = WEEKLY_REPORT_TIP_COPY[currentLanguage] || WEEKLY_REPORT_TIP_COPY.pl;
        const title = currentLanguage === "en" ? "For next week" : currentLanguage === "de" ? "Für die nächste Woche" : "Na kolejny tydzień";
        const subtitle = currentLanguage === "en" ? "Small steps to help you stay consistent" : currentLanguage === "de" ? "Kleine Schritte für mehr Regelmäßigkeit" : "Małe kroki, które pomogą utrzymać rytm";
        container.replaceChildren();
        const heading = document.createElement("header");
        const h = document.createElement("h3"); h.id = "progress-report-tips-title"; h.textContent = title;
        const p = document.createElement("p"); p.textContent = subtitle;
        heading.append(h, p); container.append(heading);
        [...new Set(priorities)].slice(0, 3).forEach((key) => {
            const row = document.createElement("article");
            const icon = document.createElement("span"); icon.setAttribute("aria-hidden", "true"); icon.textContent = "✓";
            const text = document.createElement("div");
            const strong = document.createElement("strong"); strong.textContent = copy[key][0];
            const small = document.createElement("p"); small.textContent = copy[key][1];
            text.append(strong, small); row.append(icon, text); container.append(row);
        });
    }

    function renderWeeklyProgress(report) {
        currentWeeklyProgressReport = report || null;
        setText("progress-data-days", `${formatNumber(report?.data_days)} / 7`);
        setText("progress-meals", formatNumber(report?.meals_logged));
        setText("progress-calories", formatNumber(report?.average_calories));
        setText("progress-steps", formatNumber(report?.average_steps));
        setText("progress-water", formatNumber(report?.average_water_ml));
        const change = finiteNumber(report?.weight_change_kg);
        setText("progress-weight-change", change === null
            ? "—"
            : `${change > 0 ? "+" : ""}${weightFormatter.format(change)}`);
        const weightStart = finiteNumber(report?.weight_start_kg);
        const weightEnd = finiteNumber(report?.weight_end_kg);
        setText("progress-report-weight", weightStart === null || weightEnd === null
            ? "Brak danych"
            : `${formatWeight(weightStart)} → ${formatWeight(weightEnd)} kg`);
        setText("progress-report-weight-meta", `${formatNumber(report?.weight_days)} dni z pomiarem${change === null ? "" : ` · zmiana ${change > 0 ? "+" : ""}${formatWeight(change)} kg`}`);
        setText("progress-report-meals", `${formatNumber(report?.meals_logged)} zapisanych posiłków`);
        setText("progress-report-meals-meta", `Dziennik: ${formatNumber(report?.nutrition_days)}/7 dni · zamknięte: ${formatNumber(report?.complete_nutrition_days)}/7`);
        setText("progress-report-hydration", report?.average_water_ml == null ? "—" : `${formatNumber(report.average_water_ml)} ml`);
        setText("progress-report-hydration-meta", `Średnia z ${formatNumber(report?.hydration_days)} dni`);
        setText("progress-report-steps", report?.average_steps == null ? "—" : formatNumber(report.average_steps));
        setText("progress-report-steps-meta", `Średnia z ${formatNumber(report?.steps_days)} dni`);
        setText("progress-report-wellbeing", report?.average_wellbeing_score == null ? "—" : `${formatMacro(report.average_wellbeing_score)} / 5`);
        setText("progress-report-wellbeing-meta", `Średnia z ${formatNumber(report?.wellbeing_days)} dni`);
        const adherenceText = (average, target, percent, unit) =>
            average == null || target == null
                ? "—"
                : `${formatNumber(average)} / ${formatNumber(target)} ${unit} · ${percent == null ? "—" : `${formatNumber(percent)}%`}`;
        setText("progress-report-calories-adherence", adherenceText(report?.average_calories, report?.average_calories_target, report?.calorie_adherence_percent, "kcal"));
        setText("progress-report-protein-adherence", adherenceText(report?.average_protein_g, report?.average_protein_target_g, report?.protein_adherence_percent, "g"));
        setText("progress-report-fat-adherence", adherenceText(report?.average_fat_g, report?.average_fat_target_g, report?.fat_adherence_percent, "g"));
        setText("progress-report-carbs-adherence", adherenceText(report?.average_carbs_g, report?.average_carbs_target_g, report?.carbs_adherence_percent, "g"));
        renderWeeklyReportTips(report);
        document.getElementById("progress-summary")?.setAttribute("aria-busy", "false");
        const period = report?.period_start && report?.period_end
            ? `${formatDate(report.period_start)} – ${formatDate(report.period_end)}`
            : "ostatnie 7 dni";
        setText("progress-message", `Raport: ${period}.`);
    }

    async function shareWeeklyProgressReport() {
        const report = currentWeeklyProgressReport;
        if (!report) {
            setText("progress-message", "Raport tygodniowy nie jest jeszcze dostępny.");
            return;
        }
        const lines = [
            "Project Weight Drop · raport tygodniowy",
            `${formatDate(report.period_start)} – ${formatDate(report.period_end)}`,
            `Dni z danymi: ${formatNumber(report.data_days)}/7`,
            `Waga: ${report.weight_start_kg == null ? "—" : `${formatWeight(report.weight_start_kg)} kg`} → ${report.weight_end_kg == null ? "—" : `${formatWeight(report.weight_end_kg)} kg`}`,
            `Posiłki: ${formatNumber(report.meals_logged)} · dziennik ${formatNumber(report.nutrition_days)}/7 dni`,
            `Kalorie: ${formatNumber(report.average_calories)} / ${formatNumber(report.average_calories_target)} kcal`,
            `Białko: ${formatNumber(report.average_protein_g)} / ${formatNumber(report.average_protein_target_g)} g`,
            `Tłuszcz: ${formatNumber(report.average_fat_g)} / ${formatNumber(report.average_fat_target_g)} g`,
            `Węglowodany: ${formatNumber(report.average_carbs_g)} / ${formatNumber(report.average_carbs_target_g)} g`,
            `Woda: ${report.average_water_ml == null ? "—" : `${formatNumber(report.average_water_ml)} ml`}`,
            `Kroki: ${report.average_steps == null ? "—" : formatNumber(report.average_steps)}`,
            `Samopoczucie: ${report.average_wellbeing_score == null ? "—" : `${formatMacro(report.average_wellbeing_score)}/5`}`
        ];
        const text = lines.join("\n");
        try {
            if (typeof navigator.share === "function") await navigator.share({ title: "Raport tygodniowy · Project Weight Drop", text });
            else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
            else throw new Error("share_unavailable");
            setText("progress-message", "Raport został udostępniony.");
        } catch (error) {
            if (error?.name === "AbortError") return;
            setText("progress-message", "Nie udało się udostępnić raportu na tym urządzeniu.");
        }
    }

    function renderBodyMeasurementHistory(entry, error) {
        const list = document.getElementById("measurement-history-list");
        if (!list) return;
        list.replaceChildren();
        if (error) {
            setText("measurement-history-count", "—");
            const unavailable = document.createElement("p");
            unavailable.className = "empty-history";
            unavailable.textContent = friendlyDataError(error);
            list.append(unavailable);
            return;
        }
        const history = Array.isArray(entry) ? entry : entry ? [entry] : [];
        const latest = history[0] || null;
        const oldest = history[history.length - 1] || null;
        const measurements = [
            ["Talia", "waist_cm"], ["Biodra", "hips_cm"], ["Klatka", "chest_cm"],
            ["Ramię", "arm_cm"], ["Udo", "thigh_cm"]
        ];
        const fields = latest ? measurements.filter(([, key]) => finiteNumber(latest[key]) !== null) : [];
        setText("measurement-history-count", formatNumber(history.length));
        if (!latest || !fields.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = "Brak zapisanych obwodów na koncie.";
            list.append(empty);
            return;
        }
        const latestHeading = document.createElement("div");
        latestHeading.className = "measurement-history-date";
        latestHeading.textContent = `Ostatni pomiar · ${formatDate(latest.measurement_date)}`;
        list.append(latestHeading);
        fields.forEach(([label, key]) => {
            const current = finiteNumber(latest[key]);
            const baseline = finiteNumber(oldest?.[key]);
            const change = baseline === null ? null : current - baseline;
            const changeText = change === null || Math.abs(change) < 0.05
                ? ""
                : ` (${change > 0 ? "+" : ""}${formatWeight(change)} cm)`;
            list.append(historyRow(label, "", `${formatWeight(current)} cm${changeText}`));
        });
        if (history.length > 1) {
            const historyHeading = document.createElement("div");
            historyHeading.className = "measurement-history-date";
            historyHeading.textContent = "Historia pomiarów";
            list.append(historyHeading);
            history.forEach((day) => {
                const values = measurements
                    .filter(([, key]) => finiteNumber(day[key]) !== null)
                    .map(([label, key]) => `${label}: ${formatWeight(day[key])} cm`);
                if (!values.length) return;
                const row = document.createElement("div");
                row.className = "measurement-history-entry";
                const date = document.createElement("strong");
                date.textContent = formatDate(day.measurement_date);
                const details = document.createElement("small");
                details.textContent = values.join(" · ");
                row.append(date, details);
                list.append(row);
            });
        }
    }

    function renderProgressHub(dashboard, weekly, steps, measurement, event, premium) {
        const today = localToday();
        renderTrainingProgressHubTiles();
        const todaySteps = (Array.isArray(steps) ? steps : []).find((entry) => entry.summary_date === today)?.steps ?? dashboard?.steps;
        const calories = finiteNumber(dashboard?.calories_consumed);
        const calorieTarget = finiteNumber(dashboard?.calories_target);
        const waist = finiteNumber(measurement?.waist_cm);
        const dataDays = finiteNumber(weekly?.data_days);
        setText("progress-hub-weight", dashboard?.current_weight_kg == null ? "Brak pomiaru" : `${formatWeight(dashboard.current_weight_kg)} kg`);
        setText("progress-hub-water", `${formatNumber(dashboard?.water_ml)} ml dzisiaj`);
        setText("progress-hub-steps", `${formatNumber(todaySteps)} dzisiaj`);
        setText("progress-hub-body", waist === null ? "Brak pomiaru" : `Talia ${formatWeight(waist)} cm`);
        setText("progress-hub-macros", `${formatNumber(calories)} / ${formatNumber(calorieTarget)} kcal`);
        setText("progress-hub-report", dataDays === null ? "Raport niedostępny" : `${formatNumber(dataDays)} / 7 dni danych`);
        setText("progress-hub-event", event
            ? `${event.event_name || "Cel z datą"} · ${event.event_date || ""}`.trim()
            : "Brak wydarzenia");
        const weeklyUpdate = document.getElementById("progress-weekly-update");
        if (weeklyUpdate) weeklyUpdate.hidden = premium?.is_pro !== true || clientPortalStatus?.activated === true;
        const dueDate = weeklyRecalibrationDueDate(currentProgressData.firstPlanDate, currentProgressData.latestCheckIn?.period_end);
        const weeklyHint = weeklyUpdate?.querySelector("small");
        if (weeklyHint) weeklyHint.textContent = dueDate
            ? dueDate <= localToday() ? "Wymagana aktualizacja" : `Następna: ${formatDate(dueDate)}`
            : "Sprawdź dane planu";

        setText("progress-macro-calories", `${formatNumber(calories)} / ${formatNumber(calorieTarget)} kcal`);
        setText("progress-macro-protein", `${formatMacro(dashboard?.protein_consumed)} / ${formatMacro(dashboard?.protein_target)} g`);
        setText("progress-macro-fat", `${formatMacro(dashboard?.fat_consumed)} / ${formatMacro(dashboard?.fat_target)} g`);
        setText("progress-macro-carbs", `${formatMacro(dashboard?.carbs_consumed)} / ${formatMacro(dashboard?.carbs_target)} g`);
    }

    function webTrainingProgressSnapshot() {
        try {
            return window.PWD_TRAINING_WEB?.getProgressSnapshot?.() || {
                sessions: [], manualStrengthRecords: [], hiddenAutomaticStrengthRecordExerciseIds: [], exercises: []
            };
        } catch (_) {
            return { sessions: [], manualStrengthRecords: [], hiddenAutomaticStrengthRecordExerciseIds: [], exercises: [] };
        }
    }

    function renderTrainingProgressHubTiles() {
        const snapshot = webTrainingProgressSnapshot();
        const sessions = (snapshot.sessions || []).filter((session) => session?.finishedAt);
        const sets = sessions.reduce((total, session) => total + (session.exercises || []).reduce((count, exercise) =>
            count + (Array.isArray(exercise.sets) ? exercise.sets.filter((set) => set.completedAt).length : (exercise.completed || []).length), 0), 0);
        setText("progress-hub-training", `${sessions.length} treningów · ${sets} serii`);
        setText("progress-hub-strength", `${webTrainingStrengthRecords(snapshot).length} zapisanych wyników`);
    }

    function localDateKey(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    }

    function shiftLocalDate(dateKey, amount) {
        const [year, month, day] = String(dateKey).split("-").map(Number);
        const date = new Date(year, month - 1, day, 12);
        date.setDate(date.getDate() + amount);
        return localDateKey(date);
    }

    function trainingSessionDate(session) {
        if (Number.isFinite(Number(session?.finishedAt)) && Number(session.finishedAt) > 0) {
            return localDateKey(new Date(Number(session.finishedAt)));
        }
        return /^\d{4}-\d{2}-\d{2}$/.test(String(session?.scheduledDate || "")) ? session.scheduledDate : null;
    }

    function webTrainingSessions(snapshot = webTrainingProgressSnapshot()) {
        const byId = new Map();
        (snapshot.sessions || []).filter((session) => session?.finishedAt).forEach((session) => {
            const key = session.id || `${session.planName || "trening"}:${session.finishedAt}`;
            byId.set(key, session);
        });
        return [...byId.values()].sort((left, right) => Number(right.finishedAt || 0) - Number(left.finishedAt || 0));
    }

    function completedTrainingSets(session) {
        return (session?.exercises || []).flatMap((exercise) => Array.isArray(exercise.sets)
            ? exercise.sets.filter((set) => set.completedAt).map((set) => ({ exercise, set }))
            : (exercise.completed || []).map((setIndex) => ({ exercise, set: { setNumber: Number(setIndex) + 1 } })));
    }

    function trainingProgressWindow(sessions, days) {
        const today = localToday();
        const dated = sessions.map((session) => trainingSessionDate(session)).filter(Boolean).sort();
        const start = days ? shiftLocalDate(today, -(days - 1)) : (dated[0] || today);
        const end = today;
        const current = sessions.filter((session) => {
            const date = trainingSessionDate(session);
            return date && date >= start && date <= end;
        });
        const previousStart = days ? shiftLocalDate(start, -days) : null;
        const previousEnd = days ? shiftLocalDate(start, -1) : null;
        const previous = days ? sessions.filter((session) => {
            const date = trainingSessionDate(session);
            return date && date >= previousStart && date <= previousEnd;
        }) : [];
        const windowDays = Math.max(1, days || (Math.round((new Date(`${end}T12:00:00`).getTime() - new Date(`${start}T12:00:00`).getTime()) / 86400000) + 1));
        const currentWeekStart = shiftLocalDate(today, -((new Date(`${today}T12:00:00`).getDay() + 6) % 7));
        const thisWeek = sessions.filter((session) => {
            const date = trainingSessionDate(session);
            return date && date >= currentWeekStart && date <= today;
        }).length;
        const weeksWithWorkout = new Set(dated.map((date) => shiftLocalDate(date, -((new Date(`${date}T12:00:00`).getDay() + 6) % 7))));
        let activeWeekStreak = 0;
        for (let week = currentWeekStart; weeksWithWorkout.has(week); week = shiftLocalDate(week, -7)) activeWeekStreak += 1;
        const completedSets = current.reduce((total, session) => total + completedTrainingSets(session).length, 0);
        const exerciseById = new Map((webTrainingProgressSnapshot().exercises || []).map((exercise) => [exercise.id, exercise]));
        const volume = current.reduce((total, session) => total + completedTrainingSets(session).reduce((sum, { exercise, set }) => {
            const equipment = String(exerciseById.get(exercise.exerciseId || exercise.exercise_id)?.equipment || "").toLocaleLowerCase("pl");
            if (["maszyna", "machine", "maschine", "wyciąg", "wyciag", "cable"].some((word) => equipment.includes(word))) return sum;
            const weight = Number(set.actualWeightKg);
            const reps = Number(set.actualReps);
            return Number.isFinite(weight) && weight > 0 && Number.isFinite(reps) && reps > 0 ? sum + weight * reps : sum;
        }, 0), 0);
        return {
            start, end, current, previous, windowDays, thisWeek, activeWeekStreak, completedSets, volume,
            averagePerWeek: current.length / (windowDays / 7),
            delta: days ? current.length - previous.length : null
        };
    }

    function webTrainingStrengthRecords(snapshot = webTrainingProgressSnapshot()) {
        const exercises = new Map((snapshot.exercises || []).map((exercise) => [exercise.id, exercise]));
        const automatic = new Map();
        webTrainingSessions(snapshot).forEach((session) => (session.exercises || []).forEach((exercise) => {
            (Array.isArray(exercise.sets) ? exercise.sets : []).filter((set) => set.completedAt && Number(set.actualReps) > 0).forEach((set) => {
                const id = exercise.exerciseId || exercise.exercise_id;
                if (!id || !exercises.has(id)) return;
                const candidate = {
                    exerciseId: id, weightKg: set.actualWeightKg ?? null,
                    reps: Number(set.actualReps), recordedAt: Number(set.completedAt) || Number(session.finishedAt) || Date.now(), manualRecordId: null
                };
                const existing = automatic.get(id);
                const score = (record) => [record.weightKg == null ? -1 : Number(record.weightKg), Number(record.reps) || 0];
                const nextScore = score(candidate);
                const oldScore = existing ? score(existing) : [-2, 0];
                if (nextScore[0] > oldScore[0] || (nextScore[0] === oldScore[0] && nextScore[1] > oldScore[1])) automatic.set(id, candidate);
            });
        }));
        const manual = new Map();
        (snapshot.manualStrengthRecords || []).filter((record) => Number(record.reps) > 0).forEach((record) => {
            const existing = manual.get(record.exerciseId);
            const score = [record.weightKg == null ? -1 : Number(record.weightKg), Number(record.reps) || 0];
            const oldScore = existing ? [existing.weightKg == null ? -1 : Number(existing.weightKg), Number(existing.reps) || 0] : [-2, 0];
            if (score[0] > oldScore[0] || (score[0] === oldScore[0] && score[1] > oldScore[1])) manual.set(record.exerciseId, record);
        });
        const hidden = new Set(snapshot.hiddenAutomaticStrengthRecordExerciseIds || []);
        return [...new Set([...automatic.keys(), ...manual.keys()])].map((id) => {
            const record = manual.get(id) || (hidden.has(id) ? null : automatic.get(id));
            const exercise = exercises.get(id);
            return record && exercise ? { ...record, exerciseId: id, exercise, manualRecordId: manual.has(id) ? record.id : null } : null;
        }).filter(Boolean).sort((left, right) => String(left.exercise.group || "").localeCompare(String(right.exercise.group || ""), "pl")
            || String(left.exercise.name || "").localeCompare(String(right.exercise.name || ""), "pl"));
    }

    function weeklyRecalibrationDueDate(firstPlanDate, lastCheckInPeriodEnd) {
        const baseDate = String(lastCheckInPeriodEnd || firstPlanDate || "").slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(baseDate)) return null;
        const [year, month, day] = baseDate.split("-").map(Number);
        const date = new Date(year, month - 1, day + 7);
        if (Number.isNaN(date.getTime())) return null;
        return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    }

    function createWeeklyCard(title, className = "") {
        const card = document.createElement("section");
        card.className = `weekly-update-card${className ? ` ${className}` : ""}`;
        if (title) {
            const heading = document.createElement("h3");
            heading.textContent = title;
            card.append(heading);
        }
        return card;
    }

    function appendWeeklyNumberField(parent, labelText, name, value, options = {}) {
        const label = document.createElement("label");
        label.textContent = labelText;
        const input = document.createElement("input");
        input.type = "number";
        input.name = name;
        input.min = String(options.min);
        input.max = String(options.max);
        input.step = String(options.step || 1);
        input.required = true;
        input.value = String(value ?? options.min);
        label.append(input);
        parent.append(label);
        return input;
    }

    function appendWeeklyChoiceField(parent, labelText, name, options, selectedValue, columns = 2) {
        const group = document.createElement("div");
        group.className = "weekly-choice-field";
        group.setAttribute("role", "group");
        group.setAttribute("aria-label", labelText);
        const label = document.createElement("span");
        label.className = "weekly-field-label";
        label.textContent = labelText;
        const value = document.createElement("input");
        value.type = "hidden";
        value.name = name;
        value.value = String(selectedValue);
        const choices = document.createElement("div");
        choices.className = "weekly-choice-options";
        choices.dataset.columns = String(columns);
        const buttons = [];
        options.forEach(([choiceValue, choiceLabel]) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = choiceLabel;
            button.classList.toggle("active", String(choiceValue) === String(selectedValue));
            button.setAttribute("aria-pressed", String(String(choiceValue) === String(selectedValue)));
            button.addEventListener("click", () => {
                value.value = String(choiceValue);
                buttons.forEach((item) => {
                    const active = item === button;
                    item.classList.toggle("active", active);
                    item.setAttribute("aria-pressed", String(active));
                });
                group.dispatchEvent(new CustomEvent("weekly-choice-change", { bubbles: true, detail: { name, value: String(choiceValue) } }));
            });
            buttons.push(button);
            choices.append(button);
        });
        group.append(label, value, choices);
        parent.append(group);
        return { group, value, buttons };
    }

    function appendWeeklyScore(parent, labelText, name, initialValue = 5) {
        const row = document.createElement("label");
        row.className = "weekly-range-field";
        const title = document.createElement("span");
        title.textContent = labelText;
        const input = document.createElement("input");
        input.type = "range";
        input.name = name;
        input.min = "1";
        input.max = "10";
        input.step = "1";
        input.value = String(initialValue);
        const output = document.createElement("output");
        output.value = `${initialValue} / 10`;
        input.addEventListener("input", () => { output.value = `${input.value} / 10`; });
        row.append(title, output, input);
        parent.append(row);
    }

    function renderWeeklyUpdateContent() {
        const content = document.getElementById("progress-weekly-update-content");
        if (!content) return;
        content.replaceChildren();
        const profile = currentProgressData.profile;
        const plan = currentNutritionPlan;
        const premium = currentPremiumSnapshot;
        if (clientPortalStatus?.activated === true) {
            const card = createWeeklyCard(languageText("individualCoaching"), "weekly-update-alert");
            const message = document.createElement("p");
            message.textContent = languageText("managedMondayNoWeekly");
            card.append(message);
            content.append(card);
            appendWeeklyStatus(content);
            return;
        }
        const nextDueDate = weeklyRecalibrationDueDate(currentProgressData.firstPlanDate, currentProgressData.latestCheckIn?.period_end);
        const due = Boolean(nextDueDate && nextDueDate <= localToday());

        if (premium?.is_pro !== true) {
            const card = createWeeklyCard("Cotygodniowa aktualizacja planu", "weekly-update-alert");
            const message = document.createElement("p");
            message.textContent = "Ta funkcja jest dostępna przez aktywny okres PRO.";
            card.append(message);
            content.append(card);
            appendWeeklyStatus(content);
            return;
        }
        if (!profile || !plan || !nextDueDate) {
            const card = createWeeklyCard("Nie udało się wczytać danych planu", "weekly-update-alert");
            const message = document.createElement("p");
            message.textContent = "Odśwież aplikację internetową. Nie zmieniamy planu, jeśli brakuje danych startowych.";
            card.append(message);
            content.append(card);
            appendWeeklyStatus(content);
            return;
        }

        const targetCard = createWeeklyCard("Aktualny cel");
        const targets = document.createElement("div");
        targets.className = "weekly-update-current";
        [
            ["Kalorie", `${formatNumber(plan.calories_target)} kcal`],
            ["Białko", `${formatNumber(plan.protein_g)} g`],
            ["Tłuszcz", `${formatNumber(plan.fat_g)} g`],
            ["Węglowodany", `${formatNumber(plan.carbs_g)} g`]
        ].forEach(([label, value]) => {
            const item = document.createElement("div");
            const caption = document.createElement("small");
            const amount = document.createElement("strong");
            caption.textContent = label;
            amount.textContent = value;
            item.append(caption, amount);
            targets.append(item);
        });
        targetCard.append(targets);

        if (!due) {
            const currentCard = createWeeklyCard("Plan na ten tydzień jest aktualny", "weekly-update-alert");
            const nextDate = document.createElement("p");
            nextDate.textContent = `Następna aktualizacja: ${formatDate(nextDueDate)}.`;
            const retained = document.createElement("p");
            retained.textContent = "Wszystkie wcześniejsze zapisy i historia progresu pozostają zachowane.";
            currentCard.append(nextDate, retained);
            content.append(currentCard, targetCard);
            appendWeeklyStatus(content);
            return;
        }

        const notice = createWeeklyCard("Czas zaktualizować plan", "weekly-update-alert");
        const noticeText = document.createElement("p");
        noticeText.textContent = "Po zatwierdzeniu nowy cel będzie używany w Posiłkach, Coachu i Lodówce. Wiek, wzrost, płeć i cała dotychczasowa historia pozostają bez zmian.";
        notice.append(noticeText);

        const form = document.createElement("form");
        form.className = "weekly-update-form";
        const dataCard = createWeeklyCard("Aktualne dane");
        const dataFields = document.createElement("div");
        dataFields.className = "weekly-update-fields";
        appendWeeklyNumberField(dataFields, "Aktualna masa (kg)", "current_weight_kg", profile.current_weight_kg, { min: 35, max: 350, step: 0.1 });
        appendWeeklyNumberField(dataFields, "Średnie kroki dziennie", "average_steps", profile.average_steps ?? 0, { min: 0, max: 100000 });
        dataCard.append(dataFields);

        const activityCard = createWeeklyCard("Aktywność na nowy tydzień");
        appendWeeklyChoiceField(activityCard, "Poziom aktywności", "activity_level", [
            ["very_low", "Bardzo niska"], ["low", "Niska"], ["light", "Lekka"],
            ["moderate", "Średnia"], ["high", "Wysoka"], ["very_high", "Bardzo wysoka"]
        ], profile.activity_level || "moderate", 3);
        const trainingFields = document.createElement("div");
        trainingFields.className = "weekly-update-fields";
        appendWeeklyNumberField(trainingFields, "Planowane treningi tygodniowo", "strength_training_days", profile.strength_training_days ?? 3, { min: 0, max: 7 });
        appendWeeklyNumberField(trainingFields, "Treningi wykonane w ostatnich 7 dniach", "training_completed", profile.strength_training_days ?? 3, { min: 0, max: 7 });
        activityCard.append(trainingFields);
        appendWeeklyChoiceField(activityCard, "Liczba posiłków dziennie", "meals_per_day", [
            ["2", "2 posiłki"], ["3", "3 posiłki"], ["4", "4 posiłki"], ["5", "5 posiłków"]
        ], profile.meals_per_day ?? 3, 4);

        const weekCard = createWeeklyCard("Jak minął tydzień?");
        appendWeeklyScore(weekCard, "Głód", "hunger_score");
        appendWeeklyScore(weekCard, "Energia", "energy_score");
        appendWeeklyScore(weekCard, "Sen", "sleep_score");

        const goalCard = createWeeklyCard("Cel energetyczny");
        const goalOptions = [["reduction", "Redukcja"], ["maintenance", "Utrzymanie"], ["gain", "Budowanie"]];
        const goalChoice = appendWeeklyChoiceField(goalCard, "Wybierz cel", "goal_type", goalOptions, profile.goal_type || "reduction", 3);
        const adjustmentOptions = [["10", "10%"], ["15", "15%"], ["20", "20%"]];
        const initialAdjustment = profile.goal_type === "maintenance" ? "0" : String([10, 15, 20].includes(Number(profile.energy_adjustment_percent)) ? Number(profile.energy_adjustment_percent) : 15);
        const adjustmentChoice = appendWeeklyChoiceField(goalCard, "Korekta energii", "energy_adjustment_percent", adjustmentOptions, initialAdjustment === "0" ? "15" : initialAdjustment, 3);
        adjustmentChoice.group.hidden = goalChoice.value.value === "maintenance";
        goalChoice.group.addEventListener("weekly-choice-change", (event) => {
            adjustmentChoice.group.hidden = event.detail.value === "maintenance";
        });
        const commentLabel = document.createElement("label");
        commentLabel.textContent = "Krótka notatka (opcjonalnie)";
        const comment = document.createElement("textarea");
        comment.name = "user_comment";
        comment.maxLength = 500;
        comment.rows = 3;
        comment.placeholder = "Jak oceniasz swój tydzień?";
        commentLabel.append(comment);
        goalCard.append(commentLabel);

        const submit = document.createElement("button");
        submit.type = "submit";
        submit.className = "tool-primary-button weekly-update-submit";
        submit.textContent = "ZATWIERDŹ PLAN NA NOWY TYDZIEŃ";
        form.append(dataCard, activityCard, weekCard, goalCard, targetCard, submit);
        form.addEventListener("submit", (event) => void submitWeeklyUpdate(event));
        content.append(notice, form);
        appendWeeklyStatus(content);
    }

    function appendWeeklyStatus(parent) {
        const status = document.createElement("p");
        status.id = "weekly-update-submit-status";
        status.className = "weekly-update-status";
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        parent.append(status);
    }

    async function submitWeeklyUpdate(event) {
        event.preventDefault();
        if (clientPortalStatus?.activated === true) {
            setToolStatus("weekly-update-submit-status", languageText("managedMondayNoWeekly"), "error");
            return;
        }
        const form = event.currentTarget;
        const values = new FormData(form);
        const button = form.querySelector('[type="submit"]');
        if (!requireHealthWrite("weekly-update-submit-status")) return;
        const number = (name) => Number(String(values.get(name) || "").replace(",", "."));
        const weight = number("current_weight_kg");
        const steps = number("average_steps");
        const plannedTraining = number("strength_training_days");
        const completedTraining = number("training_completed");
        const meals = number("meals_per_day");
        const hunger = number("hunger_score");
        const energy = number("energy_score");
        const sleep = number("sleep_score");
        const goal = String(values.get("goal_type") || "");
        const adjustment = goal === "maintenance" ? 0 : number("energy_adjustment_percent");
        const activity = String(values.get("activity_level") || "");
        if (!Number.isFinite(weight) || weight < 35 || weight > 350) return setToolStatus("weekly-update-submit-status", "Wpisz aktualną wagę od 35 do 350 kg.", "error");
        if (!Number.isInteger(steps) || steps < 0 || steps > 100000) return setToolStatus("weekly-update-submit-status", "Średnia kroków musi mieścić się w zakresie 0–100 000.", "error");
        if (!Number.isInteger(plannedTraining) || plannedTraining < 0 || plannedTraining > 7 || !Number.isInteger(completedTraining) || completedTraining < 0 || completedTraining > 7) return setToolStatus("weekly-update-submit-status", "Liczba treningów musi mieścić się w zakresie 0–7.", "error");
        if (!Number.isInteger(meals) || meals < 2 || meals > 5) return setToolStatus("weekly-update-submit-status", "Wybierz od 2 do 5 posiłków dziennie.", "error");
        if (![hunger, energy, sleep].every((value) => Number.isInteger(value) && value >= 1 && value <= 10)) return setToolStatus("weekly-update-submit-status", "Oceny głodu, energii i snu muszą mieścić się w zakresie 1–10.", "error");
        if (!["very_low", "low", "light", "moderate", "high", "very_high"].includes(activity) || !["reduction", "maintenance", "gain"].includes(goal)) return setToolStatus("weekly-update-submit-status", "Sprawdź wybrany poziom aktywności i cel energetyczny.", "error");
        if (goal !== "maintenance" && ![10, 15, 20].includes(adjustment)) return setToolStatus("weekly-update-submit-status", "Wybierz korektę energii 10%, 15% lub 20%.", "error");

        if (button) { button.disabled = true; button.textContent = "Zapisywanie…"; }
        setToolStatus("weekly-update-submit-status", "Zapisywanie Check In i aktualizacja planu w aplikacji…");
        const { data, error } = await client.rpc("submit_weekly_pro_recalibration", {
            p_hunger_score: hunger,
            p_energy_score: energy,
            p_sleep_score: sleep,
            p_training_completed: completedTraining,
            p_user_comment: String(values.get("user_comment") || "").trim() || null,
            p_goal_type: goal,
            p_energy_adjustment_percent: adjustment,
            p_current_weight_kg: weight,
            p_activity_level: activity,
            p_meals_per_day: meals,
            p_strength_training_days: plannedTraining,
            p_average_steps: steps
        });
        if (error) {
            if (button) { button.disabled = false; button.textContent = "ZATWIERDŹ PLAN NA NOWY TYDZIEŃ"; }
            setToolStatus("weekly-update-submit-status", healthWriteError(error, "Nie udało się zapisać aktualizacji tygodnia."), "error");
            return;
        }

        const applied = data?.strategy_applied === true || data?.plan_update?.applied === true;
        await refreshAccountData();
        const update = data?.plan_update || {};
        const newCalories = finiteNumber(update.calories ?? update.calories_target);
        setToolStatus("weekly-update-submit-status", applied
            ? `Check In zapisany. Plan na nowy tydzień: ${newCalories === null ? "zaktualizowany" : `${formatNumber(newCalories)} kcal`}. Cała historia progresu została zachowana. Wygeneruj nowy jadłospis.`
            : "Check In zapisany. Zmiana strategii nie została zastosowana przez Safety Engine. Wcześniejsza historia progresu została zachowana.", "success");
    }

    function updateBackHomeButtonLabel() {
        if (!backHomeButton) return;
        const historyParent = window.history.state?.pwdParentPath;
        const backTarget = currentAppRoute === "progress" && activeProgressDestination === "body-scan"
            ? (bodyScanOpenedFromHome ? "home" : window.history.state?.pwdParentPath || "progress")
            : currentAppRoute === "progress" && activeProgressDestination
                ? "progress"
                : currentAppRoute === "meals" && activeMealsView === "diary"
                    ? "meals"
                    : currentAppRoute === "coach" && activeCoachSection === "support"
                        ? "coach"
                : historyParent && Object.hasOwn(routeLabels, historyParent)
                    ? historyParent
                    : appRouteHistory.at(-1) || "home";
        backHomeButton.setAttribute("aria-label", `${languageText("back")}: ${routeLabels[backTarget] || routeLabels.home}`);
    }

    function setProgressSection(section) {
        const allowed = new Set(["hub", "challenges", "community", "przemala"]);
        if (activeProgressDestination === "body-scan") clearBodyScanPhotos();
        activeProgressSection = allowed.has(section) ? section : "hub";
        activeProgressDestination = null;
        if (progressDetailView) progressDetailView.hidden = true;
        const sectionNav = document.getElementById("progress-section-nav");
        if (sectionNav) sectionNav.hidden = true;
        if (activeProgressSection === "challenges") challengeTab("system-active");
        if (activeProgressSection === "przemala") challengeTab("przemala-active");
        document.querySelectorAll("[data-progress-section-view]").forEach((view) => {
            view.hidden = view.dataset.progressSectionView !== activeProgressSection;
        });
        document.querySelectorAll("[data-progress-section-button]").forEach((button) => {
            const selected = button.dataset.progressSectionButton === activeProgressSection;
            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", String(selected));
        });
        updateBackHomeButtonLabel();
        updateActiveShortcut();
    }

    function detailStat(label, value) {
        const card = document.createElement("article");
        card.className = "progress-detail-stat";
        const caption = document.createElement("small");
        caption.textContent = label;
        const content = document.createElement("b");
        content.textContent = value;
        card.append(caption, content);
        return card;
    }

    function detailChartRow(label, value, maxValue, displayValue) {
        const row = document.createElement("div");
        row.className = "progress-chart-row";
        const name = document.createElement("span");
        name.textContent = label;
        const track = document.createElement("span");
        track.className = "progress-chart-track";
        const fill = document.createElement("i");
        fill.style.width = `${maxValue > 0 ? Math.min(100, Math.max(0, (value / maxValue) * 100)) : 0}%`;
        track.append(fill);
        const amount = document.createElement("b");
        amount.textContent = displayValue;
        row.append(name, track, amount);
        return row;
    }

    function renderTrainingProgressDetail(current, chart) {
        const sessions = webTrainingSessions();
        const ranges = [[7, "7 dni"], [30, "30 dni"], [90, "90 dni"], [365, "365 dni"], [0, "Całość"]];
        const controls = document.createElement("div"); controls.className = "training-progress-range-control"; controls.setAttribute("role", "group"); controls.setAttribute("aria-label", "Zakres postępu treningowego");
        ranges.forEach(([days, label]) => {
            const button = document.createElement("button"); button.type = "button"; button.dataset.trainingProgressRange = String(days);
            const active = Number(trainingProgressRangeDays) === days; button.className = active ? "active" : ""; button.setAttribute("aria-pressed", String(active)); button.textContent = label; controls.append(button);
        });
        current.append(controls);
        const stats = trainingProgressWindow(sessions, Number(trainingProgressRangeDays) || null);
        current.append(detailStat("Ukończone treningi", String(stats.current.length)));
        current.append(detailStat("Wykonane serie", String(stats.completedSets)));
        current.append(detailStat("Objętość", `${formatNumber(stats.volume)} kg`));
        current.append(detailStat("Średnio / tydzień", formatNumber(stats.averagePerWeek)));
        current.append(detailStat("Zmiana vs poprzedni okres", stats.delta === null ? "Brak porównania" : `${stats.delta > 0 ? "+" : ""}${stats.delta}`));
        current.append(detailStat("Aktywne tygodnie z rzędu", String(stats.activeWeekStreak)));
        current.append(detailStat("Treningi w tym tygodniu", String(stats.thisWeek)));
        const heading = document.createElement("h3"); heading.className = "training-progress-detail-heading"; heading.textContent = "Aktywność treningowa"; chart.append(heading);
        const days = Number(trainingProgressRangeDays) || null;
        const chartStart = days ? stats.start : shiftLocalDate(localToday(), -364);
        const bucketDays = days === 7 ? 1 : days === 365 || days === null ? 30 : 7;
        const counts = new Map();
        sessions.forEach((session) => {
            const date = trainingSessionDate(session);
            if (!date || date < chartStart || date > localToday()) return;
            const key = bucketDays === 7 ? shiftLocalDate(date, -((new Date(`${date}T12:00:00`).getDay() + 6) % 7))
                : bucketDays === 30 ? `${date.slice(0, 7)}-01` : date;
            counts.set(key, (counts.get(key) || 0) + 1);
        });
        if (!counts.size) {
            const empty = document.createElement("p"); empty.className = "training-record-empty"; empty.textContent = "Historia aktywności pokaże się po zakończeniu treningu."; chart.append(empty);
        } else {
            const max = Math.max(1, ...counts.values());
            [...counts.entries()].sort(([left], [right]) => left.localeCompare(right)).forEach(([date, count]) => {
                const label = bucketDays === 30 ? new Intl.DateTimeFormat("pl-PL", { month: "short", year: "2-digit" }).format(new Date(`${date}T12:00:00`)) : formatDate(date, { day: "numeric", month: "short" });
                chart.append(detailChartRow(label, count, max, `${count} treningów`));
            });
        }
        const latestHeading = document.createElement("h3"); latestHeading.className = "training-progress-detail-heading"; latestHeading.textContent = "Ostatnie treningi"; chart.append(latestHeading);
        sessions.slice(0, 10).forEach((session) => {
            const row = document.createElement("article"); row.className = "training-progress-session-row";
            const title = document.createElement("strong"); title.textContent = session.planName || "Trening";
            const meta = document.createElement("small"); const date = trainingSessionDate(session); meta.textContent = `${date ? formatDate(date) : "Data nieznana"} · ${completedTrainingSets(session).length} serii`;
            const copy = document.createElement("span"); copy.append(title, meta); row.append(copy); chart.append(row);
        });
        return `${sessions.length} zakończonych treningów w dzienniku. Statystyki obejmują serie oznaczone jako wykonane.`;
    }

    function renderStrengthRecordForm(chart, snapshot) {
        const form = document.createElement("form"); form.className = "training-record-form"; form.dataset.webTrainingRecordForm = "true";
        const title = document.createElement("h3"); title.textContent = strengthRecordDraft?.manualRecordId ? "Edytuj rekord" : "Dodaj rekord"; form.append(title);
        const exerciseLabel = document.createElement("label"); exerciseLabel.textContent = "Ćwiczenie";
        const select = document.createElement("select"); select.name = "exerciseId"; select.required = true;
        const placeholder = document.createElement("option"); placeholder.value = ""; placeholder.textContent = "Wybierz ćwiczenie"; select.append(placeholder);
        (snapshot.exercises || []).forEach((exercise) => { const option = document.createElement("option"); option.value = exercise.id; option.textContent = `${exercise.name}${exercise.group ? ` · ${exercise.group}` : ""}`; option.selected = exercise.id === strengthRecordDraft?.exerciseId; select.append(option); });
        exerciseLabel.append(select); form.append(exerciseLabel);
        const weightLabel = document.createElement("label"); weightLabel.textContent = "Ciężar (kg), opcjonalnie";
        const weight = document.createElement("input"); weight.type = "number"; weight.name = "weightKg"; weight.min = "0"; weight.max = "500"; weight.step = "0.5"; weight.value = strengthRecordDraft?.weightKg == null ? "" : String(strengthRecordDraft.weightKg); weightLabel.append(weight); form.append(weightLabel);
        const repsLabel = document.createElement("label"); repsLabel.textContent = "Powtórzenia";
        const reps = document.createElement("input"); reps.type = "number"; reps.name = "reps"; reps.min = "1"; reps.max = "500"; reps.required = true; reps.value = strengthRecordDraft?.reps ? String(strengthRecordDraft.reps) : "1"; repsLabel.append(reps); form.append(repsLabel);
        const actions = document.createElement("div"); actions.className = "training-record-form-actions";
        const save = document.createElement("button"); save.type = "submit"; save.className = "tool-primary-button"; save.textContent = "Zapisz rekord";
        const cancel = document.createElement("button"); cancel.type = "button"; cancel.className = "tool-secondary-button"; cancel.dataset.webTrainingRecordCancel = "true"; cancel.textContent = "Anuluj";
        actions.append(save, cancel); form.append(actions); chart.append(form);
    }

    function renderStrengthRecordsDetail(current, chart) {
        const snapshot = webTrainingProgressSnapshot(); const records = webTrainingStrengthRecords(snapshot);
        current.append(detailStat("Najlepsze wyniki", String(records.length)));
        const heading = document.createElement("h3"); heading.className = "training-progress-detail-heading"; heading.textContent = "Rekordy siłowe";
        const addButton = document.createElement("button"); addButton.type = "button"; addButton.className = "tool-primary-button"; addButton.dataset.webTrainingRecordAdd = "true"; addButton.textContent = "＋ Dodaj rekord";
        const titleRow = document.createElement("div"); titleRow.className = "training-record-heading-row"; titleRow.append(heading, addButton); chart.append(titleRow);
        if (strengthRecordDraft) renderStrengthRecordForm(chart, snapshot);
        if (!records.length) {
            const empty = document.createElement("p"); empty.className = "training-record-empty"; empty.textContent = "Nie ma jeszcze zapisanych rekordów. Dodaj wynik ręcznie albo zapisz ciężar przy wykonanej serii."; chart.append(empty);
        } else records.forEach((record) => {
            const card = document.createElement("article"); card.className = "training-strength-record";
            const copy = document.createElement("div"); const name = document.createElement("strong"); name.textContent = record.exercise.name || record.exerciseId;
            const group = document.createElement("small"); group.textContent = record.exercise.group || "Ćwiczenie";
            const value = document.createElement("b"); value.textContent = `${record.weightKg == null ? "— kg" : `${formatNumber(record.weightKg)} kg`} · ${record.reps} powt.`;
            const date = document.createElement("small"); date.textContent = record.recordedAt ? new Date(Number(record.recordedAt)).toLocaleDateString("pl-PL") : "Wpis ręczny"; copy.append(name, group, value, date);
            const actions = document.createElement("div"); actions.className = "training-record-actions";
            const edit = document.createElement("button"); edit.type = "button"; edit.dataset.webTrainingRecordEdit = record.exerciseId; edit.setAttribute("aria-label", `Edytuj rekord: ${record.exercise.name}`); edit.textContent = "Edytuj";
            const remove = document.createElement("button"); remove.type = "button"; remove.dataset.webTrainingRecordDelete = record.exerciseId; remove.dataset.manualRecordId = record.manualRecordId || ""; remove.setAttribute("aria-label", `Usuń rekord: ${record.exercise.name}`); remove.textContent = "Usuń";
            actions.append(edit, remove); card.append(copy, actions); chart.append(card);
        });
        return "Najlepszy zapisany wynik dla każdego ćwiczenia. Ciężary i powtórzenia pochodzą z treningów albo wpisów ręcznych.";
    }

    function appendProgressInput(form, labelText, inputName, options = {}) {
        const label = document.createElement("label");
        label.textContent = labelText;
        const input = document.createElement("input");
        input.name = inputName;
        input.type = options.type || "number";
        if (options.min !== undefined) input.min = String(options.min);
        if (options.max !== undefined) {
            if (input.type === "text") input.maxLength = Number(options.max);
            else input.max = String(options.max);
        }
        if (options.step !== undefined) input.step = String(options.step);
        if (options.placeholder) input.placeholder = options.placeholder;
        if (options.value !== undefined && options.value !== null) input.value = String(options.value);
        if (options.required) input.required = true;
        if (options.inputmode) input.inputMode = options.inputmode;
        label.append(input);
        form.append(label);
        return input;
    }

    function wellbeingLabel(score) {
        return ({ 5: "Bardzo dobrze", 4: "Dobrze", 3: "W porządku", 2: "Słabo", 1: "Bardzo słabo" })[score] || "—";
    }

    function buildProgressEntry(destination) {
        const form = progressDetailEntryForm;
        const card = document.getElementById("progress-detail-entry-card");
        const heading = document.getElementById("progress-entry-heading");
        if (!form || !card || !heading) return;
        form.replaceChildren();
        form.dataset.destination = destination;
        const profile = currentProgressData.profile;
        const event = currentProgressData.event;
        const addSubmit = (label) => {
            const button = document.createElement("button");
            button.className = "tool-primary-button wide";
            button.type = "submit";
            button.textContent = label;
            form.append(button);
        };

        if (destination === "check-in") {
            const today = (Array.isArray(currentProgressData.daily) ? currentProgressData.daily : [])
                .find((entry) => entry.summary_date === localToday()) || null;
            const currentScore = finiteNumber(today?.wellbeing_score);
            heading.textContent = "Jak się dziś czujesz?";
            const prompt = document.createElement("p");
            prompt.className = "checkin-prompt";
            prompt.textContent = "Wybierz jedną odpowiedź. Możesz ją później zmienić.";
            form.append(prompt);
            const choices = document.createElement("fieldset");
            choices.className = "checkin-options";
            choices.setAttribute("aria-label", "Wybierz samopoczucie");
            [5, 4, 3, 2, 1].forEach((score) => {
                const label = document.createElement("label");
                label.className = `checkin-option checkin-score-${score}`;
                const input = document.createElement("input");
                input.type = "radio";
                input.name = "wellbeing_score";
                input.value = String(score);
                input.required = true;
                input.checked = currentScore === score;
                const text = document.createElement("span");
                text.textContent = wellbeingLabel(score);
                label.append(input, text);
                choices.append(label);
            });
            form.append(choices);
            addSubmit(currentScore === null ? "Zapisz samopoczucie" : "Zaktualizuj samopoczucie");
        } else if (destination === "weight") {
            heading.textContent = "Zapisz pomiar wagi";
            appendProgressInput(form, "Waga (kg)", "weight_kg", {
                min: 35, max: 350, step: 0.1, inputmode: "decimal", required: true,
                value: currentDashboardSnapshot?.current_weight_kg, placeholder: "np. 82,5"
            });
            addSubmit("Zapisz wagę");
        } else if (destination === "water") {
            heading.textContent = "Dodaj wodę";
            appendProgressInput(form, "Ilość wody (ml)", "amount_ml", { min: 50, max: 2000, step: 50, inputmode: "numeric", required: true, placeholder: "np. 300" });
            addSubmit("Zapisz wodę");
        } else if (destination === "steps") {
            heading.textContent = "Zapisz dzisiejsze kroki";
            appendProgressInput(form, "Liczba kroków", "steps", { min: 0, max: 200000, step: 1, inputmode: "numeric", required: true, placeholder: "np. 7500" });
            const help = document.createElement("p");
            help.className = "tool-help";
            help.textContent = "Ten wpis zapisze ręczną liczbę kroków na dzisiejszy dzień. Kroki z Health Connect są dostępne w Androidzie.";
            form.append(help);
            addSubmit("Zapisz kroki");
        } else if (destination === "measurements") {
            heading.textContent = "Zapisz obwody ciała";
            [["Talia (cm)", "waist_cm"], ["Biodra (cm)", "hips_cm"], ["Klatka (cm)", "chest_cm"], ["Ramię (cm)", "arm_cm"], ["Udo (cm)", "thigh_cm"]]
                .forEach(([label, name]) => appendProgressInput(form, label, name, { min: 10, max: 300, step: 0.1, inputmode: "decimal", placeholder: "—" }));
            addSubmit("Zapisz obwody");
        } else if (destination === "event") {
            heading.textContent = event ? "Zmień cel z datą" : "Dodaj cel z datą";
            appendProgressInput(form, "Nazwa wydarzenia", "event_name", { type: "text", max: 80, value: event?.event_name || "", required: true, placeholder: "np. Wakacje" });
            appendProgressInput(form, "Data wydarzenia", "event_date", { type: "date", value: event?.event_date || "", required: true });
            const goalNote = document.createElement("p");
            goalNote.className = "tool-help";
            goalNote.textContent = `Obliczenie korzysta z zapisanego celu profilu: ${formatWeight(profile?.current_weight_kg)} kg → ${formatWeight(profile?.goal_weight_kg)} kg. Nie zmienia kalorii ani makro.`;
            form.append(goalNote);
            addSubmit("Zapisz cel i oblicz");
            if (event) {
                const remove = document.createElement("button");
                remove.className = "tool-secondary-button wide";
                remove.type = "button";
                remove.dataset.progressEventDelete = "true";
                remove.textContent = "Usuń cel z datą";
                form.append(remove);
            }
        } else {
            card.hidden = true;
            return;
        }
        card.hidden = false;
    }

    function renderWeightProgress(current, chart, profile, weightRows) {
        const allRows = (Array.isArray(weightRows) ? weightRows : [])
            .filter((row) => finiteNumber(row.weight_kg) !== null && Number.isFinite(Date.parse(row.measured_at || "")))
            .sort((a, b) => Date.parse(a.measured_at) - Date.parse(b.measured_at));
        const latest = allRows.at(-1);
        const startValue = finiteNumber(profile?.start_weight_kg);
        const nowValue = finiteNumber(latest?.weight_kg) ?? finiteNumber(profile?.current_weight_kg);
        const goalValue = finiteNumber(profile?.goal_weight_kg);
        current.append(detailStat("Start", startValue === null ? "—" : `${formatWeight(startValue)} kg`));
        current.append(detailStat("Teraz", nowValue === null ? "—" : `${formatWeight(nowValue)} kg`));
        current.append(detailStat("Cel", goalValue === null ? "—" : `${formatWeight(goalValue)} kg`));

        const goalCard = document.createElement("section");
        goalCard.className = "weight-goal-progress";
        const goalHeading = document.createElement("div");
        const goalLabel = document.createElement("b");
        const goalState = document.createElement("span");
        goalLabel.textContent = "Postęp do celu";
        goalHeading.append(goalLabel, goalState);
        const track = document.createElement("div");
        track.className = "progress-track";
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", "Postęp od wagi początkowej do celu");
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        const fill = document.createElement("i");
        const note = document.createElement("p");
        if (startValue !== null && nowValue !== null && goalValue !== null) {
            const fraction = Math.abs(goalValue - startValue) < 0.01
                ? (Math.abs(nowValue - goalValue) < 0.01 ? 1 : 0)
                : (nowValue - startValue) / (goalValue - startValue);
            const percent = Math.max(0, Math.min(100, fraction * 100));
            fill.style.width = `${percent}%`;
            track.setAttribute("aria-valuenow", String(Math.round(percent)));
            goalState.textContent = `${Math.round(percent)}%`;
            const change = nowValue - startValue;
            note.textContent = `Zmiana od początku: ${change > 0 ? "+" : ""}${formatWeight(change)} kg · cel ${formatWeight(goalValue)} kg`;
        } else {
            fill.style.width = "0%";
            track.setAttribute("aria-valuenow", "0");
            goalState.textContent = "—";
            note.textContent = "Uzupełnij wagę początkową, aktualną i cel, aby zobaczyć postęp.";
        }
        track.append(fill);
        goalCard.append(goalHeading, track, note);
        current.append(goalCard);

        chart.replaceChildren();
        const controls = document.createElement("div");
        controls.className = "weight-chart-controls";
        const rangeLabel = document.createElement("label");
        rangeLabel.htmlFor = "weight-chart-range";
        rangeLabel.textContent = "Zakres historii";
        const rangeSelect = document.createElement("select");
        rangeSelect.id = "weight-chart-range";
        rangeSelect.setAttribute("aria-label", "Zakres historii wagi");
        [[30, "Ostatnie 30 dni"], [0, "Cała dostępna historia"]].forEach(([value, label]) => {
            const option = document.createElement("option");
            option.value = String(value);
            option.textContent = label;
            option.selected = Number(value) === activeWeightChartRange;
            rangeSelect.append(option);
        });
        controls.append(rangeLabel, rangeSelect);
        chart.append(controls);

        const cutoff = activeWeightChartRange === 30 ? Date.now() - 30 * 24 * 60 * 60 * 1000 : -Infinity;
        const rows = allRows.filter((row) => Date.parse(row.measured_at) >= cutoff);
        if (!rows.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = activeWeightChartRange === 30
                ? "W ostatnich 30 dniach nie ma zapisanych pomiarów. Wybierz całą historię, aby sprawdzić starsze wpisy."
                : "Historia pomiarów pokaże się po pierwszym zapisie.";
            chart.append(empty);
            return;
        }

        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.classList.add("weight-chart-svg");
        svg.setAttribute("viewBox", "0 0 720 270");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", `Wykres ${rows.length} zapisanych pomiarów wagi`);
        const defs = document.createElementNS(ns, "defs");
        const gradient = document.createElementNS(ns, "linearGradient");
        gradient.id = "weight-chart-fill";
        gradient.setAttribute("x1", "0"); gradient.setAttribute("x2", "0");
        gradient.setAttribute("y1", "0"); gradient.setAttribute("y2", "1");
        const stopA = document.createElementNS(ns, "stop");
        stopA.setAttribute("offset", "0%"); stopA.setAttribute("stop-color", "#ff7b27"); stopA.setAttribute("stop-opacity", ".3");
        const stopB = document.createElementNS(ns, "stop");
        stopB.setAttribute("offset", "100%"); stopB.setAttribute("stop-color", "#ff7b27"); stopB.setAttribute("stop-opacity", "0");
        gradient.append(stopA, stopB); defs.append(gradient); svg.append(defs);
        const values = rows.map((row) => finiteNumber(row.weight_kg));
        let minValue = Math.min(...values), maxValue = Math.max(...values);
        if (maxValue - minValue < 0.2) { minValue -= 0.5; maxValue += 0.5; }
        const left = 48, right = 694, top = 18, bottom = 220;
        const y = (value) => bottom - ((value - minValue) / (maxValue - minValue)) * (bottom - top);
        const linePath = rows.map((row, index) => `${index === 0 ? "M" : "L"} ${left + (rows.length === 1 ? 0 : index * (right - left) / (rows.length - 1))} ${y(Number(row.weight_kg))}`).join(" ");
        [0, 1, 2].forEach((index) => {
            const yPos = top + index * (bottom - top) / 2;
            const grid = document.createElementNS(ns, "line");
            grid.setAttribute("x1", String(left)); grid.setAttribute("x2", String(right));
            grid.setAttribute("y1", String(yPos)); grid.setAttribute("y2", String(yPos)); grid.setAttribute("class", "grid-line");
            const label = document.createElementNS(ns, "text");
            label.setAttribute("x", "2"); label.setAttribute("y", String(yPos + 4));
            label.textContent = formatWeight(maxValue - index * (maxValue - minValue) / 2);
            svg.append(grid, label);
        });
        const axis = document.createElementNS(ns, "line");
        axis.setAttribute("x1", String(left)); axis.setAttribute("x2", String(right));
        axis.setAttribute("y1", String(bottom)); axis.setAttribute("y2", String(bottom)); axis.setAttribute("class", "axis-line");
        svg.append(axis);
        if (rows.length > 1) {
            const area = document.createElementNS(ns, "path");
            area.setAttribute("d", `${linePath} L ${right} ${bottom} L ${left} ${bottom} Z`);
            area.setAttribute("class", "weight-area"); svg.append(area);
            const line = document.createElementNS(ns, "path");
            line.setAttribute("d", linePath); line.setAttribute("class", "weight-line"); svg.append(line);
        }
        rows.forEach((row, index) => {
            const cx = left + (rows.length === 1 ? 0 : index * (right - left) / (rows.length - 1));
            const point = document.createElementNS(ns, "circle");
            point.setAttribute("cx", String(cx)); point.setAttribute("cy", String(y(Number(row.weight_kg))));
            point.setAttribute("r", rows.length > 20 ? "3.5" : "5"); point.setAttribute("class", "weight-point");
            const title = document.createElementNS(ns, "title");
            title.textContent = `${formatDate(row.measured_at, true)} · ${formatWeight(row.weight_kg)} kg`;
            point.append(title); svg.append(point);
        });
        [rows[0], rows.at(-1)].filter(Boolean).forEach((row, index) => {
            const label = document.createElementNS(ns, "text");
            label.setAttribute("x", index === 0 ? String(left) : String(right));
            label.setAttribute("y", "250"); label.setAttribute("text-anchor", index === 0 ? "start" : "end");
            label.textContent = formatDate(row.measured_at);
            svg.append(label);
        });
        chart.append(svg);

        const table = document.createElement("table");
        table.className = "weight-measurement-table";
        const caption = document.createElement("caption");
        caption.className = "visually-hidden";
        caption.textContent = "Zapisane pomiary wagi";
        const thead = document.createElement("thead");
        const header = document.createElement("tr");
        ["Data", "Wpis", "Waga"].forEach((text) => { const th = document.createElement("th"); th.scope = "col"; th.textContent = text; header.append(th); });
        thead.append(header);
        const tbody = document.createElement("tbody");
        [...rows].reverse().forEach((row) => {
            const tr = document.createElement("tr");
            [formatDate(row.measured_at, true), row.source === "manual" ? "Pomiar ręczny" : "Aplikacja", `${formatWeight(row.weight_kg)} kg`].forEach((text) => {
                const td = document.createElement("td"); td.textContent = text; tr.append(td);
            });
            tbody.append(tr);
        });
        table.append(caption, thead, tbody); chart.append(table);
    }

    function bodyScanAngleLabel(angle) {
        return languageText(angle === "front" ? "bodyScanFront" : angle === "side" ? "bodyScanSide" : "bodyScanBack");
    }

    function renderBodyScanPhotoSlots() {
        if (!bodyScanPhotoSlots) return;
        bodyScanPhotoSlots.replaceChildren();
        ["front", "side", "back"].forEach((angle) => {
            const slot = document.createElement("article");
            slot.className = "body-scan-photo-slot";
            const photo = bodyScanPhotos[angle];
            if (photo?.dataUrl) {
                const image = document.createElement("img");
                image.src = photo.dataUrl;
                image.alt = `${bodyScanAngleLabel(angle)} · ${languageText("bodyScanTitle")}`;
                slot.append(image);
            } else {
                const placeholder = document.createElement("div");
                placeholder.className = "body-scan-placeholder";
                placeholder.textContent = languageText("bodyScanPlaceholder");
                slot.append(placeholder);
            }
            const title = document.createElement("strong");
            title.textContent = bodyScanAngleLabel(angle);
            const actions = document.createElement("div");
            actions.className = "body-scan-photo-actions";
            const gallery = document.createElement("button");
            gallery.type = "button";
            gallery.className = "tool-secondary-button";
            gallery.textContent = languageText("bodyScanGallery");
            gallery.addEventListener("click", () => {
                bodyScanPendingAngle = angle;
                if (bodyScanFileInput) { bodyScanFileInput.value = ""; bodyScanFileInput.click(); }
            });
            const camera = document.createElement("button");
            camera.type = "button";
            camera.className = "tool-secondary-button";
            camera.textContent = languageText("bodyScanCamera");
            camera.addEventListener("click", () => void startBodyScanCamera(angle));
            actions.append(gallery, camera);
            slot.append(title, actions);
            bodyScanPhotoSlots.append(slot);
        });
        if (bodyScanAnalyzeButton) {
            const ready = ["front", "side", "back"].every((angle) => Boolean(bodyScanPhotos[angle]?.base64));
            bodyScanAnalyzeButton.disabled = bodyScanBusy || !ready || !bodyScanConsent?.checked;
        }
    }

    function bodyScanDataUrlFromCanvas(source) {
        const sourceWidth = Number(source?.videoWidth || source?.naturalWidth || source?.width);
        const sourceHeight = Number(source?.videoHeight || source?.naturalHeight || source?.height);
        if (!sourceWidth || !sourceHeight) throw new Error("invalid_image_dimensions");
        const scale = Math.min(1, 1024 / Math.max(sourceWidth, sourceHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(sourceWidth * scale));
        canvas.height = Math.max(1, Math.round(sourceHeight * scale));
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) throw new Error("canvas_unavailable");
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(source, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
        const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
        if (base64.length < 100 || base64.length > 2_850_000) throw new Error("image_too_large");
        return { dataUrl, base64 };
    }

    function mealPhotoWritableToday() {
        return Boolean(activeUserId) && diarySummaryAvailable && selectedDiaryDate === userLocalToday() && diaryDayState?.dataset.state !== "closed";
    }

    function updateMealPhotoControls() {
        const writable = mealPhotoWritableToday();
        const hasPhoto = Boolean(mealPhotoBase64);
        if (mealPhotoOpenCameraButton) mealPhotoOpenCameraButton.disabled = mealPhotoBusy || mealPhotoSaving || !writable;
        if (mealPhotoOpenGalleryButton) mealPhotoOpenGalleryButton.disabled = mealPhotoBusy || mealPhotoSaving || !writable;
        if (mealPhotoEntryCloseButton) mealPhotoEntryCloseButton.disabled = mealPhotoBusy || mealPhotoSaving;
        if (mealPhotoCaptureButton) mealPhotoCaptureButton.disabled = mealPhotoBusy || mealPhotoSaving;
        if (mealPhotoCameraCancelButton) mealPhotoCameraCancelButton.disabled = mealPhotoBusy || mealPhotoSaving;
        if (mealPhotoRemoveButton) mealPhotoRemoveButton.disabled = mealPhotoBusy || mealPhotoSaving;
        if (mealPhotoNote) mealPhotoNote.disabled = mealPhotoBusy || mealPhotoSaving || !writable;
        if (mealPhotoConsent) mealPhotoConsent.disabled = mealPhotoBusy || mealPhotoSaving || !writable;
        if (mealPhotoAnalyzeButton) mealPhotoAnalyzeButton.disabled = mealPhotoBusy || mealPhotoSaving || !hasPhoto || !mealPhotoConsent?.checked || !writable;
        if (mealPhotoReviewSaveButton) mealPhotoReviewSaveButton.disabled = mealPhotoBusy || mealPhotoSaving || !mealPhotoEstimate.length || !writable;
        if (!writable && mealPhotoStatus && !mealPhotoBusy && hasPhoto) mealPhotoStatus.textContent = languageText("diaryReadOnly");
    }

    function mealPhotoNutrition(item) {
        const grams = finiteNumber(item?.grams);
        const per100 = {
            calories: finiteNumber(item?.calories_per_100g),
            protein: finiteNumber(item?.protein_per_100g),
            fat: finiteNumber(item?.fat_per_100g),
            carbs: finiteNumber(item?.carbs_per_100g),
            fiber: finiteNumber(item?.fiber_per_100g)
        };
        if (grams === null || grams <= 0 || Object.values(per100).some((value) => value === null)) {
            return { calories: null, protein: null, fat: null, carbs: null, fiber: null };
        }
        return Object.fromEntries(Object.entries(per100).map(([key, value]) => [key, Math.round(value * grams) / 100]));
    }

    function mealPhotoTotals() {
        if (!mealPhotoEstimate.length) return { calories: null, protein: null, fat: null, carbs: null, fiber: null };
        const total = { calories: 0, protein: 0, fat: 0, carbs: 0, fiber: 0 };
        for (const item of mealPhotoEstimate) {
            const values = mealPhotoNutrition(item);
            if (Object.values(values).some((value) => value === null)) return { calories: null, protein: null, fat: null, carbs: null, fiber: null };
            Object.keys(total).forEach((key) => { total[key] += values[key]; });
        }
        return total;
    }

    function mealPhotoDisplayValue(key, value) {
        if (!Number.isFinite(value)) return "—";
        return key === "calories" ? `${formatNumber(value)} kcal` : `${formatMacro(value)} g`;
    }

    function renderMealPhotoTotals() {
        const total = mealPhotoTotals();
        setText("meal-photo-total-calories", mealPhotoDisplayValue("calories", total.calories));
        setText("meal-photo-total-protein", mealPhotoDisplayValue("protein", total.protein));
        setText("meal-photo-total-fat", mealPhotoDisplayValue("fat", total.fat));
        setText("meal-photo-total-carbs", mealPhotoDisplayValue("carbs", total.carbs));
        setText("meal-photo-total-fiber", mealPhotoDisplayValue("fiber", total.fiber));
        if (mealPhotoQuota) {
            mealPhotoQuota.textContent = mealPhotoDailyLimit === null || mealPhotoRemainingToday === null
                ? ""
                : `${languageText("mealPhotoRemaining")}: ${formatNumber(mealPhotoRemainingToday)}/${formatNumber(mealPhotoDailyLimit)}`;
        }
        mealPhotoEstimate.forEach((item, index) => {
            const summary = mealPhotoReviewList?.querySelector(`[data-meal-photo-summary="${index}"]`);
            if (!summary) return;
            const values = mealPhotoNutrition(item);
            summary.textContent = `${languageText("mealPhotoCalories")}: ${mealPhotoDisplayValue("calories", values.calories)} · ${languageText("mealPhotoProtein")}: ${mealPhotoDisplayValue("protein", values.protein)} · ${languageText("mealPhotoFat")}: ${mealPhotoDisplayValue("fat", values.fat)} · ${languageText("mealPhotoCarbs")}: ${mealPhotoDisplayValue("carbs", values.carbs)} · ${languageText("mealPhotoFiber")}: ${mealPhotoDisplayValue("fiber", values.fiber)}`;
        });
    }

    function renderMealPhotoReview() {
        if (!mealPhotoReviewList) return;
        mealPhotoReviewList.replaceChildren();
        mealPhotoEstimate.forEach((item, index) => {
            const card = document.createElement("article");
            card.className = "meal-photo-review-item";
            const fields = document.createElement("div");
            fields.className = "meal-photo-review-fields";
            const nameLabel = document.createElement("label");
            nameLabel.textContent = languageText("mealPhotoIngredient");
            const name = document.createElement("input");
            name.type = "text";
            name.maxLength = 120;
            name.value = item.name;
            name.dataset.mealPhotoName = String(index);
            name.setAttribute("aria-label", `${languageText("mealPhotoIngredient")} ${index + 1}`);
            const gramsLabel = document.createElement("label");
            gramsLabel.textContent = languageText("mealPhotoPortion");
            const grams = document.createElement("input");
            grams.type = "number";
            grams.min = "1";
            grams.max = "3000";
            grams.step = "1";
            grams.inputMode = "decimal";
            grams.value = String(item.grams);
            grams.dataset.mealPhotoGrams = String(index);
            grams.setAttribute("aria-label", `${languageText("mealPhotoPortion")} ${index + 1}`);
            nameLabel.append(name);
            gramsLabel.append(grams);
            fields.append(nameLabel, gramsLabel);
            const summary = document.createElement("p");
            summary.className = "meal-photo-item-summary";
            summary.dataset.mealPhotoSummary = String(index);
            const actions = document.createElement("div");
            actions.className = "meal-photo-item-actions";
            if (mealPhotoEstimate.length > 1) {
                const remove = document.createElement("button");
                remove.type = "button";
                remove.className = "meal-photo-remove-ingredient";
                remove.dataset.mealPhotoRemove = String(index);
                remove.textContent = languageText("mealPhotoRemoveIngredient");
                actions.append(remove);
            }
            card.append(fields, summary, actions);
            mealPhotoReviewList.append(card);
        });
        renderMealPhotoTotals();
        updateMealPhotoControls();
    }

    function mealPhotoErrorMessage(code) {
        const normalized = String(code || "").toLowerCase();
        if (normalized.includes("daily_limit_reached") || normalized.includes("quota_exhausted")) return languageText("mealPhotoQuota");
        if (normalized === "pro_required" || normalized.includes("premium_required")) return languageText("mealPhotoProRequired");
        if (normalized.includes("meal_photo_estimate_invalid")) return languageText("mealPhotoEstimateInvalid");
        if (normalized.includes("invalid_meal_photo")) return languageText("mealPhotoImageError");
        if (normalized.includes("generation_quota_unavailable")) return languageText("diaryUnavailable");
        return languageText("mealPhotoUnavailable");
    }

    function stopMealPhotoCamera() {
        mealPhotoCameraStream?.getTracks?.().forEach((track) => track.stop());
        mealPhotoCameraStream = null;
        if (mealPhotoCameraVideo) mealPhotoCameraVideo.srcObject = null;
        if (mealPhotoCameraPanel) mealPhotoCameraPanel.hidden = true;
    }

    function clearMealPhotoState({ clearStatus = true } = {}) {
        mealPhotoSequence += 1;
        stopMealPhotoCamera();
        if (mealPhotoObjectUrl) URL.revokeObjectURL(mealPhotoObjectUrl);
        mealPhotoObjectUrl = null;
        mealPhotoBase64 = null;
        mealPhotoEstimate = [];
        mealPhotoRemainingToday = null;
        mealPhotoDailyLimit = null;
        mealPhotoBusy = false;
        mealPhotoSaving = false;
        if (mealPhotoFileInput) mealPhotoFileInput.value = "";
        if (mealPhotoPreviewImage) mealPhotoPreviewImage.removeAttribute("src");
        if (mealPhotoPreview) mealPhotoPreview.hidden = true;
        if (mealPhotoFileName) mealPhotoFileName.textContent = "";
        if (mealPhotoConsent) mealPhotoConsent.checked = false;
        if (mealPhotoNote) mealPhotoNote.value = "";
        if (mealPhotoReviewDialog?.open) mealPhotoReviewDialog.close();
        if (mealPhotoReviewList) mealPhotoReviewList.replaceChildren();
        if (clearStatus) setToolStatus("meal-photo-status", "");
        setToolStatus("meal-photo-review-status", "");
        renderMealPhotoTotals();
        updateMealPhotoControls();
    }

    async function prepareMealPhoto(file) {
        if (!file) return;
        if (!String(file.type || "").startsWith("image/")) {
            setToolStatus("meal-photo-status", languageText("mealPhotoImageType"), "error");
            if (mealPhotoFileInput) mealPhotoFileInput.value = "";
            return;
        }
        if (file.size > 24_000_000) {
            setToolStatus("meal-photo-status", languageText("mealPhotoImageLarge"), "error");
            if (mealPhotoFileInput) mealPhotoFileInput.value = "";
            return;
        }
        const note = String(mealPhotoNote?.value || "");
        clearMealPhotoState({ clearStatus: false });
        if (mealPhotoNote) mealPhotoNote.value = note;
        const sequence = mealPhotoSequence;
        mealPhotoBusy = true;
        updateMealPhotoControls();
        setToolStatus("meal-photo-status", languageText("mealPhotoPreparing"));
        const objectUrl = URL.createObjectURL(file);
        mealPhotoObjectUrl = objectUrl;
        try {
            const image = new Image();
            image.decoding = "async";
            image.src = objectUrl;
            if (typeof image.decode === "function") await image.decode();
            else await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; });
            if (sequence !== mealPhotoSequence) return;
            const width = Number(image.naturalWidth || image.width);
            const height = Number(image.naturalHeight || image.height);
            if (!width || !height) throw new Error("invalid_image_dimensions");
            let encoded = null;
            for (const maxSide of [1280, 1024, 768]) {
                const scale = Math.min(1, maxSide / Math.max(width, height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.max(1, Math.round(width * scale));
                canvas.height = Math.max(1, Math.round(height * scale));
                const context = canvas.getContext("2d", { alpha: false });
                if (!context) throw new Error("canvas_unavailable");
                context.fillStyle = "#fff";
                context.fillRect(0, 0, canvas.width, canvas.height);
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
                for (const quality of [0.78, 0.65, 0.55]) {
                    const dataUrl = canvas.toDataURL("image/jpeg", quality);
                    const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
                    if (base64.length >= 100 && base64.length <= 2_850_000) {
                        encoded = { dataUrl, base64 };
                        break;
                    }
                }
                if (encoded) break;
            }
            if (!encoded) throw new Error("image_too_large");
            mealPhotoBase64 = encoded.base64;
            if (mealPhotoPreviewImage) mealPhotoPreviewImage.src = objectUrl;
            if (mealPhotoPreview) mealPhotoPreview.hidden = false;
            if (mealPhotoFileName) mealPhotoFileName.textContent = String(file.name || "meal-photo.jpg").slice(0, 100);
            if (mealPhotoConsent) mealPhotoConsent.checked = false;
            setToolStatus("meal-photo-status", "");
        } catch (error) {
            if (sequence === mealPhotoSequence) {
                if (mealPhotoObjectUrl) URL.revokeObjectURL(mealPhotoObjectUrl);
                mealPhotoObjectUrl = null;
                mealPhotoBase64 = null;
                if (mealPhotoFileInput) mealPhotoFileInput.value = "";
                setToolStatus("meal-photo-status", error?.message === "image_too_large" ? languageText("mealPhotoImageLarge") : languageText("mealPhotoImageError"), "error");
            }
        } finally {
            if (sequence === mealPhotoSequence) {
                mealPhotoBusy = false;
                updateMealPhotoControls();
            }
        }
    }

    async function openMealPhotoCamera() {
        if (mealPhotoBusy || mealPhotoSaving || !mealPhotoWritableToday()) return;
        if (!window.isSecureContext) {
            setToolStatus("meal-photo-status", languageText("mealPhotoCameraHttps"), "error");
            return;
        }
        if (!navigator.mediaDevices?.getUserMedia) {
            setToolStatus("meal-photo-status", languageText("mealPhotoCameraUnavailable"), "error");
            return;
        }
        stopMealPhotoCamera();
        setToolStatus("meal-photo-status", languageText("mealPhotoCameraStart"));
        try {
            mealPhotoCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
            if (mealPhotoCameraVideo) {
                mealPhotoCameraVideo.srcObject = mealPhotoCameraStream;
                await mealPhotoCameraVideo.play().catch(() => {});
            }
            if (mealPhotoCameraPanel) mealPhotoCameraPanel.hidden = false;
            setToolStatus("meal-photo-status", languageText("mealPhotoCameraActive"));
        } catch (error) {
            stopMealPhotoCamera();
            const denied = ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(error?.name);
            setToolStatus("meal-photo-status", languageText(denied ? "mealPhotoCameraDenied" : "mealPhotoCameraError"), "error");
        }
    }

    function captureMealPhoto() {
        if (!mealPhotoCameraVideo || !mealPhotoCameraStream || mealPhotoBusy || mealPhotoSaving) return;
        try {
            const { dataUrl, base64 } = bodyScanDataUrlFromCanvas(mealPhotoCameraVideo);
            const note = String(mealPhotoNote?.value || "");
            clearMealPhotoState({ clearStatus: false });
            if (mealPhotoNote) mealPhotoNote.value = note;
            mealPhotoBase64 = base64;
            if (mealPhotoPreviewImage) mealPhotoPreviewImage.src = dataUrl;
            if (mealPhotoPreview) mealPhotoPreview.hidden = false;
            if (mealPhotoFileName) mealPhotoFileName.textContent = "camera.jpg";
            setToolStatus("meal-photo-status", "");
        } catch (error) {
            setToolStatus("meal-photo-status", languageText(error?.message === "image_too_large" ? "mealPhotoImageLarge" : "mealPhotoCameraError"), "error");
        } finally {
            stopMealPhotoCamera();
            updateMealPhotoControls();
        }
    }

    async function analyzeMealPhoto() {
        if (mealPhotoBusy || !client || !activeUserId) return;
        if (!mealPhotoWritableToday()) {
            setToolStatus("meal-photo-status", languageText("diaryReadOnly"), "error");
            return;
        }
        if (!mealPhotoBase64) {
            setToolStatus("meal-photo-status", languageText("mealPhotoChooseImage"), "error");
            return;
        }
        if (!mealPhotoConsent?.checked) {
            setToolStatus("meal-photo-status", languageText("mealPhotoConsentRequired"), "error");
            mealPhotoConsent?.focus();
            return;
        }
        const sequence = ++mealPhotoSequence;
        const userId = activeUserId;
        const imageBase64 = mealPhotoBase64;
        mealPhotoBusy = true;
        if (mealPhotoConsent) mealPhotoConsent.checked = false;
        updateMealPhotoControls();
        setToolStatus("meal-photo-status", languageText("mealPhotoAnalyzing"));
        try {
            const { data, error } = await client.functions.invoke("meal-photo-analysis", {
                body: { image_base64: imageBase64, language: currentLanguage, note: String(mealPhotoNote?.value || "").trim().slice(0, 300) }
            });
            if (sequence !== mealPhotoSequence || userId !== activeUserId) return;
            if (error || data?.error) throw new Error(await edgeFunctionErrorCode(error, data));
            const analysis = data?.analysis;
            if (!Array.isArray(analysis?.ingredients) || analysis.ingredients.length < 1 || analysis.ingredients.length > 10) throw new Error("invalid_estimate");
            const checked = analysis.ingredients.map((item) => {
                const name = typeof item?.name === "string" ? item.name.trim().slice(0, 120) : "";
                const grams = finiteNumber(item?.grams);
                const values = ["calories_per_100g", "protein_per_100g", "fat_per_100g", "carbs_per_100g", "fiber_per_100g"].map((key) => finiteNumber(item?.[key]));
                if (name.length < 2 || grams === null || grams < 1 || grams > 3000 || values.some((value) => value === null || value < 0) || values[0] > 1000 || values.slice(1).some((value) => value > 100)) throw new Error("invalid_estimate");
                return {
                    name, grams,
                    calories_per_100g: values[0], protein_per_100g: values[1], fat_per_100g: values[2],
                    carbs_per_100g: values[3], fiber_per_100g: values[4]
                };
            });
            mealPhotoEstimate = checked;
            mealPhotoRemainingToday = finiteNumber(analysis.remaining_today);
            mealPhotoDailyLimit = finiteNumber(analysis.daily_limit);
            // The base64 photo is released as soon as the one-time analysis completes.
            mealPhotoBase64 = null;
            mealPhotoConsent.checked = false;
            renderMealPhotoReview();
            setToolStatus("meal-photo-status", "");
            setToolStatus("meal-photo-review-status", "");
            if (mealPhotoEntryDialog?.open) mealPhotoEntryDialog.close();
            if (!mealPhotoReviewDialog?.open) mealPhotoReviewDialog?.showModal?.();
        } catch (error) {
            if (sequence !== mealPhotoSequence || userId !== activeUserId) return;
            const code = String(error?.message || "");
            console.warn("Meal photo analysis failed", code || "unknown_error");
            const consentRetry = code.includes("daily_limit_reached") || code === "pro_required" ? "" : ` ${languageText("mealPhotoRetryConsent")}`;
            setToolStatus("meal-photo-status", `${mealPhotoErrorMessage(code)}${consentRetry}`, "error");
            if (code.includes("daily_limit_reached") || code === "pro_required") await refreshPremiumSnapshot({ force: true });
        } finally {
            if (sequence === mealPhotoSequence && userId === activeUserId) {
                mealPhotoBusy = false;
                updateMealPhotoControls();
            }
        }
    }

    async function saveAiEstimatedMeal() {
        if (mealPhotoSaving || !client || !activeUserId || !mealPhotoEstimate.length) return;
        if (!mealPhotoWritableToday()) {
            setToolStatus("meal-photo-review-status", languageText("diaryReadOnly"), "error");
            return;
        }
        const items = mealPhotoEstimate.map((item) => ({ ...item, name: String(item.name || "").trim(), grams: finiteNumber(item.grams) }));
        if (items.some((item) => item.name.length < 2 || item.name.length > 120 || item.grams === null || item.grams < 1 || item.grams > 3000)) {
            setToolStatus("meal-photo-review-status", languageText("mealPhotoInvalidFields"), "error");
            mealPhotoReviewList?.querySelector("input")?.focus();
            return;
        }
        const userId = activeUserId;
        const sequence = mealPhotoSequence;
        mealPhotoSaving = true;
        updateMealPhotoControls();
        setText("meal-photo-review-save", languageText("mealPhotoSaving"));
        setToolStatus("meal-photo-review-status", languageText("mealPhotoSaving"));
        try {
            const { error } = await client.rpc("log_ai_estimated_meal", {
                p_meal_type: selectedManualMealType,
                p_items: items,
                p_eaten_at: new Date().toISOString()
            });
            if (userId !== activeUserId) return;
            if (error) throw error;
            if (sequence !== mealPhotoSequence) {
                void refreshMealViews(selectedMealPlanDay);
                return;
            }
            if (mealPhotoReviewDialog?.open) mealPhotoReviewDialog.close();
            clearMealPhotoState({ clearStatus: false });
            const refreshed = await refreshMealViews(selectedMealPlanDay);
            setToolStatus("meal-photo-status", languageText("mealPhotoSaved"), "success");
            if (!refreshed) setToolStatus("meals-message", languageText("mealPhotoSaveFailed"), "error");
            void refreshPremiumSnapshot({ force: true });
        } catch (error) {
            if (userId !== activeUserId || sequence !== mealPhotoSequence) return;
            console.warn("AI-estimated meal could not be saved", String(error?.message || "unknown_error"));
            setToolStatus("meal-photo-review-status", languageText("mealPhotoSaveFailed"), "error");
        } finally {
            if (userId === activeUserId && sequence === mealPhotoSequence) {
                mealPhotoSaving = false;
                updateMealPhotoControls();
            }
        }
    }

    async function processBodyScanFile(file, angle) {
        if (!file || !angle) return;
        if (!String(file.type || "").startsWith("image/")) {
            setText("body-scan-status", languageText("bodyScanErrorImage"));
            return;
        }
        setText("body-scan-status", languageText("diaryLoading"));
        let temporaryUrl = null;
        try {
            temporaryUrl = URL.createObjectURL(file);
            const image = new Image();
            image.decoding = "async";
            image.src = temporaryUrl;
            if (typeof image.decode === "function") await image.decode();
            else await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; });
            bodyScanPhotos[angle] = bodyScanDataUrlFromCanvas(image);
            renderBodyScanPhotoSlots();
            setText("body-scan-status", "");
        } catch {
            setText("body-scan-status", languageText("bodyScanErrorImage"));
        } finally {
            if (temporaryUrl) URL.revokeObjectURL(temporaryUrl);
            if (bodyScanFileInput) bodyScanFileInput.value = "";
        }
    }

    async function startBodyScanCamera(angle) {
        bodyScanPendingAngle = angle;
        if (!window.isSecureContext) {
            setText("body-scan-status", languageText("bodyScanNeedsHttps"));
            return;
        }
        if (!navigator.mediaDevices?.getUserMedia) {
            setText("body-scan-status", languageText("bodyScanCameraUnavailable"));
            return;
        }
        stopBodyScanCamera();
        setText("body-scan-status", languageText("bodyScanCameraStart"));
        try {
            bodyScanCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
            if (bodyScanCameraVideo) {
                bodyScanCameraVideo.srcObject = bodyScanCameraStream;
                await bodyScanCameraVideo.play().catch(() => {});
            }
            if (bodyScanCameraPanel) bodyScanCameraPanel.hidden = false;
            setText("body-scan-status", languageText("bodyScanCameraLabel"));
        } catch (error) {
            stopBodyScanCamera();
            const denied = ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(error?.name);
            setText("body-scan-status", denied ? languageText("bodyScanCameraDenied") : languageText("bodyScanCameraUnavailable"));
        }
    }

    function stopBodyScanCamera() {
        bodyScanCameraStream?.getTracks?.().forEach((track) => track.stop());
        bodyScanCameraStream = null;
        if (bodyScanCameraVideo) bodyScanCameraVideo.srcObject = null;
        if (bodyScanCameraPanel) bodyScanCameraPanel.hidden = true;
    }

    function captureBodyScanPhoto() {
        if (!bodyScanCameraVideo || !bodyScanPendingAngle || !bodyScanCameraStream) return;
        try {
            bodyScanPhotos[bodyScanPendingAngle] = bodyScanDataUrlFromCanvas(bodyScanCameraVideo);
            renderBodyScanPhotoSlots();
            setText("body-scan-status", "");
        } catch {
            setText("body-scan-status", languageText("bodyScanCameraUnavailable"));
        } finally {
            stopBodyScanCamera();
        }
    }

    function clearBodyScanPhotos({ preserveResult = false } = {}) {
        bodyScanPhotos = { front: null, side: null, back: null };
        bodyScanPendingAngle = null;
        if (bodyScanFileInput) bodyScanFileInput.value = "";
        if (bodyScanConsent) bodyScanConsent.checked = false;
        stopBodyScanCamera();
        renderBodyScanPhotoSlots();
        if (!preserveResult) {
            const result = document.getElementById("body-scan-result");
            if (result) { result.hidden = true; result.replaceChildren(); }
        }
    }

    function closeHomeBrandMenu(restoreFocus = false) {
        if (!homeBrandMenu || !homeBrandMenuButton) return;
        homeBrandMenu.hidden = true;
        homeBrandMenuButton.setAttribute("aria-expanded", "false");
        if (restoreFocus) homeBrandMenuButton.focus();
    }

    function openShortcutDrawer() {
        if (!appView || appView.hidden || !shortcutDrawer || shortcutDrawer.classList.contains("open")) return;
        setShortcutCalculatorPanel(false);
        shortcutPreviousFocus = document.activeElement;
        shortcutDrawer.classList.add("open");
        shortcutDrawer.removeAttribute("inert");
        shortcutDrawer.setAttribute("aria-hidden", "false");
        shortcutHandle?.setAttribute("aria-expanded", "true");
        shortcutScrim.hidden = false;
        shortcutHandle?.setAttribute("aria-label", languageText("closeShortcuts"));
        shortcutHistoryEntry = true;
        window.history.pushState({ ...(window.history.state || {}), pwdShortcutOpen: true }, "", window.location.href);
        updateActiveShortcut();
        shortcutDrawer.querySelector("button")?.focus();
    }

    function closeShortcutDrawer({ restoreFocus = true, clearHistory = true } = {}) {
        if (!shortcutDrawer?.classList.contains("open")) return;
        shortcutDrawer.classList.remove("open");
        shortcutDrawer.setAttribute("inert", "");
        shortcutDrawer.setAttribute("aria-hidden", "true");
        shortcutHandle?.setAttribute("aria-expanded", "false");
        shortcutScrim.hidden = true;
        shortcutHandle?.setAttribute("aria-label", languageText("openShortcuts"));
        const hadHistoryEntry = shortcutHistoryEntry;
        shortcutHistoryEntry = false;
        if (clearHistory && hadHistoryEntry) window.history.back();
        if (restoreFocus) shortcutPreviousFocus?.focus?.();
        shortcutPreviousFocus = null;
    }

    function updateActiveShortcut() {
        const active = currentAppRoute === "coach" && activeCoachSection === "support" ? "support"
            : currentAppRoute === "progress" && activeProgressSection === "challenges" ? "challenges"
                : currentAppRoute === "progress" && activeProgressSection === "przemala" ? "team-challenge"
                    : currentAppRoute === "progress" && activeProgressSection === "community" ? "community" : "";
        document.querySelectorAll("[data-shortcut]").forEach((button) => {
            const selected = button.dataset.shortcut === active;
            button.classList.toggle("active", selected);
            if (selected) button.setAttribute("aria-current", "page");
            else button.removeAttribute("aria-current");
        });
    }

    function openWatchPanel() {
        if (!webWatchScreen) return;
        renderWatchPanelCopy();
        webWatchScreen.hidden = false;
        document.body.classList.add("watch-modal-open");
        appView?.setAttribute("inert", "");
        watchPanelHistoryEntry = true;
        window.history.pushState({ ...(window.history.state || {}), pwdWatchPanel: true }, "", window.location.href);
        webWatchScreen.querySelector(".web-watch-close")?.focus();
    }

    function closeWatchPanel({ clearHistory = true } = {}) {
        if (!webWatchScreen || webWatchScreen.hidden) return;
        const hadHistoryEntry = watchPanelHistoryEntry;
        watchPanelHistoryEntry = false;
        webWatchScreen.hidden = true;
        document.body.classList.remove("watch-modal-open");
        appView?.removeAttribute("inert");
        if (clearHistory && hadHistoryEntry) window.history.back();
        shortcutHandle?.focus?.();
    }

    function activateShortcut(shortcut) {
        shortcutHistoryEntry = false;
        window.history.replaceState({ ...(window.history.state || {}), pwdShortcutOpen: false }, "", window.location.href);
        closeShortcutDrawer({ restoreFocus: false, clearHistory: false });
        const routes = {
            diary: "meals/diary", fridge: "fridge", "body-scan": "progress/body-scan",
            coach: "coach", support: "support-chat", challenges: "progress/challenges",
            "team-challenge": "progress/przemala", community: "progress/community"
        };
        const trainingSection = shortcut === "training-atlas" ? "atlas" : shortcut === "training-journal" ? "history" : null;
        if (trainingSection) {
            navigateTo("training");
            window.requestAnimationFrame(() => window.PWD_TRAINING_WEB?.openSection?.(trainingSection));
            return;
        }
        if (shortcut === "watch") {
            openWatchPanel();
            return;
        }
        if (routes[shortcut]) navigateTo(routes[shortcut]);
    }

    function setShortcutCalculatorPanel(open) {
        if (!shortcutCalculatorPanel || !shortcutMainLinks) return;
        shortcutCalculatorPanel.hidden = !open;
        shortcutMainLinks.hidden = open;
        shortcutDrawer?.classList.toggle("calculator-mode", open);
        shortcutDrawer?.querySelector('[data-shortcut="calculators"]')?.setAttribute("aria-expanded", String(open));
        const drawerTitle = shortcutDrawer?.querySelector(":scope > .eyebrow");
        const title = languageText(open ? "calculatorTitle" : "shortcutsTitle");
        if (drawerTitle) drawerTitle.textContent = title.toLocaleUpperCase(currentLocale());
        shortcutDrawer?.setAttribute("aria-label", title);
        const backLabel = shortcutDrawer?.querySelector("[data-shortcut-back] span");
        if (backLabel) backLabel.textContent = languageText("shortcutBack");
        if (open) updateShortcutCalculators();
    }

    function updateShortcutCalculators() {
        if (!shortcutEnergyForm) return;
        const age = Number(shortcutEnergyForm.elements.age.value);
        const height = Number(String(shortcutEnergyForm.elements.height.value || "").trim().replace(",", "."));
        const weight = Number(String(shortcutEnergyForm.elements.weight.value || "").trim().replace(",", "."));
        const sex = shortcutEnergyForm.elements.sex.value;
        const activity = Number(shortcutEnergyForm.elements.activity.value);
        const valid = Number.isFinite(age) && age >= 18 && age <= 100
            && Number.isFinite(height) && height >= 130 && height <= 220
            && Number.isFinite(weight) && weight >= 35 && weight <= 300
            && (sex === "male" || sex === "female") && Number.isFinite(activity);
        const rmrElement = document.getElementById("shortcut-energy-rmr");
        const tdeeElement = document.getElementById("shortcut-energy-tdee");
        if (!valid) {
            if (rmrElement) rmrElement.textContent = "—";
            if (tdeeElement) tdeeElement.textContent = "—";
            return;
        }
        const rmr = Math.round(10 * weight + 6.25 * height - 5 * age + (sex === "male" ? 5 : -161));
        const tdee = Math.round(rmr * activity);
        const format = (value) => `${new Intl.NumberFormat("pl-PL").format(value)} kcal`;
        if (rmrElement) rmrElement.textContent = format(rmr);
        if (tdeeElement) tdeeElement.textContent = format(tdee);
    }

    function updateShortcutOneRm() {
        const weightInput = document.getElementById("shortcut-1rm-weight");
        const repsInput = document.getElementById("shortcut-1rm-reps");
        if (!weightInput || !repsInput) return;
        const weight = Number(String(weightInput.value || "").trim().replace(",", "."));
        const reps = Number(repsInput.value);
        const valid = Number.isFinite(weight) && weight > 0 && weight <= 1000 && Number.isInteger(reps) && reps >= 1 && reps <= 20;
        const epleyElement = document.getElementById("shortcut-1rm-epley");
        const brzyckiElement = document.getElementById("shortcut-1rm-brzycki");
        const loadsElement = document.getElementById("shortcut-1rm-loads");
        if (!valid) {
            if (epleyElement) epleyElement.textContent = "—";
            if (brzyckiElement) brzyckiElement.textContent = "—";
            if (loadsElement) loadsElement.textContent = "Wpisz ciężar i 1–20 powtórzeń.";
            return;
        }
        const epley = reps === 1 ? weight : weight * (1 + reps / 30);
        const brzycki = reps === 1 ? weight : weight * 36 / (37 - reps);
        const format = (value) => `${new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 1 }).format(value)} kg`;
        if (epleyElement) epleyElement.textContent = format(epley);
        if (brzyckiElement) brzyckiElement.textContent = format(brzycki);
        if (loadsElement) loadsElement.textContent = [60, 70, 80, 90].map((percent) => `${percent}%: ${format(epley * percent / 100)}`).join(" · ");
    }

    function openWebCalculator(name) {
        if (!webCalculatorScreen || !shortcutDrawer) return;
        shortcutHistoryEntry = false;
        window.history.replaceState({ ...(window.history.state || {}), pwdShortcutOpen: false }, "", window.location.href);
        closeShortcutDrawer({ restoreFocus: false, clearHistory: false });
        activeWebCalculator = name;
        webCalculatorScreen.hidden = false;
        webCalculatorScreen.querySelectorAll("[data-calculator-tool]").forEach((section) => {
            section.hidden = section.dataset.calculatorTool !== name;
        });
        const titles = {
            energy: "Kalkulator zapotrzebowania", "one-rm": "Kalkulator ciężaru maksymalnego",
            strength: "Poziom siły", running: "Kalkulator poziomu biegowego",
            cycling: "Kalkulator kolarski", swimming: "Kalkulator pływania"
        };
        const title = document.getElementById("web-calculator-title");
        if (title) title.textContent = titles[name] || "Kalkulator";
        webCalculatorHistoryEntry = true;
        window.history.pushState({ ...(window.history.state || {}), pwdCalculator: name }, "", window.location.href);
        if (name === "energy") { updateShortcutCalculators(); shortcutEnergyForm?.elements?.age?.focus(); }
        if (name === "one-rm") { updateShortcutOneRm(); document.getElementById("shortcut-1rm-weight")?.focus(); }
        if (name === "running") {
            renderRunningHistory();
            void loadRunningDatasets();
            updateRunningCalculator();
            webRunningForm?.elements?.distance?.focus();
        }
        if (name === "swimming") {
            setSwimmingTab("result");
            updateSwimmingResult();
            updateSwimmingCss();
        }
        if (name === "cycling") {
            const date = webCyclingForm?.elements?.date;
            if (date && !date.value) {
                const now = new Date();
                date.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
            }
            cyclingHasCalculated = false;
            setCyclingTab("ride");
            updateCyclingCalculator();
            updateCyclingPower();
            renderCyclingHistory();
        }
        if (name === "strength") {
            strengthCurrentResult = null;
            strengthRankData = null;
            strengthStandardsData = null;
            strengthPopulation = "gym";
            setStrengthPopulation("gym");
            void loadStrengthExercises();
            renderStrengthHistory();
            document.getElementById("web-strength-status").textContent = "";
            document.getElementById("web-strength-results").hidden = true;
        }
    }

    function closeWebCalculator({ clearHistory = true } = {}) {
        if (!webCalculatorScreen || webCalculatorScreen.hidden) return;
        const hadHistoryEntry = webCalculatorHistoryEntry;
        webCalculatorHistoryEntry = false;
        activeWebCalculator = null;
        webCalculatorScreen.hidden = true;
        if (clearHistory && hadHistoryEntry) window.history.back();
        shortcutHandle?.focus?.();
    }

    async function loadRunningDatasets() {
        if (!runningDatasetsPromise) {
            runningDatasetsPromise = Promise.all([
                fetch("./assets/running_reference_percentiles.json", { cache: "force-cache" }).then((response) => {
                    if (!response.ok) throw new Error("Nie udało się pobrać danych zawodów.");
                    return response.json();
                }),
                fetch("./assets/running_age_grade_2025.json", { cache: "force-cache" }).then((response) => {
                    if (!response.ok) throw new Error("Nie udało się pobrać norm Age Grade.");
                    return response.json();
                })
            ]).catch((error) => { runningDatasetsPromise = null; throw error; });
        }
        try {
            window.webRunningDatasets = await runningDatasetsPromise;
            updateRunningCalculator();
        } catch {
            if (webRunningStatus) webRunningStatus.textContent = "Nie udało się wczytać danych porównawczych. Tempo i prognozy nadal działają.";
        }
    }

    function runningAgeBand(age) {
        if (!Number.isInteger(age) || age < 18 || age > 89) return null;
        if (age <= 24) return "18-24";
        const start = 25 + Math.floor((age - 25) / 5) * 5;
        return `${start}-${start + 4}`;
    }

    function runningPercentile(group, seconds, minimumSampleSize, minimumEditions) {
        if (!group || group.sampleSize < minimumSampleSize || group.editionCount < minimumEditions || !Array.isArray(group.histogram)) return null;
        let slower = 0;
        let tied = 0;
        group.histogram.forEach(([binSeconds, frequency]) => {
            if (binSeconds > seconds) slower += frequency;
            else if (binSeconds === seconds) tied += frequency;
        });
        return { value: Math.max(0, Math.min(100, (slower + tied / 2) / group.sampleSize * 100)), sampleSize: group.sampleSize, editions: group.editionCount, years: group.yearRange };
    }

    function formatRunningTime(totalSeconds) {
        const rounded = Math.max(0, Math.round(totalSeconds));
        const hours = Math.floor(rounded / 3600);
        const minutes = Math.floor((rounded % 3600) / 60);
        const seconds = rounded % 60;
        return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}` : `${minutes}:${String(seconds).padStart(2, "0")}`;
    }

    function runningTimeField(value) {
        if (String(value ?? "").trim() === "") return null;
        const parsed = Number(value);
        return Number.isInteger(parsed) ? parsed : null;
    }

    function updateRunningCalculator() {
        if (!webRunningForm || !webRunningResults) return;
        const fields = webRunningForm.elements;
        const custom = fields.distance.value === "custom";
        document.getElementById("web-running-custom-wrap").hidden = !custom;
        const distance = custom ? Number(String(fields.customDistance.value || "").replace(",", ".")) : Number(fields.distance.value);
        const hours = runningTimeField(fields.hours.value) ?? (fields.hours.value.trim() ? NaN : 0);
        const minutes = runningTimeField(fields.minutes.value);
        const seconds = runningTimeField(fields.seconds.value);
        const age = runningTimeField(fields.age.value);
        const timeValid = Number.isFinite(hours) && hours >= 0 && hours <= 99
            && minutes !== null && minutes >= 0 && minutes <= 59
            && seconds !== null && seconds >= 0 && seconds <= 59;
        const totalSeconds = timeValid ? hours * 3600 + minutes * 60 + seconds : 0;
        const distanceValid = Number.isFinite(distance) && distance >= 100 && distance <= 100000;
        if (!distanceValid || !timeValid || totalSeconds <= 0) {
            webRunningResults.hidden = true;
            runningLastResult = null;
            if (webRunningStatus) webRunningStatus.textContent = fields.hours.value || fields.minutes.value || fields.seconds.value
                ? "Wpisz poprawny czas: minuty i sekundy 0–59, cały czas powyżej zera. Dystans: 100–100 000 m."
                : "Wpisz czas na wybranym dystansie, aby zobaczyć tempo i prognozy.";
            return;
        }
        if (age !== null && (age < 18 || age > 100)) {
            webRunningResults.hidden = true;
            runningLastResult = null;
            if (webRunningStatus) webRunningStatus.textContent = "Wiek do porównań musi mieścić się w zakresie 18–100 lat.";
            return;
        }
        const km = distance / 1000;
        const paceKm = totalSeconds / km;
        const paceMile = totalSeconds / (distance / 1609.344);
        const speed = km * 3600 / totalSeconds;
        const fmtPace = (value) => formatRunningTime(value);
        document.getElementById("web-running-pace-km").textContent = `${fmtPace(paceKm)} / km`;
        document.getElementById("web-running-pace-mile").textContent = `${fmtPace(paceMile)} / mila`;
        document.getElementById("web-running-speed").textContent = `${new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 }).format(speed)} km/h`;
        const targets = [
            [1000, "1 km"], [3000, "3 km"], [5000, "5 km"], [10000, "10 km"], [21097.5, "Półmaraton"], [42195, "Maraton"]
        ];
        const forecastMarkup = targets.map(([target, label]) => {
            const estimate = totalSeconds * Math.pow(target / distance, 1.06);
            const ratio = Math.max(target, distance) / Math.min(target, distance);
            const confidence = ratio <= 2 ? "Wysoka zgodność dystansów" : ratio <= 4 ? "Umiarkowana zgodność dystansów" : "Niska zgodność dystansów";
            return `<article><span>${label}</span><strong>${formatRunningTime(estimate)}</strong><small>${confidence}</small></article>`;
        }).join("");
        document.getElementById("web-running-forecasts").innerHTML = forecastMarkup;

        const sex = fields.sex.value;
        const activity = fields.activity.value;
        const isRace = activity === "race" && !custom;
        const distanceId = ({ 100: "100m", 200: "200m", 400: "400m", 800: "800m", 1000: "1km", 1500: "1500m", 1609.344: "1mile", 2000: "2km", 3000: "3km", 5000: "5km", 10000: "10km", 21097.5: "half", 42195: "marathon" })[distance];
        const datasets = window.webRunningDatasets;
        const reference = datasets?.[0];
        const ageGradeData = datasets?.[1];
        let percentile = null;
        if (isRace && reference && distanceId) {
            const sexData = reference.distances?.[distanceId]?.[sex];
            const ageLabel = age === null ? null : runningAgeBand(age);
            const ageGroup = ageLabel ? sexData?.ageGroups?.find((item) => item.label === ageLabel) : null;
            percentile = (ageGroup && runningPercentile(ageGroup, totalSeconds, reference.minimumSampleSize, reference.minimumEditions))
                || runningPercentile(sexData?.overall, totalSeconds, reference.minimumSampleSize, reference.minimumEditions);
        }
        const levelCard = document.getElementById("web-running-level-card");
        if (percentile) {
            const value = percentile.value;
            const level = value < 5 ? "Poniżej progu" : value < 20 ? "Początkujący" : value < 50 ? "Nowicjusz" : value < 80 ? "Średniozaawansowany" : value < 95 ? "Zaawansowany" : "Elita wyników";
            levelCard.hidden = false;
            document.getElementById("web-running-level").textContent = level;
            document.getElementById("web-running-percentile").textContent = `${new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 1 }).format(value)} percentyl · próba ${new Intl.NumberFormat("pl-PL").format(percentile.sampleSize)} wyników · lata ${percentile.years[0]}–${percentile.years[1]}`;
        } else {
            levelCard.hidden = true;
        }
        const ageGradeCard = document.getElementById("web-running-age-grade-card");
        const ageGradeSeconds = age !== null ? ageGradeData?.standardsSeconds?.[sex]?.[age]?.[String(distance)] : null;
        if (Number.isFinite(ageGradeSeconds) && ageGradeSeconds > 0) {
            const grade = 100 * ageGradeSeconds / totalSeconds;
            ageGradeCard.hidden = false;
            document.getElementById("web-running-age-grade").textContent = `${new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 1 }).format(grade)}%`;
            const official = ageGradeData.officialBaseDistancesMeters.some((item) => Math.abs(item - distance) < .001);
            document.getElementById("web-running-age-grade-note").textContent = official ? "Oficjalny dystans bazowy WMA/USATF 2025" : "Dystans interpolowany w normach WMA/USATF 2025";
        } else ageGradeCard.hidden = true;
        webRunningResults.hidden = false;
        if (webRunningStatus) webRunningStatus.textContent = activity === "treadmill"
            ? "Bieżnia mechaniczna różni się od biegu na zewnątrz; nie przypisujemy wyniku do percentyli zawodów."
            : isRace && !percentile ? "Brak wystarczającej próby porównawczej dla wybranego dystansu i płci. Prognozy nadal działają." : "";
        runningLastResult = { distance, seconds: totalSeconds, paceKm, speed, activity, age, sex, savedAt: new Date().toISOString() };
    }

    function renderRunningHistory() {
        const target = document.getElementById("web-running-history");
        if (!target) return;
        let entries = [];
        try { entries = JSON.parse(localStorage.getItem(`pwd_running_results_${activeUserId || "guest"}`) || "[]"); } catch { entries = []; }
        target.replaceChildren();
        if (!entries.length) {
            const empty = document.createElement("p");
            empty.className = "shortcut-calculator-note";
            empty.textContent = "Brak zapisanych wyników.";
            target.append(empty);
            return;
        }
        entries.slice(0, 10).forEach((entry) => {
            const row = document.createElement("article");
            row.className = "running-history-row";
            const title = document.createElement("strong");
            title.textContent = `${formatRunningTime(entry.seconds)} · ${new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 }).format(entry.distance / 1000)} km`;
            const meta = document.createElement("small");
            meta.textContent = `${new Date(entry.savedAt).toLocaleDateString("pl-PL")} · ${formatRunningTime(entry.paceKm)} / km`;
            row.append(title, meta);
            target.append(row);
        });
    }

    function saveRunningResult() {
        if (!runningLastResult) return;
        const key = `pwd_running_results_${activeUserId || "guest"}`;
        try {
            const entries = JSON.parse(localStorage.getItem(key) || "[]");
            entries.unshift(runningLastResult);
            localStorage.setItem(key, JSON.stringify(entries.slice(0, 300)));
            renderRunningHistory();
            if (webRunningStatus) webRunningStatus.textContent = "Wynik zapisano lokalnie w tej przeglądarce.";
        } catch {
            if (webRunningStatus) webRunningStatus.textContent = "Nie udało się zapisać wyniku w pamięci przeglądarki.";
        }
    }

    function setSwimmingTab(name) {
        document.querySelectorAll("[data-swim-tab]").forEach((button) => {
            const selected = button.dataset.swimTab === name;
            button.setAttribute("aria-selected", String(selected));
        });
        document.querySelectorAll("[data-swim-panel]").forEach((panel) => { panel.hidden = panel.dataset.swimPanel !== name; });
        if (name === "history") renderSwimmingHistory();
    }

    function swimPart(value, maximum) {
        if (String(value ?? "").trim() === "") return 0;
        const n = Number(value);
        return Number.isInteger(n) && n >= 0 && n <= maximum ? n : null;
    }

    function parseSwimTime(fields, prefix = "") {
        const h = swimPart(fields[`${prefix}hours`]?.value, 99);
        const m = swimPart(fields[`${prefix}minutes`]?.value, 59);
        const s = swimPart(fields[`${prefix}seconds`]?.value, 59);
        const cs = swimPart(fields[`${prefix}hundredths`]?.value, 99);
        if ([h, m, s, cs].some((value) => value === null)) return null;
        const total = h * 3600 + m * 60 + s + cs / 100;
        return total > 0 ? total : null;
    }

    function formatSwimTime(value, includeHundredths = true) {
        if (!Number.isFinite(value) || value < 0) return "—";
        const hundredthsTotal = Math.round(value * 100);
        const whole = Math.floor(hundredthsTotal / 100);
        const cs = hundredthsTotal % 100;
        const h = Math.floor(whole / 3600);
        const m = Math.floor((whole % 3600) / 60);
        const s = whole % 60;
        const base = h > 0 ? `${h}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}` : `${String(Math.floor(whole / 60)).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
        return includeHundredths && cs !== 0 ? `${base}.${String(cs).padStart(2,"0")}` : base;
    }

    function updateSwimmingResult() {
        if (!webSwimResultForm) return;
        const fields = webSwimResultForm.elements;
        const custom = fields.distance.value === "custom";
        document.getElementById("web-swim-custom-wrap").hidden = !custom;
        const distance = custom ? Number(fields.customDistance.value) : Number(fields.distance.value);
        const total = parseSwimTime(fields);
        const results = document.getElementById("web-swim-results");
        const status = document.getElementById("web-swim-status");
        if (!Number.isInteger(distance) || distance < 1 || distance > 100000 || total === null) {
            results.hidden = true;
            swimmingLastResult = null;
            status.textContent = "Wybierz dystans i wpisz poprawny czas. Puste pola czasu są liczone jako zero.";
            return;
        }
        const course = Number(fields.course.value);
        const pace100 = total * 100 / distance;
        const pace50 = total * 50 / distance;
        const speed = distance / total;
        document.getElementById("web-swim-pace100").textContent = `${formatSwimTime(pace100)} / 100 m`;
        document.getElementById("web-swim-pace50").textContent = `${formatSwimTime(pace50)} / 50 m`;
        document.getElementById("web-swim-speed").textContent = `${new Intl.NumberFormat("pl-PL",{maximumFractionDigits:2}).format(speed)} m/s · ${new Intl.NumberFormat("pl-PL",{maximumFractionDigits:2}).format(speed*3.6)} km/h`;
        const laps = document.getElementById("web-swim-laps");
        if (distance % course === 0) {
            laps.hidden = false;
            laps.innerHTML = `<strong>Długości basenu</strong><span>${distance / course} × ${course} m</span>`;
        } else laps.hidden = true;
        const projections = [[50,"50 m"],[100,"100 m"],[200,"200 m"],[400,"400 m"],[800,"800 m"],[1500,"1500 m"]];
        document.getElementById("web-swim-projections").innerHTML = projections.map(([meters,label]) => `<article><span>${label}</span><strong>${formatSwimTime(total * meters / distance)}</strong><small>Prosta projekcja tempa</small></article>`).join("");
        results.hidden = false;
        const activity = fields.activity.value;
        status.textContent = activity === "training" ? "To projekcja tempa, nie przewidywanie wyniku zawodów." : "Punkty i percentyle nie są pokazywane bez dopasowanej, zweryfikowanej bazy wyników.";
        swimmingLastResult = { distance, seconds: total, stroke: fields.stroke.value, course, activity, age: Number(fields.age.value) || null, weight: Number(fields.weight.value) || null, savedAt: new Date().toISOString() };
    }

    function updateSwimmingCss() {
        if (!webSwimCssForm) return;
        const f = webSwimCssForm.elements;
        const time200 = parseSwimTime({ hours:f.h200, minutes:f.m200, seconds:f.s200, hundredths:{value:"0"} });
        const time400 = parseSwimTime({ hours:f.h400, minutes:f.m400, seconds:f.s400, hundredths:{value:"0"} });
        const output = document.getElementById("web-swim-css-results");
        const status = document.getElementById("web-swim-css-status");
        if (time200 === null && time400 === null) { output.hidden = true; status.textContent = "Wprowadź czasy maksymalne na 200 m i 400 m."; return; }
        if (time200 === null || time400 === null || time400 <= time200) { output.hidden = true; status.textContent = "Czas 400 m musi być dłuższy od czasu 200 m."; return; }
        const difference = time400 - time200;
        const ratio = time400 / time200;
        const cssPace = difference / 2;
        const speed = 200 / difference;
        document.getElementById("web-swim-css-pace").textContent = `${formatSwimTime(cssPace)} / 100 m`;
        document.getElementById("web-swim-css-speed").textContent = `${new Intl.NumberFormat("pl-PL",{maximumFractionDigits:2}).format(speed)} m/s · ${new Intl.NumberFormat("pl-PL",{maximumFractionDigits:2}).format(speed*3.6)} km/h`;
        document.getElementById("web-swim-css-ratio").textContent = new Intl.NumberFormat("pl-PL",{maximumFractionDigits:2}).format(ratio);
        document.getElementById("web-swim-css-note").textContent = ratio >= 1.5 && ratio <= 3.2
            ? "Wynik mieści się w zakresie używanym do zaleceń treningowych. CSS jest orientacyjnym tempem progowym."
            : "Stosunek czasów jest poza typowym zakresem 1,5–3,2. Sprawdź pomiar; wynik CSS może nie nadawać się do zaleceń.";
        output.hidden = false;
        status.textContent = "";
    }

    function renderSwimmingHistory() {
        const target = document.getElementById("web-swim-history");
        if (!target) return;
        let entries = [];
        try { entries = JSON.parse(localStorage.getItem(`pwd_swim_results_${activeUserId || "guest"}`) || "[]"); } catch { entries = []; }
        target.replaceChildren();
        if (!entries.length) {
            const empty = document.createElement("p"); empty.className = "shortcut-calculator-note"; empty.textContent = "Brak zapisanych wyników."; target.append(empty); return;
        }
        entries.slice(0,20).forEach((entry) => {
            const row = document.createElement("article"); row.className = "running-history-row";
            const title = document.createElement("strong"); title.textContent = `${entry.distance} m · ${formatSwimTime(entry.seconds)}`;
            const meta = document.createElement("small"); meta.textContent = `${new Date(entry.savedAt).toLocaleDateString("pl-PL")} · ${entry.course} m · ${entry.stroke}`;
            row.append(title,meta); target.append(row);
        });
    }

    function saveSwimmingResult() {
        if (!swimmingLastResult) return;
        const key = `pwd_swim_results_${activeUserId || "guest"}`;
        try {
            const entries = JSON.parse(localStorage.getItem(key) || "[]"); entries.unshift(swimmingLastResult);
            localStorage.setItem(key,JSON.stringify(entries.slice(0,300)));
            document.getElementById("web-swim-status").textContent = "Wynik zapisano lokalnie w tej przeglądarce.";
        } catch { document.getElementById("web-swim-status").textContent = "Nie udało się zapisać wyniku w pamięci przeglądarki."; }
    }

    const strengthSupportedLifts = {
        "chest-press": "bench-press",
        "back-squat": "squat",
        "conventional-deadlift": "deadlift",
        "pendlay-row": "pendlay-row",
        "barbell-front-shoulder-press": "overhead-press"
    };

    async function loadStrengthExercises() {
        if (!strengthExercises.length) {
            try {
                const response = await fetch("./training-exercises.json", { cache: "force-cache" });
                if (!response.ok) throw new Error("catalog_unavailable");
                const data = await response.json();
                strengthExercises = Array.isArray(data) ? data : [];
            } catch {
                strengthExercises = [
                    {id:"chest-press",name:"Wyciskanie sztangi leżąc",nameEn:"Barbell bench press",nameDe:"Langhantel-Bankdrücken",equipment:"Sztanga"},
                    {id:"back-squat",name:"Przysiad ze sztangą na barkach",nameEn:"Barbell back squat",nameDe:"Langhantel-Kniebeuge",equipment:"Sztanga"},
                    {id:"conventional-deadlift",name:"Martwy ciąg klasyczny",nameEn:"Conventional deadlift",nameDe:"Conventional deadlift",equipment:"Sztanga"},
                    {id:"pendlay-row",name:"Wiosłowanie Pendleya",nameEn:"Pendlay row",nameDe:"Pendlay-Rudern",equipment:"Sztanga"},
                    {id:"barbell-front-shoulder-press",name:"Wyciskanie sztangi sprzed głowy",nameEn:"Front barbell shoulder press",nameDe:"Schulterdrücken vor dem Kopf mit Langhantel",equipment:"Sztanga"}
                ];
            }
        }
        renderStrengthExerciseOptions();
    }

    function strengthExerciseName(item) {
        const locale = currentLocale();
        return locale.startsWith("de") ? (item.nameDe || item.name || item.nameEn) : locale.startsWith("en") ? (item.nameEn || item.name || item.nameDe) : (item.name || item.nameEn || item.nameDe);
    }

    function renderStrengthExerciseOptions() {
        const target = document.getElementById("web-strength-exercise-options");
        const search = document.getElementById("web-strength-search");
        if (!target || !search) return;
        const query = search.value.trim().toLocaleLowerCase();
        const filtered = strengthExercises.filter((item) => [item.name, item.nameEn, item.nameDe].some((name) => String(name || "").toLocaleLowerCase().includes(query))).slice(0, 40);
        target.replaceChildren();
        if (!filtered.length) { const empty=document.createElement("p"); empty.className="shortcut-calculator-note"; empty.textContent="Nie znaleziono ćwiczeń w atlasie."; target.append(empty); return; }
        filtered.forEach((item) => {
            const option = document.createElement("button"); option.type="button"; option.role="option"; option.className="strength-exercise-option";
            option.setAttribute("aria-selected",String(item.id===document.getElementById("web-strength-exercise-id")?.value));
            const name=document.createElement("strong"); name.textContent=strengthExerciseName(item);
            const meta=document.createElement("small"); meta.textContent=[item.group,item.equipment].filter(Boolean).join(" · ");
            option.append(name,meta);
            option.addEventListener("click",()=>{
                document.getElementById("web-strength-exercise-id").value=item.id;
                document.getElementById("web-strength-selected").textContent=`Wybrane: ${strengthExerciseName(item)}`;
                search.value="";
                renderStrengthExerciseOptions();
            });
            target.append(option);
        });
    }

    function strengthFormValues() {
        if (!webStrengthForm) return null;
        const f=webStrengthForm.elements;
        const unit=f.unit.value;
        const weight=cyclingReadNumber(f.liftWeight.value,.000001,2204.62);
        const repsRaw=f.repetitions.value.trim(), reps=repsRaw ? Number(repsRaw) : null;
        if (weight===null) return {error:"Wpisz poprawny ciężar większy od zera."};
        if (!Number.isInteger(reps)||reps<1||reps>20) return {error:"Liczba powtórzeń musi być całkowita i mieścić się w zakresie 1–20."};
        const ageRaw=f.age.value.trim(), age=ageRaw?cyclingReadNumber(ageRaw,18,100):null;
        if (ageRaw && age===null) return {error:"Wiek musi mieścić się w zakresie 18–100 lat."};
        const kg=unit==="lb"?weight*.45359237:weight;
        const epley=kg*(1+reps/30), brzycki=reps===1?kg:kg*36/(37-reps);
        const bodyRaw=f.bodyWeight.value.trim(), bodyValue=bodyRaw?cyclingReadNumber(bodyRaw,.000001,2204.62):null;
        const bodyKg=bodyValue===null?null:(unit==="lb"?bodyValue*.45359237:bodyValue);
        const bodyWeightKg=bodyKg!==null&&bodyKg>=30&&bodyKg<=350?bodyKg:null;
        const exerciseId=document.getElementById("web-strength-exercise-id").value;
        const exercise=strengthExercises.find((item)=>item.id===exerciseId);
        return {weight,unit,reps,kg,epley,brzycki,age,sex:f.sex.value,bodyWeightKg,exerciseId,exercise,exerciseName:exercise?strengthExerciseName(exercise):"Ćwiczenie niestandardowe"};
    }

    function strengthCacheKey(values) {
        return `pwd_strength_rank_${activeUserId||"guest"}_${[strengthSupportedLifts[values.exerciseId],values.sex,values.age??"all-age",values.bodyWeightKg?.toFixed(3),values.epley.toFixed(3)].join("_")}`;
    }

    async function fetchStrengthReferences(values) {
        const status=document.getElementById("web-strength-reference-status");
        const rankTarget=document.getElementById("web-strength-rank");
        const standardsTarget=document.getElementById("web-strength-standards");
        strengthRankData=null; strengthStandardsData=null;
        if (!strengthSupportedLifts[values.exerciseId]) { status.textContent="Brak wystarczających danych do wiarygodnej oceny tego ćwiczenia. Wynik 1RM pozostaje dostępny."; renderStrengthComparison(); return; }
        if (!values.sex || !values.bodyWeightKg) { status.textContent="Wybierz płeć do porównania i wpisz masę ciała, aby pobrać percentyl."; renderStrengthComparison(); return; }
        status.textContent="Pobieram aktualne dane porównawcze…";
        rankTarget.replaceChildren(); standardsTarget.replaceChildren();
        const lift=strengthSupportedLifts[values.exerciseId], sex=values.sex;
        const rankKey=strengthCacheKey(values);
        const standardsKey=`pwd_strength_standards_${lift}_${sex}`;
        const rankUrl=new URL(`https://fitnessvolt.com/wp-json/rpe-training/v1/public/rank`);
        Object.entries({lift,sex,bw:values.bodyWeightKg.toFixed(3),e1rm:values.epley.toFixed(3),...(values.age?{age:values.age}:{}),unit:"kg"}).forEach(([key,value])=>rankUrl.searchParams.set(key,String(value)));
        const standardsUrl=`https://fitnessvolt.com/wp-json/rpe-training/v1/public/standards/${encodeURIComponent(lift)}?sex=${encodeURIComponent(sex)}&unit=kg`;
        const fetchJson=async(url)=>{const response=await fetch(url,{headers:{Accept:"application/json"},mode:"cors"});if(!response.ok)throw new Error(`http_${response.status}`);const payload=await response.json();if(payload?.success!==true)throw new Error("invalid_payload");return payload;};
        const [rankResult,standardsResult]=await Promise.allSettled([fetchJson(rankUrl.toString()),fetchJson(standardsUrl)]);
        if(rankResult.status==="fulfilled") { strengthRankData=rankResult.value; try{localStorage.setItem(rankKey,JSON.stringify(strengthRankData));}catch{} }
        else { try{strengthRankData=JSON.parse(localStorage.getItem(rankKey)||"null");}catch{strengthRankData=null;} }
        if(standardsResult.status==="fulfilled") { strengthStandardsData=standardsResult.value; try{localStorage.setItem(standardsKey,JSON.stringify(strengthStandardsData));}catch{} }
        else { try{strengthStandardsData=JSON.parse(localStorage.getItem(standardsKey)||"null");}catch{strengthStandardsData=null;} }
        const stale=(rankResult.status!=="fulfilled"||standardsResult.status!=="fulfilled")&&(strengthRankData||strengthStandardsData);
        status.textContent=stale?"Nie udało się odświeżyć części danych. Pokazuję ostatnią zapisaną odpowiedź." : (rankResult.status!=="fulfilled"&&standardsResult.status!=="fulfilled")?"Nie udało się pobrać porównania. 1RM nadal działa; sprawdź połączenie i spróbuj ponownie.":"";
        renderStrengthComparison();
    }

    function renderStrengthComparison() {
        const rankTarget=document.getElementById("web-strength-rank"), standardsTarget=document.getElementById("web-strength-standards");
        if(!rankTarget||!standardsTarget)return;
        const key=strengthPopulation==="gym"?"gym":"verified";
        const rank=strengthRankData?.[key], standards=strengthStandardsData?.[key];
        rankTarget.replaceChildren(); standardsTarget.replaceChildren();
        if(rank&&Number(rank.sample_size)>=30&&rank.percentile!==null&&rank.percentile!==undefined&&Number.isFinite(Number(rank.percentile))){
            const p=Number(rank.percentile),tier=p<5?"Poniżej początkującego":p<20?"Początkujący":p<50?"Nowicjusz":p<80?"Średnio zaawansowany":p<95?"Zaawansowany":"Elita";
            const card=document.createElement("article");card.className="strength-percentile-card";
            const heading=document.createElement("span");heading.textContent=strengthPopulation==="gym"?"Porównanie z trenującymi na siłowni":"Porównanie z wynikami zawodów";
            const value=document.createElement("strong");value.textContent=`${cyclingFmt(p,1)}. percentyl`;
            const details=document.createElement("small");details.textContent=`${tier} · próba ${new Intl.NumberFormat("pl-PL").format(Number(rank.sample_size))} · ${rank.source||rank.population||"źródło FitnessVolt"}`;
            card.append(heading,value,details);rankTarget.append(card);
        }else{
            const note=document.createElement("p");note.className="shortcut-calculator-note";
            note.textContent=strengthPopulation==="competition"&& !rank?"Źródło zawodów nie obejmuje tego ćwiczenia. 1RM pozostaje dostępne.":"Brak wystarczającej próby porównawczej do pokazania wiarygodnego percentyla.";rankTarget.append(note);
        }
        const bodyWeight=Number(strengthCurrentResult?.bodyWeightKg);
        const bands=standards?.weight_classes;
        if(!Array.isArray(bands)||!bands.length||!Number.isFinite(bodyWeight)||bodyWeight<=0){
            const note=document.createElement("p");note.className="shortcut-calculator-note";note.textContent="Brak tabeli norm dla tej grupy odniesienia.";standardsTarget.append(note);return;
        }
        const eligible=bands.map((band)=>({band,limit:Number(String(band.weight_class||"").replace(/[^0-9.]/g,""))})).filter(({band,limit})=>Number(band.sample_size)>=30&&Number.isFinite(limit));
        const selected=eligible.find(({band,limit})=>!String(band.weight_class).includes("+")&&bodyWeight<=limit)?.band||eligible.at(-1)?.band;
        if(!selected)return;
        const card=document.createElement("article");card.className="strength-standards-card";
        const title=document.createElement("strong");title.textContent=`Normy dla grupy masy: ${selected.weight_class}`;
        const meta=document.createElement("small");meta.textContent=`Próba ${new Intl.NumberFormat("pl-PL").format(Number(selected.sample_size))} · ${standards.source||"FitnessVolt"}`;
        card.append(title,meta);
        const percentileObject=selected.percentiles||{};
        Object.keys(percentileObject).sort((a,b)=>Number(a.replace("p",""))-Number(b.replace("p",""))).forEach((percentile)=>{
            const val=Number(percentileObject[percentile]);if(!Number.isFinite(val))return;
            const row=document.createElement("div");row.className="strength-standard-row";
            const label=document.createElement("span");label.textContent=percentile.toUpperCase();
            const amount=document.createElement("strong");amount.textContent=`${cyclingFmt(val,1)} kg 1RM`;
            row.append(label,amount);card.append(row);
        });
        standardsTarget.append(card);
    }

    async function calculateStrengthLevel() {
        const status=document.getElementById("web-strength-status"), results=document.getElementById("web-strength-results");
        const values=strengthFormValues();
        if(!values||values.error){status.textContent=values?.error||"Uzupełnij dane ćwiczenia.";results.hidden=true;return;}
        strengthCurrentResult={...values,recordedAtEpochMs:Date.now(),population:strengthPopulation};
        document.getElementById("web-strength-exercise-name").textContent=values.exerciseName;
        const unit=values.unit,convert=(kg)=>unit==="lb"?kg/0.45359237:kg,unitLabel=unit;
        document.getElementById("web-strength-epley").textContent=`${cyclingFmt(convert(values.epley),1)} ${unitLabel}`;
        document.getElementById("web-strength-brzycki").textContent=`${cyclingFmt(convert(values.brzycki),1)} ${unitLabel}`;
        const relative=strengthSupportedLifts[values.exerciseId]&&values.bodyWeightKg?values.epley/values.bodyWeightKg:null;
        document.getElementById("web-strength-relative").textContent=relative===null?"":"Siła względna · ${cyclingFmt(relative,2)} × masa ciała";
        status.textContent=values.reps>10?"Przy większej liczbie powtórzeń oszacowanie 1RM może być mniej dokładne.":"";
        document.getElementById("web-strength-save-status").textContent="";
        results.hidden=false;
        if(strengthSupportedLifts[values.exerciseId]&&values.sex&&values.bodyWeightKg) await fetchStrengthReferences(values);
        else {
            const message=!strengthSupportedLifts[values.exerciseId]?"Brak wystarczających danych do wiarygodnej oceny poziomu siły dla tego ćwiczenia.":"Wybierz płeć i wpisz masę ciała, aby pobrać porównanie.";
            document.getElementById("web-strength-reference-status").textContent=message;
            strengthRankData=null;strengthStandardsData=null;renderStrengthComparison();
        }
        results.scrollIntoView({behavior:"smooth",block:"start"});
    }

    function strengthHistory() {
        try{const items=JSON.parse(localStorage.getItem(`pwd_strength_history_${activeUserId||"guest"}`)||"[]");return Array.isArray(items)?items:[];}catch{return[];}
    }

    function renderStrengthHistory() {
        const target=document.getElementById("web-strength-history");if(!target)return;
        const entries=strengthHistory();target.replaceChildren();
        if(!entries.length){const empty=document.createElement("p");empty.className="shortcut-calculator-note";empty.textContent="Brak zapisanych wyników.";target.append(empty);return;}
        entries.slice(0,40).forEach((entry)=>{
            const row=document.createElement("article");row.className="running-history-row strength-history-row";
            const title=document.createElement("strong");title.textContent=`${entry.exerciseName} · ${cyclingFmt(entry.epley1RmKg,1)} kg 1RM`;
            const meta=document.createElement("small");meta.textContent=`${new Date(entry.recordedAtEpochMs).toLocaleDateString("pl-PL")} · ${entry.liftedWeightKg} kg × ${entry.repetitions} · ${entry.comparisonPopulation==="GYM"?"Siłownia":"Zawody"}`;
            const remove=document.createElement("button");remove.type="button";remove.className="cycling-history-delete";remove.textContent="Usuń";
            remove.addEventListener("click",()=>{try{localStorage.setItem(`pwd_strength_history_${activeUserId||"guest"}`,JSON.stringify(strengthHistory().filter((item)=>item.id!==entry.id)));}catch{}renderStrengthHistory();});
            row.append(title,meta,remove);target.append(row);
        });
    }

    function saveStrengthResult() {
        const status=document.getElementById("web-strength-save-status"),values=strengthCurrentResult;
        if(!values)return;
        if(!activeUserId){status.textContent="Zaloguj się, aby zapisać wynik w historii profilu.";return;}
        const record={id:globalThis.crypto?.randomUUID?.()||`strength-${Date.now()}`,recordedAtEpochMs:Date.now(),exerciseId:values.exerciseId,exerciseName:values.exerciseName,liftedWeightKg:values.kg,repetitions:values.reps,epley1RmKg:values.epley,brzycki1RmKg:values.brzycki,bodyWeightKg:values.bodyWeightKg,relativeStrength:strengthSupportedLifts[values.exerciseId]&&values.bodyWeightKg?values.epley/values.bodyWeightKg:null,comparisonSex:values.sex||null,ageYears:values.age,comparisonPopulation:strengthPopulation==="gym"?"GYM":"COMPETITION",gymPercentile:strengthRankData?.gym?.percentile??null,gymSampleSize:strengthRankData?.gym?.sample_size??null,gymSource:strengthRankData?.gym?.source??null,competitionPercentile:strengthRankData?.verified?.percentile??null,competitionSampleSize:strengthRankData?.verified?.sample_size??null,competitionSource:strengthRankData?.verified?.source??null,referenceDataGeneratedAt:strengthRankData?.meta?.generated??null};
        try{localStorage.setItem(`pwd_strength_history_${activeUserId}`,JSON.stringify([record,...strengthHistory().filter((item)=>item.id!==record.id)].slice(0,300)));status.textContent="Wynik zapisano w lokalnej historii tego profilu.";renderStrengthHistory();}
        catch{status.textContent="Nie udało się zapisać wyniku w pamięci przeglądarki.";}
    }

    function setStrengthPopulation(name) {
        strengthPopulation=name;
        document.querySelectorAll("[data-strength-population]").forEach((button)=>button.setAttribute("aria-selected",String(button.dataset.strengthPopulation===name)));
        if(strengthCurrentResult)renderStrengthComparison();
    }

    function setCyclingTab(name) {
        document.querySelectorAll("[data-cycling-tab]").forEach((button) => {
            const selected = button.dataset.cyclingTab === name;
            button.setAttribute("aria-selected", String(selected));
        });
        document.querySelectorAll("[data-cycling-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.cyclingPanel !== name;
        });
        if (name === "history") renderCyclingHistory();
        if (name === "power") updateCyclingPower();
    }

    function cyclingReadNumber(value, min = -Infinity, max = Infinity) {
        if (value === undefined || value === null || String(value).trim() === "") return null;
        const parsed = Number(String(value).trim().replace(",", "."));
        return Number.isFinite(parsed) && parsed >= min && parsed <= max ? parsed : null;
    }

    function cyclingReadTime(hours, minutes, seconds, optional = false) {
        const values = [hours, minutes, seconds].map((item) => String(item?.value || "").trim());
        if (optional && values.every((item) => !item)) return { valid: true, seconds: null };
        const [hText, mText, sText] = values;
        const h = hText ? Number(hText) : 0;
        const m = mText ? Number(mText) : 0;
        const s = sText ? Number(sText) : 0;
        if (![h, m, s].every(Number.isInteger) || h < 0 || h > 99 || m < 0 || m > 59 || s < 0 || s > 59) return { valid: false, seconds: null };
        const total = h * 3600 + m * 60 + s;
        return total > 0 ? { valid: true, seconds: total } : { valid: false, seconds: null };
    }

    function cyclingCurrentRide() {
        if (!webCyclingForm) return null;
        const f = webCyclingForm.elements;
        const distance = cyclingReadNumber(f.distance.value, 0.001, 1000);
        const distanceMeters = distance === null ? null : distance * (f.distanceUnit.value === "mi" ? 1609.344 : 1000);
        const elapsed = cyclingReadTime(f.elapsedH, f.elapsedM, f.elapsedS);
        const moving = cyclingReadTime(f.movingH, f.movingM, f.movingS, true);
        const usedTime = f.timeBasis.value === "moving" ? moving.seconds : elapsed.seconds;
        const metricsOk = distanceMeters !== null && distanceMeters >= 1 && distanceMeters <= 1000000 && usedTime !== null;
        const speedKmh = metricsOk ? distanceMeters / usedTime * 3.6 : null;
        const dateValid = /^\d{4}-\d{2}-\d{2}$/.test(f.date.value) && Number.isFinite(Date.parse(`${f.date.value}T00:00:00`));
        const age = f.age.value.trim() ? cyclingReadNumber(f.age.value, 18, 100) : null;
        const ageValid = !f.age.value.trim() || age !== null;
        const valid = metricsOk && speedKmh <= 250 && elapsed.seconds !== null && elapsed.valid &&
            (f.timeBasis.value !== "moving" || (moving.valid && moving.seconds !== null)) && dateValid && ageValid;
        const grade = cyclingReadNumber(f.grade.value, -30, 30);
        const windValue = cyclingReadNumber(f.wind.value, 0, 300);
        const windMps = windValue === null ? null : windValue / (f.windUnit.value === "kmh" ? 3.6 : 1);
        const bodyWeight = cyclingReadNumber(f.bodyWeight.value, 1, 500);
        const ascent = f.ascent.value.trim() ? cyclingReadNumber(f.ascent.value, 0, 20000) : null;
        const metrics = valid ? {
            distanceMeters, distanceKm: distanceMeters / 1000, timeSeconds: usedTime,
            averageSpeedKmh: speedKmh, paceSecondsPerKm: usedTime / (distanceMeters / 1000),
            paceSecondsPerMile: usedTime / (distanceMeters / 1609.344)
        } : null;
        return {
            valid, metrics, elapsedSeconds: elapsed.seconds, movingSeconds: moving.seconds,
            timeBasis: f.timeBasis.value, bikeType: f.bikeType.value, rideType: f.rideType.value,
            routeProfile: f.routeProfile.value, routeName: f.routeName.value.trim(), recordedDate: f.date.value,
            ageYears: age, comparisonSex: f.sex.value, bodyWeightKg: bodyWeight, ascentMeters: ascent,
            gradePercent: grade, windSpeedMetersPerSecond: windMps, windDirection: f.windDirection.value,
            weatherNote: f.weatherNote.value.trim(), speedTooHigh: metricsOk && speedKmh > 250,
            invalidMoving: !moving.valid, invalidDate: !dateValid, invalidAge: !ageValid
        };
    }

    function formatCyclingDuration(seconds, alwaysHours = false) {
        if (!Number.isFinite(seconds) || seconds < 0) return "—";
        const rounded = Math.round(seconds);
        const h = Math.floor(rounded / 3600), m = Math.floor((rounded % 3600) / 60), s = rounded % 60;
        return h > 0 || alwaysHours ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    function cyclingFmt(value, digits = 1) {
        return Number.isFinite(value) ? new Intl.NumberFormat("pl-PL", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value) : "—";
    }

    function cyclingUsedTime(item) {
        return item.timeBasis === "MOVING" ? (item.movingTimeSeconds ?? item.elapsedTimeSeconds) : item.elapsedTimeSeconds;
    }

    function cyclingHistory() {
        try {
            const entries = JSON.parse(localStorage.getItem(`pwd_cycling_rides_${activeUserId || "guest"}`) || "[]");
            return Array.isArray(entries) ? entries.filter((item) => item && Number.isFinite(item.distanceMeters) && Number.isFinite(item.elapsedTimeSeconds)).sort((a, b) => (b.recordedAtEpochMs || 0) - (a.recordedAtEpochMs || 0)) : [];
        } catch { return []; }
    }

    function cyclingComparable(a, b) {
        if (Math.abs(a.distanceMeters - b.distanceMeters) > 1 || a.timeBasis !== b.timeBasis || a.bikeType !== b.bikeType ||
            a.routeProfile !== b.routeProfile || a.rideType !== b.rideType || String(a.routeName || "").trim().toLowerCase() !== String(b.routeName || "").trim().toLowerCase() ||
            String(a.weatherNote || "").trim().toLowerCase() !== String(b.weatherNote || "").trim().toLowerCase()) return false;
        if (a.gradePercent != null && b.gradePercent != null && Math.abs(a.gradePercent - b.gradePercent) > 0.5) return false;
        const ascentA = a.ascentMeters || 0, ascentB = b.ascentMeters || 0;
        if (Math.abs(ascentA - ascentB) > Math.max(25, Math.max(ascentA, ascentB) * .1)) return false;
        if ((a.windDirection || "CALM") !== (b.windDirection || "CALM") || Math.abs((a.windSpeedMetersPerSecond || 0) - (b.windSpeedMetersPerSecond || 0)) > 1) return false;
        return true;
    }

    function cyclingBuildSavedRide() {
        const ride = cyclingCurrentRide();
        if (!ride?.valid || !ride.metrics) return null;
        const p = webCyclingPowerForm.elements;
        const measuredPower = cyclingReadNumber(p.measuredPower.value, 1, 2500);
        const measuredFtp = cyclingReadNumber(p.measuredFtp.value, 1, 2000);
        const twentyMinute = cyclingReadNumber(p.max20.value, 1, 2000);
        const ftp = measuredFtp ?? (twentyMinute === null ? null : twentyMinute * .95);
        const model = cyclingPowerEstimate(ride);
        return {
            id: (globalThis.crypto?.randomUUID?.() || `ride-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
            recordedAtEpochMs: Date.now(), recordedDate: ride.recordedDate, distanceMeters: ride.metrics.distanceMeters,
            elapsedTimeSeconds: ride.elapsedSeconds, movingTimeSeconds: ride.movingSeconds, timeBasis: ride.timeBasis === "moving" ? "MOVING" : "ELAPSED",
            bikeType: ride.bikeType, rideType: ride.rideType, routeProfile: ride.routeProfile, routeName: ride.routeName,
            ageYears: ride.ageYears, comparisonSex: ride.comparisonSex, ascentMeters: ride.ascentMeters, gradePercent: ride.gradePercent,
            windSpeedMetersPerSecond: ride.windSpeedMetersPerSecond, windDirection: ride.windDirection, bodyWeightKg: ride.bodyWeightKg,
            bikeMassKg: cyclingReadNumber(p.bikeMass.value, .5, 80), luggageMassKg: cyclingReadNumber(p.luggageMass.value, 0, 100),
            rollingResistance: cyclingReadNumber(p.crr.value, .0001, .1), airDensityKgPerCubicMeter: cyclingReadNumber(p.airDensity.value, .5, 2),
            dragAreaSquareMeters: cyclingReadNumber(p.cda.value, .05, 1.5), drivetrainEfficiency: cyclingReadNumber(p.efficiency.value, .5, 1),
            measuredPowerWatts: measuredPower, estimatedPowerWatts: model?.watts ?? null, ftpWatts: ftp,
            twentyMinuteAveragePowerWatts: twentyMinute, ftpMethod: measuredFtp !== null ? "measured" : twentyMinute !== null ? "maximal-20-minute-95-percent" : null,
            weatherNote: ride.weatherNote, modelVersion: "cycling-metrics-physics-v1.0"
        };
    }

    function cyclingPowerEstimate(ride) {
        const f = webCyclingForm?.elements, p = webCyclingPowerForm?.elements;
        if (!ride?.metrics || !f || !p || !["ROAD", "GRAVEL"].includes(ride.bikeType) || ride.routeProfile === "INDOOR" || (ride.gradePercent ?? 0) < 0 || ride.bodyWeightKg === null) return null;
        const bike = cyclingReadNumber(p.bikeMass.value, .5, 80), luggage = cyclingReadNumber(p.luggageMass.value, 0, 100);
        const crr = cyclingReadNumber(p.crr.value, .0001, .1), rho = cyclingReadNumber(p.airDensity.value, .5, 2);
        const cda = cyclingReadNumber(p.cda.value, .05, 1.5), efficiency = cyclingReadNumber(p.efficiency.value, .5, 1);
        const grade = ride.gradePercent, wind = ride.windSpeedMetersPerSecond;
        if ([bike, luggage, crr, rho, cda, efficiency, grade, wind].some((v) => v === null)) return null;
        const systemMass = ride.bodyWeightKg + bike + luggage;
        if (systemMass < 20 || systemMass > 400) return null;
        const calculate = (input) => {
            const theta = Math.atan(input.grade / 100), speed = ride.metrics.averageSpeedKmh / 3.6;
            const signedWind = input.direction === "HEADWIND" ? input.wind : input.direction === "TAILWIND" ? -input.wind : 0;
            const airSpeed = speed + signedWind;
            const gravity = input.mass * 9.80665 * Math.sin(theta);
            const rolling = input.crr * input.mass * 9.80665 * Math.cos(theta);
            const aero = .5 * input.rho * input.cda * airSpeed * Math.abs(airSpeed);
            const watts = Math.max(0, (gravity + rolling + aero) * speed / input.efficiency);
            return Number.isFinite(watts) && watts <= 5000 ? watts : null;
        };
        const core = { mass: systemMass, grade, wind, direction: ride.windDirection, crr, rho, cda, efficiency };
        const watts = calculate(core);
        if (watts === null) return null;
        function variation(high) {
            let signed = (ride.windDirection === "HEADWIND" ? wind : ride.windDirection === "TAILWIND" ? -wind : 0) + (high ? 1 : -1);
            const direction = signed > .01 ? "HEADWIND" : signed < -.01 ? "TAILWIND" : "CALM";
            return calculate({
                mass: Math.min(400, Math.max(20, systemMass * (high ? 1.03 : .97))),
                grade: Math.min(30, Math.max(-30, grade + (high ? .2 : -.2))),
                wind: Math.min(60, Math.abs(signed)), direction,
                crr: Math.min(.1, Math.max(0, crr * (high ? 1.2 : .8))),
                rho: Math.min(2, Math.max(.5, rho * (high ? 1.05 : .95))),
                cda: Math.min(1.5, Math.max(.05, cda * (high ? 1.15 : .85))),
                efficiency: Math.min(1, Math.max(.5, efficiency + (high ? -.02 : .02)))
            });
        }
        const low = variation(false), high = variation(true);
        return { watts, low: low === null || high === null ? null : Math.min(low, watts, high), high: low === null || high === null ? null : Math.max(low, watts, high) };
    }

    function updateCyclingCalculator() {
        const status = document.getElementById("web-cycling-status"), output = document.getElementById("web-cycling-results");
        const ride = cyclingCurrentRide();
        if (!ride || !status || !output) return;
        if (!ride.valid) {
            output.hidden = true;
            if (cyclingHasCalculated) status.textContent = ride.speedTooHigh ? "Średnia prędkość przekracza 250 km/h. Sprawdź dystans i czas." : ride.invalidDate ? "Wpisz prawidłową datę przejazdu." : ride.invalidAge ? "Wiek musi mieścić się w zakresie 18–100 lat." : "Uzupełnij prawidłowy dystans i czas. Minuty i sekundy wpisz w zakresie 0–59.";
            return;
        }
        status.textContent = "";
        if (!cyclingHasCalculated) { output.hidden = true; return; }
        const m = ride.metrics;
        document.getElementById("web-cycling-speed").textContent = `${cyclingFmt(m.averageSpeedKmh, 2)} km/h`;
        document.getElementById("web-cycling-pace-km").textContent = `${formatCyclingDuration(m.paceSecondsPerKm)}/km`;
        document.getElementById("web-cycling-pace-mi").textContent = `${formatCyclingDuration(m.paceSecondsPerMile)}/mi`;
        document.getElementById("web-cycling-distance-result").textContent = `${cyclingFmt(m.distanceKm, 2)} km`;
        document.getElementById("web-cycling-result-meta").textContent = `${ride.recordedDate} · ${ride.timeBasis === "moving" ? "czas w ruchu" : "czas całkowity"} ${formatCyclingDuration(m.timeSeconds, true)}`;
        const comparison = document.getElementById("web-cycling-comparison");
        const saved = cyclingHistory();
        const current = cyclingBuildSavedRide();
        const previous = current && saved.find((item) => cyclingComparable(item, current));
        if (previous) {
            const oldTime = cyclingUsedTime(previous), newTime = m.timeSeconds;
            const oldSpeed = previous.distanceMeters / oldTime, newSpeed = previous.distanceMeters / newTime;
            const timeChange = (oldTime - newTime) / oldTime * 100, speedChange = (newSpeed - oldSpeed) / oldSpeed * 100;
            comparison.hidden = false;
            comparison.textContent = `W porównaniu z ${previous.recordedDate}: ${cyclingFmt(timeChange, 1)}% ${timeChange >= 0 ? "poprawa czasu" : "wolniejszy czas"} · zmiana prędkości ${speedChange >= 0 ? "+" : ""}${cyclingFmt(speedChange, 1)}%.`;
        } else comparison.hidden = true;
        output.hidden = false;
        cyclingLastResult = current;
        updateCyclingPower();
    }

    function updateCyclingPower() {
        if (!webCyclingPowerForm) return;
        const f = webCyclingPowerForm.elements;
        const measured = cyclingReadNumber(f.measuredPower.value, 1, 2500);
        const ftpManual = cyclingReadNumber(f.measuredFtp.value, 1, 2000);
        const max20 = cyclingReadNumber(f.max20.value, 1, 2000);
        const ftp = ftpManual ?? (max20 === null ? null : max20 * .95);
        const note = document.getElementById("web-cycling-power-note");
        const result = document.getElementById("web-cycling-power-results");
        const rows = [];
        const ride = cyclingCurrentRide();
        if (measured !== null) rows.push(`<article><span>Moc z miernika</span><strong>${cyclingFmt(measured, 0)} W</strong></article>${ride?.bodyWeightKg ? `<article><span>W/kg</span><strong>${cyclingFmt(measured / ride.bodyWeightKg, 2)}</strong></article>` : ""}`);
        if (ftp !== null) {
            rows.push(`<article><span>${ftpManual !== null ? "FTP wejściowe" : "FTP szacowane z testu"}</span><strong>${cyclingFmt(ftp, 0)} W</strong></article>${ride?.bodyWeightKg ? `<article><span>FTP / kg</span><strong>${cyclingFmt(ftp / ride.bodyWeightKg, 2)} W/kg</strong></article>` : ""}`);
            const boundaries = [0, .55, .75, .9, 1.05, 1.2, 1.5];
            const desc = ["regeneracja", "wytrzymałość", "tempo", "próg", "VO₂max", "beztlenowa"];
            const zones = desc.map((label, index) => {
                const low = index === 0 ? 0 : Math.floor(ftp * boundaries[index] + 1);
                const high = index === desc.length - 1 ? null : Math.floor(ftp * boundaries[index + 1]);
                return `<article><span>Z${index + 1} · ${label}</span><strong>${high === null ? `${low}+` : `${low}–${Math.max(low, high)}`} W</strong></article>`;
            }).join("");
            rows.push(`<div class="cycling-zone-grid">${zones}</div>`);
        }
        result.innerHTML = rows.join("");
        result.hidden = rows.length === 0;
        note.textContent = max20 !== null && ftpManual === null ? "FTP ≈ 95% średniej z maksymalnego testu 20 min. To przybliżenie zależne od protokołu i wykonania testu." : "";

        const status = document.getElementById("web-cycling-model-status"), modelResult = document.getElementById("web-cycling-model-result");
        if (!ride?.metrics) { status.textContent = "Najpierw uzupełnij i oblicz przejazd w zakładce Przejazd."; modelResult.hidden = true; return; }
        if (!ride.bodyWeightKg) { status.textContent = "Dodaj masę ciała w danych przejazdu, aby oszacować moc modelową."; modelResult.hidden = true; return; }
        if (!["ROAD", "GRAVEL"].includes(ride.bikeType) || ride.routeProfile === "INDOOR" || (ride.gradePercent ?? 0) < 0) { status.textContent = "Model jest przeznaczony dla ustalonej jazdy szosowej lub gravelowej na nieujemnym nachyleniu."; modelResult.hidden = true; return; }
        const estimate = cyclingPowerEstimate(ride);
        if (!estimate) { status.textContent = "Sprawdź masę roweru, bagażu i parametry fizyczne modelu."; modelResult.hidden = true; return; }
        status.textContent = "Model stałej prędkości. Wynik nie jest odczytem z miernika ani FTP.";
        modelResult.hidden = false;
        modelResult.textContent = `Szacowana moc ≈ ${cyclingFmt(estimate.watts, 0)} W${estimate.low !== null ? ` · zakres scenariusza ${cyclingFmt(estimate.low, 0)}–${cyclingFmt(estimate.high, 0)} W` : ""}${estimate.watts / ride.bodyWeightKg ? ` · ≈ ${cyclingFmt(estimate.watts / ride.bodyWeightKg, 2)} W/kg` : ""}. Zakres jest analizą wrażliwości, nie przedziałem ufności.`;
    }

    function renderCyclingHistory() {
        const target = document.getElementById("web-cycling-history");
        if (!target) return;
        const entries = cyclingHistory();
        target.replaceChildren();
        if (!entries.length) {
            const empty = document.createElement("p"); empty.className = "shortcut-calculator-note"; empty.textContent = "Brak zapisanych wyników."; target.append(empty); return;
        }
        const fastest = [...entries].sort((a, b) => cyclingUsedTime(a) - cyclingUsedTime(b))[0];
        const fastestCard = document.createElement("article"); fastestCard.className = "cycling-history-best";
        fastestCard.textContent = `Najszybszy zapisany czas · ${formatCyclingDuration(cyclingUsedTime(fastest), true)} · ${(fastest.distanceMeters / 1000).toLocaleString("pl-PL", { maximumFractionDigits: 2 })} km`;
        target.append(fastestCard);
        entries.slice(0, 50).forEach((entry) => {
            const row = document.createElement("article"); row.className = "running-history-row cycling-history-row";
            const title = document.createElement("strong"); title.textContent = `${formatCyclingDuration(cyclingUsedTime(entry), true)} · ${(entry.distanceMeters / 1000).toLocaleString("pl-PL", { maximumFractionDigits: 2 })} km`;
            const meta = document.createElement("small"); meta.textContent = `${entry.recordedDate} · ${entry.bikeType === "ROAD" ? "Szosowy" : entry.bikeType === "GRAVEL" ? "Gravel" : entry.bikeType} · ${cyclingFmt(entry.distanceMeters / cyclingUsedTime(entry) * 3.6, 2)} km/h${entry.measuredPowerWatts ? ` · ${Math.round(entry.measuredPowerWatts)} W` : ""}`;
            const remove = document.createElement("button"); remove.type = "button"; remove.className = "cycling-history-delete"; remove.textContent = "Usuń";
            remove.addEventListener("click", () => {
                const next = cyclingHistory().filter((item) => item.id !== entry.id);
                try { localStorage.setItem(`pwd_cycling_rides_${activeUserId || "guest"}`, JSON.stringify(next)); } catch {}
                renderCyclingHistory();
            });
            row.append(title, meta, remove); target.append(row);
        });
    }

    function saveCyclingResult() {
        if (!cyclingLastResult) return;
        const status = document.getElementById("web-cycling-status");
        if (!activeUserId) { status.textContent = "Zaloguj się, aby zachować historię przejazdów."; return; }
        try {
            const latestResult = cyclingBuildSavedRide();
            if (!latestResult) { status.textContent = "Sprawdź dane przejazdu przed zapisaniem."; return; }
            const key = `pwd_cycling_rides_${activeUserId}`;
            cyclingLastResult = latestResult;
            localStorage.setItem(key, JSON.stringify([latestResult, ...cyclingHistory().filter((item) => item.id !== latestResult.id)].slice(0, 500)));
            status.textContent = "Wynik zapisano w prywatnej historii na tym urządzeniu.";
            renderCyclingHistory();
        } catch { status.textContent = "Nie udało się zapisać wyniku w pamięci przeglądarki."; }
    }

    async function analyzeBodyScan() {
        if (bodyScanBusy || !client || !activeUserId) return;
        if (!bodyScanConsent?.checked) {
            setText("body-scan-status", languageText("bodyScanConsentRequired"));
            bodyScanConsent?.focus();
            return;
        }
        if (!["front", "side", "back"].every((angle) => Boolean(bodyScanPhotos[angle]?.base64))) {
            setText("body-scan-status", languageText("bodyScanSelectThree"));
            return;
        }
        bodyScanBusy = true;
        renderBodyScanPhotoSlots();
        setText("body-scan-status", languageText("bodyScanAnalyzing"));
        try {
            const { data, error } = await client.functions.invoke("body-scan-analysis", {
                body: {
                    front_image_base64: bodyScanPhotos.front.base64,
                    side_image_base64: bodyScanPhotos.side.base64,
                    back_image_base64: bodyScanPhotos.back.base64,
                    language: currentLanguage
                }
            });
            if (error || data?.error) throw new Error(await edgeFunctionErrorCode(error, data));
            const analysis = data?.analysis;
            if (!analysis || typeof analysis.body_fat_range !== "string" || typeof analysis.muscle_assessment !== "string" || typeof analysis.summary !== "string") throw new Error("invalid_result");
            const result = document.getElementById("body-scan-result");
            result.replaceChildren();
            const heading = document.createElement("h4");
            heading.textContent = languageText("bodyScanResultConfidence");
            result.append(heading);
            [["bodyScanFat", analysis.body_fat_range], ["bodyScanMuscle", analysis.muscle_assessment], ["bodyScanHydration", analysis.hydration_assessment], ["bodyScanSummary", analysis.summary]].forEach(([key, value]) => {
                const line = document.createElement("p");
                const label = document.createElement("strong");
                label.textContent = `${languageText(key)}: `;
                line.append(label, document.createTextNode(String(value || "—")));
                result.append(line);
            });
            result.hidden = false;
            setText("body-scan-status", "");
            clearBodyScanPhotos({ preserveResult: true });
        } catch (error) {
            const code = String(error?.message || "");
            console.warn("Body scan analysis failed", code || "unknown_error");
            setText("body-scan-status", languageText("bodyScanUnavailable"));
        } finally {
            bodyScanBusy = false;
            renderBodyScanPhotoSlots();
        }
    }

    function renderProgressDestination(destination) {
        if (!progressDetailView) return;
        const viewTitles = {
            weight: "Waga", water: "Nawodnienie", steps: "Kroki", measurements: "Obwody ciała",
            macros: "Kalorie i makro", report: "Raport tygodniowy", event: "Cel z datą",
            "training-progress": "Postęp treningowy", "strength-records": "Rekordy siłowe",
            "check-in": "Check In", "weekly-update": "Aktualizacja tygodnia", "body-scan": "AI Body Scan"
        };
        activeProgressDestination = destination;
        updateBackHomeButtonLabel();
        document.querySelectorAll("[data-progress-section-view]").forEach((view) => { view.hidden = true; });
        const sectionNav = document.getElementById("progress-section-nav");
        if (sectionNav) sectionNav.hidden = true;
        progressDetailView.hidden = false;
        setText("progress-detail-title", viewTitles[destination] || "Postęp");
        const current = document.getElementById("progress-detail-current");
        const chart = document.getElementById("progress-detail-chart");
        if (!current || !chart) return;
        const reportPanel = document.getElementById("progress-report-panel");
        if (reportPanel) reportPanel.hidden = destination !== "report";
        if (bodyScanSection) bodyScanSection.hidden = destination !== "body-scan";
        const weeklyContent = document.getElementById("progress-weekly-update-content");
        if (weeklyContent) weeklyContent.hidden = destination !== "weekly-update";
        current.hidden = destination === "weekly-update" || destination === "check-in" || destination === "report" || destination === "body-scan";
        chart.hidden = destination === "weekly-update" || destination === "report" || destination === "body-scan";
        current.replaceChildren();
        chart.replaceChildren();
        const { profile, daily, weights, measurements, event } = currentProgressData;
        const today = (Array.isArray(daily) ? daily : []).find((entry) => entry.summary_date === localToday()) || null;
        const recentDays = (Array.isArray(daily) ? daily : []).slice(0, 7).reverse();
        let summary = "Odczyt zapisanych danych konta.";

        if (destination === "weight") {
            renderWeightProgress(current, chart, profile, weights);
            const rows = Array.isArray(weights) ? weights : [];
            summary = `${formatNumber(rows.length)} zapisanych pomiarów wagi; wykres pokazuje wyłącznie rzeczywiste wpisy.`;
        } else if (destination === "water") {
            const total = finiteNumber(currentDashboardSnapshot?.water_ml) ?? 0;
            current.append(detailStat("Dzisiaj", `${formatNumber(total)} ml`));
            current.append(detailStat("Cel dzienny", `${formatNumber(currentDashboardSnapshot?.water_target_ml)} ml`));
            const max = Math.max(1, ...recentDays.map((row) => finiteNumber(row.water_ml) || 0));
            recentDays.forEach((row) => chart.append(detailChartRow(formatDate(row.summary_date), finiteNumber(row.water_ml) || 0, max, `${formatNumber(row.water_ml)} ml`)));
            if (!recentDays.length) chart.textContent = "Historia nawodnienia pokaże się po zapisaniu danych.";
            summary = "Rzeczywiste dzienne zapisy nawodnienia z ostatnich dni.";
        } else if (destination === "steps") {
            const todaySteps = finiteNumber(today?.steps) ?? finiteNumber(currentDashboardSnapshot?.steps);
            current.append(detailStat("Dzisiaj", todaySteps === null ? "Brak dzisiejszego zapisu" : `${formatNumber(todaySteps)} kroków`));
            current.append(detailStat("Średnia tygodniowa", formatNumber(currentWeeklyProgressReport?.average_steps)));
            current.append(detailStat("Dni z zapisem", `${formatNumber(currentWeeklyProgressReport?.steps_days)} / 7`));
            const max = Math.max(1, ...recentDays.map((row) => finiteNumber(row.steps) || 0));
            recentDays.forEach((row) => chart.append(detailChartRow(formatDate(row.summary_date), finiteNumber(row.steps) || 0, max, `${formatNumber(row.steps)} kroków`)));
            if (!recentDays.length) chart.textContent = "Historia kroków pokaże się po zapisaniu danych.";
            summary = "Rzeczywiste zapisy kroków z konta. Nowy wpis zastępuje dzisiejszą wartość.";
        } else if (destination === "measurements") {
            const latest = measurements?.[0] || null;
            const fields = [["Talia", "waist_cm"], ["Biodra", "hips_cm"], ["Klatka", "chest_cm"], ["Ramię", "arm_cm"], ["Udo", "thigh_cm"]];
            current.append(detailStat("Ostatni pomiar", latest ? formatDate(latest.measurement_date) : "Brak pomiaru"));
            fields.forEach(([label, key]) => {
                const value = finiteNumber(latest?.[key]);
                current.append(detailStat(label, value === null ? "—" : `${formatWeight(value)} cm`));
            });
            (Array.isArray(measurements) ? measurements : []).slice(0, 10).forEach((row) => {
                const entry = document.createElement("section");
                entry.className = "measurement-history-entry";
                const heading = document.createElement("h3");
                heading.textContent = formatDate(row.measurement_date);
                const values = document.createElement("dl");
                values.className = "measurement-history-values";
                fields.forEach(([label, key]) => {
                    const term = document.createElement("dt");
                    const definition = document.createElement("dd");
                    const value = finiteNumber(row[key]);
                    term.textContent = label;
                    definition.textContent = value === null ? "—" : `${formatWeight(value)} cm`;
                    values.append(term, definition);
                });
                entry.append(heading, values);
                chart.append(entry);
            });
            if (!measurements?.length) chart.textContent = "Historia obwodów pokaże się po pierwszym zapisie.";
            summary = `${formatNumber(measurements?.length)} pomiarów zapisanych na koncie.`;
        } else if (destination === "event") {
            if (!event) {
                current.append(detailStat("Cel z datą", "Nie ustawiono"));
                summary = "Dodaj wydarzenie, żeby obliczyć orientacyjny zakres postępu.";
            } else {
                const projection = eventProjectionResult(event.event_date, finiteNumber(profile?.current_weight_kg), finiteNumber(profile?.goal_weight_kg));
                current.append(detailStat("Wydarzenie", event.event_name || "Cel z datą"));
                current.append(detailStat("Termin", formatDate(event.event_date)));
                if (projection) {
                    current.append(detailStat("Pozostało", `${projection.days} dni`));
                    current.append(detailStat("Orientacyjna zmiana", `${formatWeight(projection.minimumLossKg)}–${formatWeight(projection.maximumLossKg)} kg`));
                }
                summary = "Cel i termin zapisane na koncie; prognoza nie zmienia planu żywieniowego.";
            }
            if (event) chart.textContent = "Postęp wagi i terminu bazuje na Twoich rzeczywistych zapisach. Aktualny pomiar znajdziesz w sekcji Waga.";
        } else if (destination === "macros") {
            const dashboard = currentDashboardSnapshot || {};
            [["Kalorie", dashboard.calories_consumed, dashboard.calories_target, "kcal"], ["Białko", dashboard.protein_consumed, dashboard.protein_target, "g"], ["Tłuszcz", dashboard.fat_consumed, dashboard.fat_target, "g"], ["Węglowodany", dashboard.carbs_consumed, dashboard.carbs_target, "g"]].forEach(([label, actual, target, unit]) => {
                const amount = finiteNumber(actual);
                const goal = finiteNumber(target);
                const value = amount === null || goal === null ? "—" : `${formatNumber(amount)} / ${formatNumber(goal)} ${unit}`;
                current.append(detailStat(`${label} · dzisiaj`, value));
                if (amount !== null && goal !== null && goal > 0) chart.append(detailChartRow(label, amount, goal, value));
                else chart.append(detailStat(label, "Brak danych"));
            });
            summary = "Bieżące spożycie z dziennika i cele zapisane w aktywnym planie.";
        } else if (destination === "training-progress") {
            summary = renderTrainingProgressDetail(current, chart);
        } else if (destination === "strength-records") {
            summary = renderStrengthRecordsDetail(current, chart);
        } else if (destination === "report") {
            const report = currentWeeklyProgressReport || {};
            current.append(detailStat("Dni z danymi", `${formatNumber(report.data_days)} / 7`));
            current.append(detailStat("Średnie kroki", formatNumber(report.average_steps)));
            current.append(detailStat("Średnia woda", report.average_water_ml == null ? "—" : `${formatNumber(report.average_water_ml)} ml`));
            current.append(detailStat("Zmiana wagi", report.weight_change_kg == null ? "—" : `${formatWeight(report.weight_change_kg)} kg`));
            chart.textContent = `${formatNumber(report.meals_logged)} posiłków · ${formatNumber(report.average_calories)} kcal średnio dziennie · ${formatNumber(report.average_wellbeing_score)} / 5 samopoczucie`;
            summary = report.period_start && report.period_end ? `${formatDate(report.period_start)} – ${formatDate(report.period_end)} · podsumowanie z backendu.` : "Podsumowanie z ostatnich 7 dni z backendu.";
        } else if (destination === "check-in") {
            const days = checkInHistoryDays === 30 ? 30 : 7;
            const firstDate = new Date(`${localToday()}T00:00:00Z`);
            firstDate.setUTCDate(firstDate.getUTCDate() - days + 1);
            const firstDateText = firstDate.toISOString().slice(0, 10);
            const entries = (Array.isArray(daily) ? daily : [])
                .filter((entry) => entry.wellbeing_score !== null && entry.wellbeing_score !== undefined
                    && entry.summary_date >= firstDateText && entry.summary_date <= localToday())
                .sort((left, right) => String(right.summary_date).localeCompare(String(left.summary_date)));
            const average = entries.length
                ? Math.round(entries.reduce((total, entry) => total + Number(entry.wellbeing_score), 0) / entries.length)
                : null;
            const historyHeading = document.createElement("h3");
            historyHeading.className = "checkin-history-heading";
            historyHeading.textContent = "Historia samopoczucia";
            const filters = document.createElement("div");
            filters.className = "checkin-history-filters";
            filters.setAttribute("role", "group");
            filters.setAttribute("aria-label", "Zakres historii samopoczucia");
            [7, 30].forEach((range) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = `checkin-history-filter${range === days ? " active" : ""}`;
                button.dataset.checkinHistoryDays = String(range);
                button.setAttribute("aria-pressed", String(range === days));
                button.textContent = `${range} dni`;
                filters.append(button);
            });
            chart.append(historyHeading, filters);
            const averageText = document.createElement("p");
            averageText.className = "checkin-history-average";
            averageText.textContent = average === null ? "Brak zapisów w tym okresie." : `Średnia: ${wellbeingLabel(average)}`;
            chart.append(averageText);
            if (!entries.length) {
                const empty = document.createElement("p");
                empty.className = "empty-history";
                empty.textContent = "Zapisane Check In pojawią się tutaj.";
                chart.append(empty);
            } else {
                entries.forEach((entry) => {
                    const score = Number(entry.wellbeing_score);
                    const row = document.createElement("div");
                    row.className = "checkin-history-row";
                    const date = document.createElement("span");
                    date.textContent = formatDate(entry.summary_date);
                    const label = document.createElement("b");
                    label.className = `checkin-history-score checkin-score-${score}`;
                    label.textContent = `${wellbeingLabel(score)} · ${score}/5`;
                    row.append(date, label);
                    chart.append(row);
                });
            }
            summary = "Zapisz dzisiejsze samopoczucie i przeglądaj historię z ostatnich 7 lub 30 dni.";
        } else if (destination === "weekly-update") {
            const dueDate = weeklyRecalibrationDueDate(currentProgressData.firstPlanDate, currentProgressData.latestCheckIn?.period_end);
            summary = dueDate && dueDate <= localToday()
                ? "Cotygodniowa aktualizacja planu PRO. Wprowadzone dane i zatwierdzenie prześlemy do istniejącego silnika."
                : `Plan jest aktualny${dueDate ? ` · następna aktualizacja ${formatDate(dueDate)}` : ""}.`;
            renderWeeklyUpdateContent();
        }
        if (destination === "body-scan") renderBodyScanPhotoSlots();
        setText("progress-detail-summary", summary);
        setText("progress-detail-back", destination === "body-scan"
            ? `‹ ${languageText(bodyScanOpenedFromHome ? "bodyScanBackHome" : "bodyScanBack")}`
            : `‹ ${languageText("routes").progress}`);
        buildProgressEntry(destination);
        const entryCard = document.getElementById("progress-detail-entry-card");
        if (entryCard && destination === "body-scan") entryCard.hidden = true;
        if (destination === "check-in" && entryCard) chart.before(entryCard);
        else if (entryCard) current.after(chart);
    }

    function openProgressDestination(destination) {
        if (destination === "weekly-update" || destination === "check-in" || ["weight", "water", "steps", "measurements", "event", "macros", "report", "training-progress", "strength-records"].includes(destination)) {
            const sectionNav = document.getElementById("progress-section-nav");
            if (sectionNav) sectionNav.hidden = true;
            renderProgressDestination(destination);
        }
    }

    async function saveProgressEntry(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const destination = form.dataset.destination;
        const values = new FormData(form);
        const button = form.querySelector('[type="submit"]');
        if (!requireHealthWrite("progress-detail-status")) return;
        if (button) { button.disabled = true; button.textContent = "Zapisywanie…"; }
        setToolStatus("progress-detail-status", "Zapisywanie w aplikacji…");

        let result = { error: null };
        if (destination === "check-in") {
            const score = Number(values.get("wellbeing_score"));
            if (!Number.isInteger(score) || score < 1 || score > 5) {
                result.error = { message: "Wybierz samopoczucie." };
            } else {
                result = await client.rpc("set_daily_wellbeing", { p_score: score });
            }
        } else if (destination === "weight") {
            const weight = Number(String(values.get("weight_kg") || "").replace(",", "."));
            if (!Number.isFinite(weight) || weight < 35 || weight > 350) {
                result.error = { message: "Wpisz wagę od 35 do 350 kg." };
            } else {
                result = await client.rpc("log_weight", { p_weight_kg: weight, p_measured_at: new Date().toISOString() });
            }
        } else if (destination === "water") {
            const amount = Number(values.get("amount_ml"));
            if (!Number.isInteger(amount) || amount < 50 || amount > 2000) result.error = { message: "Wpisz od 50 do 2000 ml." };
            else result = await client.rpc("log_water", { p_amount_ml: amount });
        } else if (destination === "steps") {
            const steps = Number(values.get("steps"));
            if (!Number.isInteger(steps) || steps < 0 || steps > 200000) result.error = { message: "Wpisz liczbę kroków od 0 do 200 000." };
            else result = await client.rpc("log_steps", { p_steps: steps });
        } else if (destination === "measurements") {
            const body = {};
            [["waist_cm", "p_waist_cm"], ["hips_cm", "p_hips_cm"], ["chest_cm", "p_chest_cm"], ["arm_cm", "p_arm_cm"], ["thigh_cm", "p_thigh_cm"]].forEach(([name, key]) => {
                const raw = String(values.get(name) || "").trim();
                if (!raw) body[key] = null;
                else body[key] = Number(raw.replace(",", "."));
            });
            const entries = Object.values(body).filter((value) => value !== null);
            if (!entries.length) result.error = { message: "Wpisz przynajmniej jeden obwód." };
            else if (entries.some((value) => !Number.isFinite(value) || value < 10 || value > 300)) result.error = { message: "Każdy obwód musi mieścić się w zakresie 10–300 cm." };
            else result = await client.rpc("save_body_measurements", body);
        } else if (destination === "event") {
            const name = String(values.get("event_name") || "").trim();
            const date = String(values.get("event_date") || "");
            const profile = currentProgressData.profile;
            const projection = eventProjectionResult(date, finiteNumber(profile?.current_weight_kg), finiteNumber(profile?.goal_weight_kg));
            if (!name || name.length > 80 || !date) result.error = { message: "Podaj nazwę wydarzenia i prawidłową datę." };
            else if (date <= localToday()) result.error = { message: "Data wydarzenia musi być późniejsza niż dzisiaj." };
            else if (!projection) result.error = { message: "Uzupełnij prawidłową aktualną i docelową wagę w profilu." };
            else result = await client.rpc("save_event_goal", { p_event_name: name, p_event_date: date });
        } else {
            result.error = { message: "Ten ekran nie przyjmuje nowych zapisów." };
        }

        if (button) { button.disabled = false; button.textContent = destination === "check-in"
            ? (currentProgressData.daily.some((entry) => entry.summary_date === localToday() && finiteNumber(entry.wellbeing_score) !== null) ? "Zaktualizuj samopoczucie" : "Zapisz samopoczucie")
            : destination === "weight" ? "Zapisz wagę" : destination === "water" ? "Zapisz wodę" : destination === "steps" ? "Zapisz kroki" : destination === "measurements" ? "Zapisz obwody" : "Zapisz cel i oblicz"; }
        if (result.error) {
            const message = ["Wybierz samopoczucie.", "Wpisz wagę od 35 do 350 kg.", "Wpisz od 50 do 2000 ml.", "Wpisz liczbę kroków od 0 do 200 000.", "Wpisz przynajmniej jeden obwód.", "Każdy obwód musi mieścić się w zakresie 10–300 cm.", "Podaj nazwę wydarzenia i prawidłową datę.", "Data wydarzenia musi być późniejsza niż dzisiaj.", "Uzupełnij prawidłową aktualną i docelową wagę w profilu."].includes(result.error.message)
                ? result.error.message
                : healthWriteError(result.error, "Nie udało się zapisać danych w aplikacji.");
            setToolStatus("progress-detail-status", message, "error");
            return;
        }

        const savedMessage = destination === "check-in" ? "Dzisiejsze samopoczucie zapisane na Twoim koncie. Będzie widoczne także w aplikacji na Androida."
            : destination === "weight" ? "Pomiar wagi zapisany na Twoim koncie."
            : destination === "water" ? "Woda dopisana do dzisiejszego zapisu."
                : destination === "steps" ? "Dzisiejsza liczba kroków zapisana w aplikacji."
                    : destination === "measurements" ? "Obwody ciała zapisane w aplikacji."
                        : "Cel z datą zapisany i obliczony.";
        await refreshAccountData();
        setToolStatus("progress-detail-status", savedMessage, "success");
    }

    async function deleteProgressEvent() {
        if (!requireHealthWrite("progress-detail-status")) return;
        const remove = progressDetailEntryForm?.querySelector("[data-progress-event-delete]");
        if (remove) { remove.disabled = true; remove.textContent = "Usuwanie…"; }
        const { error } = await client.rpc("delete_event_goal");
        if (error) {
            if (remove) { remove.disabled = false; remove.textContent = "Usuń cel z datą"; }
            setToolStatus("progress-detail-status", healthWriteError(error, "Nie udało się usunąć celu."), "error");
            return;
        }
        await refreshAccountData();
        setToolStatus("progress-detail-status", "Cel z datą został usunięty z aplikacji.", "success");
    }

    async function loadCommunityDataForActiveUser() {
        const { data, error } = await client?.auth.getUser() || {};
        if (!error && data?.user && data.user.id === activeUserId) await loadCommunityData(data.user);
    }

    function setMealsView(view, { updateHash = true, scroll = true } = {}) {
        const nextView = view === "diary" ? "diary" : "plan";
        if (nextView === "diary" && !hasFullMealsAccess()) {
            openProfileCompletionOffer("access");
            return false;
        }
        activeMealsView = nextView;
        if (activeMealsView !== "diary") clearMealPhotoState();
        if (activeMealsView !== "diary") {
            stopFoodBarcodeCamera();
            stopMealVoiceInput();
            if (foodBarcodePanel) foodBarcodePanel.hidden = true;
        }
        const planView = document.getElementById("meals-plan-view");
        const diaryView = document.getElementById("meals-diary-view");
        const entryLinks = document.getElementById("meals-entry-links");
        if (planView) planView.hidden = activeMealsView !== "plan";
        if (diaryView) diaryView.hidden = activeMealsView !== "diary";
        if (entryLinks) entryLinks.hidden = activeMealsView === "diary";
        document.querySelectorAll("[data-meals-view]").forEach((button) => {
            const selected = button.dataset.mealsView === activeMealsView;
            button.classList.toggle("active", selected);
            button.setAttribute("aria-selected", String(selected));
            button.tabIndex = selected ? 0 : -1;
            const check = button.querySelector("span");
            if (check) check.hidden = !selected;
        });
        if (activeMealsView === "diary") {
            updateDiaryControls();
            void loadDiaryHistoryWeek();
            if (updateHash && window.location.hash !== "#meals/diary") {
                window.history.pushState({
                    ...(window.history.state || {}),
                    pwdRoute: "meals/diary",
                    pwdRouteHistory: [...appRouteHistory],
                    pwdParentPath: "meals",
                    pwdShortcutOpen: false
                }, "", "#meals/diary");
            }
        } else if (updateHash && window.location.hash === "#meals/diary") {
            if (window.history.state?.pwdParentPath === "meals") window.history.back();
            else window.history.replaceState({
                ...(window.history.state || {}),
                pwdRoute: "meals",
                pwdRouteHistory: [...appRouteHistory]
            }, "", "#meals");
        }
        if (activeMealsView === "diary" && scroll) {
            document.getElementById("meals-diary-view")?.scrollIntoView({ block: "start", behavior: "smooth" });
        }
        updateBackHomeButtonLabel();
        updateActiveShortcut();
        return true;
    }

    function renderTodayMeals(rows, { readOnly = false } = {}) {
        const list = document.getElementById("today-meals-list");
        if (!list) return;
        list.replaceChildren();
        const meals = Array.isArray(rows) ? rows : [];
        if (!readOnly) currentTodayMeals = meals;
        setText("today-meals-count", formatNumber(meals.length));
        if (!meals.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = languageText("diaryNoMeals");
            list.append(empty);
            return;
        }
        meals.forEach((meal) => {
            const card = document.createElement("article");
            card.className = "meal-log-card";
            const top = document.createElement("div");
            top.className = "meal-log-top";
            const copy = document.createElement("div");
            const title = document.createElement("h4");
            const items = document.createElement("p");
            const actions = document.createElement("div");
            const kcal = document.createElement("strong");
            title.textContent = formatMealType(meal.meal_type);
            items.textContent = (Array.isArray(meal.items) ? meal.items : []).map((item) => item.name).join(", ") || "Bez listy składników";
            kcal.textContent = `${formatNumber(meal.calories)} kcal`;
            actions.className = "meal-log-actions";
            if (!readOnly) {
                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.textContent = "×";
                deleteButton.setAttribute("aria-label", `Usuń ${formatMealType(meal.meal_type).toLowerCase()}`);
                deleteButton.addEventListener("click", () => void deleteTodayMeal(String(meal.id || "")));
                actions.append(deleteButton);
            }
            copy.append(title, items);
            actions.prepend(kcal);
            top.append(copy, actions);
            const macros = document.createElement("div");
            macros.className = "meal-macros";
            [
                `B ${formatNumber(meal.protein_g)} g`,
                `T ${formatNumber(meal.fat_g)} g`,
                `W ${formatNumber(meal.carbs_g)} g`,
                formatDate(meal.eaten_at, true)
            ].forEach((value) => {
                const span = document.createElement("span");
                span.textContent = value;
                macros.append(span);
            });
            card.append(top, macros);
            list.append(card);
        });
    }

    function updateDiaryControls() {
        const today = userLocalToday();
        const monday = mondayOfIsoDate(selectedDiaryDate);
        const currentMonday = mondayOfIsoDate(today);
        const readOnly = selectedDiaryDate !== today;
        if (diaryDatePicker) {
            diaryDatePicker.value = selectedDiaryDate;
            diaryDatePicker.max = today;
        }
        if (diaryWeekNext) diaryWeekNext.disabled = monday >= currentMonday;
        const start = formatIsoDate(monday, { day: "numeric", month: "long" });
        const end = formatIsoDate(shiftIsoDate(monday, 6), { day: "numeric", month: "long", year: "numeric" });
        setText("diary-week-range", `${languageText("diaryWeekLabel")} · ${start} – ${end}`);
        setText("today-meals-heading", selectedDiaryDate === today ? languageText("diaryTitleToday") : languageText("diaryTitleOther"));
        const addPanel = document.querySelector(".meals-add-section");
        if (addPanel) addPanel.hidden = readOnly;
        if (closeFoodDayButton) {
            closeFoodDayButton.hidden = readOnly;
            closeFoodDayButton.disabled = mealDraftBusy;
            closeFoodDayButton.textContent = languageText("diaryClose");
        }
        setText("saved-today-heading", languageText("diaryLogTitle"));
        document.querySelector(".meals-diary-heading > p")?.replaceChildren(document.createTextNode(readOnly ? languageText("diaryReadOnly") : languageText("diaryStatusOpen")));
        updateMealPhotoControls();
    }

    function renderDiaryWeekDays() {
        if (!diaryWeekDays) return;
        const weekStart = mondayOfIsoDate(selectedDiaryDate);
        const today = userLocalToday();
        const rowsByDay = new Map();
        const summariesByDay = new Map();
        diaryHistoryWeek.forEach((meal) => {
            const date = String(meal.eaten_date || "").slice(0, 10);
            if (!date) return;
            if (!rowsByDay.has(date)) rowsByDay.set(date, []);
            rowsByDay.get(date).push(meal);
        });
        diaryHistoryWeek = [...diaryHistoryWeek].sort((a, b) => String(a.eaten_at).localeCompare(String(b.eaten_at)));
        diaryDateSummaries.forEach((summary, day) => summariesByDay.set(day, summary));
        diaryWeekDays.replaceChildren();
        const weekdayFormatter = new Intl.DateTimeFormat(currentLocale(), { weekday: "short", timeZone: "UTC" });
        for (let index = 0; index < 7; index += 1) {
            const date = shiftIsoDate(weekStart, index);
            const dayMeals = rowsByDay.get(date) || [];
            const summary = summariesByDay.get(date);
            const closed = summary?.food_log_complete === true;
            const button = document.createElement("button");
            button.type = "button";
            button.className = "diary-week-day";
            button.dataset.hasMeals = String(dayMeals.length > 0);
            button.dataset.closed = String(closed);
            button.setAttribute("role", "tab");
            button.setAttribute("aria-selected", String(date === selectedDiaryDate));
            button.disabled = date > today;
            const label = document.createElement("span");
            label.textContent = weekdayFormatter.format(new Date(`${date}T12:00:00Z`)).replace(/\.$/, "");
            const dayNumber = document.createElement("b");
            dayNumber.textContent = String(Number(date.slice(-2)));
            button.append(label, dayNumber);
            if (date <= today) button.addEventListener("click", () => {
                selectedDiaryDate = date;
                updateDiaryControls();
                renderDiaryWeekDays();
                renderSelectedDiaryDay();
            });
            diaryWeekDays.append(button);
        }
    }

    function hasFullMealsAccess() {
        return currentUserIsAdmin || currentPremiumSnapshot?.is_pro === true;
    }

    function returnHomeAfterMealsAccessLoss() {
        appRouteHistory = appRouteHistory.filter((route) => route !== "meals" && route !== "fridge");
        if (currentAppRoute !== "home") navigateTo("home", false);
        window.history.replaceState({
            ...(window.history.state || {}),
            pwdRoute: "home",
            pwdRouteHistory: [...appRouteHistory],
            pwdParentPath: null,
            pwdShortcutOpen: false
        }, "", "#home");
    }

    function renderSelectedDiaryDay() {
        const date = selectedDiaryDate;
        const today = userLocalToday();
        const meals = diaryHistoryWeek.filter((meal) => String(meal.eaten_date || "").slice(0, 10) === date);
        const summary = diaryDateSummaries.get(date);
        const isClosed = summary?.food_log_complete === true;
        const state = document.getElementById("diary-day-state");
        let stateText = languageText("diaryDayEmpty");
        let stateName = "empty";
        if (!diarySummaryAvailable) { stateText = languageText("diaryDayIncomplete"); stateName = "incomplete"; }
        else if (isClosed) { stateText = languageText("diaryDayClosed"); stateName = "closed"; }
        else if (meals.length) { stateText = languageText("diaryDayIncomplete"); stateName = "incomplete"; }
        else if (date === today) { stateText = languageText("diaryDayOpen"); stateName = "empty"; }
        if (state) { state.dataset.state = stateName; state.textContent = stateText; }
        renderTodayMeals(meals, { readOnly: date !== today });
        const totals = meals.reduce((result, meal) => ({
            calories: result.calories + (finiteNumber(meal.calories) ?? 0),
            protein: result.protein + (finiteNumber(meal.protein_g) ?? 0),
            fat: result.fat + (finiteNumber(meal.fat_g) ?? 0),
            carbs: result.carbs + (finiteNumber(meal.carbs_g) ?? 0)
        }), { calories: 0, protein: 0, fat: 0, carbs: 0 });
        const hasNutrition = meals.length > 0 || (isClosed && summary?.fasting_day === true);
        setText("diary-day-calories", hasNutrition ? `${formatNumber(totals.calories)} kcal` : "—");
        setText("diary-day-protein", hasNutrition ? `${formatMacro(totals.protein)} g` : "—");
        setText("diary-day-fat", hasNutrition ? `${formatMacro(totals.fat)} g` : "—");
        setText("diary-day-carbs", hasNutrition ? `${formatMacro(totals.carbs)} g` : "—");
        setText("meals-message", isClosed ? languageText("diaryDayClosed") : meals.length ? languageText("diaryDayIncomplete") : languageText("diaryNoMeals"));
        updateDiaryControls();
    }

    async function loadDiaryHistoryWeek() {
        if (!client || !activeUserId) return;
        const sequence = ++diaryHistorySequence;
        const weekStart = mondayOfIsoDate(selectedDiaryDate);
        const weekEnd = shiftIsoDate(weekStart, 6);
        const throughDate = weekEnd > userLocalToday() ? userLocalToday() : weekEnd;
        if (diaryDatePicker) diaryDatePicker.value = selectedDiaryDate;
        if (diaryWeekDays) diaryWeekDays.setAttribute("aria-busy", "true");
        setText("meals-message", languageText("diaryLoading"));
        const [mealsResult, summaryResult] = await Promise.all([
            client.rpc("get_meal_history", { p_start_date: weekStart, p_end_date: weekEnd }),
            client.from("daily_summaries").select("summary_date,food_log_complete,fasting_day").gte("summary_date", weekStart).lte("summary_date", throughDate)
        ]);
        if (sequence !== diaryHistorySequence || !activeUserId) return;
        if (diaryWeekDays) diaryWeekDays.removeAttribute("aria-busy");
        if (mealsResult.error) {
            diaryHistoryWeek = [];
            diaryDateSummaries = new Map();
            diarySummaryAvailable = false;
            renderDiaryWeekDays();
            renderSelectedDiaryDay();
            setText("meals-message", languageText("diaryUnavailable"));
            return;
        }
        diaryHistoryWeek = Array.isArray(mealsResult.data) ? mealsResult.data : [];
        diarySummaryAvailable = !summaryResult.error;
        diaryDateSummaries = new Map((summaryResult.error ? [] : Array.isArray(summaryResult.data) ? summaryResult.data : [])
            .map((row) => [String(row.summary_date).slice(0, 10), row]));
        renderDiaryWeekDays();
        renderSelectedDiaryDay();
    }

    function mealPlanDay(dayIndex) {
        return currentMealPlan?.days?.find((entry) => Number(entry.day_index) === dayIndex) || null;
    }

    function mealPlanDayIsCompleteAndFresh(plan, dayIndex, previousRecipeKeys) {
        if (!Array.isArray(plan?.days)) return false;
        const day = plan.days.find((entry) => Number(entry.day_index) === dayIndex);
        const meals = Array.isArray(day?.meals) ? day.meals : [];
        const expectedCount = Number(plan.meals_per_day ?? plan.mealsPerDay ?? currentNutritionPlan?.meals_per_day);
        if (!Number.isInteger(expectedCount) || expectedCount < 1 || meals.length !== expectedCount) return false;
        if (!meals.every((meal) => {
            const ingredients = Array.isArray(meal.ingredients) ? meal.ingredients : [];
            const snack = String(meal.meal_type || meal.mealType || "").toLowerCase() === "snack";
            return ingredients.length >= (snack ? 2 : 3) && ingredients.length <= (snack ? 4 : 6);
        })) return false;
        if (!previousRecipeKeys.length) return true;
        const nextRecipeKeys = meals.map((meal) => String(meal.recipe_key ?? meal.recipeKey ?? ""));
        return JSON.stringify(nextRecipeKeys) !== JSON.stringify(previousRecipeKeys);
    }

    function mealPlanActionBusy() {
        return mealPlanGenerating || Boolean(mealPlanSwappingId) || Boolean(mealPlanLoggingId);
    }

    function planFoodName(value) {
        const clean = String(value || "").trim().replace(/\s+/g, " ");
        const lower = clean.toLocaleLowerCase(currentLocale());
        if (lower.startsWith("majonez")) return "Majonez";
        if (lower.startsWith("masło ekstra") || lower.startsWith("maslo ekstra")) return "Masło";
        return clean
            .replace(/\b(Koral|Winiary|Hellmann'?s|Kotlin|Pudliszki)\b/gi, "")
            .replace(/\s+/g, " ")
            .trim();
    }

    function formatShoppingQuantity(value) {
        const grams = finiteNumber(value);
        if (grams === null || grams <= 0) return "0 g";
        if (grams >= 1000) {
            return `${new Intl.NumberFormat(currentLocale(), { maximumFractionDigits: 2 }).format(grams / 1000)} kg`;
        }
        return `${formatNumber(grams)} g`;
    }

    function planElement(tag, className = "", textContent = "") {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (textContent) element.textContent = textContent;
        return element;
    }

    function mealSwapRequirement() {
        if (!client || !activeUserId) return "Sesja wygasła. Zaloguj się ponownie.";
        if (!currentPremiumSnapshot?.meal_plan_allowed) return "Zamiany posiłków wymagają aktywnego dostępu PRO.";
        if (currentMealPreferences?.complete !== true) return "Najpierw zapisz alergie i preferencje na Home.";
        if (currentPremiumSnapshot?.meal_swap_allowed !== true) return "Dzisiejszy limit zamian posiłków został wykorzystany.";
        return null;
    }

    function mealPlanGenerationRequirement(dayIndex) {
        if (!client || !activeUserId) return "Sesja wygasła. Zaloguj się ponownie.";
        if (!profileReadyForWrites) return "Najpierw dokończ profil Project Weight Drop.";
        if (!healthConsentGranted) return "Najpierw zapisz zgodę na dane zdrowotne na Home.";
        if (!currentNutritionPlan) return "Brak aktywnego planu kalorii i makro. Najpierw dokończ konfigurację planu.";
        if (premiumSnapshotUnavailable || !currentPremiumSnapshot) return "Nie udało się sprawdzić dostępu PRO. Odśwież stronę i spróbuj ponownie.";
        if (!currentPremiumSnapshot.meal_plan_allowed) return "Generowanie planu 7 dni wymaga aktywnego dostępu PRO.";
        if (!currentSafetyProfileComplete) return "Najpierw uzupełnij profil bezpieczeństwa na Home.";
        if (mealPlanDay(dayIndex) && currentPremiumSnapshot?.meal_day_regeneration_allowed !== true) {
            return "Dzisiejszy limit ponownego generowania dni został wykorzystany.";
        }
        return null;
    }

    function confirmNoAllergiesForMealPlan() {
        const dialog = document.getElementById("meal-no-allergies-dialog");
        const copy = currentLanguage === "en"
            ? ["Meal safety", "Do you have food allergies? If you do, set exclusions before generating. If you have no allergies, confirm below.", "Cancel", "I have no allergies"]
            : currentLanguage === "de"
                ? ["Mahlzeitensicherheit", "Hast du Lebensmittelallergien? Wenn ja, lege Ausschlüsse vor der Generierung fest. Wenn nicht, bestätige unten.", "Abbrechen", "Ich habe keine Allergien"]
                : ["Bezpieczeństwo posiłków", "Czy masz alergie pokarmowe? Jeśli masz alergię, ustaw wykluczenia przed generowaniem. Jeśli nie masz alergii, potwierdź poniżej.", "Anuluj", "Nie mam alergii"];
        setText("meal-no-allergies-title", copy[0]);
        setText("meal-no-allergies-copy", copy[1]);
        const buttons = dialog?.querySelectorAll("button") || [];
        if (buttons[0]) buttons[0].textContent = copy[2];
        if (buttons[1]) buttons[1].textContent = copy[3];
        if (!dialog?.showModal) return Promise.resolve(window.confirm(copy[1]));
        dialog.returnValue = "";
        return new Promise((resolve) => {
            dialog.addEventListener("close", () => resolve(dialog.returnValue === "confirm"), { once: true });
            dialog.showModal();
        });
    }

    function updateMealGenerationAccess() {
        const premium = currentPremiumSnapshot;
        const preferencesStatus = document.getElementById("meal-plan-preferences-status");
        if (preferencesStatus) preferencesStatus.hidden = currentMealPreferences?.complete !== true;
        let title = "Sprawdzanie dostępu…";
        let copy = "Plan korzysta z aktywnej diety, kalorii, makro i zabezpieczeń konta.";
        let quota = "—";
        if (premiumSnapshotUnavailable) {
            title = "Nie udało się sprawdzić dostępu PRO";
            copy = "Odśwież stronę i spróbuj ponownie.";
            quota = "BŁĄD ODCZYTU";
        } else if (premium) {
            if (!premium.meal_plan_allowed) {
                title = "Plan 7 dni jest dostępny w PRO";
                copy = "Aktywuj PRO w aplikacji Android, aby generować dni planu także w przeglądarce.";
                quota = "FREE";
            } else if (!profileReadyForWrites) {
                title = "Dokończ profil Project Weight Drop";
                copy = "Aktywny profil jest wymagany do użycia planu kalorii i makro.";
                quota = "WYMAGANE";
            } else if (!healthConsentGranted) {
                title = "Zapisz zgodę na dane zdrowotne";
                copy = "Zgoda na Home jest wymagana przed generowaniem planu w przeglądarce.";
                quota = "WYMAGANE";
            } else if (!currentSafetyProfileComplete) {
                title = "Uzupełnij profil bezpieczeństwa";
                copy = "Odpowiedz na wszystkie pytania bezpieczeństwa na Home przed generowaniem.";
                quota = "WYMAGANE";
            } else if (currentMealPreferences?.complete !== true) {
                title = "Sprawdź alergie przed generowaniem";
                copy = "Jeśli nie masz alergii, potwierdzisz to przy pierwszym generowaniu. Przy alergiach zapisz wykluczenia na Home.";
                quota = "POTWIERDŹ";
            } else if (!currentNutritionPlan) {
                title = "Brak aktywnego planu kalorii i makro";
                copy = "Najpierw dokończ konfigurację planu Project Weight Drop.";
                quota = "BRAK PLANU";
            } else {
                title = `Gotowe do generowania · ${formatDiet(currentNutritionPlan.diet_type)}`;
                copy = "Każdy dzień korzysta z aktywnego planu kalorii, preferencji i wykluczeń.";
                quota = currentUserIsAdmin
                    ? "ADMIN · BEZ LIMITU"
                    : `DZIŚ · DNI ${formatNumber(premium.meal_day_regeneration_remaining)}/${formatNumber(premium.meal_day_regeneration_limit)} · POSIŁKI ${formatNumber(premium.meal_swap_remaining)}/${formatNumber(premium.meal_swap_limit)}`;
            }
        }
        setText("meal-plan-access-title", title);
        setText("meal-plan-access-copy", copy);
        setText("meal-plan-quota", quota);
        document.querySelector(".meal-plan-access")?.classList.toggle(
            "ready",
            !premiumSnapshotUnavailable && premium?.meal_plan_allowed === true && !mealPlanGenerationRequirement(selectedMealPlanDay)
        );
        document.querySelectorAll("[data-generate-meal-day]").forEach((button) => {
            button.disabled = mealPlanActionBusy();
            if (mealPlanGenerating && Number(button.dataset.generateMealDay) === selectedMealPlanDay) {
                button.textContent = `Przemala układa dzień ${selectedMealPlanDay + 1}…`;
            }
        });
    }

    function mealGenerationButton(dayIndex, regenerate = false) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = regenerate ? "meal-plan-regenerate" : "meal-plan-generate";
        button.dataset.generateMealDay = String(dayIndex);
        button.textContent = regenerate ? `Wygeneruj ponownie dzień ${dayIndex + 1}` : `Wygeneruj dzień ${dayIndex + 1}`;
        button.addEventListener("click", () => void generateMealPlanDay(dayIndex));
        return button;
    }

    function renderMealPlanDaySummary(day) {
        const card = planElement("section", "meal-plan-day-summary");
        card.setAttribute("aria-label", `Podsumowanie dnia ${Number(day.day_index) + 1}`);
        const heading = planElement(
            "h3",
            "",
            `Dzień ${Number(day.day_index) + 1} - ${formatMacro(day.calories)} / ${formatNumber(currentMealPlan?.calories_target)} kcal`
        );
        const macros = planElement("div", "meal-plan-summary-macros");
        [
            ["Białko", `${formatMacro(day.protein_g)} g`, "protein"],
            ["Tłuszcz", `${formatMacro(day.fat_g)} g`, "fat"],
            ["Węgle", `${formatMacro(day.carbs_g)} g`, "carbs"]
        ].forEach(([label, value, kind]) => {
            const pill = planElement("div", `meal-plan-macro-pill ${kind}`);
            pill.append(planElement("span", "", label), planElement("strong", "", value));
            macros.append(pill);
        });
        const progress = planElement("div", "meal-plan-day-progress");
        const target = finiteNumber(currentMealPlan?.calories_target) ?? 0;
        const calories = finiteNumber(day.calories) ?? 0;
        const percent = target > 0 ? Math.min(100, Math.max(0, (calories / target) * 100)) : 0;
        progress.setAttribute("role", "progressbar");
        progress.setAttribute("aria-valuemin", "0");
        progress.setAttribute("aria-valuemax", String(target || 100));
        progress.setAttribute("aria-valuenow", String(Math.round(calories)));
        const progressValue = planElement("span");
        progressValue.style.width = `${percent}%`;
        progress.append(progressValue);
        card.append(heading, macros, progress);
        if (String(currentMealPlan?.diet_type || "").toLowerCase() === "keto") {
            card.append(planElement(
                "p",
                "meal-plan-keto-line",
                `Błonnik ${formatMacro(day.fiber_g)} g · Węglowodany netto ${formatMacro(day.net_carbs_g)} g`
            ));
        }
        return card;
    }

    function renderMealPlanMealCard(meal) {
        const mealId = String(meal.id || "");
        const expanded = expandedMealPlanIds.has(mealId);
        const locked = lockedMealPlanIds.has(mealId);
        const eaten = meal.eaten_today === true;
        const card = planElement("article", `meal-plan-card${expanded ? " expanded" : ""}`);

        const top = planElement("div", "meal-plan-card-top");
        top.append(planElement("h4", "", formatMealType(meal.meal_type)));
        const logButton = planElement(
            "button",
            `meal-plan-log${eaten ? " complete" : ""}`,
            mealPlanLoggingId === mealId ? "Dodawanie…" : eaten ? `✓ ${languageText("mealEaten")}` : languageText("mealAddToToday")
        );
        logButton.type = "button";
        logButton.dataset.logMeal = mealId;
        logButton.disabled = eaten || mealPlanActionBusy();
        logButton.addEventListener("click", () => void logMealPlanMealToday(mealId));
        top.append(logButton);

        const title = planElement("p", "meal-plan-meal-title", meal.title || "Posiłek");
        const macroLine = planElement(
            "p",
            "meal-plan-meal-macros",
            `${formatNumber(meal.calories)} kcal · Białko ${formatMacro(meal.protein_g)} g · Tłuszcz ${formatMacro(meal.fat_g)} g · Węgle ${formatMacro(meal.carbs_g)} g`
        );
        card.append(top, title, macroLine);
        if (String(currentMealPlan?.diet_type || "").toLowerCase() === "keto") {
            card.append(planElement(
                "p",
                "meal-plan-keto-line",
                `Błonnik ${formatMacro(meal.fiber_g)} g · Netto ${formatMacro(meal.net_carbs_g)} g`
            ));
        }

        const ingredients = Array.isArray(meal.ingredients) ? meal.ingredients : [];
        const toggle = planElement("button", "meal-plan-expand");
        toggle.type = "button";
        toggle.setAttribute("aria-expanded", String(expanded));
        toggle.append(
            planElement("span", "meal-plan-chevron", expanded ? "⌄" : "›"),
            planElement("span", "", `Składniki (${ingredients.length})`)
        );
        toggle.addEventListener("click", () => {
            if (expandedMealPlanIds.has(mealId)) expandedMealPlanIds.delete(mealId);
            else expandedMealPlanIds.add(mealId);
            renderMealPlanDay(selectedMealPlanDay);
        });
        card.append(toggle);

        const details = planElement("div", "meal-plan-card-details");
        details.hidden = !expanded;
        const ingredientList = planElement("div", "meal-plan-ingredients");
        ingredients.forEach((ingredient) => {
            const row = planElement("div", "meal-plan-ingredient");
            row.append(
                planElement("span", "", planFoodName(ingredient.food_name) || "Składnik"),
                planElement("strong", "", `${formatMacro(ingredient.grams)} g`)
            );
            ingredientList.append(row);
        });
        if (!ingredients.length) ingredientList.append(planElement("p", "meal-plan-no-ingredients", "Brak listy składników."));
        details.append(ingredientList);
        const instructions = String(meal.preparation_instructions || "").trim();
        if (instructions) {
            const preparation = planElement("section", "meal-plan-preparation");
            preparation.append(
                planElement("h5", "", `Sposób przygotowania · ${formatNumber(meal.estimated_prep_minutes)} min`),
                planElement("p", "", instructions)
            );
            details.append(preparation);
        }
        card.append(details);

        const actions = planElement("div", "meal-plan-card-actions");
        const swapRequirement = mealSwapRequirement();
        const swapButton = planElement(
            "button",
            "meal-plan-link-action swap",
            mealPlanSwappingId === mealId
                ? "Zamieniam posiłek…"
                : swapRequirement && currentPremiumSnapshot?.meal_swap_allowed === false
                    ? "Limit wykorzystany"
                    : "Zamień ten posiłek ›"
        );
        swapButton.type = "button";
        swapButton.dataset.swapMeal = mealId;
        swapButton.disabled = Boolean(swapRequirement) || mealPlanActionBusy();
        swapButton.title = swapRequirement || "Zamień tylko ten posiłek i zachowaj resztę dnia";
        swapButton.addEventListener("click", () => void swapMealPlanMeal(mealId));

        const lockButton = planElement("button", `meal-plan-link-action lock${locked ? " active" : ""}`, locked ? "✓ Zachowany" : "Zachowaj");
        lockButton.type = "button";
        lockButton.dataset.lockMeal = mealId;
        lockButton.setAttribute("aria-pressed", String(locked));
        lockButton.disabled = mealPlanActionBusy();
        lockButton.addEventListener("click", () => {
            if (lockedMealPlanIds.has(mealId)) lockedMealPlanIds.delete(mealId);
            else lockedMealPlanIds.add(mealId);
            renderMealPlanDay(selectedMealPlanDay);
        });
        actions.append(swapButton, lockButton);
        card.append(actions);
        return card;
    }

    function renderMealPlanShoppingList(day) {
        const wrapper = planElement("div", "meal-plan-shopping-wrap");
        const button = planElement("button", "meal-plan-shopping-toggle", mealPlanShoppingOpen ? "Ukryj listę zakupów" : "Lista zakupów");
        button.type = "button";
        button.setAttribute("aria-expanded", String(mealPlanShoppingOpen));
        button.addEventListener("click", () => {
            mealPlanShoppingOpen = !mealPlanShoppingOpen;
            renderMealPlanDay(selectedMealPlanDay);
        });
        wrapper.append(button);
        if (!mealPlanShoppingOpen) return wrapper;

        const aggregated = new Map();
        (Array.isArray(day.meals) ? day.meals : []).forEach((meal) => {
            (Array.isArray(meal.ingredients) ? meal.ingredients : []).forEach((ingredient) => {
                const name = planFoodName(ingredient.food_name);
                const key = String(ingredient.food_id || name).toLowerCase();
                if (!name || !key) return;
                const current = aggregated.get(key) || { name, grams: 0 };
                current.grams += finiteNumber(ingredient.grams) ?? 0;
                aggregated.set(key, current);
            });
        });
        const panel = planElement("section", "meal-plan-shopping-list");
        panel.append(planElement("h4", "", `Lista zakupów · Dzień ${Number(day.day_index) + 1}`));
        [...aggregated.values()]
            .filter((item) => item.grams > 0)
            .sort((left, right) => left.name.localeCompare(right.name, currentLanguage))
            .forEach((item) => {
                const row = planElement("div", "meal-plan-shopping-row");
                row.append(planElement("span", "", item.name), planElement("strong", "", formatShoppingQuantity(item.grams)));
                panel.append(row);
            });
        wrapper.append(panel);
        return wrapper;
    }

    function renderMealPlanDay(dayIndex) {
        selectedMealPlanDay = dayIndex;
        document.querySelectorAll("#meal-day-tabs button").forEach((button) => {
            const selected = Number(button.dataset.dayIndex) === dayIndex;
            button.classList.toggle("active", selected);
            button.setAttribute("aria-selected", String(selected));
        });
        const list = document.getElementById("meal-plan-list");
        if (!list) return;
        list.replaceChildren();
        const day = mealPlanDay(dayIndex);
        if (!day) {
            const empty = document.createElement("div");
            empty.className = "meal-plan-empty";
            const heading = document.createElement("h4");
            const copy = document.createElement("p");
            heading.textContent = `Dzień ${dayIndex + 1}`;
            copy.textContent = "Ten dzień nie został jeszcze wygenerowany. Użyje aktywnego planu, ustawionej diety, alergii i profilu bezpieczeństwa.";
            empty.append(heading, copy, mealGenerationButton(dayIndex));
            list.append(empty);
            updateMealGenerationAccess();
            return;
        }
        list.append(renderMealPlanDaySummary(day));
        const meals = (Array.isArray(day.meals) ? day.meals : [])
            .slice()
            .sort((left, right) => Number(left.meal_order) - Number(right.meal_order));
        meals.forEach((meal) => list.append(renderMealPlanMealCard(meal)));
        if (!meals.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = "Ten dzień nie zawiera posiłków.";
            list.append(empty);
        }
        list.append(renderMealPlanShoppingList(day));
        if (lockedMealPlanIds.size) {
            list.append(planElement("p", "meal-plan-locked-count", `Zachowane posiłki: ${lockedMealPlanIds.size}`));
        }
        const action = document.createElement("div");
        action.className = "meal-plan-regenerate-wrap";
        action.append(mealGenerationButton(dayIndex, true));
        list.append(action);
        updateMealGenerationAccess();
    }

    function renderMealPlan(plan, preferredDay = null, options = {}) {
        const previousPlanId = currentMealPlan?.id || null;
        currentMealPlan = plan && Array.isArray(plan.days) ? plan : null;
        const allMealIds = new Set((currentMealPlan?.days || []).flatMap((day) =>
            (Array.isArray(day.meals) ? day.meals : []).map((meal) => String(meal.id || "")).filter(Boolean)
        ));
        lockedMealPlanIds = new Set([...lockedMealPlanIds].filter((id) => allMealIds.has(id)));
        expandedMealPlanIds = new Set([...expandedMealPlanIds].filter((id) => allMealIds.has(id)));
        if (options.resetUi === true || previousPlanId !== currentMealPlan?.id) {
            lockedMealPlanIds.clear();
            mealPlanShoppingOpen = false;
            expandedMealPlanIds = new Set(allMealIds);
        }
        const tabs = document.getElementById("meal-day-tabs");
        const list = document.getElementById("meal-plan-list");
        if (!tabs || !list) return;
        const generatedDays = new Set((currentMealPlan?.days || [])
            .map((day) => Number(day.day_index))
            .filter((day) => Number.isInteger(day) && day >= 0 && day <= 6));
        setText("meal-plan-generated-count", `${generatedDays.size} z 7`);
        tabs.replaceChildren();
        for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
            const button = document.createElement("button");
            button.type = "button";
            button.dataset.dayIndex = String(dayIndex);
            button.setAttribute("role", "tab");
            const generated = Boolean(mealPlanDay(dayIndex));
            button.textContent = `${dayIndex + 1}${generated ? " ✓" : ""}`;
            button.addEventListener("click", () => {
                mealPlanShoppingOpen = false;
                lockedMealPlanIds.clear();
                const selectedDay = mealPlanDay(dayIndex);
                (selectedDay?.meals || []).forEach((meal) => expandedMealPlanIds.add(String(meal.id || "")));
                renderMealPlanDay(dayIndex);
                if (!selectedDay && !mealPlanActionBusy()) void generateMealPlanDay(dayIndex);
            });
            tabs.append(button);
        }
        const firstGeneratedDay = currentMealPlan?.days?.find((day) => Array.isArray(day.meals) && day.meals.length)?.day_index;
        const hasPreferredDay = preferredDay !== null && preferredDay !== undefined;
        const requestedDay = Number(preferredDay);
        const startDay = hasPreferredDay && Number.isInteger(requestedDay) && requestedDay >= 0 && requestedDay <= 6
            ? requestedDay
            : Number.isFinite(Number(firstGeneratedDay)) ? Number(firstGeneratedDay) : 0;
        renderMealPlanDay(startDay);
        if (currentMealPlan) {
            setText("meal-plan-message", `${formatDiet(currentMealPlan.diet_type)} · ${formatNumber(currentMealPlan.calories_target)} kcal · tydzień od ${formatDate(currentMealPlan.week_start)}`);
        } else {
            setText("meal-plan-message", "Wybierz dzień i wygeneruj pierwszy plan.");
        }
    }

    async function refreshMealViews(preferredDay) {
        const [dashboardResult, todayMealsResult, planResult] = await Promise.all([
            client.rpc("get_dashboard_snapshot"),
            client.rpc("get_today_meals"),
            client.rpc("get_current_meal_plan")
        ]);
        if (!dashboardResult.error) renderDashboard(dashboardResult.data);
        if (!todayMealsResult.error) renderTodayMeals(todayMealsResult.data);
        if (planResult.error || !planResult.data) return false;
        renderMealPlan(planResult.data, preferredDay);
        return true;
    }

    async function logMealPlanMealToday(mealId) {
        if (mealPlanActionBusy() || !mealId) return;
        mealPlanLoggingId = mealId;
        setToolStatus("meal-plan-action-status", "Dodaję posiłek do dzisiejszego bilansu…");
        renderMealPlanDay(selectedMealPlanDay);
        const preferredDay = selectedMealPlanDay;
        try {
            const { error } = await client.rpc("log_meal_plan_meal_today", { p_meal_plan_meal_id: mealId });
            if (error) {
                setToolStatus("meal-plan-action-status", friendlyDataError(error), "error");
                return;
            }
            const refreshed = await refreshMealViews(preferredDay);
            setToolStatus(
                "meal-plan-action-status",
                refreshed ? "Posiłek dodano do dzisiejszego bilansu." : "Posiłek zapisano, ale odświeżenie widoku nie powiodło się.",
                refreshed ? "success" : "error"
            );
        } catch {
            setToolStatus("meal-plan-action-status", "Nie udało się dodać posiłku do dzisiejszego bilansu.", "error");
        } finally {
            mealPlanLoggingId = null;
            renderMealPlanDay(selectedMealPlanDay);
        }
    }

    async function swapMealPlanMeal(mealId) {
        if (mealPlanActionBusy() || !mealId) return;
        const requirement = mealSwapRequirement();
        if (requirement) {
            setToolStatus("meal-plan-action-status", requirement, "error");
            return;
        }
        mealPlanSwappingId = mealId;
        const preferredDay = selectedMealPlanDay;
        setToolStatus("meal-plan-action-status", "Przemala dobiera nowy posiłek i sprawdza cały dzień. To może potrwać do 90 sekund…");
        renderMealPlanDay(preferredDay);
        try {
            const { data, error } = await client.functions.invoke("swap-meal", { body: { meal_id: mealId } });
            if (error || data?.error) {
                const code = await edgeFunctionErrorCode(error, data);
                if (["pro_meal_swap_daily_limit_reached", "trial_meal_swap_limit_reached", "meal_swap_quota_exhausted"].includes(String(code).toLowerCase())) {
                    await refreshPremiumSnapshot({ force: true });
                }
                setToolStatus("meal-plan-action-status", featureErrorMessage(code, "zamiany posiłku"), "error");
                return;
            }
            let updatedPlan = data?.plan && Array.isArray(data.plan.days) ? data.plan : null;
            if (!updatedPlan) {
                const readback = await client.rpc("get_current_meal_plan");
                if (!readback.error && readback.data && Array.isArray(readback.data.days)) updatedPlan = readback.data;
            }
            if (!updatedPlan) {
                setToolStatus("meal-plan-action-status", "Posiłek został wysłany do zamiany, ale nie udało się potwierdzić nowego planu.", "error");
                return;
            }
            await refreshPremiumSnapshot({ force: true });
            renderMealPlan(updatedPlan, preferredDay);
            setToolStatus("meal-plan-action-status", "Posiłek zamieniono i ponownie sprawdzono cały dzień.", "success");
        } catch {
            setToolStatus("meal-plan-action-status", "Nie udało się połączyć z funkcją zamiany posiłku.", "error");
        } finally {
            mealPlanSwappingId = null;
            renderMealPlanDay(selectedMealPlanDay);
            updateMealGenerationAccess();
        }
    }

    async function generateMealPlanDay(dayIndex) {
        if (mealPlanActionBusy() || !Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 6) return;
        const requirement = mealPlanGenerationRequirement(dayIndex);
        if (requirement) {
            setToolStatus("meal-plan-action-status", requirement, "error");
            return;
        }
        if (currentMealPreferences?.complete !== true) {
            mealPlanGenerating = true;
            try {
                if (!await confirmNoAllergiesForMealPlan()) return;
                setToolStatus("meal-plan-action-status", "Zapisuję potwierdzenie braku alergii…");
                const confirmation = await client.functions.invoke("confirm-no-allergies");
                if (confirmation.error || confirmation.data?.error) throw confirmation.error || new Error("allergy_confirmation_failed");
                currentMealPreferences = { ...(currentMealPreferences || {}), complete: true, allergen_keys: [] };
                updateMealGenerationAccess();
            } catch {
                setToolStatus("meal-plan-action-status", "Nie udało się potwierdzić preferencji alergicznych. Spróbuj ponownie.", "error");
                return;
            } finally {
                mealPlanGenerating = false;
            }
        }
        mealPlanGenerating = true;
        selectedMealPlanDay = dayIndex;
        setToolStatus("meal-plan-action-status", `Przemala układa dzień ${dayIndex + 1}. To może potrwać kilkadziesiąt sekund…`);
        updateMealGenerationAccess();
        try {
            const regenerate = Boolean(mealPlanDay(dayIndex));
            const previousRecipeKeys = (mealPlanDay(dayIndex)?.meals || []).map((meal) => String(meal.recipe_key ?? meal.recipeKey ?? ""));
            const dayMealIds = new Set((mealPlanDay(dayIndex)?.meals || []).map((meal) => String(meal.id || "")));
            const lockedMealIds = [...lockedMealPlanIds].filter((id) => dayMealIds.has(id));
            const { data, error } = await client.functions.invoke("generate-meal-plan", {
                body: {
                    regenerate,
                    day_index: dayIndex,
                    locked_meal_ids: lockedMealIds,
                    language: currentLanguage
                }
            });
            let generationFailure = null;
            let quotaFailure = false;
            if (error || data?.error) {
                const baseCode = await edgeFunctionErrorCode(error, data);
                const code = String(baseCode).toUpperCase() === "NO_VALID_DAY" && data?.reason_code
                    ? data.reason_code
                    : baseCode;
                quotaFailure = ["pro_day_regeneration_daily_limit_reached", "meal_day_regeneration_quota_exhausted", "daily_quota_exhausted"].includes(String(code).toLowerCase());
                if (quotaFailure) {
                    await refreshPremiumSnapshot({ force: true });
                }
                generationFailure = featureErrorMessage(code, "generatora planu");
            }
            let generatedPlan = data?.plan && Array.isArray(data.plan.days) ? data.plan : null;
            if (!mealPlanDayIsCompleteAndFresh(generatedPlan, dayIndex, previousRecipeKeys)) generatedPlan = null;
            if (!generatedPlan && !quotaFailure) {
                let lastReadError = null;
                for (let attempt = 0; attempt < 90 && !generatedPlan; attempt += 1) {
                    try {
                        const readback = await client.rpc("get_current_meal_plan");
                        if (readback.error) lastReadError = readback.error;
                        else if (mealPlanDayIsCompleteAndFresh(readback.data, dayIndex, previousRecipeKeys)) generatedPlan = readback.data;
                    } catch (readbackError) {
                        lastReadError = readbackError;
                    }
                    if (!generatedPlan && attempt < 89) await new Promise((resolve) => window.setTimeout(resolve, 500));
                }
                if (!generatedPlan && lastReadError) console.warn("Meal plan readback did not confirm a complete day.", lastReadError);
            }
            if (!generatedPlan) {
                setToolStatus("meal-plan-action-status", generationFailure || "Nie udało się potwierdzić kompletnego zapisu dnia. Spróbuj ponownie.", "error");
                return;
            }
            await refreshPremiumSnapshot({ force: true });
            lockedMealPlanIds.clear();
            mealPlanShoppingOpen = false;
            renderMealPlan(generatedPlan, dayIndex);
            const generatedDay = mealPlanDay(dayIndex);
            (generatedDay?.meals || []).forEach((meal) => expandedMealPlanIds.add(String(meal.id || "")));
            renderMealPlanDay(dayIndex);
            setToolStatus("meal-plan-action-status", `Dzień ${dayIndex + 1} jest gotowy i zapisany.`, "success");
        } catch {
            setToolStatus("meal-plan-action-status", "Nie udało się połączyć z generatorem planu.", "error");
        } finally {
            mealPlanGenerating = false;
            renderMealPlanDay(selectedMealPlanDay);
            updateMealGenerationAccess();
        }
    }

    function mealDraftNutrition(item, field) {
        const per100 = finiteNumber(item?.food?.[field]) ?? 0;
        const grams = finiteNumber(item?.grams) ?? 0;
        return (per100 * grams) / 100;
    }

    function renderMealDraft() {
        const panel = document.getElementById("meal-draft-panel");
        const list = document.getElementById("meal-draft-list");
        if (!panel || !list) return;
        panel.hidden = mealDraftItems.length === 0;
        list.replaceChildren();
        let calories = 0;
        let protein = 0;
        let fat = 0;
        let carbs = 0;
        mealDraftItems.forEach((item, index) => {
            calories += mealDraftNutrition(item, "calories_per_100g");
            protein += mealDraftNutrition(item, "protein_per_100g");
            fat += mealDraftNutrition(item, "fat_per_100g");
            carbs += mealDraftNutrition(item, "carbs_per_100g");
            const row = document.createElement("div");
            row.className = "meal-draft-item";
            const name = document.createElement("strong");
            const grams = document.createElement("span");
            const remove = document.createElement("button");
            name.textContent = item.food.name || "Produkt";
            grams.textContent = `${formatNumber(item.grams)} g`;
            remove.type = "button";
            remove.textContent = "×";
            remove.setAttribute("aria-label", `Usuń ${name.textContent}`);
            remove.disabled = mealDraftBusy;
            remove.addEventListener("click", () => {
                mealDraftItems = mealDraftItems.filter((_, itemIndex) => itemIndex !== index);
                renderMealDraft();
            });
            row.append(name, grams, remove);
            list.append(row);
        });
        setText("meal-draft-calories", formatNumber(calories));
        setText("meal-draft-macros", `Białko ${formatMacro(protein)} g · Tłuszcz ${formatMacro(fat)} g · Węgle ${formatMacro(carbs)} g`);
        if (saveMealDraftButton) {
            saveMealDraftButton.disabled = mealDraftBusy || mealDraftItems.length === 0;
            saveMealDraftButton.textContent = mealDraftBusy ? "Zapisywanie…" : "Zapisz";
        }
    }

    function openMealGrams(food, trigger) {
        if (!food?.id || !mealGramsModal || !mealGramsValue) return;
        selectedFoodForGrams = food;
        mealGramsPreviousFocus = trigger || document.activeElement;
        setText("meal-grams-copy", `${food.name || "Produkt"} · ${formatNumber(food.calories_per_100g)} kcal / 100 g`);
        setText("meal-grams-status", "");
        mealGramsValue.value = "100";
        mealGramsModal.hidden = false;
        document.body.classList.add("modal-open");
        window.setTimeout(() => {
            mealGramsValue.focus();
            mealGramsValue.select();
        }, 0);
    }

    function closeMealGrams() {
        if (!mealGramsModal) return;
        mealGramsModal.hidden = true;
        selectedFoodForGrams = null;
        document.body.classList.remove("modal-open");
        mealGramsPreviousFocus?.focus?.();
        mealGramsPreviousFocus = null;
    }

    async function saveMealDraft() {
        if (!client || !activeUserId || !mealDraftItems.length || mealDraftBusy) return;
        if (selectedDiaryDate !== userLocalToday()) {
            setToolStatus("meal-draft-status", languageText("diaryReadOnly"), "error");
            return;
        }
        mealDraftBusy = true;
        renderMealDraft();
        setToolStatus("meal-draft-status", "Zapisuję posiłek…");
        try {
            const { error } = await client.rpc("log_meal", {
                p_meal_type: selectedManualMealType,
                p_items: mealDraftItems.map((item) => ({ food_id: item.food.id, grams: item.grams })),
                p_eaten_at: new Date().toISOString()
            });
            if (error) {
                setToolStatus("meal-draft-status", friendlyDataError(error), "error");
                return;
            }
            mealDraftItems = [];
            renderMealDraft();
            await refreshMealViews(selectedMealPlanDay);
            setMealsView("diary");
            setText("meals-message", "Posiłek zapisano w dzisiejszym dzienniku.");
        } catch {
            setToolStatus("meal-draft-status", "Nie udało się zapisać posiłku.", "error");
        } finally {
            mealDraftBusy = false;
            renderMealDraft();
        }
    }

    async function deleteTodayMeal(mealId) {
        if (!client || !activeUserId || !mealId || mealDraftBusy) return;
        if (selectedDiaryDate !== userLocalToday()) return;
        if (!window.confirm("Usunąć ten posiłek z dzisiejszego dziennika?")) return;
        mealDraftBusy = true;
        setText("meals-message", "Usuwam posiłek z dziennika…");
        try {
            const { error } = await client.rpc("delete_meal", { p_meal_id: mealId });
            if (error) {
                setText("meals-message", friendlyDataError(error));
                return;
            }
            await refreshMealViews(selectedMealPlanDay);
            setMealsView("diary");
            setText("meals-message", "Posiłek usunięto z dzisiejszego dziennika.");
        } catch {
            setText("meals-message", "Nie udało się usunąć posiłku.");
        } finally {
            mealDraftBusy = false;
        }
    }

    async function closeTodayFoodDay() {
        if (!client || !activeUserId || mealDraftBusy) return;
        if (selectedDiaryDate !== userLocalToday()) return;
        if (!currentTodayMeals.length && !window.confirm("Nie zapisano dziś żadnego jedzenia. Czy był to celowy dzień postu?")) return;
        mealDraftBusy = true;
        if (closeFoodDayButton) {
            closeFoodDayButton.disabled = true;
            closeFoodDayButton.textContent = "Zamykanie…";
        }
        setText("meals-message", "Zamykam dzisiejszy dziennik…");
        try {
            const { error } = await client.rpc("set_food_day_complete", { p_complete: true });
            setText("meals-message", error ? friendlyDataError(error) : languageText("diaryClosed"));
            if (!error) await loadDiaryHistoryWeek();
        } catch {
            setText("meals-message", languageText("diaryUnavailable"));
        } finally {
            mealDraftBusy = false;
            if (closeFoodDayButton) {
                closeFoodDayButton.disabled = false;
                closeFoodDayButton.textContent = languageText("diaryClose");
            }
        }
    }

    function renderFoodResults(rows) {
        const target = document.getElementById("food-search-results");
        if (!target) return;
        target.replaceChildren();
        const foods = Array.isArray(rows) ? rows : [];
        if (!foods.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = mealBrowserText("foodSearchEmpty");
            target.append(empty);
            return;
        }
        foods.forEach((food) => {
            const row = document.createElement("div");
            row.className = "food-result-row";
            const copy = document.createElement("div");
            const name = document.createElement("strong");
            const detail = document.createElement("small");
            const actions = document.createElement("div");
            const kcal = document.createElement("span");
            const add = document.createElement("button");
            name.textContent = food.name || "Produkt";
            const externalSource = String(food.source || "").includes("open_food_facts");
            detail.textContent = `${food.brand || "Bez marki"} · B ${formatNumber(food.protein_per_100g)} · T ${formatNumber(food.fat_per_100g)} · W ${formatNumber(food.carbs_per_100g)} / 100 g${externalSource ? " · Open Food Facts" : ""}`;
            kcal.textContent = `${formatNumber(food.calories_per_100g)} kcal`;
            actions.className = "food-result-actions";
            add.type = "button";
            const remoteOnly = food.source === "open_food_facts_remote" || !food.id;
            add.textContent = mealBrowserText("foodAdd");
            add.addEventListener("click", () => {
                if (remoteOnly) void resolveRemoteFood(food, add);
                else openMealGrams(food, add);
            });
            copy.append(name, detail);
            actions.append(kcal, add);
            row.append(copy, actions);
            target.append(row);
        });
    }

    async function searchFoods(query) {
        const searchId = ++foodSearchSequence;
        const button = document.getElementById("food-search-submit");
        if (button) button.disabled = true;
        setText("food-search-status", mealBrowserText("foodSearchLoading"));
        let remoteUnavailable = false;
        try {
            const { data, error } = await client.rpc("search_food_catalog", { p_query: query, p_limit: 12 });
            if (searchId !== foodSearchSequence) return;
            if (error) {
                renderFoodResults([]);
                setText("food-search-status", friendlyDataError(error));
                return;
            }
            const localRows = Array.isArray(data) ? data : [];
            let remoteRows = [];
            if (localRows.length < 5) {
                try { remoteRows = await searchOpenFoodFacts(query); }
                catch { remoteUnavailable = true; }
            }
            if (searchId !== foodSearchSequence) return;
            const foods = mergeFoodSearchResults(localRows, remoteRows);
            renderFoodResults(foods);
            const key = remoteUnavailable ? "foodSearchRemotePartial" : "foodSearchCount";
            setText("food-search-status", mealBrowserText(key).replace("{count}", formatNumber(foods.length)));
        } catch {
            if (searchId === foodSearchSequence) {
                renderFoodResults([]);
                setText("food-search-status", mealBrowserText("foodSearchFailed"));
            }
        } finally {
            if (searchId === foodSearchSequence && button) button.disabled = false;
        }
    }

    function mergeFoodSearchResults(localRows, remoteRows) {
        const result = [];
        const seenBarcodes = new Set();
        const seenNames = new Set();
        [...localRows, ...remoteRows].forEach((food) => {
            const barcode = String(food.barcode || "");
            const nameKey = `${normalizeFoodSearchText(food.name)}|${normalizeFoodSearchText(food.brand || "")}`;
            if ((barcode && seenBarcodes.has(barcode)) || seenNames.has(nameKey)) return;
            if (barcode) seenBarcodes.add(barcode);
            seenNames.add(nameKey);
            result.push(food);
        });
        return result;
    }

    async function searchOpenFoodFacts(query) {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 8000);
        try {
            const response = await fetch("https://search.openfoodfacts.org/search", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    q: query,
                    page: 1,
                    page_size: 12,
                    boost_phrase: true,
                    langs: ["pl", "en", "de"],
                    fields: ["code", "product_name", "brands", "nutriments"]
                }),
                signal: controller.signal
            });
            if (!response.ok) throw new Error("open_food_facts_unavailable");
            const payload = await response.json();
            const hits = Array.isArray(payload?.hits) ? payload.hits : [];
            return hits.map((product) => {
                const barcode = String(product?.code || "").trim();
                const name = String(product?.product_name || "").trim();
                const nutrients = product?.nutriments || {};
                const number = (value) => {
                    const parsed = Number(value);
                    return Number.isFinite(parsed) ? parsed : null;
                };
                const calories = number(nutrients["energy-kcal_100g"]);
                const protein = number(nutrients.proteins_100g);
                const fat = number(nutrients.fat_100g);
                const carbs = number(nutrients.carbohydrates_100g);
                if (!/^\d{4,20}$/.test(barcode) || !name
                    || calories === null || calories < 0 || calories > 1000
                    || [protein, fat, carbs].some((value) => value === null || value < 0 || value > 100)) return null;
                const brandValue = product.brands;
                const brand = Array.isArray(brandValue) ? brandValue.join(", ") : String(brandValue || "").trim();
                return {
                    id: null,
                    barcode,
                    name,
                    brand: brand || null,
                    calories_per_100g: calories,
                    protein_per_100g: protein,
                    fat_per_100g: fat,
                    carbs_per_100g: carbs,
                    fiber_per_100g: number(nutrients.fiber_100g) ?? 0,
                    source: "open_food_facts_remote",
                    verified: false
                };
            }).filter(Boolean).slice(0, 12);
        } finally {
            window.clearTimeout(timeout);
        }
    }

    function normalizeFoodSearchText(value) {
        return String(value || "").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    }

    async function resolveRemoteFood(food, trigger) {
        if (!food?.barcode || !client || !activeUserId) {
            setText("food-search-status", mealBrowserText("barcodeFailed"));
            return;
        }
        if (trigger) trigger.disabled = true;
        try {
            await lookupBarcodeProduct(food.barcode, trigger, "food-search-status");
        } finally {
            if (trigger?.isConnected) trigger.disabled = false;
        }
    }

    async function lookupBarcodeProduct(barcodeValue, trigger, statusId = "food-barcode-status") {
        const barcode = String(barcodeValue || "").replace(/\s+/g, "");
        if (!/^\d{4,20}$/.test(barcode)) {
            setText(statusId, mealBrowserText("barcodeInvalid"));
            return;
        }
        if (!client || !activeUserId || foodBarcodeLookupBusy) {
            setText(statusId, mealBrowserText("barcodeFailed"));
            return;
        }
        foodBarcodeLookupBusy = true;
        setText(statusId, mealBrowserText("barcodeLoading"));
        const lookupButton = document.getElementById("food-barcode-lookup");
        if (lookupButton) lookupButton.disabled = true;
        try {
            const { data, error } = await client.functions.invoke("lookup-barcode-product", { body: { barcode } });
            if (error || !data?.found || !data?.food?.id) {
                setText(statusId, data?.reason === "product_not_found" || data?.reason === "nutrition_incomplete"
                    ? mealBrowserText("barcodeMissing")
                    : mealBrowserText("barcodeFailed"));
                return;
            }
            setText(statusId, mealBrowserText("barcodeFound"));
            openMealGrams(data.food, trigger || lookupButton);
        } catch {
            setText(statusId, mealBrowserText("barcodeFailed"));
        } finally {
            foodBarcodeLookupBusy = false;
            if (lookupButton) lookupButton.disabled = false;
        }
    }

    function stopFoodBarcodeCamera() {
        if (foodBarcodeFrame) window.cancelAnimationFrame(foodBarcodeFrame);
        foodBarcodeFrame = 0;
        if (foodBarcodeStream) foodBarcodeStream.getTracks().forEach((track) => track.stop());
        foodBarcodeStream = null;
        if (foodBarcodeVideo) foodBarcodeVideo.srcObject = null;
        if (foodBarcodeCameraPanel) foodBarcodeCameraPanel.hidden = true;
    }

    async function startFoodBarcodeCamera() {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
            setText("food-barcode-status", mealBrowserText("cameraSecure"));
            return;
        }
        const Detector = window.BarcodeDetector;
        if (!Detector) {
            setText("food-barcode-status", mealBrowserText("cameraUnsupported"));
            return;
        }
        try {
            const supported = typeof Detector.getSupportedFormats === "function" ? await Detector.getSupportedFormats() : [];
            const formats = ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "itf"].filter((format) => !supported.length || supported.includes(format));
            if (!formats.length) {
                setText("food-barcode-status", mealBrowserText("cameraUnsupported"));
                return;
            }
            const detector = new Detector({ formats });
            stopFoodBarcodeCamera();
            setText("food-barcode-status", mealBrowserText("voiceStart"));
            foodBarcodeStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
            if (foodBarcodeVideo) foodBarcodeVideo.srcObject = foodBarcodeStream;
            if (foodBarcodeCameraPanel) foodBarcodeCameraPanel.hidden = false;
            await foodBarcodeVideo?.play();
            const scanFrame = async () => {
                if (!foodBarcodeStream || !foodBarcodeVideo) return;
                try {
                    if (foodBarcodeVideo.readyState >= 2) {
                        const codes = await detector.detect(foodBarcodeVideo);
                        const barcode = codes.map((item) => String(item.rawValue || "").trim()).find((value) => /^\d{4,20}$/.test(value));
                        if (barcode) {
                            stopFoodBarcodeCamera();
                            if (foodBarcodeInput) foodBarcodeInput.value = barcode;
                            await lookupBarcodeProduct(barcode, foodBarcodeCameraButton);
                            return;
                        }
                    }
                } catch {
                    // A frame can be unreadable while the camera is adjusting focus.
                }
                if (foodBarcodeStream) foodBarcodeFrame = window.requestAnimationFrame(scanFrame);
            };
            setText("food-barcode-status", mealBrowserText("cameraReady"));
            foodBarcodeFrame = window.requestAnimationFrame(scanFrame);
        } catch (error) {
            stopFoodBarcodeCamera();
            setText("food-barcode-status", error?.name === "NotAllowedError" ? mealBrowserText("cameraDenied") : mealBrowserText("cameraError"));
        }
    }

    function stopMealVoiceInput() {
        if (!mealVoiceRecognition) return;
        const recognition = mealVoiceRecognition;
        mealVoiceRecognition = null;
        try { recognition.abort(); } catch { /* The browser may already have stopped listening. */ }
    }

    function startMealVoiceInput(target) {
        const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const statusId = target === "fridge" ? "fridge-voice-status" : "food-search-voice-status";
        const input = target === "fridge" ? fridgeProducts : foodSearchInput;
        if (!Recognition || !input) {
            setText(statusId, mealBrowserText("voiceUnsupported"));
            return;
        }
        stopMealVoiceInput();
        const recognition = new Recognition();
        mealVoiceRecognition = recognition;
        recognition.lang = ({ pl: "pl-PL", en: "en-GB", de: "de-DE" })[currentLanguage] || "pl-PL";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.onstart = () => setText(statusId, mealBrowserText("voiceStart"));
        recognition.onresult = (event) => {
            const transcript = String(event.results?.[0]?.[0]?.transcript || "").trim();
            if (!transcript) {
                setText(statusId, mealBrowserText("voiceEmpty"));
                return;
            }
            input.value = transcript;
            setText(statusId, mealBrowserText("voiceSearchDone").replace("{text}", transcript));
            if (target === "fridge") {
                input.dispatchEvent(new Event("input", { bubbles: true }));
                input.focus();
            } else if (transcript.length >= 2) {
                void searchFoods(transcript);
            }
        };
        recognition.onerror = (event) => setText(statusId,
            ["not-allowed", "service-not-allowed"].includes(event.error) ? mealBrowserText("voiceDenied") : mealBrowserText("voiceError"));
        recognition.onend = () => {
            if (mealVoiceRecognition === recognition) {
                mealVoiceRecognition = null;
            }
        };
        try { recognition.start(); } catch { setText(statusId, mealBrowserText("voiceError")); stopMealVoiceInput(); }
    }

    function setFridgeBusy(busy) {
        fridgeActionBusy = busy;
        [fridgeGenerateButton, fridgeAddTodayButton, fridgeRegenerateButton, fridgeChangeProductsButton, fridgeResetButton]
            .filter(Boolean)
            .forEach((button) => {
                button.disabled = busy || (button === fridgeGenerateButton && (fridgeProducts?.value.trim().length || 0) < 3);
            });
        if (fridgeProducts) fridgeProducts.disabled = busy;
        if (fridgeCustomCalories) fridgeCustomCalories.disabled = busy;
        document.querySelectorAll("[data-fridge-mode]").forEach((button) => { button.disabled = busy; });
    }

    function fridgeCustomTarget() {
        if (activeFridgeMode !== "custom") return null;
        const calories = finiteNumber(fridgeCustomCalories?.value);
        if (calories === null || calories < 100 || calories > 3000) return false;
        return { calories: Math.round(calories), protein_g: null, fat_g: null, carbs_g: null };
    }

    function fridgeProposalText(proposal) {
        if (!proposal) return "";
        const parts = [
            proposal.title,
            proposal.fit_note_pl,
            proposal.instructions_pl,
            ...(Array.isArray(proposal.ingredients) ? proposal.ingredients.map((item) => `${item.name || item.declared_product || "Składnik"} ${formatNumber(item.grams)} g`) : [])
        ];
        return parts.filter(Boolean).join("\n");
    }

    function renderFridgeProposal(proposal) {
        const result = document.getElementById("fridge-result");
        const ingredients = document.getElementById("fridge-ingredients");
        if (!result || !ingredients) return;
        currentFridgeProposal = proposal || null;
        setText("fridge-meal-type", formatMealType(proposal?.meal_type));
        setText("fridge-result-title", proposal?.title || "Propozycja posiłku");
        setText("fridge-fit", finiteNumber(proposal?.fit_percent) === null ? "—" : `Dopasowanie ${formatNumber(proposal.fit_percent)}%`);
        setText("fridge-fit-note", proposal?.fit_note_pl || "Dopasowano do aktualnego planu.");
        setText("fridge-calories", `${formatNumber(proposal?.totals?.calories)} kcal`);
        setText("fridge-protein", `${formatMacro(proposal?.totals?.protein_g)} g`);
        setText("fridge-fat", `${formatMacro(proposal?.totals?.fat_g)} g`);
        setText("fridge-carbs", `${formatMacro(proposal?.totals?.carbs_g)} g`);
        setText("fridge-instructions", proposal?.instructions_pl || "—");
        ingredients.replaceChildren();
        (Array.isArray(proposal?.ingredients) ? proposal.ingredients : []).forEach((ingredient) => {
            const row = document.createElement("div");
            row.className = "fridge-ingredient";
            const name = document.createElement("strong");
            const amount = document.createElement("span");
            name.textContent = ingredient.name || ingredient.declared_product || "Składnik";
            amount.textContent = `${formatNumber(ingredient.grams)} g`;
            row.append(name, amount);
            ingredients.append(row);
        });
        result.hidden = !proposal;
        if (fridgeEmptyState) fridgeEmptyState.hidden = Boolean(proposal);
    }

    async function generateFridgeProposal(products, { regenerate = false } = {}) {
        const customTarget = fridgeCustomTarget();
        if (customTarget === false) {
            setFridgeStatus("Cel posiłku musi mieć od 100 do 3000 kcal.", true);
            fridgeCustomCalories?.focus();
            return;
        }
        currentFridgeProducts = products;
        setFridgeBusy(true);
            setFridgeStatus(regenerate ? "Szukam innej propozycji z tych produktów…" : "Lodówka analizuje produkty i aktualny plan…");
        document.getElementById("fridge-result")?.setAttribute("hidden", "");
        if (fridgeEmptyState) fridgeEmptyState.hidden = false;
        const { data, error } = await client.functions.invoke("fridge-meal", {
            body: {
                action: "generate",
                products,
                avoid_titles: regenerate && currentFridgeProposal?.title ? [currentFridgeProposal.title] : [],
                custom_target: customTarget,
                language: currentLanguage
            }
        });
        setFridgeBusy(false);
        if (error || data?.error || !data?.proposal) {
            const code = await edgeFunctionErrorCode(error, data);
            if (String(code).toLowerCase() === "pro_fridge_daily_limit_reached") {
                await refreshPremiumSnapshot({ force: true });
            }
            setFridgeStatus(featureErrorMessage(code, "Lodówki"), true);
            return;
        }
        renderFridgeProposal(data.proposal);
        await refreshPremiumSnapshot({ force: true });
        setFridgeStatus("Propozycja gotowa. Możesz ją dodać do dzisiejszego bilansu.");
    }

    async function commitFridgeProposal() {
        if (!currentFridgeProposal || fridgeActionBusy || !client || !activeUserId) return;
        setFridgeBusy(true);
        setFridgeStatus("Dodaję posiłek do dzisiejszego bilansu…");
        const { data, error } = await client.functions.invoke("fridge-meal", {
            body: {
                action: "commit",
                products: currentFridgeProposal.inventory_text || currentFridgeProducts,
                custom_target: currentFridgeProposal.custom_target || null,
                proposal: currentFridgeProposal,
                language: currentLanguage
            }
        });
        setFridgeBusy(false);
        if (error || data?.error || !data?.proposal) {
            const code = await edgeFunctionErrorCode(error, data);
            setFridgeStatus(featureErrorMessage(code, "zapisu posiłku z Lodówki"), true);
            return;
        }
        currentFridgeProposal = data.proposal;
        renderFridgeProposal(data.proposal);
        setFridgeStatus("Dodano do dzisiejszego bilansu.");
        await refreshMealViews();
    }

    async function reportFridgeProposal() {
        if (!currentFridgeProposal || fridgeReportBusy || !client || !activeUserId) return;
        fridgeReportBusy = true;
        if (fridgeReportButton) fridgeReportButton.disabled = true;
        setFridgeStatus("Zapisuję zgłoszenie odpowiedzi AI…");
        const { error } = await client.rpc("report_ai_content", {
            p_source: "fridge",
            p_source_content_id: currentFridgeProposal.title || null,
            p_content_text: fridgeProposalText(currentFridgeProposal).slice(0, 5000)
        });
        fridgeReportBusy = false;
        if (fridgeReportButton) fridgeReportButton.disabled = false;
        if (error) {
            setFridgeStatus(friendlyDataError(error), true);
            return;
        }
        setFridgeStatus("Zgłoszenie zapisane.");
    }

    function coachMessageElement(message) {
        const item = document.createElement("article");
        item.className = `coach-message ${message.role === "user" ? "user" : "assistant"}`;
        if (message.role !== "user") {
            const author = document.createElement("strong");
            author.className = "coach-message-author";
            author.textContent = "✦ AI Coach";
            item.append(author);
        }
        const text = document.createElement("p");
        text.textContent = message.message_text || message.message || "";
        item.append(text);
        if (message.created_at) {
            const time = document.createElement("small");
            time.textContent = formatDate(message.created_at, true);
            item.append(time);
        }
        if (message.role !== "user" && (message.message_text || message.message)) {
            const report = document.createElement("button");
            report.type = "button";
            report.className = "coach-report-button";
            report.textContent = "Zgłoś odpowiedź";
            report.addEventListener("click", () => void reportCoachMessage(message, report));
            item.append(report);
        }
        return item;
    }

    function renderCoachMessages(rows, { scrollToBottom = false } = {}) {
        const target = document.getElementById("coach-messages");
        if (!target) return;
        target.replaceChildren();
        const messages = Array.isArray(rows) ? rows : [];
        const hasConversation = messages.length > 0;
        const panel = document.getElementById("coach-ai-panel");
        const prompts = panel?.querySelector(".coach-prompts");
        const intro = document.getElementById("coach-intro");
        panel?.classList.toggle("has-conversation", hasConversation);
        target.hidden = !hasConversation;
        if (prompts) prompts.hidden = hasConversation;
        if (intro) intro.hidden = hasConversation;
        if (!messages.length) {
            target.scrollTop = 0;
            return;
        }
        messages.forEach((message) => target.append(coachMessageElement(message)));
        target.scrollTop = scrollToBottom ? target.scrollHeight : 0;
    }

    function supportChatMessageElement(message) {
        const item = document.createElement("article");
        const isMine = String(message.sender_id || "") === String(activeUserId || "");
        item.className = `coach-message ${isMine ? "user" : "assistant"}`;
        const text = document.createElement("p");
        text.textContent = String(message.message_text || "");
        const meta = document.createElement("small");
        meta.className = "support-message-meta";
        const otherName = supportChatIsAdmin
            ? (supportChatSelectedConversation?.user_display_name || "Użytkownik")
            : "Przemala";
        meta.textContent = `${isMine ? "Ty" : otherName} · ${formatDate(message.created_at, true)}`;
        item.append(text, meta);
        return item;
    }

    function renderSupportChatMessages(rows, { scrollToBottom = false, preserveScroll = false } = {}) {
        const target = supportChatMessages;
        if (!target) return;
        const previousScrollTop = target.scrollTop;
        target.replaceChildren();
        const messages = Array.isArray(rows) ? [...rows] : [];
        messages.sort((left, right) => {
            const time = new Date(left.created_at).getTime() - new Date(right.created_at).getTime();
            return time || String(left.id || "").localeCompare(String(right.id || ""));
        });
        if (!messages.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = supportChatIsAdmin
                ? "Wybierz rozmowę z listy, aby zobaczyć jej początek."
                : "To początek rozmowy. Napisz pierwszą wiadomość do Przemali.";
            target.append(empty);
            target.scrollTop = 0;
            return;
        }
        messages.forEach((message) => target.append(supportChatMessageElement(message)));
        if (scrollToBottom) target.scrollTop = target.scrollHeight;
        else if (preserveScroll) target.scrollTop = Math.min(previousScrollTop, target.scrollHeight);
        else target.scrollTop = 0;
    }

    function renderSupportChatInbox(conversations) {
        if (!supportChatConversations) return;
        supportChatConversations.replaceChildren();
        const list = Array.isArray(conversations) ? [...conversations] : [];
        list.sort((left, right) => new Date(right.last_message_at || 0) - new Date(left.last_message_at || 0));
        if (!list.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = "Nie ma jeszcze rozmów do obsłużenia.";
            supportChatConversations.append(empty);
            return;
        }
        list.forEach((conversation) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "support-conversation-button";
            button.classList.toggle("is-active", conversation.id === supportChatConversationId);
            button.setAttribute("aria-pressed", String(conversation.id === supportChatConversationId));
            const head = document.createElement("span");
            head.className = "support-conversation-head";
            const identity = document.createElement("span");
            identity.className = "support-conversation-identity";
            const name = document.createElement("strong");
            name.textContent = conversation.user_display_name || conversation.user_email || "Użytkownik";
            const email = document.createElement("small");
            email.textContent = conversation.user_display_name && conversation.user_email ? conversation.user_email : "";
            identity.append(name, email);
            head.append(identity);
            const unread = Number(conversation.unread_count || 0);
            if (unread > 0) {
                const badge = document.createElement("b");
                badge.className = "support-unread-badge";
                badge.textContent = String(unread);
                head.append(badge);
            }
            const preview = document.createElement("span");
            preview.className = "support-conversation-preview";
            preview.textContent = conversation.last_message_preview || "Brak podglądu wiadomości";
            const date = document.createElement("small");
            date.className = "support-conversation-date";
            date.textContent = formatDate(conversation.last_message_at, true);
            button.append(head, preview, date);
            button.addEventListener("click", () => void openSupportConversation(conversation));
            supportChatConversations.append(button);
        });
    }

    function supportChatErrorMessage(error) {
        const code = String(error?.message || "");
        if (code === "authentication_required") return "Sesja wygasła. Zaloguj się ponownie.";
        if (code === "premium_required") return languageText("supportChatLocked");
        if (code === "admin_required") return "To konto nie ma dostępu do skrzynki obsługi.";
        if (code === "invalid_message") return "Wiadomość musi mieć od 1 do 2000 znaków.";
        return "Nie udało się połączyć z czatem. Spróbuj ponownie za chwilę.";
    }

    async function requestSupportChat(action, payload = {}) {
        const { data, error } = await client.functions.invoke("support-chat", {
            body: { action, ...payload }
        });
        if (error || data?.error) {
            const code = await edgeFunctionErrorCode(error, data);
            throw new Error(code);
        }
        return data || {};
    }

    async function openSupportConversation(conversation, parentSequence = null, { preserveScroll = false } = {}) {
        if (!client || !activeUserId || !conversation?.id) return;
        const sequence = parentSequence ?? ++supportChatLoadSequence;
        supportChatConversationId = conversation.id;
        supportChatSelectedConversation = conversation;
        setText("support-chat-title", conversation.user_display_name || conversation.user_email || "Rozmowa z użytkownikiem");
        setText("support-chat-role", "Skrzynka obsługi");
        setText("support-chat-subtitle", conversation.user_email || "Rozmowa z użytkownikiem Project Weight Drop.");
        renderSupportChatInbox(supportChatConversationList);
        supportChatForm.hidden = false;
        setText("support-chat-status", "Pobieranie historii od początku rozmowy…");
        try {
            const data = await requestSupportChat("conversation", { conversation_id: conversation.id });
            if (sequence !== supportChatLoadSequence || !activeUserId) return;
            supportChatSelectedConversation = data.conversation || conversation;
            supportChatConversationList = supportChatConversationList.map((item) => item.id === conversation.id
                ? { ...item, unread_count: 0 }
                : item);
            renderSupportChatInbox(supportChatConversationList);
            renderSupportChatMessages(data.messages, { preserveScroll });
            setText("support-chat-status", "Historia rozmowy załadowana od pierwszej wiadomości.");
        } catch (error) {
            if (sequence !== supportChatLoadSequence) return;
            console.warn("Support chat conversation load failed", error?.message || "unknown_error");
            renderSupportChatMessages([]);
            setText("support-chat-status", supportChatErrorMessage(error));
        }
    }

    async function loadSupportChat({ preserveScroll = false, scrollToBottom = false } = {}) {
        if (!client || !activeUserId) {
            setText("support-chat-status", "Zaloguj się ponownie, aby otworzyć czat.");
            return;
        }
        const sequence = ++supportChatLoadSequence;
        const userId = activeUserId;
        if (supportChatRefreshButton) supportChatRefreshButton.disabled = true;
        setText("support-chat-status", "Pobieranie historii czatu…");
        try {
            const snapshot = await requestSupportChat("snapshot");
            if (sequence !== supportChatLoadSequence || userId !== activeUserId) return;
            supportChatIsAdmin = snapshot.is_admin === true;
            supportChatConversationList = Array.isArray(snapshot.conversations) ? snapshot.conversations : [];
            supportChatInbox.hidden = !supportChatIsAdmin;
            if (supportChatIsAdmin) {
                supportChatConversationId = supportChatConversationList.some((item) => item.id === supportChatConversationId)
                    ? supportChatConversationId
                    : null;
                supportChatSelectedConversation = supportChatConversationList.find((item) => item.id === supportChatConversationId) || null;
                renderSupportChatInbox(supportChatConversationList);
                if (supportChatConversationId) {
                    await openSupportConversation(supportChatSelectedConversation, sequence, { preserveScroll });
                    if (scrollToBottom) supportChatMessages.scrollTop = supportChatMessages.scrollHeight;
                } else {
                    supportChatForm.hidden = true;
                    setText("support-chat-title", "Skrzynka obsługi");
                    setText("support-chat-role", "Administrator");
                    setText("support-chat-subtitle", "Wybierz rozmowę, aby odczytać wiadomości.");
                    renderSupportChatMessages([]);
                    setText("support-chat-status", supportChatConversationList.length
                        ? "Wybierz rozmowę z listy."
                        : "Nie ma jeszcze rozmów do obsłużenia.");
                }
            } else {
                supportChatConversationId = snapshot.conversation_id || snapshot.conversation?.id || null;
                supportChatSelectedConversation = snapshot.conversation || null;
                supportChatInbox.hidden = true;
                supportChatForm.hidden = false;
                setText("support-chat-title", "Czat z Przemalą");
                setText("support-chat-role", "Kontakt z zespołem");
                setText("support-chat-subtitle", "Wiadomości zapisują się na Twoim koncie.");
                renderSupportChatMessages(snapshot.messages, { preserveScroll, scrollToBottom });
                setText("support-chat-status", snapshot.messages?.length
                    ? "Historia rozmowy załadowana od pierwszej wiadomości."
                    : "To początek rozmowy — możesz napisać pierwszą wiadomość.");
            }
        } catch (error) {
            if (sequence !== supportChatLoadSequence || userId !== activeUserId) return;
            console.warn("Support chat load failed", error?.message || "unknown_error");
            setText("support-chat-status", supportChatErrorMessage(error));
            renderSupportChatMessages([]);
            supportChatInbox.hidden = true;
            supportChatForm.hidden = true;
            supportChatConversationId = null;
            supportChatSelectedConversation = null;
        } finally {
            if (sequence === supportChatLoadSequence && supportChatRefreshButton) {
                supportChatRefreshButton.disabled = false;
            }
        }
    }

    async function sendSupportChatMessage(message) {
        if (!client || !activeUserId || supportChatBusy) return;
        if (!message || message.length > 2000) {
            setText("support-chat-status", "Wiadomość musi mieć od 1 do 2000 znaków.");
            supportChatInput?.focus();
            return;
        }
        if (supportChatIsAdmin && !supportChatConversationId) {
            setText("support-chat-status", "Najpierw wybierz rozmowę z listy.");
            return;
        }
        supportChatBusy = true;
        supportChatSendButton.disabled = true;
        supportChatInput.disabled = true;
        setText("support-chat-status", "Wysyłanie wiadomości…");
        try {
            const payload = supportChatIsAdmin ? { conversation_id: supportChatConversationId } : {};
            const data = await requestSupportChat("send", { ...payload, message });
            supportChatConversationId = data.conversation_id || supportChatConversationId;
            supportChatSelectedConversation = data.conversation || supportChatSelectedConversation;
            if (supportChatIsAdmin && supportChatConversationId) {
                const now = new Date().toISOString();
                supportChatConversationList = supportChatConversationList.map((item) => item.id === supportChatConversationId
                    ? { ...item, last_message_at: now, last_message_preview: message.slice(0, 180), unread_count: 0 }
                    : item);
                renderSupportChatInbox(supportChatConversationList);
            }
            renderSupportChatMessages(data.messages, { scrollToBottom: true });
            supportChatInput.value = "";
            setText("support-chat-status", "Wiadomość wysłana. Odpowiedź pojawi się w tej rozmowie.");
        } catch (error) {
            console.warn("Support chat send failed", error?.message || "unknown_error");
            setText("support-chat-status", supportChatErrorMessage(error));
            if (String(error?.message || "") === "premium_required") {
                renderSupportChatMessages([]);
                supportChatForm.hidden = true;
                supportChatConversationId = null;
                supportChatSelectedConversation = null;
            }
        } finally {
            supportChatBusy = false;
            supportChatSendButton.disabled = false;
            supportChatInput.disabled = false;
            supportChatInput?.focus();
        }
    }

    function startSupportChatRefresh() {
        stopSupportChatRefresh();
        supportChatRefreshTimer = window.setInterval(() => {
            if (document.visibilityState === "visible" && currentAppRoute === "coach" && activeCoachSection === "support") {
                void loadSupportChat({ preserveScroll: true });
            }
        }, 15000);
    }

    function stopSupportChatRefresh() {
        if (supportChatRefreshTimer !== null) window.clearInterval(supportChatRefreshTimer);
        supportChatRefreshTimer = null;
    }

    function beginNewCoachChat() {
        coachChatGeneration += 1;
        coachHistorySequence += 1;
        currentCoachConversationId = null;
        if (coachInput) coachInput.value = "";
        renderCoachMessages([]);
        setText("coach-status", "Nowy czat. Poprzednie rozmowy są zachowane — użyj Historia, aby otworzyć ostatnią.");
    }

    async function loadCoachHistory(user, { scrollToBottom = false } = {}) {
        const historySequence = ++coachHistorySequence;
        const chatGeneration = coachChatGeneration;
        const accountSequence = dataLoadSequence;
        const isCurrentRequest = () => historySequence === coachHistorySequence
            && chatGeneration === coachChatGeneration
            && accountSequence === dataLoadSequence
            && user.id === activeUserId;
        const conversationResult = await client.from("ai_conversations")
            .select("id,last_message_at,status")
            .eq("user_id", user.id)
            .eq("conversation_type", "coach")
            .order("last_message_at", { ascending: false })
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();
        if (!isCurrentRequest()) return;
        if (conversationResult.error) {
            setText("coach-status", friendlyDataError(conversationResult.error));
            const placeholder = document.querySelector("#coach-messages .empty-history");
            if (placeholder) placeholder.textContent = "Nie udało się pobrać ostatniej rozmowy. Wybierz Historia, aby spróbować ponownie.";
            return;
        }
        const latestConversation = conversationResult.data;
        currentCoachConversationId = latestConversation?.status === "active" ? latestConversation.id : null;
        if (!latestConversation?.id) {
            renderCoachMessages([]);
            setText("coach-status", "Brak zapisanych rozmów. Możesz rozpocząć nowy czat.");
            return;
        }
        const pageSize = 200;
        const history = [];
        let historyError = null;
        for (let from = 0; ; from += pageSize) {
            const page = await client.from("ai_messages")
                .select("id,role,message_text,created_at")
                .eq("user_id", user.id)
                .eq("conversation_id", latestConversation.id)
                .order("created_at", { ascending: true })
                .order("id", { ascending: true })
                .range(from, from + pageSize - 1);
            if (!isCurrentRequest()) return;
            if (page.error) {
                historyError = page.error;
                break;
            }
            const rows = page.data || [];
            history.push(...rows);
            if (rows.length < pageSize) break;
        }
        if (historyError) {
            setText("coach-status", friendlyDataError(historyError));
            const placeholder = document.querySelector("#coach-messages .empty-history");
            if (placeholder) placeholder.textContent = "Nie udało się pobrać ostatniej rozmowy. Wybierz Historia, aby spróbować ponownie.";
            return;
        }
        const orderedMessages = history.sort((left, right) => {
            const byTime = new Date(left.created_at).getTime() - new Date(right.created_at).getTime();
            if (byTime) return byTime;
            return (left.role === "user" ? 0 : 1) - (right.role === "user" ? 0 : 1);
        });
        renderCoachMessages(orderedMessages, { scrollToBottom });
        setText("coach-status", latestConversation.status === "active"
            ? "Ostatnia rozmowa przywrócona z aplikacji."
            : "Ostatnia rozmowa przywrócona. Nowa wiadomość rozpocznie nowy czat.");
    }

    async function sendCoachMessage(message) {
        if (coachBusy) return;
        const accessBlockMessage = coachAccessBlockMessage();
        if (accessBlockMessage) {
            setText("coach-status", accessBlockMessage);
            return;
        }
        const requestSequence = ++coachRequestSequence;
        const chatGeneration = coachChatGeneration;
        const requestUserId = activeUserId;
        coachBusy = true;
        coachSendButton.disabled = true;
        coachInput.disabled = true;
        if (coachHistoryButton) coachHistoryButton.disabled = true;
        if (coachResetButton) coachResetButton.disabled = true;
        const target = document.getElementById("coach-messages");
        if (target && !target.hidden) {
            target.append(coachMessageElement({ role: "user", message_text: message }));
            target.scrollTop = target.scrollHeight;
        } else {
            renderCoachMessages([{ role: "user", message_text: message }], { scrollToBottom: true });
        }
        setText("coach-status", "Coach przygotowuje odpowiedź…");
        try {
            const { data, error } = await client.functions.invoke("coach-message", {
                body: { message, conversation_id: currentCoachConversationId, client_surface: "internet-app" }
            });
            if (requestSequence !== coachRequestSequence || chatGeneration !== coachChatGeneration || requestUserId !== activeUserId) return;
            if (error || data?.error || !data?.message) {
                const errorPayload = await edgeFunctionErrorPayload(error, data);
                let code = typeof errorPayload?.error === "string" ? errorPayload.error : "unknown_error";
                const serverTier = errorPayload?.premium_tier ?? (currentPremiumSnapshot?.coach_trial_active === true ? "APP_TRIAL" : null);
                if (String(code).toLowerCase() === "coach_free_quota_exhausted") {
                    const tier = String(serverTier || "").toUpperCase();
                    if (tier === "APP_TRIAL" || tier === "PRO") code = "coach_daily_quota_exhausted";
                    else if (tier === "FREE") code = "coach_pro_required";
                }
                if (["coach_daily_quota_exhausted", "coach_free_quota_exhausted", "coach_pro_required"].includes(String(code).toLowerCase())) {
                    await refreshPremiumSnapshot({ force: true });
                }
                if (requestSequence !== coachRequestSequence || chatGeneration !== coachChatGeneration || requestUserId !== activeUserId) return;
                setText("coach-status", featureErrorMessage(code, "AI Coacha"));
                coachInput.focus();
                return;
            }
            currentCoachConversationId = data.conversation_id || currentCoachConversationId;
            coachInput.value = "";
            if (currentPremiumSnapshot) {
                currentPremiumSnapshot = {
                    ...currentPremiumSnapshot,
                    coach_remaining: data.coach_remaining ?? currentPremiumSnapshot.coach_remaining
                };
            }
            updateCoachContextCard();
            setText("coach-limit", data.coach_remaining === null || data.coach_remaining === undefined
                ? `Pakiet: ${data.premium_tier || "FREE"}`
                : `Pozostało odpowiedzi: ${formatNumber(data.coach_remaining)}`);
            await refreshPremiumSnapshot({ force: true });
            if (requestSequence !== coachRequestSequence || chatGeneration !== coachChatGeneration || requestUserId !== activeUserId) return;
            if (data.history_saved) {
                await loadCoachHistory({ id: activeUserId }, { scrollToBottom: true });
            } else {
                const target = document.getElementById("coach-messages");
                target?.append(coachMessageElement({ role: "assistant", message_text: data.message }));
                if (target) target.scrollTop = target.scrollHeight;
                setText("coach-status", "Odpowiedź odebrana, ale historia nie została zapisana.");
            }
        } catch (error) {
            if (requestSequence === coachRequestSequence && chatGeneration === coachChatGeneration && requestUserId === activeUserId) {
                console.warn("Coach message failed", error?.message || "unknown_error");
                setText("coach-status", "Nie udało się połączyć z AI Coachem. Spróbuj ponownie.");
            }
        } finally {
            if (requestSequence === coachRequestSequence) {
                coachBusy = false;
                coachInput.disabled = false;
                updateCoachContextCard();
                if (coachHistoryButton) coachHistoryButton.disabled = false;
                if (coachResetButton) coachResetButton.disabled = false;
            }
        }
    }

    async function reportCoachMessage(message, button) {
        if (!client || !activeUserId) return;
        const content = String(message?.message_text || message?.message || "").trim();
        if (!content) return;
        button.disabled = true;
        const previous = button.textContent;
        button.textContent = "Zapisuję…";
        const { error } = await client.rpc("report_ai_content", {
            p_source: "coach",
            p_source_content_id: message.id || null,
            p_content_text: content.slice(0, 5000)
        });
        if (error) {
            button.disabled = false;
            button.textContent = previous;
            setText("coach-status", friendlyDataError(error));
            return;
        }
        button.textContent = "Zgłoszono";
        setText("coach-status", "Zgłoszenie odpowiedzi AI zapisane.");
    }

    function challengeOriginLabel(origin) {
        return origin === "przemala" ? "Przemala" : "System";
    }

    function challengeTab(selected) {
        document.querySelectorAll("[data-challenge-view]").forEach((button) => {
            const active = button.dataset.challengeView === selected;
            button.classList.toggle("active", active);
            button.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll("[data-challenge-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.challengePanel !== selected;
        });
    }

    function renderChallengeList(targetId, snapshot, origin) {
        const target = document.getElementById(targetId);
        if (!target) return;
        target.replaceChildren();
        const challenges = Array.isArray(snapshot?.active_challenges) ? snapshot.active_challenges : [];
        if (!challenges.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = origin === "przemala" ? "Wkrótce pojawi się nowy Challenge od Przemali." : "Wyzwanie 30 dni jest teraz niedostępne.";
            target.append(empty);
            return;
        }
        challenges.forEach((challenge) => {
            const card = document.createElement("article");
            card.className = "challenge-card";
            const heading = document.createElement("div");
            heading.className = "challenge-card-head";
            const copy = document.createElement("div");
            const title = document.createElement("h4");
            title.textContent = localizedField(challenge, "title", "Wyzwanie");
            const description = document.createElement("p");
            description.textContent = localizedField(challenge, "description", "Aktywne wyzwanie Project Weight Drop.");
            copy.append(title, description);
            const points = document.createElement("span");
            points.textContent = `${formatNumber(challenge.earned_points)} / ${formatNumber(challenge.points)} ${currentLanguage === "pl" ? "pkt" : currentLanguage === "de" ? "Pkt." : "pts"}`;
            heading.append(copy, points);
            card.append(heading);

            const rewardLabel = localizedField(challenge, "reward_label");
            if (rewardLabel) {
                const reward = document.createElement("small");
                reward.className = "challenge-reward-label";
                reward.textContent = `${currentLanguage === "pl" ? "Nagroda" : currentLanguage === "de" ? "Belohnung" : "Reward"}: ${rewardLabel}`;
                card.append(reward);
            }

            const progressValue = finiteNumber(challenge.progress) ?? 0;
            const progressTarget = finiteNumber(challenge.target) ?? 0;
            const progressPercent = progressTarget > 0 ? Math.min(100, Math.max(0, (progressValue / progressTarget) * 100)) : 0;
            const progress = document.createElement("div");
            progress.className = "challenge-progress";
            progress.setAttribute("role", "progressbar");
            progress.setAttribute("aria-valuemin", "0");
            progress.setAttribute("aria-valuemax", String(progressTarget || 1));
            progress.setAttribute("aria-valuenow", String(Math.min(progressTarget || 1, progressValue)));
            const fill = document.createElement("i");
            fill.style.width = `${progressPercent}%`;
            progress.append(fill);
            const meta = document.createElement("small");
            const dateRange = challenge.starts_at && challenge.ends_at ? ` · ${formatDate(challenge.starts_at)}–${formatDate(challenge.ends_at)}` : "";
            meta.textContent = challenge.joined
                ? `Zaliczone dni: ${formatNumber(progressValue)} / ${formatNumber(progressTarget)} · Dzień ${formatNumber(challenge.current_day)} / ${formatNumber(progressTarget)}${dateRange}`
                : `Jeszcze nie dołączono${dateRange}`;
            card.append(progress, meta);

            if (!challenge.joined) {
                const join = document.createElement("button");
                join.type = "button";
                join.className = "tool-primary-button wide challenge-join-button";
                join.dataset.challengeJoin = challenge.id;
                join.disabled = !snapshot?.profile_ready;
                join.textContent = snapshot?.profile_ready ? "Dołącz do wyzwania" : "Najpierw zaakceptuj zasady Społeczności";
                card.append(join);
            } else if (Array.isArray(challenge.days) && challenge.days.length) {
                const selectedNumber = challengeDaySelection.get(challenge.id) || challenge.current_day || 1;
                const selectedDay = challenge.days.find((day) => Number(day.day_number) === Number(selectedNumber)) || challenge.days[0];
                if (selectedDay) {
                    const selectedIndex = challenge.days.findIndex((day) => day.id === selectedDay.id);
                    const pageIndex = Math.floor(Math.max(0, selectedIndex) / 7);
                    const firstVisibleIndex = pageIndex * 7;
                    const visibleDays = challenge.days.slice(firstVisibleIndex, firstVisibleIndex + 7);
                    const pageCount = Math.ceil(challenge.days.length / 7);
                    const weekNavigation = document.createElement("div");
                    weekNavigation.className = "challenge-day-navigation";
                    const previousWeek = document.createElement("button");
                    previousWeek.type = "button";
                    previousWeek.dataset.challengeWeekMove = "-1";
                    previousWeek.dataset.challengeId = challenge.id;
                    previousWeek.textContent = "‹";
                    previousWeek.setAttribute("aria-label", "Poprzednie 7 dni");
                    previousWeek.disabled = pageIndex === 0;
                    const visibleStart = Number(visibleDays[0]?.day_number) || firstVisibleIndex + 1;
                    const visibleEnd = Number(visibleDays[visibleDays.length - 1]?.day_number) || visibleStart;
                    const weekLabel = document.createElement("span");
                    weekLabel.textContent = `Dni ${visibleStart}–${visibleEnd} · tydzień ${pageIndex + 1}/${pageCount}`;
                    const nextWeek = document.createElement("button");
                    nextWeek.type = "button";
                    nextWeek.dataset.challengeWeekMove = "1";
                    nextWeek.dataset.challengeId = challenge.id;
                    nextWeek.textContent = "›";
                    nextWeek.setAttribute("aria-label", "Następne 7 dni");
                    nextWeek.disabled = pageIndex >= pageCount - 1;
                    weekNavigation.append(previousWeek, weekLabel, nextWeek);

                    const strip = document.createElement("div");
                    strip.className = "challenge-day-strip";
                    visibleDays.forEach((day) => {
                        const dayButton = document.createElement("button");
                        dayButton.type = "button";
                        dayButton.dataset.challengeDaySelect = challenge.id;
                        dayButton.dataset.dayNumber = String(day.day_number);
                        dayButton.textContent = String(day.day_number);
                        dayButton.classList.toggle("active", Number(day.day_number) === Number(selectedDay.day_number));
                        dayButton.classList.toggle("completed", day.status === "completed");
                        dayButton.disabled = day.status === "locked";
                        strip.append(dayButton);
                    });
                    card.append(weekNavigation, strip);
                    const dayPanel = document.createElement("div");
                    dayPanel.className = "challenge-day-detail";
                    const dayTitle = document.createElement("h5");
                    dayTitle.textContent = `${currentLanguage === "pl" ? "Dzień" : currentLanguage === "de" ? "Tag" : "Day"} ${formatNumber(selectedDay.day_number)} · ${localizedField(selectedDay, "title", "Zadanie")}`;
                    const dayDescription = document.createElement("p");
                    dayDescription.textContent = localizedField(selectedDay, "description");
                    dayPanel.append(dayTitle, dayDescription);
                    const alternativeText = localizedField(selectedDay, "alternative");
                    if (alternativeText) {
                        const alternative = document.createElement("small");
                        alternative.textContent = `${currentLanguage === "pl" ? "Alternatywa" : currentLanguage === "de" ? "Alternative" : "Alternative"}: ${alternativeText}`;
                        dayPanel.append(alternative);
                    }
                    const safetyText = localizedField(selectedDay, "safety");
                    if (safetyText) {
                        const safety = document.createElement("small");
                        safety.textContent = `${currentLanguage === "pl" ? "Bezpieczeństwo" : currentLanguage === "de" ? "Sicherheit" : "Safety"}: ${safetyText}`;
                        dayPanel.append(safety);
                    }
                    const complete = document.createElement("button");
                    complete.type = "button";
                    complete.dataset.challengeComplete = challenge.id;
                    complete.dataset.dayId = selectedDay.id;
                    complete.disabled = selectedDay.status !== "available";
                    complete.textContent = selectedDay.status === "completed" ? "Dzień zapisany" : selectedDay.status === "available" ? "Zapisz wykonanie dnia" : selectedDay.status === "missed" ? "Termin tego dnia minął" : "Ten dzień nie jest jeszcze dostępny";
                    dayPanel.append(complete);
                    card.append(dayPanel);
                }
            }
            target.append(card);
        });
    }

    function renderLeaderboard(targetId, rows, emptyMessage = "Ranking jest jeszcze pusty.") {
        const target = document.getElementById(targetId);
        if (!target) return;
        target.replaceChildren();
        if (!rows.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = emptyMessage;
            target.append(empty);
            return;
        }
        rows.slice(0, 20).forEach((entry) => {
            const row = document.createElement("article");
            row.className = `leaderboard-row${entry.is_current_user ? " current" : ""}`;
            const rank = document.createElement("b");
            rank.textContent = `#${formatNumber(entry.rank)}`;
            const name = document.createElement("strong");
            name.textContent = entry.display_name || "Użytkownik";
            const points = document.createElement("span");
            points.textContent = `${formatNumber(entry.points)} pkt`;
            row.append(rank, name, points);
            target.append(row);
        });
    }

    function renderAchievements(targetId, achievements) {
        const target = document.getElementById(targetId);
        if (!target) return;
        target.replaceChildren();
        const items = Array.isArray(achievements) ? achievements : [];
        if (!items.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = "Odznaki pojawią się po udziale w wyzwaniach.";
            target.append(empty);
            return;
        }
        items.forEach((achievement) => {
            const row = document.createElement("article");
            row.className = `achievement-row${achievement.unlocked ? "" : " locked"}`;
            const icon = document.createElement("span");
            icon.textContent = achievement.unlocked ? "✦" : "○";
            const copy = document.createElement("div");
            const title = document.createElement("b");
            title.textContent = achievement.title_pl || "Odznaka";
            const points = document.createElement("small");
            points.textContent = `${formatNumber(achievement.points)} pkt${achievement.unlocked ? " · zdobyta" : " · zablokowana"}`;
            copy.append(title, points);
            row.append(icon, copy);
            target.append(row);
        });
    }

    function clearCommunityImagePreview() {
        if (communityImagePreviewUrl) URL.revokeObjectURL(communityImagePreviewUrl);
        communityImagePreviewUrl = null;
        if (communityPostImageInput) communityPostImageInput.value = "";
        if (communityPostPreviewImage) communityPostPreviewImage.removeAttribute("src");
        if (communityPostPreview) communityPostPreview.hidden = true;
    }

    function closeCommunityComposer(force = false) {
        if (communityPublishBusy && !force) return;
        if (communityComposeForm) {
            communityComposeForm.hidden = true;
            communityComposeForm.reset();
        }
        clearCommunityImagePreview();
        setToolStatus("community-compose-status", "");
    }

    async function decodeCommunityImage(file) {
        if (typeof window.createImageBitmap === "function") {
            try {
                return await window.createImageBitmap(file);
            } catch {
                // Spróbuj przez element <img>, bo dekodery przeglądarek różnią się obsługą formatów.
            }
        }
        return new Promise((resolve, reject) => {
            const objectUrl = URL.createObjectURL(file);
            const image = new Image();
            image.onload = () => {
                URL.revokeObjectURL(objectUrl);
                resolve(image);
            };
            image.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                reject(new Error("Nie można odczytać wybranego zdjęcia."));
            };
            image.src = objectUrl;
        });
    }

    function communityCanvasJpeg(canvas, quality) {
        return new Promise((resolve, reject) => {
            canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Nie udało się przygotować zdjęcia.")), "image/jpeg", quality);
        });
    }

    async function compressCommunityImage(file) {
        const supportedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!file || !supportedTypes.includes(file.type)) throw new Error("Wybierz zdjęcie JPG, PNG lub WebP.");
        const source = await decodeCommunityImage(file);
        try {
            const sourceWidth = source.width || source.naturalWidth;
            const sourceHeight = source.height || source.naturalHeight;
            if (!sourceWidth || !sourceHeight) throw new Error("Nie można odczytać wymiarów zdjęcia.");
            let scale = Math.min(1, 1600 / Math.max(sourceWidth, sourceHeight));
            let blob = null;
            const qualities = [0.84, 0.74, 0.64, 0.56, 0.5];
            for (const quality of qualities) {
                const canvas = document.createElement("canvas");
                canvas.width = Math.max(1, Math.round(sourceWidth * scale));
                canvas.height = Math.max(1, Math.round(sourceHeight * scale));
                const context = canvas.getContext("2d", { alpha: false });
                if (!context) throw new Error("Przeglądarka nie może przygotować zdjęcia.");
                context.fillStyle = "#fff";
                context.fillRect(0, 0, canvas.width, canvas.height);
                context.drawImage(source, 0, 0, canvas.width, canvas.height);
                blob = await communityCanvasJpeg(canvas, quality);
                if (blob.size <= 5 * 1024 * 1024) break;
                scale *= 0.82;
            }
            if (!blob || blob.size > 5 * 1024 * 1024) throw new Error("To zdjęcie jest zbyt duże. Wybierz mniejsze.");
            return new File([blob], `community-${Date.now()}.jpg`, { type: "image/jpeg", lastModified: Date.now() });
        } finally {
            if (typeof source.close === "function") source.close();
        }
    }

    function communityPostError(error) {
        const message = String(error?.message || error?.details || "").toLowerCase();
        if (message.includes("community_post_daily_limit")) return "Osiągnięto limit 10 postów na 24 godziny. Spróbuj później.";
        if (message.includes("community_rules_required")) return "Najpierw zaakceptuj zasady i ustaw pseudonim w Społeczności.";
        if (message.includes("invalid_community_caption")) return "Opis posta musi mieć od 1 do 600 znaków.";
        if (message.includes("invalid_community_image_path") || message.includes("community_image_not_uploaded")) return "Nie udało się powiązać zdjęcia z postem. Spróbuj ponownie.";
        if (message.includes("community_image_too_large") || message.includes("too large") || message.includes("payload too large")) return "Zdjęcie przekracza limit 5 MB. Wybierz mniejsze.";
        if (message.includes("row-level security") || message.includes("permission denied")) return "Nie można zapisać zdjęcia. Sprawdź, czy dołączono do Społeczności, i spróbuj ponownie.";
        if (message.includes("authentication_required") || message.includes("jwt")) return "Sesja wygasła. Zaloguj się ponownie.";
        if (message.includes("failed to fetch") || message.includes("network")) return "Brak połączenia z bazą. Sprawdź internet i spróbuj ponownie.";
        return "Nie udało się opublikować posta. Spróbuj ponownie za chwilę.";
    }

    async function publishCommunityPost(event) {
        event.preventDefault();
        if (!client || !activeUserId || !communityComposeForm || communityPublishBusy) return;
        const caption = document.getElementById("community-post-caption")?.value.trim() || "";
        const image = communityPostImageInput?.files?.[0];
        const publicConfirmed = document.getElementById("community-post-public-confirm")?.checked;
        const profile = currentCommunitySnapshots.community?.profile;
        if (profile?.status !== "active" || profile?.rules_version !== COMMUNITY_RULES_VERSION) {
            setToolStatus("community-compose-status", "Najpierw zaakceptuj zasady i ustaw pseudonim w Społeczności.", "error");
            return;
        }
        if (!caption || caption.length > 600 || !image || !publicConfirmed) {
            setToolStatus("community-compose-status", "Dodaj opis, zdjęcie i potwierdź publikację dla społeczności.", "error");
            return;
        }

        communityPublishBusy = true;
        communityComposeForm.querySelectorAll("button, input, textarea").forEach((control) => { control.disabled = true; });
        communityComposeSubmit.textContent = "Przygotowuję…";
        let uploadedPath = "";
        try {
            const userId = activeUserId;
            setToolStatus("community-compose-status", "Zmniejszam zdjęcie i przygotowuję post…");
            const compressedImage = await compressCommunityImage(image);
            if (userId !== activeUserId) throw new Error("authentication_required");
            uploadedPath = `${userId}/${crypto.randomUUID()}.jpg`;
            setToolStatus("community-compose-status", "Wysyłam zdjęcie do prywatnego magazynu…");
            const { error: uploadError } = await client.storage.from("community-progress").upload(uploadedPath, compressedImage, {
                cacheControl: "3600",
                contentType: "image/jpeg",
                upsert: false
            });
            if (uploadError) throw uploadError;
            if (userId !== activeUserId) throw new Error("authentication_required");
            setToolStatus("community-compose-status", "Zapisuję post…");
            const { error: postError } = await client.rpc("create_community_post", {
                p_caption: caption,
                p_image_path: uploadedPath
            });
            if (postError) throw postError;

            uploadedPath = "";
            closeCommunityComposer(true);
            setText("community-message", "Post został opublikowany. Wczytuję Społeczność…");
            await loadCommunityDataForActiveUser();
        } catch (error) {
            if (uploadedPath) {
                await client.storage.from("community-progress").remove([uploadedPath]).catch(() => {});
            }
            setToolStatus("community-compose-status", communityPostError(error), "error");
        } finally {
            communityPublishBusy = false;
            communityComposeForm.querySelectorAll("button, input, textarea").forEach((control) => { control.disabled = false; });
            if (communityComposeSubmit) communityComposeSubmit.textContent = "Opublikuj post";
        }
    }

    function renderCommunityPostImage(item, imagePath) {
        if (!client || !imagePath) return;
        const image = document.createElement("img");
        image.className = "community-post-image";
        image.alt = "Zdjęcie opublikowane w Społeczności";
        image.loading = "lazy";
        image.decoding = "async";
        image.referrerPolicy = "no-referrer";
        item.append(image);
        void client.storage.from("community-progress").createSignedUrl(imagePath, 60 * 60).then(({ data, error }) => {
            if (!item.isConnected) return;
            if (error || !data?.signedUrl) {
                const status = document.createElement("small");
                status.className = "community-image-status";
                status.textContent = "Nie udało się wczytać zdjęcia posta.";
                image.replaceWith(status);
                return;
            }
            image.src = data.signedUrl;
        }).catch(() => {
            if (!item.isConnected) return;
            const status = document.createElement("small");
            status.className = "community-image-status";
            status.textContent = "Nie udało się wczytać zdjęcia posta.";
            image.replaceWith(status);
        });
    }

    function renderCommunityPosts(snapshot, profileReady) {
        const target = document.getElementById("community-posts");
        if (!target) return;
        target.replaceChildren();
        const posts = Array.isArray(snapshot?.posts) ? snapshot.posts : [];
        setText("posts-count", formatNumber(posts.length));
        if (!posts.length) {
            const empty = document.createElement("p");
            empty.className = "empty-history";
            empty.textContent = profileReady ? "Nie ma jeszcze postów widocznych dla tego konta." : "Zaakceptuj zasady i wybierz pseudonim, aby dołączyć do Społeczności.";
            target.append(empty);
            return;
        }
        posts.forEach((post) => {
            const item = document.createElement("article");
            item.className = "community-post";
            const heading = document.createElement("div");
            heading.className = "community-post-head";
            const author = document.createElement("strong");
            author.textContent = post.author_name || "Użytkownik";
            const date = document.createElement("time");
            date.dateTime = post.created_at || "";
            date.textContent = formatDate(post.created_at, true);
            heading.append(author, date);
            const caption = document.createElement("p");
            caption.textContent = post.caption || "Post bez opisu.";
            const comments = Array.isArray(post.comments) ? post.comments : [];
            const meta = document.createElement("small");
            meta.textContent = `${formatNumber(comments.length)} ${comments.length === 1 ? "komentarz" : "komentarzy"}${post.image_path ? " · zawiera zdjęcie" : ""}`;
            item.append(heading, caption, meta);
            if (post.image_path) renderCommunityPostImage(item, post.image_path);
            comments.forEach((comment) => {
                const commentRow = document.createElement("div");
                commentRow.className = "community-comment";
                const commentAuthor = document.createElement("b");
                commentAuthor.textContent = comment.author_name || "Użytkownik";
                const body = document.createElement("span");
                body.textContent = comment.body || "";
                commentRow.append(commentAuthor, body);
                item.append(commentRow);
            });
            if (profileReady) {
                const form = document.createElement("form");
                form.className = "community-comment-form";
                form.dataset.communityCommentForm = post.id;
                const input = document.createElement("input");
                input.name = "body";
                input.type = "text";
                input.maxLength = 500;
                input.placeholder = "Dodaj komentarz…";
                input.required = true;
                const button = document.createElement("button");
                button.type = "submit";
                button.textContent = "Wyślij";
                form.append(input, button);
                item.append(form);
            }
            target.append(item);
        });
    }

    function renderCommunity(communitySnapshot, systemSnapshot, przemalaSnapshot, hasError) {
        currentCommunitySnapshots = { community: communitySnapshot, system: systemSnapshot, przemala: przemalaSnapshot };
        const systemPoints = finiteNumber(systemSnapshot?.total_points) ?? 0;
        const przemalaPoints = finiteNumber(przemalaSnapshot?.total_points) ?? 0;
        setText("community-points", formatNumber(systemPoints + przemalaPoints));
        const ranks = [];
        if (finiteNumber(systemSnapshot?.my_rank) !== null) ranks.push(`S#${formatNumber(systemSnapshot.my_rank)}`);
        if (finiteNumber(przemalaSnapshot?.my_rank) !== null) ranks.push(`P#${formatNumber(przemalaSnapshot.my_rank)}`);
        setText("community-rank", ranks.join(" / ") || "—");
        setText("system-challenge-points", formatNumber(systemPoints));
        setText("system-challenge-rank", finiteNumber(systemSnapshot?.my_rank) === null ? "—" : `#${formatNumber(systemSnapshot.my_rank)}`);
        setText("przemala-challenge-points", formatNumber(przemalaPoints));
        setText("przemala-challenge-rank", finiteNumber(przemalaSnapshot?.my_rank) === null ? "—" : `#${formatNumber(przemalaSnapshot.my_rank)}`);

        renderChallengeList("system-challenge-list", systemSnapshot, "system");
        renderChallengeList("przemala-challenge-list", przemalaSnapshot, "przemala");
        renderLeaderboard("leaderboard-list", [...(systemSnapshot?.leaderboard || []), ...(przemalaSnapshot?.leaderboard || []).map((entry) => ({ ...entry, rank: entry.rank, display_name: `${entry.display_name || "Użytkownik"} · P` }))]);
        renderLeaderboard("system-leaderboard-list", systemSnapshot?.leaderboard || []);
        renderLeaderboard("przemala-leaderboard-list", przemalaSnapshot?.leaderboard || []);
        renderAchievements("system-achievements-list", systemSnapshot?.achievements);
        renderAchievements("przemala-achievements-list", przemalaSnapshot?.achievements);

        const communityProfile = communitySnapshot?.profile;
        const profileReady = communityProfile?.rules_version === COMMUNITY_RULES_VERSION && communityProfile?.status === "active";
        const rulesForm = document.getElementById("community-rules-form");
        if (rulesForm) rulesForm.hidden = profileReady || communityProfile?.status === "suspended";
        if (communityComposeOpen) communityComposeOpen.hidden = !profileReady;
        if (!profileReady && communityComposeForm && !communityComposeForm.hidden) closeCommunityComposer();
        const displayName = document.getElementById("community-display-name");
        if (displayName && !displayName.value && communityProfile?.display_name) displayName.value = communityProfile.display_name;
        renderCommunityPosts(communitySnapshot, profileReady);

        if (hasError) setText("community-message", "Część danych Społeczności jest chwilowo niedostępna.");
        else if (communityProfile?.status === "suspended") setText("community-message", "Konto Społeczności jest wstrzymane; możesz przeglądać dostępne treści.");
        else if (!profileReady) setText("community-message", "Zaakceptuj zasady i ustaw publiczny pseudonim, aby dołączyć do rankingów i wyzwań.");
        else setText("community-message", "Zalogowano do Społeczności. Wyzwania i postępy zapisują się na tym koncie.");
    }

    async function loadCommunityData(user) {
        if (!client || !user) return;
        const sequence = dataLoadSequence;
        const [communityResult, systemResult, przemalaResult] = await Promise.all([
            client.rpc("get_community_snapshot"),
            client.rpc("get_community_challenges_snapshot_v3", { p_origin: "system" }),
            client.rpc("get_community_challenges_snapshot_v3", { p_origin: "przemala" })
        ]);
        if (sequence !== dataLoadSequence || user.id !== activeUserId) return;
        renderCommunity(
            communityResult.error ? null : communityResult.data,
            systemResult.error ? null : systemResult.data,
            przemalaResult.error ? null : przemalaResult.data,
            Boolean(communityResult.error || systemResult.error || przemalaResult.error)
        );
    }

    async function joinCommunityChallenge(challengeId) {
        if (!challengeId || !client) return;
        if (!currentCommunitySnapshots.system?.profile_ready && !currentCommunitySnapshots.przemala?.profile_ready) {
            setText("community-message", "Najpierw zaakceptuj zasady i ustaw publiczny pseudonim w zakładce Społeczność.");
            return;
        }
        const { error } = await client.rpc("join_community_challenge", { p_challenge_id: challengeId });
        if (error) {
            setText("community-message", healthWriteError(error, "Nie udało się dołączyć do wyzwania."));
            await loadCommunityDataForActiveUser();
            return;
        }
        setText("community-message", "Dołączono do wyzwania. Odświeżam zapisane postępy…");
        await loadCommunityDataForActiveUser();
    }

    async function completeCommunityChallengeDay(challengeId, dayId) {
        if (!challengeId || !dayId || !client) return;
        const { error } = await client.rpc("complete_community_challenge_day", { p_challenge_id: challengeId, p_day_id: dayId });
        if (error) {
            setText("community-message", healthWriteError(error, "Nie udało się zapisać wykonanego dnia."));
            await loadCommunityDataForActiveUser();
            return;
        }
        setText("community-message", "Wykonany dzień zapisano. Odświeżam progres wyzwania…");
        await loadCommunityDataForActiveUser();
    }

    async function acceptCommunityRules(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const name = document.getElementById("community-display-name")?.value.trim() || "";
        const accepted = document.getElementById("community-rules-accepted")?.checked;
        const button = form.querySelector('[type="submit"]');
        if (!name || name.length < 2 || name.length > 30 || !accepted) {
            setToolStatus("community-rules-status", "Wpisz pseudonim (2–30 znaków) i zaznacz akceptację zasad.", "error");
            return;
        }
        button.disabled = true;
        setToolStatus("community-rules-status", "Zapisywanie akceptacji w aplikacji…");
        const { error } = await client.rpc("accept_community_rules", { p_display_name: name, p_rules_version: COMMUNITY_RULES_VERSION });
        button.disabled = false;
        if (error) {
            setToolStatus("community-rules-status", healthWriteError(error, "Nie udało się zapisać zasad Społeczności."), "error");
            return;
        }
        setToolStatus("community-rules-status", "Zasady zaakceptowane. Wczytuję Twoje wyniki…", "success");
        await loadCommunityDataForActiveUser();
    }

    async function addCommunityComment(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const postId = form.dataset.communityCommentForm;
        const body = String(new FormData(form).get("body") || "").trim();
        const button = form.querySelector("button");
        if (!postId || !body || !client) return;
        button.disabled = true;
        const { error } = await client.rpc("add_community_comment", { p_post_id: postId, p_body: body });
        if (error) {
            button.disabled = false;
            setText("community-message", healthWriteError(error, "Nie udało się dodać komentarza."));
            return;
        }
        await loadCommunityDataForActiveUser();
    }

    async function loadCurrentUserAdminStatus() {
        if (!client) return false;
        try {
            const { data, error } = await client.functions.invoke("admin-account", { body: { action: "status" } });
            return !error && data?.is_admin === true;
        } catch {
            return false;
        }
    }

    async function loadAdminAccountUsers(expectedUserId = activeUserId) {
        if (!client || !currentUserIsAdmin || !expectedUserId) return;
        adminAccountUsersLoading = true;
        adminAccountUsersError = null;
        renderAdminUserActivitySection();
        try {
            const { data, error } = await client.functions.invoke("admin-account", { body: { action: "list_users" } });
            if (expectedUserId !== activeUserId || !currentUserIsAdmin) return;
            if (error || data?.is_admin !== true || !Array.isArray(data?.users)) {
                adminAccountUsers = [];
                adminAccountUsersError = languageText("adminUsersUnavailable");
            } else {
                adminAccountUsers = data.users;
                adminAccountUsersError = null;
            }
        } catch {
            if (expectedUserId !== activeUserId || !currentUserIsAdmin) return;
            adminAccountUsers = [];
            adminAccountUsersError = languageText("adminUsersUnavailable");
        } finally {
            if (expectedUserId === activeUserId && currentUserIsAdmin) {
                adminAccountUsersLoading = false;
                renderAdminUserActivitySection();
            }
        }
    }

    function updateClientPortalEntry() {
        document.querySelectorAll('[data-route="client-portal"] span').forEach((element) => {
            const copy = LANGUAGE_COPY[currentLanguage] || LANGUAGE_COPY.pl;
            element.textContent = currentUserIsAdmin ? copy.routes.clients : copy.routes.myCoach;
        });
        setText("client-portal-heading", currentUserIsAdmin ? languageText("clientsAdmin") : languageText("clientPanelTitle"));
        setText("client-portal-subheading", currentUserIsAdmin ? languageText("adminListSubtitle") : languageText("clientPanelIntro"));
        const adminActions = document.getElementById("admin-portal-actions");
        if (adminActions) {
            adminActions.hidden = !currentUserIsAdmin;
            adminActions.setAttribute("aria-label", languageText("adminActions"));
            const resetButton = adminActions.querySelector("[data-open-profile-reset]");
            const signOutButton = adminActions.querySelector("[data-sign-out] span");
            if (resetButton) resetButton.textContent = languageText("resetProfileProgress");
            if (signOutButton) signOutButton.textContent = languageText("logout");
        }
    }

    function clientPortalEscape(value) {
        return String(value ?? "").replace(/[&<>"']/g, (character) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            "\"": "&quot;",
            "'": "&#39;"
        })[character]);
    }

    function clientPortalDietLabel(value) {
        value = String(value || "").toLowerCase();
        if (value === "keto") return "KETO";
        if (value === "low_carb") return "LOW CARB";
        if (value === "balance_sport") return "BALANCE SPORT";
        if (value === "balance_sport_pro") return "BALANCE SPORT PRO";
        if (value === "low_gi") return "NISKI IG";
        if (value === "balance" || value === "balanced") return "BALANCE";
        return "—";
    }

    function clientPortalErrorMessage(error) {
        const code = typeof error === "string" ? error : String(error?.message || error?.code || "");
        const normalized = code.toLowerCase();
        if (normalized.includes("plan_values_out_of_range") || normalized.includes("invalid_plan_values")) return languageText("invalidPlanValues");
        if (normalized.includes("keto_carb_limit") || normalized.includes("nutrition_plans_keto_carb_cap_45")) return languageText("ketoCarbLimit");
        if (normalized.includes("report_values_out_of_range") || normalized.includes("invalid_report_data")) return languageText("invalidReportValues");
        if (normalized.includes("too_many_attempts")) return languageText("pinAttemptsExceeded");
        if (normalized.includes("invalid_pin")) return languageText("pinInvalid");
        if (normalized.includes("report_not_due")) return languageText("reportNotDue");
        if (normalized.includes("already_submitted")) return languageText("reportAlreadySent");
        if (normalized.includes("report_save_failed")) return languageText("reportSaveFailed");
        if (normalized.includes("automatic_plan_not_found")) return languageText("automaticPlanRestoreFailed");
        if (normalized.includes("admin_required")) return languageText("adminRequired");
        if (normalized.includes("consent_required")) return languageText("reportConsentRequired");
        if (normalized.includes("pgrst202") || normalized.includes("42883") || normalized.includes("function") && normalized.includes("not found")) {
            return languageText("clientPortalUnavailable");
        }
        if (normalized.includes("failed to fetch") || normalized.includes("network") || normalized.includes("timeout")) {
            return languageText("clientNetworkError");
        }
        return languageText("clientPortalSaveFailed");
    }

    function clientPortalReportTimestamp(report) {
        const value = report?.submitted_at || report?.week_start;
        const timestamp = value ? Date.parse(value) : NaN;
        return Number.isFinite(timestamp) ? timestamp : null;
    }

    function clientPortalReportDateLabel(report) {
        if (report?.submitted_at) return formatActivityDate(report.submitted_at);
        return report?.week_start ? formatDate(report.week_start) : languageText("noData");
    }

    function clientPortalReportPrevious(report, reports) {
        const timestamp = clientPortalReportTimestamp(report);
        if (timestamp === null || !Array.isArray(reports)) return null;
        return reports
            .filter((candidate) => candidate?.id !== report?.id)
            .map((candidate) => ({ candidate, timestamp: clientPortalReportTimestamp(candidate) }))
            .filter((entry) => entry.timestamp !== null && entry.timestamp < timestamp)
            .sort((left, right) => right.timestamp - left.timestamp)[0]?.candidate || null;
    }

    function clientPortalReportMetricValue(value, isRating = false) {
        const numeric = finiteNumber(value);
        if (numeric === null) return languageText("noData");
        return isRating ? formatNumber(numeric) : formatWeight(numeric);
    }

    function clientPortalReportComparisonHtml(report, previousReport) {
        if (!previousReport) {
            return `<section class="client-portal-report-comparison" aria-label="${languageText("comparisonTitle")}"><h4>${languageText("comparisonTitle")}</h4><p>${languageText("noPreviousReport")}</p></section>`;
        }
        const metrics = [
            { key: "weight_kg", label: languageText("weightLabel"), rating: false, lowerIsPositive: true },
            { key: "waist_cm", label: languageText("waistLabel"), rating: false, lowerIsPositive: true },
            { key: "hips_cm", label: languageText("hipsLabel"), rating: false, lowerIsPositive: true },
            { key: "chest_cm", label: languageText("chestLabel"), rating: false, lowerIsPositive: true },
            { key: "arm_cm", label: languageText("armLabel"), rating: false, lowerIsPositive: true },
            { key: "thigh_cm", label: languageText("thighLabel"), rating: false, lowerIsPositive: true },
            { key: "wellbeing_score", label: languageText("wellbeingLabel"), rating: true, lowerIsPositive: false },
            { key: "energy_score", label: languageText("energyLabel"), rating: true, lowerIsPositive: false },
            { key: "strength_score", label: languageText("strengthLabel"), rating: true, lowerIsPositive: false }
        ];
        const rows = metrics.map((metric) => {
            const current = finiteNumber(report?.[metric.key]);
            const previous = finiteNumber(previousReport?.[metric.key]);
            const difference = current === null || previous === null ? null : current - previous;
            const magnitude = difference === null
                ? languageText("noDataShort")
                : `${difference > 0 ? "+" : difference < 0 ? "−" : ""}${metric.rating ? formatNumber(Math.abs(difference)) : formatWeight(Math.abs(difference))}`;
            const positive = difference !== null && difference !== 0
                && (metric.lowerIsPositive ? difference < 0 : difference > 0);
            return `<div class="client-portal-comparison-row">
                <strong>${clientPortalEscape(metric.label)}</strong>
                <span>${clientPortalEscape(finiteNumber(previousReport?.[metric.key]) === null ? languageText("noDataShort") : clientPortalReportMetricValue(previousReport?.[metric.key], metric.rating))}<i aria-hidden="true"> → </i>${clientPortalEscape(finiteNumber(report?.[metric.key]) === null ? languageText("noDataShort") : clientPortalReportMetricValue(report?.[metric.key], metric.rating))}</span>
                <b class="${positive ? "positive" : "neutral"}">${clientPortalEscape(magnitude)}</b>
            </div>`;
        }).join("");
        return `<section class="client-portal-report-comparison" aria-label="${languageText("comparisonTitle")}">
            <h4>${languageText("comparisonTitle")}</h4>
            <div class="client-portal-comparison-dates"><span>${languageText("comparisonDates")}</span><strong>${clientPortalEscape(clientPortalReportDateLabel(previousReport))} → ${clientPortalEscape(clientPortalReportDateLabel(report))}</strong></div>
            <div class="client-portal-comparison-columns"><span></span><span>${languageText("comparisonValues")}</span><span>${languageText("comparisonChange")}</span></div>
            <div class="client-portal-comparison-rows">${rows}</div>
        </section>`;
    }

    function clientPortalReportCardHtml(report, reports = []) {
        const metrics = [
            [languageText("weightLabel"), report.weight_kg, false],
            [languageText("waistLabel"), report.waist_cm, false],
            [languageText("hipsLabel"), report.hips_cm, false],
            [languageText("chestLabel"), report.chest_cm, false],
            [languageText("armLabel"), report.arm_cm, false],
            [languageText("thighLabel"), report.thigh_cm, false],
            [languageText("wellbeingLabel"), report.wellbeing_score, true],
            [languageText("energyLabel"), report.energy_score, true],
            [languageText("strengthLabel"), report.strength_score, true]
        ];
        const note = String(report.notes || "").trim();
        const previousReport = clientPortalReportPrevious(report, reports);
        const submittedAt = clientPortalReportDateLabel(report);
        const adminActions = currentUserIsAdmin && report.id
            ? `<div class="client-portal-admin-actions"><button type="button" data-client-portal-action="edit-report" data-report-id="${clientPortalEscape(report.id)}">${languageText("adminReportEdit")}</button><button type="button" data-client-portal-action="delete-report" data-report-id="${clientPortalEscape(report.id)}">${languageText("adminReportDelete")}</button></div>${clientPortalEditingReportId === report.id ? clientPortalReportEditFormHtml(report) : ""}`
            : "";
        return `<article class="client-portal-report-card">
            <header><div><strong>${languageTemplate("reportWeekOf", { date: clientPortalEscape(submittedAt) })}</strong></div><span>${clientPortalEscape(clientPortalDietLabel(report.diet_type))}</span></header>
            <div class="client-portal-report-measure-grid">${metrics.map(([label, value, rating]) => `<div><span>${clientPortalEscape(label)}</span><strong>${clientPortalEscape(clientPortalReportMetricValue(value, rating))}</strong></div>`).join("")}</div>
            ${clientPortalReportComparisonHtml(report, previousReport)}
            ${note ? `<p class="client-portal-report-note">${clientPortalEscape(note)}</p>` : ""}
            <small><span class="client-portal-member-state sent">${languageText("reportSent")}</span> · ${clientPortalEscape(submittedAt)}</small>
            ${adminActions}
        </article>`;
    }

    function clientPortalReportEditFormHtml(report) {
        const field = (label, name, value, min, max, step = "0.1") => `<label class="client-portal-field">${languageText(label)}<input name="${name}" type="number" min="${min}" max="${max}" step="${step}" value="${value == null ? "" : clientPortalEscape(value)}" ${name === "weight_kg" ? "required" : ""}></label>`;
        return `<form class="client-portal-admin-form client-portal-admin-report-edit" data-client-portal-admin-form="edit-report" data-report-id="${clientPortalEscape(report.id)}">
            <h3>${languageText("adminReportEditTitle")}</h3>
            <label class="client-portal-field">${languageText("dietLabel")}<select name="diet_type"><option value="keto" ${report.diet_type === "keto" ? "selected" : ""}>KETO</option><option value="low_carb" ${report.diet_type === "low_carb" ? "selected" : ""}>LOW CARB</option><option value="balance" ${["balance", "balanced"].includes(report.diet_type) ? "selected" : ""}>BALANCE</option><option value="balance_sport" ${report.diet_type === "balance_sport" ? "selected" : ""}>BALANCE SPORT</option><option value="balance_sport_pro" ${report.diet_type === "balance_sport_pro" ? "selected" : ""}>BALANCE SPORT PRO</option><option value="low_gi" ${report.diet_type === "low_gi" ? "selected" : ""}>NISKI IG</option></select></label>
            ${field("weightLabel", "weight_kg", report.weight_kg, 35, 350)}
            <div class="client-portal-admin-plan-fields">${field("waistLabel", "waist_cm", report.waist_cm, 20, 300)}${field("hipsLabel", "hips_cm", report.hips_cm, 20, 300)}${field("chestLabel", "chest_cm", report.chest_cm, 20, 300)}${field("armLabel", "arm_cm", report.arm_cm, 10, 150)}${field("thighLabel", "thigh_cm", report.thigh_cm, 20, 200)}</div>
            <div class="client-portal-admin-plan-fields">${field("wellbeingLabel", "wellbeing_score", report.wellbeing_score, 1, 10, "1")}${field("energyLabel", "energy_score", report.energy_score, 1, 10, "1")}${field("strengthLabel", "strength_score", report.strength_score, 1, 10, "1")}</div>
            <label class="client-portal-field">${languageText("reportNote")}<textarea name="notes" maxlength="1200" rows="3">${clientPortalEscape(report.notes || "")}</textarea></label>
            <div class="client-portal-admin-actions"><button class="tool-primary-button" type="submit">${languageText("saveChanges")}</button><button type="button" data-client-portal-action="cancel-edit-report">${languageText("cancel")}</button></div>
        </form>`;
    }

    function clientPortalAdminPlanFormHtml() {
        const plan = clientPortalAdminNutritionPlanState?.active_plan || {};
        const maxCarbs = String(plan.diet_type || "").toLowerCase() === "keto" ? 45 : 800;
        const feedback = clientPortalError || clientPortalSuccess || (clientPortalAdminBusy ? languageText("savingPlan") : "");
        const field = (label, name, value, min, max) => `<label class="client-portal-field">${label}<input name="${name}" type="number" min="${min}" max="${max}" step="1" value="${value == null ? "" : clientPortalEscape(value)}" required></label>`;
        return `<section class="client-portal-card client-portal-admin-tools">
            <p class="eyebrow">${languageText("individualCoaching")}</p>
            <h3>${languageText("adminPlanTitle")}</h3>
            <p>${languageText("adminPlanHint")}</p>
            <form class="client-portal-admin-form" data-client-portal-admin-form="plan">
                <div class="client-portal-admin-plan-fields">
                    ${field(languageText("caloriesLabel"), "calories_target", plan.calories_target, 1000, 6000)}
                    ${field(languageText("proteinLabel"), "protein_g", plan.protein_g, 20, 400)}
                    ${field(languageText("fatLabel"), "fat_g", plan.fat_g, 10, 400)}
                    ${field(languageText("carbsLabel"), "carbs_g", plan.carbs_g, 0, maxCarbs)}
                </div>
                <button class="tool-primary-button" type="button" data-client-portal-action="save-plan" ${clientPortalAdminBusy ? "disabled" : ""}>${clientPortalAdminBusy ? languageText("savingPlan") : languageText("savePlan")}</button>
                <p class="client-portal-admin-feedback${clientPortalError ? " error" : clientPortalSuccess ? " success" : ""}" role="status" aria-live="polite"${feedback ? "" : " hidden"}>${clientPortalEscape(feedback)}</p>
            </form>
            <button class="client-portal-back-list" type="button" data-client-portal-action="remove-member" ${clientPortalAdminBusy ? "disabled" : ""}>${languageText("adminMemberDelete")}</button>
        </section>`;
    }

    function showManagedMondayNotice() {
        if (!managedMondayModal || clientPortalStatus?.activated !== true || !activeUserId) return;
        const today = localToday();
        const weekday = new Date(`${today}T12:00:00`).getDay();
        if (weekday !== 1) return;
        const storageKey = `project-weight-drop-managed-monday:${activeUserId}`;
        try {
            if (window.localStorage.getItem(storageKey) === today) return;
            window.localStorage.setItem(storageKey, today);
        } catch {
            // Keep the once-per-session fallback scoped to this account below.
            if (managedMondayNoticeSessionKey === `${activeUserId}:${today}`) return;
            managedMondayNoticeSessionKey = `${activeUserId}:${today}`;
        }
        managedMondayPreviousFocus = document.activeElement;
        managedMondayModal.hidden = false;
        document.body.classList.add("modal-open");
        managedMondayCloseButton?.focus();
    }

    function closeManagedMondayNotice() {
        if (!managedMondayModal) return;
        managedMondayModal.hidden = true;
        document.body.classList.remove("modal-open");
        managedMondayPreviousFocus?.focus?.();
        managedMondayPreviousFocus = null;
    }

    function applyClientPortalNutritionPlan(state) {
        clientPortalNutritionPlanState = state || null;
        const activePlan = state?.active_plan;
        if (activePlan && typeof activePlan === "object") {
            currentNutritionPlan = { ...(currentNutritionPlan || {}), ...activePlan };
            renderDashboard(currentDashboardSnapshot);
            renderProfileAccess(currentPremiumSnapshot, currentDashboardSnapshot, currentNutritionPlan);
        } else {
            renderManagedPlanCard();
        }
        renderProgressHub(
            currentDashboardSnapshot,
            currentProgressData.weekly,
            currentProgressData.daily,
            currentProgressData.measurements?.[0],
            currentProgressData.event,
            currentPremiumSnapshot
        );
    }

    function managedPlanNeedsRefresh(remotePlan) {
        if (!remotePlan) return false;
        const current = currentNutritionPlan || {};
        return ["version", "calories_target", "protein_g", "fat_g", "carbs_g"].some((key) =>
            Number(remotePlan[key] ?? 0) !== Number(current[key] ?? 0)
        );
    }

    async function refreshManagedPlanIfChanged() {
        if (!client || !activeUserId || currentUserIsAdmin || profileBootstrapState !== "ready" || managedPlanSyncBusy || document.visibilityState !== "visible") return;
        managedPlanSyncBusy = true;
        const userId = activeUserId;
        try {
            const statusResult = await client.rpc("get_client_portal_status");
            if (statusResult.error || userId !== activeUserId) return;
            const status = statusResult.data || { activated: false };
            if (status.error) return;
            const wasActivated = clientPortalStatus?.activated === true;
            const isActivated = status.activated === true;
            if (wasActivated !== isActivated) {
                await refreshAccountData();
                return;
            }
            const weekChanged = status.current_week_start !== clientPortalStatus?.current_week_start;
            const reportScheduleChanged = status.submitted_this_week !== clientPortalStatus?.submitted_this_week;
            clientPortalStatus = status;
            if (isActivated) {
                const planResult = await client.rpc("get_my_client_nutrition_plan");
                if (planResult.error || userId !== activeUserId) return;
                if (planResult.data?.error) return;
                if (managedPlanNeedsRefresh(planResult.data?.active_plan)) {
                    await refreshAccountData();
                    return;
                }
                clientPortalNutritionPlanState = planResult.data;
                renderManagedPlanCard();
                if ((weekChanged || reportScheduleChanged) && currentAppRoute === "client-portal") void loadClientPortalData();
            } else {
                renderManagedPlanCard();
                renderProgressHub(
                    currentDashboardSnapshot,
                    currentProgressData.weekly,
                    currentProgressData.daily,
                    currentProgressData.measurements?.[0],
                    currentProgressData.event,
                    currentPremiumSnapshot
                );
            }
        } catch {
            // A temporary sync failure leaves the last confirmed plan visible; retry on focus or next interval.
        } finally {
            managedPlanSyncBusy = false;
        }
    }

    function startManagedPlanSync() {
        if (managedPlanSyncTimer !== null) window.clearInterval(managedPlanSyncTimer);
        managedPlanSyncTimer = null;
        if (!client || !activeUserId || currentUserIsAdmin) return;
        managedPlanSyncTimer = window.setInterval(() => void refreshManagedPlanIfChanged(), 60_000);
    }

    function clientPortalMemberCardHtml(member) {
        const latest = member.latest_report;
        const latestWeight = finiteNumber(latest?.weight_kg);
        const summary = [
            `${languageText("reportCount")}: ${formatNumber(member.report_count ?? 0)}`,
            `${languageText("weeklyReportCurrentWeek")}: ${formatDate(member.current_week_start)}`,
            latestWeight === null ? null : `${languageText("weightLabel")}: ${formatWeight(latestWeight)}`,
            latest?.submitted_at ? `${languageText("reportDate")}: ${formatDate(latest.submitted_at, true)}` : null
        ].filter(Boolean).join(" · ");
        const submittedThisWeek = member.submitted_this_week === true;
        const status = submittedThisWeek ? "sent" : "missing";
        const statusLabel = submittedThisWeek ? languageText("reportSent") : languageText("reportMissing");
        return `<button class="client-portal-member-card" type="button" data-client-portal-action="open-member" data-user-id="${clientPortalEscape(member.user_id)}">
            <span class="client-portal-member-main"><strong>${clientPortalEscape(member.display_name || languageText("clientNameFallback"))}</strong><small>${clientPortalEscape(member.email || languageText("emailMissing"))}</small><span>${clientPortalEscape(summary)}</span></span>
            <span class="client-portal-member-state ${status}">${statusLabel}</span>
            <svg aria-hidden="true"><use href="#icon-arrow"></use></svg>
        </button>`;
    }

    function adminUserActivityCardHtml(user) {
        const displayName = String(user?.display_name || "").trim();
        const email = String(user?.email || "").trim();
        const primary = displayName || email || languageText("noData");
        const secondary = displayName && email && email !== displayName
            ? `<small>${clientPortalEscape(email)}</small>`
            : "";
        const adminGrant = user?.admin_pro === true;
        const googlePlayPro = user?.google_play_pro === true;
        const hasPro = user?.is_pro === true;
        const sourceLabels = [
            adminGrant ? languageText("adminProAdminSource") : "",
            googlePlayPro ? languageText("adminProGooglePlaySource") : "",
            hasPro && !adminGrant && !googlePlayPro ? languageText("adminProGenericSource") : ""
        ].filter(Boolean);
        const action = adminGrant ? "revoke" : !hasPro && !googlePlayPro ? "grant" : "";
        const actionLabel = adminProBusyUserId === user?.user_id
            ? languageText("adminProChanging")
            : action === "revoke" ? languageText("adminRevokePro") : languageText("adminGrantPro");
        const proControls = `<div class="admin-user-pro-row"><div class="admin-user-pro-status"><span class="admin-pro-badge ${hasPro ? "active" : "free"}">${hasPro ? languageText("adminProActive") : languageText("adminFree")}</span>${sourceLabels.map((label) => `<small>${clientPortalEscape(label)}</small>`).join("")}</div>
            ${action ? `<button type="button" class="admin-user-pro-action ${action}" data-admin-pro-action="${action}" data-user-id="${clientPortalEscape(user?.user_id)}" ${adminProBusyUserId ? "disabled" : ""}>${clientPortalEscape(actionLabel)}</button>` : googlePlayPro && !adminGrant ? `<small class="admin-user-pro-managed-note">${clientPortalEscape(languageText("adminProStoreManaged"))}</small>` : ""}
        </div>`;
        return `<article class="admin-user-activity-card">
            <div class="admin-user-activity-identity" data-email-search="${clientPortalEscape(email.toLocaleLowerCase("en-GB"))}"><strong>${clientPortalEscape(primary)}</strong>${secondary}</div>
            <dl class="admin-user-activity-dates">
                <div><dt>${languageText("firstLogin")}</dt><dd>${clientPortalEscape(formatActivityDate(user?.first_login_at))}</dd></div>
                <div><dt>${languageText("lastActivity")}</dt><dd>${clientPortalEscape(formatActivityDate(user?.last_active_at))}</dd></div>
            </dl>
            ${proControls}
        </article>`;
    }

    function renderAdminUserActivitySection() {
        if (!profileAdminUsersContent) return;
        const section = document.getElementById("profile-admin-users-section");
        const heading = document.getElementById("profile-admin-users-heading");
        const eyebrow = document.getElementById("profile-admin-panel-title");
        const subtitle = document.getElementById("profile-admin-users-subtitle");
        const refresh = profileAdminUsersRefreshButton;
        if (section) section.hidden = !currentUserIsAdmin;
        if (!currentUserIsAdmin) return;
        if (heading) heading.textContent = languageText("adminUsersTitle");
        if (eyebrow) eyebrow.textContent = languageText("adminPanelTitle");
        if (subtitle) subtitle.textContent = languageText("adminUsersProfileSubtitle");
        if (refresh) {
            refresh.disabled = adminAccountUsersLoading;
            refresh.setAttribute("aria-label", languageText("adminUsersRefresh"));
            const label = refresh.querySelector("span");
            if (label) label.textContent = languageText("adminUsersRefresh");
        }
        const feedback = adminAccountUserFeedback?.message
            ? `<p class="admin-user-directory-feedback ${adminAccountUserFeedback.type === "error" ? "error" : "success"}" role="status" aria-live="polite">${clientPortalEscape(adminAccountUserFeedback.message)}</p>`
            : "";
        const contents = adminAccountUsersLoading
            ? `<p class="client-portal-notice">${languageText("adminUsersLoading")}</p>`
            : adminAccountUsersError
            ? `<p class="client-portal-notice error">${clientPortalEscape(languageText("adminUsersUnavailable"))}</p>`
            : adminAccountUsers.length
                ? `<label class="admin-user-search">${languageText("adminUserSearchLabel")}<input type="search" data-admin-user-search value="${clientPortalEscape(adminAccountUserQuery)}" placeholder="${languageText("adminUserSearchPlaceholder")}" autocomplete="email" spellcheck="false"></label><p class="admin-user-search-empty" data-admin-user-search-empty hidden>${languageText("adminUserSearchNoResults")}</p><div class="admin-user-activity-list">${adminAccountUsers.map(adminUserActivityCardHtml).join("")}</div>`
                : `<p class="client-portal-notice">${clientPortalEscape(languageText("adminUsersEmpty"))}</p>`;
        profileAdminUsersContent.innerHTML = `${feedback}${contents}`;
        updateAdminUserSearchVisibility();
    }

    function updateAdminUserSearchVisibility() {
        if (!profileAdminUsersContent) return;
        const query = String(adminAccountUserQuery || "").trim().toLocaleLowerCase(currentLocale());
        const cards = [...profileAdminUsersContent.querySelectorAll(".admin-user-activity-card")];
        let visible = 0;
        cards.forEach((card) => {
            const email = String(card.querySelector("[data-email-search]")?.dataset.emailSearch || "").toLocaleLowerCase(currentLocale());
            const matches = !query || email.includes(query);
            card.hidden = !matches;
            if (matches) visible += 1;
        });
        const empty = profileAdminUsersContent.querySelector("[data-admin-user-search-empty]");
        if (empty) empty.hidden = !query || visible > 0;
    }

    async function changeAdminUserPro(button) {
        if (!currentUserIsAdmin || adminProBusyUserId || !client) return;
        const userId = String(button?.dataset.userId || "");
        const user = adminAccountUsers.find((candidate) => String(candidate?.user_id || "") === userId);
        const action = button?.dataset.adminProAction;
        if (!user || !userId || !["grant", "revoke"].includes(action)) return;
        const enabled = action === "grant";
        if (enabled && (user.is_pro === true || user.google_play_pro === true || user.admin_pro === true)) return;
        if (!enabled && user.admin_pro !== true) return;
        const email = String(user.email || user.display_name || userId);
        if (!window.confirm(`${languageText(enabled ? "adminGrantProConfirm" : "adminRevokeProConfirm")}\n${email}`)) return;

        adminProBusyUserId = userId;
        clientPortalError = null;
        clientPortalSuccess = null;
        adminAccountUserFeedback = null;
        renderAdminUserActivitySection();
        try {
            const { data, error } = await client.functions.invoke("admin-account", {
                body: { action: "set_pro", user_id: userId, enabled }
            });
            if (error) throw error;
            if (data?.is_admin !== true) throw new Error("admin_required");
            await loadAdminAccountUsers(activeUserId);
            adminAccountUserFeedback = { type: "success", message: languageText(enabled ? "adminProGranted" : "adminProRevoked") };
        } catch {
            adminAccountUserFeedback = { type: "error", message: languageText("adminProChangeFailed") };
        } finally {
            adminProBusyUserId = null;
            renderAdminUserActivitySection();
            updateAdminUserSearchVisibility();
        }
    }

    function clientPortalPinFormHtml() {
        return `<section class="client-portal-card client-portal-pin-card">
            <p class="eyebrow">${languageText("clientPortalAccessEyebrow")}</p>
            <h3>${languageText("clientPortalOpenTitle")}</h3>
            <p>${languageText("clientPortalPinPrompt")}</p>
            <form id="client-portal-pin-form" class="client-portal-pin-form" autocomplete="off">
                <label for="client-portal-pin">${languageText("pinLabel")}</label>
                <input id="client-portal-pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" value="${clientPortalEscape(clientPortalPin)}" required aria-describedby="client-portal-pin-help">
                <small id="client-portal-pin-help">${languageText("pinNotStored")}</small>
                <button class="tool-primary-button" type="submit" ${clientPortalPin.length !== 6 || clientPortalActivating ? "disabled" : ""}>${clientPortalActivating ? languageText("checkingPin") : languageText("openPanel")}</button>
            </form>
        </section>`;
    }

    function clientPortalReportFormHtml() {
        return `<section class="client-portal-card">
            <p class="eyebrow">${languageText("weeklyReportTitle")}</p>
            <h3>${languageText("reportFormQuestion")}</h3>
            <form id="client-portal-report-form" class="client-portal-report-form">
                <fieldset class="client-portal-diet-field"><legend>${languageText("dietFieldLabel")}</legend>
                    <label><input type="radio" name="diet_type" value="keto"><span>KETO</span></label>
                    <label><input type="radio" name="diet_type" value="low_carb"><span>LOW CARB</span></label>
                    <label><input type="radio" name="diet_type" value="balance" checked><span>BALANCE</span></label>
                    <label><input type="radio" name="diet_type" value="balance_sport"><span>BALANCE SPORT</span></label>
                    <label><input type="radio" name="diet_type" value="balance_sport_pro"><span>BALANCE SPORT PRO</span></label>
                    <label><input type="radio" name="diet_type" value="low_gi"><span>NISKI IG</span></label>
                </fieldset>
                <label class="client-portal-field">${languageText("weightLabel")} *<input name="weight_kg" type="text" inputmode="decimal" maxlength="7" placeholder="${languageText("weightExample")}" required></label>
                <fieldset class="client-portal-measure-fields"><legend>${languageText("optionalMeasurements")}</legend>
                    <label class="client-portal-field">${languageText("waistLabel")}<input name="waist_cm" type="text" inputmode="decimal" maxlength="7"></label>
                    <label class="client-portal-field">${languageText("hipsLabel")}<input name="hips_cm" type="text" inputmode="decimal" maxlength="7"></label>
                    <label class="client-portal-field">${languageText("chestLabel")}<input name="chest_cm" type="text" inputmode="decimal" maxlength="7"></label>
                    <label class="client-portal-field">${languageText("armLabel")}<input name="arm_cm" type="text" inputmode="decimal" maxlength="7"></label>
                    <label class="client-portal-field">${languageText("thighLabel")}<input name="thigh_cm" type="text" inputmode="decimal" maxlength="7"></label>
                </fieldset>
                <fieldset class="client-portal-rating-fields"><legend>${languageText("reportRatingPrompt")}</legend>
                    ${[["wellbeing_score", languageText("wellbeingLabel")], ["energy_score", languageText("energyLabel")], ["strength_score", languageText("strengthLabel")]].map(([name, label]) => `<label class="client-portal-rating"><span>${label}</span><output id="client-portal-rating-${name}">7</output><input name="${name}" type="range" min="1" max="10" step="1" value="7" data-rating-output="client-portal-rating-${name}"></label>`).join("")}
                </fieldset>
                <label class="client-portal-field">${languageText("coachNoteOptional")}<textarea name="notes" maxlength="1200" rows="3" placeholder="${languageText("reportNotePlaceholder")}"></textarea></label>
                <label class="client-portal-consent"><input name="data_sharing_consent" type="checkbox" required><span>${languageText("reportConsentCopy")}</span></label>
                <button class="tool-primary-button" type="submit" ${clientPortalSubmitting ? "disabled" : ""}>${clientPortalSubmitting ? languageText("savingReport") : languageText("sendReportToCoach")}</button>
                <small>${languageText("weeklyReportFormHint")}</small>
            </form>
        </section>`;
    }

    function bindClientPortalForms() {
        const pinForm = document.getElementById("client-portal-pin-form");
        if (pinForm) {
            pinForm.addEventListener("submit", (event) => {
                event.preventDefault();
                void activateClientPortal(pinForm);
            });
            pinForm.querySelector("button[type='submit']")?.addEventListener("click", (event) => {
                event.preventDefault();
                void activateClientPortal(pinForm);
            });
        }

        const reportForm = document.getElementById("client-portal-report-form");
        reportForm?.addEventListener("submit", (event) => void submitClientPortalReport(event));
    }

    function renderClientPortal() {
        updateClientPortalEntry();
        const heading = document.getElementById("client-portal-heading");
        const subheading = document.getElementById("client-portal-subheading");
        if (heading) heading.textContent = currentUserIsAdmin ? languageText("clientsAdmin") : languageText("clientPanelTitle");
        if (subheading) subheading.textContent = currentUserIsAdmin
            ? clientPortalSelectedMember ? languageText("adminReportsSubtitle") : languageText("adminListSubtitle")
            : languageText("clientPanelIntro");
        if (!clientPortalContent) return;
        clientPortalContent.setAttribute("aria-busy", String(clientPortalLoading));
        if (clientPortalRefreshButton) clientPortalRefreshButton.disabled = clientPortalLoading;
        const status = document.getElementById("client-portal-status");
        if (status) {
            status.textContent = clientPortalError || clientPortalSuccess || "";
            status.classList.toggle("error", Boolean(clientPortalError));
            status.classList.toggle("success", Boolean(clientPortalSuccess && !clientPortalError));
        }
        if (clientPortalLoading) {
            clientPortalContent.innerHTML = `<div class="client-portal-loading"><span></span><p>${languageText("clientPanelLoading")}</p></div>`;
            return;
        }
        if (clientPortalError && !currentUserIsAdmin && !clientPortalStatus && !clientPortalMembers.length && !clientPortalSelectedMember) {
            clientPortalContent.innerHTML = `<section class="client-portal-card"><p>${clientPortalEscape(clientPortalError)}</p><button type="button" class="tool-secondary-button" data-client-portal-action="refresh">${languageText("tryAgain")}</button></section>`;
            return;
        }

        if (currentUserIsAdmin) {
            if (clientPortalSelectedMember) {
                const reports = clientPortalMemberHistory;
                clientPortalContent.innerHTML = `<div class="client-portal-admin-detail">
                    <button class="client-portal-back-list" type="button" data-client-portal-action="back-to-members">← ${languageText("backToClients")}</button>
                    <section class="client-portal-card client-portal-member-profile"><p class="eyebrow">${languageText("clientReportHistory")}</p><h3>${clientPortalEscape(clientPortalSelectedMember.display_name || languageText("clientNameFallback"))}</h3><p>${clientPortalEscape(clientPortalSelectedMember.email || languageText("emailMissing"))}</p><p>${clientPortalEscape(languageText("reportCount"))}: ${clientPortalEscape(formatNumber(clientPortalSelectedMember.report_count ?? reports.length))} · ${clientPortalEscape(languageText("weeklyReportCurrentWeek"))}: ${clientPortalEscape(formatDate(clientPortalSelectedMember.current_week_start))}</p></section>
                    ${window.PWD_WEB_APP?.clientTrainingIntakeSummary?.() || ""}
                    ${clientPortalAdminPlanFormHtml()}
                    ${reports.length ? reports.map((report) => clientPortalReportCardHtml(report, reports)).join("") : `<div class="client-portal-notice">${languageText("clientNoReports")}</div>`}
                </div>`;
            } else {
                const clientMembersContent = clientPortalError
                    ? `<p class="client-portal-notice error">${clientPortalEscape(clientPortalError)}</p>`
                    : clientPortalMembers.length
                        ? `<div class="client-portal-member-list">${clientPortalMembers.map(clientPortalMemberCardHtml).join("")}</div>`
                        : `<div class="client-portal-notice">${languageText("clientPortalNoMembers")}</div>`;
                clientPortalContent.innerHTML = `<section class="admin-client-members-section" aria-label="${languageText("adminClientsTitle")}">
                        <header><h3>${languageText("adminClientsTitle")}</h3></header>
                        ${clientMembersContent}
                    </section>`;
            }
            return;
        }

        if (clientPortalStatus?.activated !== true) {
            clientPortalContent.innerHTML = clientPortalPinFormHtml();
            bindClientPortalForms();
            return;
        }

        const submittedThisWeek = clientPortalStatus.submitted_this_week === true;
        const weekStart = String(clientPortalStatus.current_week_start || "").slice(0, 10);
        const weekStartLabel = formatDate(weekStart);
        const currentWeekReport = submittedThisWeek
            ? clientPortalMyReports.find((report) => String(report.week_start || "").slice(0, 10) === weekStart) || null
            : null;
        const previousReports = currentWeekReport
            ? clientPortalMyReports.filter((report) => report !== currentWeekReport)
            : clientPortalMyReports;
        clientPortalContent.innerHTML = `<section class="client-portal-card individual-coaching-card"><p class="eyebrow">${languageText("individualCoaching")}</p><h3>${languageText("managedPlanHeading")}</h3><p>${languageText("managedPlanCopy")}</p><p>${languageText("managedPlanAuto")}</p></section>
            <section class="client-portal-week-card client-portal-weekly-report-card"><p class="eyebrow">${languageText("weeklyReportTitle")}</p><h3>${clientPortalEscape(languageText("weeklyReportCurrentWeek"))} ${clientPortalEscape(weekStartLabel)}</h3><p>${submittedThisWeek ? languageText("weeklyReportSentCopy") : languageText("weeklyReportDueCopy")}</p></section>
            ${submittedThisWeek ? `${currentWeekReport ? clientPortalReportCardHtml(currentWeekReport, clientPortalMyReports) : `<div class="client-portal-notice">${languageText("clientNoReports")}</div>`}` : clientPortalReportFormHtml()}
            ${previousReports.length ? `<section class="client-portal-history"><h3>${languageText("clientReportHistory")}</h3>${previousReports.map((report) => clientPortalReportCardHtml(report, clientPortalMyReports)).join("")}</section>` : ""}`;
        bindClientPortalForms();
        updateClientPortalReportButton();
    }

    function setClientPortalFeedback() {
        const status = document.getElementById("client-portal-status");
        if (!status) return;
        status.textContent = clientPortalError || clientPortalSuccess || "";
        status.classList.toggle("error", Boolean(clientPortalError));
        status.classList.toggle("success", Boolean(clientPortalSuccess && !clientPortalError));
    }

    async function loadClientPortalData({ preserveMessages = false } = {}) {
        if (!client || !activeUserId) return;
        const sequence = ++clientPortalLoadSequence;
        const userId = activeUserId;
        if (!preserveMessages) {
            clientPortalError = null;
            clientPortalSuccess = null;
        }
        clientPortalLoading = true;
        renderClientPortal();
        try {
            if (currentUserIsAdmin) {
                if (clientPortalSelectedMember) {
                    const [historyResult, planResult, intakeResult] = await Promise.all([
                        client.rpc("get_client_portal_admin_history", { p_user_id: clientPortalSelectedMember.user_id }),
                        client.rpc("get_client_portal_admin_nutrition_plan", { p_user_id: clientPortalSelectedMember.user_id }),
                        client.rpc("get_client_training_intake", { p_user_id: clientPortalSelectedMember.user_id })
                    ]);
                    if (historyResult.error) throw historyResult.error;
                    if (historyResult.data?.error) throw new Error(historyResult.data.error);
                    if (planResult.error) throw planResult.error;
                    if (planResult.data?.error) throw new Error(planResult.data.error);
                    clientPortalMemberHistory = Array.isArray(historyResult.data) ? historyResult.data : [];
                    clientPortalAdminNutritionPlanState = planResult.data || null;
                    clientPortalTrainingIntake = intakeResult.error || intakeResult.data?.error ? null : intakeResult.data || null;
                    window.PWD_TRAINING_WEB?.onClientIntakeUpdated?.();
                } else {
                    clientPortalAdminNutritionPlanState = null;
                    clientPortalTrainingIntake = null;
                    const [dashboardResult] = await Promise.all([
                        client.rpc("get_client_portal_admin_dashboard")
                    ]);
                    const { data, error } = dashboardResult;
                    if (error) throw error;
                    if (data?.error) throw new Error(data.error);
                    clientPortalMembers = Array.isArray(data) ? data : [];
                }
            } else {
                clientPortalTrainingIntake = null;
                const { data, error } = await client.rpc("get_client_portal_status");
                if (error) throw error;
                if (data?.error) throw new Error(data.error);
                clientPortalStatus = data || { activated: false };
                if (clientPortalStatus.activated === true) {
                    const [reportsResult, planResult] = await Promise.all([
                        client.rpc("get_my_client_weekly_reports"),
                        client.rpc("get_my_client_nutrition_plan")
                    ]);
                    if (reportsResult.error) throw reportsResult.error;
                    clientPortalMyReports = Array.isArray(reportsResult.data) ? reportsResult.data : [];
                    if (planResult.error) {
                        clientPortalNutritionPlanState = null;
                        clientPortalError = clientPortalErrorMessage(planResult.error);
                    } else if (planResult.data?.error && planResult.data.activated !== false) {
                        clientPortalNutritionPlanState = null;
                        clientPortalError = clientPortalErrorMessage(planResult.data.error);
                    } else {
                        applyClientPortalNutritionPlan(planResult.data);
                    }
                    showManagedMondayNotice();
                } else {
                    clientPortalNutritionPlanState = null;
                    clientPortalMyReports = [];
                    renderManagedPlanCard();
                }
            }
        } catch (error) {
            if (sequence === clientPortalLoadSequence && userId === activeUserId) {
                clientPortalError = clientPortalErrorMessage(error);
            }
        } finally {
            if (sequence === clientPortalLoadSequence && userId === activeUserId) {
                clientPortalLoading = false;
                renderManagedPlanCard();
                renderProgressHub(
                    currentDashboardSnapshot,
                    currentProgressData.weekly,
                    currentProgressData.daily,
                    currentProgressData.measurements?.[0],
                    currentProgressData.event,
                    currentPremiumSnapshot
                );
                renderClientPortal();
            }
        }
    }

    async function activateClientPortal(form) {
        if (clientPortalActivating || !client) return;
        const pin = String(new FormData(form).get("pin") || "");
        if (!/^[0-9]{6}$/.test(pin)) {
            clientPortalError = "Wpisz prawidłowy, 6-cyfrowy PIN.";
            setClientPortalFeedback();
            return;
        }
        clientPortalActivating = true;
        clientPortalPin = pin;
        clientPortalError = null;
        const button = form.querySelector("button[type='submit']");
        if (button) { button.disabled = true; button.textContent = "SPRAWDZANIE PIN-U…"; }
        try {
            const { data, error } = await client.rpc("activate_coach_portal", { p_pin: pin });
            if (error) throw error;
            if (data?.ok !== true || data?.activated !== true) throw new Error(data?.error || "invalid_pin");
            clientPortalPin = "";
            clientPortalSuccess = languageText("activationSuccess");
            await loadClientPortalData({ preserveMessages: true });
        } catch (error) {
            clientPortalError = clientPortalErrorMessage(error);
        } finally {
            clientPortalActivating = false;
            renderClientPortal();
        }
    }

    function clientPortalParseDecimal(value) {
        const normalized = String(value ?? "").trim().replace(",", ".");
        if (!normalized) return null;
        const number = Number(normalized);
        return Number.isFinite(number) ? number : null;
    }

    function updateClientPortalReportButton() {
        const form = document.getElementById("client-portal-report-form");
        if (!form) return;
        const values = new FormData(form);
        const weight = clientPortalParseDecimal(values.get("weight_kg"));
        const measureNames = ["waist_cm", "hips_cm", "chest_cm", "arm_cm", "thigh_cm"];
        const optionalRaw = measureNames.map((key) => String(values.get(key) || "").trim());
        const optional = optionalRaw.map(clientPortalParseDecimal);
        const ranges = [[20, 300], [20, 300], [20, 300], [10, 150], [20, 200]];
        const validMeasures = optionalRaw.every((raw, index) => !raw || (optional[index] !== null && optional[index] >= ranges[index][0] && optional[index] <= ranges[index][1]));
        const scores = ["wellbeing_score", "energy_score", "strength_score"].map((key) => Number(values.get(key)));
        const isValid = weight !== null && weight >= 35 && weight <= 350 && validMeasures && scores.every((score) => Number.isInteger(score) && score >= 1 && score <= 10) && values.get("data_sharing_consent") === "on";
        const button = form.querySelector("button[type='submit']");
        if (button) button.disabled = clientPortalSubmitting || !isValid;
    }

    async function submitClientPortalReport(event) {
        event.preventDefault();
        if (clientPortalSubmitting || !client) return;
        const form = event.currentTarget;
        const values = new FormData(form);
        const weight = clientPortalParseDecimal(values.get("weight_kg"));
        const optionalRaw = ["waist_cm", "hips_cm", "chest_cm", "arm_cm", "thigh_cm"].map((key) => String(values.get(key) || "").trim());
        const optional = optionalRaw.map(clientPortalParseDecimal);
        const ranges = [[20, 300], [20, 300], [20, 300], [10, 150], [20, 200]];
        const validMeasures = optionalRaw.every((raw, index) => !raw || (optional[index] !== null && optional[index] >= ranges[index][0] && optional[index] <= ranges[index][1]));
        const scores = ["wellbeing_score", "energy_score", "strength_score"].map((key) => Number(values.get(key)));
        const consent = values.get("data_sharing_consent") === "on";
        if (weight === null || weight < 35 || weight > 350 || !validMeasures || scores.some((score) => !Number.isInteger(score) || score < 1 || score > 10) || !consent) {
            clientPortalError = !consent
                ? languageText("reportConsentRequired")
                : languageText("reportDataInvalid");
            setClientPortalFeedback();
            return;
        }
        clientPortalSubmitting = true;
        clientPortalError = null;
        setClientPortalFeedback();
        const button = form.querySelector("button[type='submit']");
        if (button) { button.disabled = true; button.textContent = languageText("savingReport"); }
        let reportSaved = false;
        try {
            const { data, error } = await client.rpc("submit_client_weekly_report", {
                p_diet_type: String(values.get("diet_type") || "balance"),
                p_weight_kg: weight,
                p_waist_cm: optional[0],
                p_hips_cm: optional[1],
                p_chest_cm: optional[2],
                p_arm_cm: optional[3],
                p_thigh_cm: optional[4],
                p_wellbeing_score: scores[0],
                p_energy_score: scores[1],
                p_strength_score: scores[2],
                p_notes: String(values.get("notes") || "").trim() || null,
                p_data_sharing_consent: true
            });
            if (error) throw error;
            if (data?.ok !== true) throw new Error(data?.error || "report_save_failed");
            reportSaved = true;
            clientPortalSuccess = languageText("reportSavedProduction");
            await loadClientPortalData({ preserveMessages: true });
        } catch (error) {
            clientPortalError = clientPortalErrorMessage(error);
        } finally {
            clientPortalSubmitting = false;
            if (reportSaved) renderClientPortal();
            else {
                setClientPortalFeedback();
                if (button) button.textContent = languageText("sendReportToCoach");
                updateClientPortalReportButton();
            }
        }
    }

    async function submitClientPortalAdminForm(form) {
        if (!form) return;
        if (!currentUserIsAdmin || clientPortalAdminBusy || !clientPortalSelectedMember || !client) return;
        const values = new FormData(form);
        const formType = form.dataset.clientPortalAdminForm;
        clientPortalAdminBusy = true;
        clientPortalError = null;
        clientPortalSuccess = null;
        renderClientPortal();
        try {
            if (formType === "plan") {
                const calories = Number(values.get("calories_target"));
                const protein = Number(values.get("protein_g"));
                const fat = Number(values.get("fat_g"));
                const carbs = Number(values.get("carbs_g"));
                const isKetoPlan = String(clientPortalAdminNutritionPlanState?.active_plan?.diet_type || "").toLowerCase() === "keto";
                if (![calories, protein, fat, carbs].every(Number.isInteger)
                    || calories < 1000 || calories > 6000
                    || protein < 20 || protein > 400
                    || fat < 10 || fat > 400
                    || carbs < 0 || carbs > 800) {
                    throw new Error("plan_values_out_of_range");
                }
                if (isKetoPlan && carbs > 45) throw new Error("keto_carb_limit");
                const result = await client.rpc("admin_apply_client_nutrition_plan", {
                    p_user_id: clientPortalSelectedMember.user_id,
                    p_request_id: null,
                    p_calories_target: calories,
                    p_protein_g: protein,
                    p_fat_g: fat,
                    p_carbs_g: carbs
                });
                if (result.error) throw result.error;
                if (result.data?.ok !== true) throw new Error(result.data?.error || "plan_save_failed");
                clientPortalSuccess = languageText("planSaved");
                await loadClientPortalData({ preserveMessages: true });
            } else if (formType === "edit-report") {
                const reportId = form.dataset.reportId;
                const weight = clientPortalParseDecimal(values.get("weight_kg"));
                const optionalNumber = (name) => clientPortalParseDecimal(values.get(name));
                const score = (name) => Number(values.get(name));
                const scores = [score("wellbeing_score"), score("energy_score"), score("strength_score")];
                if (!reportId || weight === null || weight < 35 || weight > 350
                    || scores.some((value) => !Number.isInteger(value) || value < 1 || value > 10)) {
                    throw new Error("report_values_out_of_range");
                }
                const result = await client.rpc("admin_update_client_weekly_report", {
                    p_report_id: reportId,
                    p_diet_type: String(values.get("diet_type") || "balance"),
                    p_weight_kg: weight,
                    p_waist_cm: optionalNumber("waist_cm"),
                    p_hips_cm: optionalNumber("hips_cm"),
                    p_chest_cm: optionalNumber("chest_cm"),
                    p_arm_cm: optionalNumber("arm_cm"),
                    p_thigh_cm: optionalNumber("thigh_cm"),
                    p_wellbeing_score: scores[0],
                    p_energy_score: scores[1],
                    p_strength_score: scores[2],
                    p_notes: String(values.get("notes") || "").trim() || null
                });
                if (result.error) throw result.error;
                if (result.data?.ok !== true) throw new Error(result.data?.error || "report_update_failed");
                clientPortalEditingReportId = null;
                clientPortalSuccess = languageText("reportUpdated");
                await loadClientPortalData({ preserveMessages: true });
            }
        } catch (error) {
            clientPortalError = clientPortalErrorMessage(error);
        } finally {
            clientPortalAdminBusy = false;
            renderClientPortal();
        }
    }

    async function performClientPortalAdminAction(action, button) {
        if (!currentUserIsAdmin || clientPortalAdminBusy || !client) return;
        const reportId = button.dataset.reportId;
        const memberId = clientPortalSelectedMember?.user_id;
        if (action === "edit-report") {
            if (!clientPortalMemberHistory.some((report) => report.id === reportId)) return;
            clientPortalEditingReportId = clientPortalEditingReportId === reportId ? null : reportId;
            renderClientPortal();
            return;
        }
        if (action === "cancel-edit-report") {
            clientPortalEditingReportId = null;
            renderClientPortal();
            return;
        }
        if (action === "delete-report") {
            if (!reportId || !window.confirm(languageText("adminReportDeleteConfirm"))) return;
        } else if (action === "remove-member") {
            if (!memberId || !window.confirm(languageText("adminMemberDeleteConfirm"))) return;
        } else return;

        clientPortalAdminBusy = true;
        clientPortalError = null;
        try {
            const result = action === "delete-report"
                ? await client.rpc("admin_delete_client_weekly_report", { p_report_id: reportId })
                : await client.rpc("admin_remove_client_portal_member", { p_user_id: memberId });
            if (result.error) throw result.error;
            if (result.data?.ok !== true) throw new Error(result.data?.error || "admin_action_failed");
            if (action === "remove-member") {
                clientPortalSelectedMember = null;
                clientPortalAdminNutritionPlanState = null;
                clientPortalMemberHistory = [];
                clientPortalTrainingIntake = null;
                clientPortalSuccess = result.data?.meal_plan_regeneration_required === true
                    ? languageText("memberRemovedRegenerate")
                    : languageText("memberRemoved");
            } else {
                clientPortalSuccess = languageText("reportDeleted");
            }
            await loadClientPortalData({ preserveMessages: true });
        } catch (error) {
            clientPortalError = clientPortalErrorMessage(error);
        } finally {
            clientPortalAdminBusy = false;
            renderClientPortal();
        }
    }

    async function loadUserWeightHistory(userId) {
        const pageSize = 1000;
        const maxRows = 10000;
        const rows = [];
        for (let offset = 0; offset < maxRows; offset += pageSize) {
            const result = await client.from("weight_logs").select("id,weight_kg,measured_at,source")
                .eq("user_id", userId)
                .order("measured_at", { ascending: false })
                .order("id", { ascending: true })
                .range(offset, Math.min(offset + pageSize, maxRows) - 1);
            if (result.error) return { data: null, error: result.error };
            const page = Array.isArray(result.data) ? result.data : [];
            rows.push(...page);
            if (page.length < pageSize) return { data: rows, error: null };
        }
        return { data: rows, error: null };
    }

    async function loadAccountData(user) {
        const sequence = ++dataLoadSequence;
        const preferredRoute = window.location.hash.slice(1) || "home";
        resetAccountViews();
        setProfileBootstrapState("checking", "Chwilka — sprawdzamy, czy konfiguracja i pierwszy plan są już gotowe.");

        const profileColumns = [
            "user_id", "start_weight_kg", "current_weight_kg", "goal_weight_kg", "diet_type",
            "meals_per_day", "activity_level", "strength_training_days", "average_steps",
            "timezone", "goal_type", "onboarding_completed", "sex_for_calculations", "age_years",
            "height_cm", "main_challenge", "energy_adjustment_percent"
        ].join(",");
        const planColumns = "calories_target,protein_g,fat_g,carbs_g,estimated_tdee,estimated_rmr,diet_type,status,version";

        let profileResult;
        let planResult;
        try {
            [profileResult, planResult] = await Promise.all([
                client.from("profiles").select(profileColumns).eq("user_id", user.id).maybeSingle(),
                client.from("nutrition_plans").select(planColumns).eq("user_id", user.id)
                    .eq("status", "active").order("version", { ascending: false }).limit(1).maybeSingle()
            ]);
        } catch (error) {
            if (sequence !== dataLoadSequence || user.id !== activeUserId) return;
            const message = friendlyDataError(error);
            document.querySelector('[data-page="profile"]')?.classList.add("profile-setup-required");
            appShell?.classList.add("profile-onboarding-active");
            setProfileBootstrapState("error", `${message} Home pozostaje zablokowany, dopóki nie potwierdzimy stanu profilu. Spróbuj ponownie.`);
            navigateTo("profile");
            return;
        }

        if (sequence !== dataLoadSequence || user.id !== activeUserId) return;
        if (profileResult.error || planResult.error) {
            const error = profileResult.error || planResult.error;
            const message = friendlyDataError(error);
            document.querySelector('[data-page="profile"]')?.classList.add("profile-setup-required");
            appShell?.classList.add("profile-onboarding-active");
            setProfileBootstrapState("error", `${message} Home pozostaje zablokowany, dopóki nie potwierdzimy stanu profilu. Spróbuj ponownie.`);
            setText("profile-data-message", message);
            navigateTo("profile");
            return;
        }

        const needsProfileSetup = renderProfileSetup(profileResult.data, planResult.data);
        if (needsProfileSetup) navigateTo("profile");
        else setProfileBootstrapState("checking", "Profil i pierwszy plan są gotowe. Przygotowujemy podsumowanie Home…");

        let accountResults;
        try {
            accountResults = await Promise.all([
                client.rpc("get_dashboard_snapshot"),
                client.from("nutrition_plans").select("effective_from").eq("user_id", user.id)
                    .order("effective_from", { ascending: true }).limit(1).maybeSingle(),
                client.from("weekly_checkins").select("period_end").eq("user_id", user.id)
                    .order("period_end", { ascending: false }).limit(1).maybeSingle(),
                client.rpc("get_weekly_progress_report"),
                loadUserWeightHistory(user.id),
                client.from("daily_summaries").select("summary_date,steps,steps_recorded_at,water_ml,wellbeing_score")
                    .eq("user_id", user.id).order("summary_date", { ascending: false }).limit(30),
                client.rpc("get_today_meals"),
                client.rpc("get_current_meal_plan"),
                client.from("user_privacy_consents").select("explicit_health_data_consent,consented_at")
                    .eq("user_id", user.id).eq("policy_version", CURRENT_PRIVACY_POLICY_VERSION)
                    .eq("explicit_health_data_consent", true).limit(1).maybeSingle(),
                client.from("body_measurements").select("measurement_date,waist_cm,hips_cm,chest_cm,arm_cm,thigh_cm,measured_at")
                    .eq("user_id", user.id).order("measurement_date", { ascending: false }).limit(30),
                client.from("user_event_goals").select("event_name,event_date,updated_at")
                    .eq("user_id", user.id).limit(1).maybeSingle(),
                client.from("safety_profiles").select("pregnant,breastfeeding,eating_disorder_risk,uses_hypoglycemia_medication,uses_sglt2_inhibitor,confirmed_at")
                    .eq("user_id", user.id).limit(1).maybeSingle(),
                client.rpc("get_meal_preferences"),
                client.rpc("get_meal_preference_catalog"),
                client.rpc("get_premium_snapshot"),
                loadCurrentUserAdminStatus()
            ]);
        } catch (error) {
            if (sequence !== dataLoadSequence || user.id !== activeUserId) return;
            const message = friendlyDataError(error);
            setProfileBootstrapState("error", `${message} Nie udało się przygotować danych aplikacji. Spróbuj ponownie.`);
            navigateTo("profile");
            return;
        }

        const [
            dashboardResult, firstPlanResult, checkInResult, weeklyResult, weightResult, stepsResult,
            todayMealsResult, mealPlanResult, consentResult, bodyResult, eventResult,
            safetyResult, preferencesResult, preferenceCatalogResult, premiumResult, adminStatus
        ] = accountResults;

        if (sequence !== dataLoadSequence || user.id !== activeUserId) return;

        currentUserIsAdmin = adminStatus === true;
        renderAdminUserActivitySection();
        if (currentUserIsAdmin) void loadAdminAccountUsers(user.id);
        if (!currentUserIsAdmin) {
            try {
                const portalStatusResult = await client.rpc("get_client_portal_status");
                if (!portalStatusResult.error && !portalStatusResult.data?.error) {
                    clientPortalStatus = portalStatusResult.data || { activated: false };
                    if (clientPortalStatus.activated === true) {
                        const planStateResult = await client.rpc("get_my_client_nutrition_plan");
                        if (!planStateResult.error && !planStateResult.data?.error) {
                            clientPortalNutritionPlanState = planStateResult.data;
                            if (planStateResult.data?.active_plan) {
                                planResult.data = { ...(planResult.data || {}), ...planStateResult.data.active_plan };
                            }
                        }
                    }
                }
            } catch {
                clientPortalStatus = null;
                clientPortalNutritionPlanState = null;
            }
        }
        if (sequence !== dataLoadSequence || user.id !== activeUserId) return;

        const bodyMeasurements = bodyResult.error
            ? []
            : Array.isArray(bodyResult.data)
                ? bodyResult.data
                : bodyResult.data ? [bodyResult.data] : [];
        const latestBodyMeasurement = bodyMeasurements[0] || null;

        currentProgressData = {
            profile: profileResult.error ? null : profileResult.data,
            dashboard: dashboardResult.error ? null : dashboardResult.data,
            weekly: weeklyResult.error ? null : weeklyResult.data,
            weights: weightResult.error ? [] : (Array.isArray(weightResult.data) ? weightResult.data : []),
            daily: stepsResult.error ? [] : (Array.isArray(stepsResult.data) ? stepsResult.data : []),
            measurements: bodyMeasurements,
            event: eventResult.error ? null : eventResult.data,
            firstPlanDate: firstPlanResult.error ? null : firstPlanResult.data?.effective_from?.slice(0, 10) || null,
            latestCheckIn: checkInResult.error ? null : checkInResult.data
        };
        if (diaryUserId !== user.id) {
            diaryUserId = user.id;
            selectedDiaryDate = userLocalToday();
        }

        currentNutritionPlan = planResult.error ? null : planResult.data;
        currentPremiumSnapshot = premiumResult.error ? null : premiumResult.data;
        premiumSnapshotRefreshedAt = premiumResult.error ? 0 : Date.now();
        updateClientPortalEntry();
        premiumSnapshotUnavailable = Boolean(premiumResult.error);
        updateFridgeQuota();

        if (profileResult.error) {
            const message = friendlyDataError(profileResult.error);
            profileDataPanel?.setAttribute("aria-busy", "false");
            setText("profile-data-message", message);
            setText("home-profile-status", "Błąd odczytu");
            setText("home-profile-detail", message);
            setStatusCard("profile-status-card", "error");
        } else {
            renderProfile(profileResult.data, planResult.error ? null : planResult.data);
        }

        if (dashboardResult.error) {
            const message = friendlyDataError(dashboardResult.error);
            renderDashboard(null);
            dashboardOverview?.setAttribute("aria-busy", "false");
            setText("dashboard-message", message);
            setText("home-data-status", "Brak danych");
            setText("home-data-detail", message);
            setStatusCard("dashboard-status-card", "error");
        } else {
            renderDashboard(dashboardResult.data);
        }

        if (weeklyResult.error) {
            document.getElementById("progress-summary")?.setAttribute("aria-busy", "false");
            setText("progress-message", friendlyDataError(weeklyResult.error));
        } else {
            renderWeeklyProgress(weeklyResult.data);
        }

        if (weightResult.error) {
            renderWeightHistory([]);
        } else {
            renderWeightHistory(weightResult.data);
        }
        if (stepsResult.error) {
            renderStepsHistory([]);
        } else {
            renderStepsHistory(stepsResult.data);
        }

        if (todayMealsResult.error) {
            renderTodayMeals([]);
            setText("meals-message", friendlyDataError(todayMealsResult.error));
        } else {
            renderTodayMeals(todayMealsResult.data);
        }
        if (mealPlanResult.error) {
            renderMealPlan(null);
            setText("meal-plan-message", friendlyDataError(mealPlanResult.error));
        } else {
            renderMealPlan(mealPlanResult.data);
        }

        renderHealthConsent(consentResult.error ? null : consentResult.data, consentResult.error);
        renderBodyMeasurement(latestBodyMeasurement, bodyResult.error);
        renderEventGoal(eventResult.error ? null : eventResult.data, profileResult.error ? null : profileResult.data, eventResult.error);
        renderBodyMeasurementHistory(bodyMeasurements, bodyResult.error);
        renderProgressHub(
            dashboardResult.error ? null : dashboardResult.data,
            weeklyResult.error ? null : weeklyResult.data,
            stepsResult.error ? [] : stepsResult.data,
            latestBodyMeasurement,
            eventResult.error ? null : eventResult.data,
            currentPremiumSnapshot
        );
        if (activeProgressDestination) renderProgressDestination(activeProgressDestination);
        else setProgressSection(activeProgressSection);
        if (currentAppRoute === "meals" && activeMealsView === "diary") {
            updateDiaryControls();
            void loadDiaryHistoryWeek();
        }
        renderProfileAccess(
            currentPremiumSnapshot,
            dashboardResult.error ? null : dashboardResult.data,
            planResult.error ? null : planResult.data
        );
        if (currentPremiumSnapshot?.coach_memory_view_allowed === true) {
            void loadProfileCoachMemories(user.id, sequence);
        } else {
            const memoryMessage = premiumSnapshotUnavailable
                ? "Nie udało się sprawdzić dostępu do pamięci."
                : "Potwierdzanie pamięci Coacha jest dostępne w pakiecie PRO w aplikacji Android.";
            renderCoachMemories([], memoryMessage);
        }
        renderSafetyProfile(safetyResult.error ? null : safetyResult.data, safetyResult.error);
        renderMealPreferences(
            preferencesResult.error ? null : preferencesResult.data,
            preferenceCatalogResult.error ? [] : preferenceCatalogResult.data,
            preferencesResult.error || preferenceCatalogResult.error
        );
        const stillNeedsProfileSetup = renderProfileSetup(profileResult.data, planResult.data);
        updateMealGenerationAccess();
        healthToolsContent?.setAttribute("aria-busy", "false");
        if (!stillNeedsProfileSetup) navigateTo(preferredRoute, false);
        if (clientPortalStatus?.activated === true) showManagedMondayNotice();
        startManagedPlanSync();
        void loadCommunityData(user);
    }

    function renderUser(user) {
        const name = userDisplayName(user);
        const email = user.email || "Konto";
        const letter = avatarLetter(name);
        setText("welcome-name", name);
        document.getElementById("sidebar-user-name").textContent = name;
        document.getElementById("sidebar-user-email").textContent = email;
        document.getElementById("sidebar-avatar").textContent = letter;
        document.getElementById("profile-email").textContent = email;
    }

    function showSignedOut(message = LANGUAGE_COPY[currentLanguage].signInStatus, kind = "neutral") {
        dataLoadSequence += 1;
        activeUserId = null;
        currentAppRoute = null;
        appRouteHistory = [];
        profileResetBusy = false;
        trainingDataResetBusy = false;
        deleteAccountBusy = false;
        if (profileResetModal) profileResetModal.hidden = true;
        if (trainingDataResetModal) trainingDataResetModal.hidden = true;
        if (deleteAccountModal) deleteAccountModal.hidden = true;
        document.body.classList.remove("modal-open");
        if (profileResetResult) profileResetResult.textContent = "";
        if (profileTrainingResetResult) profileTrainingResetResult.textContent = "";
        activeProgressSection = "hub";
        activeProgressDestination = null;
        closeShortcutDrawer({ restoreFocus: false });
        if (shortcutHandle) shortcutHandle.hidden = true;
        clearBodyScanPhotos();
        clearMealPhotoState();
        selectedDiaryDate = localToday();
        diaryHistoryWeek = [];
        diaryDateSummaries = new Map();
        diarySummaryAvailable = true;
        diaryUserId = null;
        activeProfileSetupStep = 0;
        setProfileSetupStep(0);
        currentProgressData = { profile: null, daily: [], weights: [], measurements: [], event: null, firstPlanDate: null, latestCheckIn: null };
        currentCommunitySnapshots = { community: null, system: null, przemala: null };
        challengeDaySelection.clear();
        appView.hidden = true;
        authView.hidden = false;
        loginForm.reset();
        setAuthMode("sign-in", { resetStatus: false });
        setAuthBusy(false);
        setAuthStatus(message, kind);
        resetAccountViews();
        window.history.replaceState(null, "", window.location.pathname);
    }

    function showSignedIn(user) {
        if (!user?.id) return;
        const shouldLoadData = activeUserId !== user.id || appView.hidden;
        activeUserId = user.id;
        renderSupplementHomeSummary();
        void touchInternetActivity(user.id);
        renderUser(user);
        authView.hidden = true;
        appView.hidden = false;
        if (shortcutHandle) shortcutHandle.hidden = false;
        if (shouldLoadData) {
            void loadAccountData(user);
        }
        navigateTo(window.location.hash.slice(1) || "home", false);
    }

    async function verifyCurrentUser() {
        const { data, error } = await client.auth.getUser();
        if (error || !data.user) {
            showSignedOut("Sesja wygasła. Zaloguj się ponownie.", "error");
            return null;
        }
        showSignedIn(data.user);
        return data.user;
    }

    const SUPPLEMENT_COPY = Object.freeze({
        pl: { homeTitle: "Suplementacja na dziś", setSchedule: "Ustaw swój harmonogram", takenCount: (taken, planned) => `${taken} z ${planned} porcji przyjęto`, homeEmpty: "Dodaj suplementy i śledź dzienne porcje.", homeOpen: "Otwórz harmonogram i zapisy przyjęcia", title: "Suplementacja", intro: "Zapisuj własny harmonogram i przyjęte porcje. Aplikacja nie zaleca dawek.", add: "Dodaj suplement", name: "Nazwa", amount: "Ilość", unit: "Jednostka", time: "Godzina", weekdays: "Dni tygodnia", save: "Zapisz harmonogram", emptyTitle: "Brak zapisanych suplementów", emptyCopy: "Dodaj pozycję, aby prowadzić własną historię.", amountUnset: "Ilość nieustawiona", scheduled: "Plan", mark: "Oznacz", taken: "Przyjęto ✓", recent: "Ostatnie zapisy", removed: "Usunięty suplement", note: "Przypomnienia systemowe dodamy w kolejnym etapie; ten ekran zapisuje harmonogram i historię przyjęć.", local: "Harmonogram jest zapisywany lokalnie w tej przeglądarce.", saveError: "Nie udało się zapisać harmonogramu w tej przeglądarce.", daysError: "Wybierz co najmniej jeden dzień tygodnia.", saved: "Zapisano suplement w harmonogramie.", days: ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"], fullDays: ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"] },
        en: { homeTitle: "Supplements today", setSchedule: "Set your schedule", takenCount: (taken, planned) => `${taken} of ${planned} servings taken`, homeEmpty: "Add supplements and track daily servings.", homeOpen: "Open your schedule and intake log", title: "Supplements", intro: "Track your own schedule and intake. The app does not recommend doses.", add: "Add supplement", name: "Name", amount: "Amount", unit: "Unit", time: "Time", weekdays: "Days of the week", save: "Save schedule", emptyTitle: "No supplements saved", emptyCopy: "Add an item to start your own log.", amountUnset: "Amount not set", scheduled: "Scheduled", mark: "Mark taken", taken: "Taken ✓", recent: "Recent logs", removed: "Removed supplement", note: "System reminders may be added later; this screen stores your schedule and intake history.", local: "This schedule is saved locally in this browser.", saveError: "The schedule could not be saved in this browser.", daysError: "Choose at least one day of the week.", saved: "Supplement added to your schedule.", days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], fullDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] },
        de: { homeTitle: "Ergänzungen heute", setSchedule: "Zeitplan festlegen", takenCount: (taken, planned) => `${taken} von ${planned} Portionen eingenommen`, homeEmpty: "Füge Supplements hinzu und verfolge deine Tagesportionen.", homeOpen: "Zeitplan und Einnahmen öffnen", title: "Supplemente", intro: "Dokumentiere deinen eigenen Plan und Einnahmen. Die App empfiehlt keine Dosierungen.", add: "Supplement hinzufügen", name: "Name", amount: "Menge", unit: "Einheit", time: "Uhrzeit", weekdays: "Wochentage", save: "Zeitplan speichern", emptyTitle: "Keine Supplemente gespeichert", emptyCopy: "Füge einen Eintrag hinzu, um dein Protokoll zu beginnen.", amountUnset: "Menge nicht festgelegt", scheduled: "Geplant", mark: "Markieren", taken: "Eingenommen ✓", recent: "Letzte Einträge", removed: "Entferntes Supplement", note: "Systemerinnerungen folgen später; dieser Bereich speichert Zeitpläne und Einnahmen.", local: "Dieser Zeitplan wird lokal in diesem Browser gespeichert.", saveError: "Der Zeitplan konnte in diesem Browser nicht gespeichert werden.", daysError: "Wähle mindestens einen Wochentag.", saved: "Supplement wurde zum Zeitplan hinzugefügt.", days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], fullDays: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"] }
    });

    function supplementCopy() {
        return SUPPLEMENT_COPY[currentLanguage] || SUPPLEMENT_COPY.pl;
    }

    function supplementToday() {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    }

    function supplementStateKey() {
        return activeUserId ? `pwd-supplements-web-v1:${REQUIRED_PROJECT_REF}:${activeUserId}` : "";
    }

    function readSupplementState() {
        const key = supplementStateKey();
        if (!key) return { supplements: [], logs: [] };
        try {
            const parsed = JSON.parse(window.localStorage.getItem(key) || "{}");
            return {
                supplements: Array.isArray(parsed.supplements) ? parsed.supplements.filter((item) => item && typeof item.id === "string" && typeof item.name === "string") : [],
                logs: Array.isArray(parsed.logs) ? parsed.logs.filter((log) => log && typeof log.supplementId === "string" && typeof log.date === "string") : []
            };
        } catch {
            return { supplements: [], logs: [] };
        }
    }

    function writeSupplementState(state) {
        const key = supplementStateKey();
        if (!key) return false;
        try {
            window.localStorage.setItem(key, JSON.stringify(state));
            return true;
        } catch {
            return false;
        }
    }

    function renderSupplementHomeSummary() {
        const copy = supplementCopy();
        const state = readSupplementState();
        const day = (new Date().getDay() + 6) % 7 + 1;
        const today = supplementToday();
        const planned = state.supplements.filter((item) => Array.isArray(item.daysOfWeek) && item.daysOfWeek.includes(day));
        const taken = new Set(state.logs.filter((log) => log.date === today).map((log) => log.supplementId));
        setText("home-supplement-title", copy.homeTitle);
        setText("home-supplement-count", planned.length ? copy.takenCount(planned.filter((item) => taken.has(item.id)).length, planned.length) : copy.setSchedule);
        setText("home-supplement-detail", state.supplements.length ? copy.homeOpen : copy.homeEmpty);
        document.getElementById("home-supplement-entry")?.setAttribute("aria-label", `${copy.homeTitle}. ${planned.length ? copy.takenCount(planned.filter((item) => taken.has(item.id)).length, planned.length) : copy.setSchedule}`);
    }

    function renderSupplementScreen(statusMessage = "", statusKind = "neutral") {
        const root = document.getElementById("supplements-screen-root");
        if (!root) return;
        const copy = supplementCopy();
        const state = readSupplementState();
        const today = supplementToday();
        const selectedDays = new Set([1, 2, 3, 4, 5, 6, 7]);
        const el = (tag, className = "", text = "") => {
            const node = document.createElement(tag);
            if (className) node.className = className;
            if (text) node.textContent = text;
            return node;
        };
        const labelInput = (labelText, type, name, placeholder = "") => {
            const label = el("label", "supplement-field", labelText);
            const input = el("input");
            input.type = type;
            input.name = name;
            input.autocomplete = "off";
            if (placeholder) input.placeholder = placeholder;
            label.append(input);
            return { label, input };
        };
        root.replaceChildren();

        const heading = el("header", "supplement-screen-heading");
        const icon = el("img");
        icon.src = "./assets/brand_icon_supplements.png";
        icon.alt = "";
        icon.width = 48;
        icon.height = 48;
        const headingCopy = el("div");
        headingCopy.append(el("p", "eyebrow", "PROJECT WEIGHT DROP"), el("h2", "", copy.title), el("p", "", copy.intro));
        heading.append(icon, headingCopy);
        root.append(heading);

        const formCard = el("section", "supplement-form-card");
        formCard.append(el("h3", "", copy.add));
        const form = el("form", "supplement-form");
        form.id = "supplement-entry-form";
        const name = labelInput(copy.name, "text", "name", copy.name);
        name.input.required = true;
        name.input.maxLength = 80;
        name.input.autocomplete = "off";
        const amount = labelInput(copy.amount, "text", "amount", copy.amount);
        amount.input.maxLength = 40;
        const unit = labelInput(copy.unit, "text", "unit", copy.unit);
        unit.input.maxLength = 30;
        const time = labelInput(copy.time, "time", "time");
        time.input.value = "08:00";
        time.input.required = true;
        const fields = el("div", "supplement-form-fields");
        fields.append(name.label, amount.label, unit.label, time.label);
        form.append(fields);

        const daysGroup = el("fieldset", "supplement-days");
        daysGroup.append(el("legend", "", copy.weekdays));
        const daysRow = el("div", "supplement-day-buttons");
        copy.days.forEach((dayLabel, index) => {
            const day = index + 1;
            const button = el("button", "supplement-day-button is-selected", dayLabel);
            button.type = "button";
            button.dataset.supplementDay = String(day);
            button.setAttribute("aria-label", copy.fullDays[index]);
            button.setAttribute("aria-pressed", "true");
            daysRow.append(button);
        });
        daysGroup.append(daysRow);
        form.append(daysGroup);
        const submit = el("button", "tool-primary-button supplement-save", copy.save);
        submit.type = "submit";
        form.append(submit);
        formCard.append(form);
        root.append(formCard);

        const status = el("p", `tool-status supplement-status${statusKind === "error" ? " is-error" : ""}`, statusMessage);
        status.id = "supplement-form-status";
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        root.append(status);

        if (!state.supplements.length) {
            const empty = el("section", "supplement-empty");
            empty.append(el("h3", "", copy.emptyTitle), el("p", "", copy.emptyCopy));
            root.append(empty);
        } else {
            const list = el("section", "supplement-list");
            state.supplements.forEach((item) => {
                const card = el("article", "supplement-item-card");
                const info = el("div", "supplement-item-info");
                info.append(el("h3", "", item.name), el("p", "", [item.amount, item.unit].filter(Boolean).join(" ") || copy.amountUnset));
                const days = (Array.isArray(item.daysOfWeek) ? item.daysOfWeek : []).filter((day) => Number.isInteger(day) && day >= 1 && day <= 7).map((day) => copy.days[day - 1]).join(" · ");
                info.append(el("small", "", `${copy.scheduled}: ${item.time || "08:00"}${days ? ` · ${days}` : ""}`));
                const alreadyTaken = state.logs.some((log) => log.supplementId === item.id && log.date === today);
                const toggle = el("button", `supplement-taken-button${alreadyTaken ? " is-taken" : ""}`, alreadyTaken ? copy.taken : copy.mark);
                toggle.type = "button";
                toggle.dataset.supplementToggle = item.id;
                toggle.setAttribute("aria-pressed", String(alreadyTaken));
                card.append(info, toggle);
                list.append(card);
            });
            root.append(list);
        }

        const recentLogs = [...state.logs].sort((a, b) => Number(b.takenAt || 0) - Number(a.takenAt || 0)).slice(0, 12);
        if (recentLogs.length) {
            const history = el("section", "supplement-history");
            history.append(el("h3", "", copy.recent));
            const list = el("ul");
            recentLogs.forEach((log) => {
                const item = state.supplements.find((supplement) => supplement.id === log.supplementId);
                const row = el("li", "", `${log.date} · ${item?.name || copy.removed}`);
                list.append(row);
            });
            history.append(list);
            root.append(history);
        }
        const note = el("p", "supplement-note", copy.note);
        const local = el("p", "supplement-local-note", copy.local);
        root.append(note, local);

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!form.reportValidity()) return;
            if (!selectedDays.size) {
                status.textContent = copy.daysError;
                status.classList.add("is-error");
                return;
            }
            const item = {
                id: globalThis.crypto?.randomUUID?.() || `supp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
                name: name.input.value.trim(),
                amount: amount.input.value.trim(),
                unit: unit.input.value.trim(),
                daysOfWeek: [...selectedDays].sort((a, b) => a - b),
                time: time.input.value || "08:00"
            };
            const next = { ...state, supplements: [...state.supplements, item] };
            if (!writeSupplementState(next)) {
                renderSupplementScreen(copy.saveError, "error");
                return;
            }
            renderSupplementHomeSummary();
            renderSupplementScreen(copy.saved);
        });
        daysRow.addEventListener("click", (event) => {
            const button = event.target.closest("[data-supplement-day]");
            if (!button) return;
            const day = Number(button.dataset.supplementDay);
            if (selectedDays.has(day)) selectedDays.delete(day);
            else selectedDays.add(day);
            button.setAttribute("aria-pressed", String(selectedDays.has(day)));
            button.classList.toggle("is-selected", selectedDays.has(day));
        });
        root.onclick = (event) => {
            const button = event.target.closest("[data-supplement-toggle]");
            if (!button) return;
            const id = button.dataset.supplementToggle;
            const alreadyTaken = state.logs.some((log) => log.supplementId === id && log.date === today);
            const logs = alreadyTaken
                ? state.logs.filter((log) => !(log.supplementId === id && log.date === today))
                : [...state.logs, { supplementId: id, date: today, takenAt: Date.now() }];
            if (writeSupplementState({ ...state, logs })) {
                renderSupplementHomeSummary();
                renderSupplementScreen();
            } else {
                renderSupplementScreen(copy.saveError, "error");
            }
        };
    }

    function navigateTo(route, updateHash = true) {
        const requestedPath = String(route || "home").replace(/^#/, "");
        const isDiaryRoute = requestedPath === "meals/diary";
        const isBodyScanRoute = requestedPath === "progress/body-scan";
        const isSupportRoute = requestedPath === "support-chat";
        if (!isBodyScanRoute && currentAppRoute === null) bodyScanOpenedFromHome = false;
        if (isBodyScanRoute && currentAppRoute === "home") bodyScanOpenedFromHome = true;
        if (!isBodyScanRoute && currentAppRoute === "progress" && activeProgressDestination === "body-scan") bodyScanOpenedFromHome = false;
        const nestedParentRoute = {
            "meals/diary": "meals",
            "progress/body-scan": "progress",
            "progress/challenges": "progress",
            "progress/community": "progress",
            "progress/przemala": "progress",
            community: "progress",
            "support-chat": "coach"
        }[requestedPath] || null;
        let requestedRoute = isSupportRoute ? "coach" : requestedPath === "community" ? "progress" : requestedPath.split("/")[0];
        if (currentAppRoute === "progress" && activeProgressDestination === "body-scan" && requestedPath !== "progress/body-scan") clearBodyScanPhotos();
        const profileGateActive = profileBootstrapState === "checking" || profileBootstrapState === "error" || profileSetupRequired;
        if (profileGateActive && requestedRoute !== "profile") requestedRoute = "profile";
        if (requestedPath === "community") setProgressSection("community");
        else if (requestedPath === "progress/challenges") setProgressSection("challenges");
        else if (requestedPath === "progress/community") setProgressSection("community");
        else if (requestedPath === "progress/przemala") setProgressSection("przemala");
        else if (requestedRoute === "progress" && !isBodyScanRoute) setProgressSection("hub");
        const safeRoute = Object.hasOwn(routeLabels, requestedRoute) ? requestedRoute : "home";
        if ((safeRoute === "meals" || safeRoute === "fridge") && !hasFullMealsAccess()) {
            if (!updateHash || currentAppRoute === "meals" || currentAppRoute === "fridge") {
                returnHomeAfterMealsAccessLoss();
            }
            openProfileCompletionOffer("access");
            return;
        }
        if (updateHash && !profileGateActive && currentAppRoute && requestedPath !== "progress/body-scan"
            && nestedParentRoute === safeRoute && currentAppRoute !== nestedParentRoute) {
            navigateTo(nestedParentRoute, true);
            navigateTo(requestedPath, true);
            return;
        }
        const previousAppRoute = currentAppRoute;
        const previousRouteHistory = [...appRouteHistory];
        if (currentAppRoute === "meals" && safeRoute !== "meals") {
            clearMealPhotoState();
            stopFoodBarcodeCamera();
            stopMealVoiceInput();
            if (foodBarcodePanel) foodBarcodePanel.hidden = true;
        }
        if (safeRoute === "coach") activeCoachSection = isSupportRoute ? "support" : "coach";
        const enteringCoach = safeRoute === "coach" && currentAppRoute !== "coach";
        const enteringClientPortal = safeRoute === "client-portal" && currentAppRoute !== "client-portal";
        if (safeRoute === "coach") {
            if (enteringCoach && !isSupportRoute) beginNewCoachChat();
            document.querySelectorAll("[data-coach-section]").forEach((item) => {
                const selected = item.dataset.coachSection === activeCoachSection;
                item.classList.toggle("active", selected);
                item.setAttribute("aria-selected", String(selected));
                item.tabIndex = selected ? 0 : -1;
            });
            if (coachAiPanel) coachAiPanel.hidden = activeCoachSection !== "coach";
            if (supportChatPanel) supportChatPanel.hidden = activeCoachSection !== "support";
            if (coachHeading) coachHeading.textContent = activeCoachSection === "support" ? languageText("supportChat") : languageText("routes").coach;
        }
        if (previousAppRoute && safeRoute !== previousAppRoute && updateHash) appRouteHistory.push(previousAppRoute);
        currentAppRoute = safeRoute;
        appShell?.classList.toggle("home-route-active", safeRoute === "home");
        appShell?.classList.toggle("supplements-route-active", safeRoute === "supplements");
        appShell?.classList.toggle("meals-route-active", safeRoute === "meals");
        appShell?.classList.toggle("fridge-route-active", safeRoute === "fridge");
        appShell?.classList.toggle("coach-route-active", safeRoute === "coach");
        appShell?.classList.toggle("training-route-active", safeRoute === "training");
        appShell?.classList.toggle("progress-route-active", safeRoute === "progress");
        appShell?.classList.toggle("client-portal-route-active", safeRoute === "client-portal");
        appShell?.classList.toggle("admin-client-portal-route-active", safeRoute === "client-portal" && currentUserIsAdmin);
        document.querySelectorAll(".route-page").forEach((page) => {
            page.classList.toggle("active", page.dataset.page === safeRoute);
        });
        if (safeRoute === "supplements") renderSupplementScreen();
        const activeNavRoute = safeRoute === "fridge" ? "meals" : safeRoute === "coach" || safeRoute === "supplements" ? "home" : safeRoute;
        document.querySelectorAll(".nav-item").forEach((item) => {
            const selected = item.dataset.route === activeNavRoute;
            item.classList.toggle("active", selected);
            if (selected) item.setAttribute("aria-current", "page");
            else item.removeAttribute("aria-current");
        });
        if (backHomeButton) {
            backHomeButton.hidden = safeRoute === "home" || profileGateActive;
            updateBackHomeButtonLabel();
        }
        const pageTitle = safeRoute === "coach" && activeCoachSection === "support"
            ? languageText("supportChat")
            : safeRoute === "client-portal"
                ? (LANGUAGE_COPY[currentLanguage] || LANGUAGE_COPY.pl).routes[currentUserIsAdmin ? "clients" : "myCoach"]
            : routeLabels[safeRoute];
        routeTitle.textContent = pageTitle;
        document.title = `${pageTitle} — Project Weight Drop`;
        if (updateHash) {
            const targetHash = `#${requestedPath}`;
            const state = window.history.state || {};
            const currentPath = state.pwdRoute || window.location.hash.slice(1) || previousAppRoute || "home";
            const routeChanged = Boolean(previousAppRoute && safeRoute !== previousAppRoute);
            const pathChanged = currentPath !== requestedPath || window.location.hash !== targetHash;
            const routeState = (path, history) => ({
                pwdRoute: path,
                pwdRouteHistory: [...history],
                pwdShortcutOpen: false
            });

            if (routeChanged) {
                const previousState = routeState(previousAppRoute, previousRouteHistory);
                if (previousAppRoute === "training") previousState.pwdTrainingView = window.PWD_TRAINING_WEB?.getNavigationSnapshot?.();
                window.history.replaceState(previousState, "", `#${previousAppRoute}`);
                const nextState = routeState(requestedPath, appRouteHistory);
                if (isBodyScanRoute) {
                    nextState.pwdParentPath = previousAppRoute;
                    nextState.pwdBodyScanReturnHome = bodyScanOpenedFromHome;
                }
                window.history.pushState(nextState, "", targetHash);
            } else if (pathChanged && requestedPath === safeRoute && state.pwdParentPath === safeRoute) {
                window.history.back();
            } else if (pathChanged && nestedParentRoute === safeRoute) {
                window.history.pushState({
                    ...routeState(requestedPath, appRouteHistory),
                    pwdParentPath: currentPath || safeRoute,
                    ...(isBodyScanRoute ? { pwdBodyScanReturnHome: bodyScanOpenedFromHome } : {})
                }, "", targetHash);
            } else {
                window.history.replaceState(routeState(requestedPath, appRouteHistory), "", targetHash);
            }
        } else if (!Array.isArray(window.history.state?.pwdRouteHistory) || !window.history.state?.pwdRoute) {
            window.history.replaceState({
                ...(window.history.state || {}),
                pwdRoute: requestedPath,
                pwdRouteHistory: [...appRouteHistory]
            }, "", window.location.href);
        }
        updateBackHomeButtonLabel();
        if (safeRoute === "meals") {
            setMealsView(isDiaryRoute ? "diary" : "plan", { updateHash: false, scroll: false });
        }
        if (safeRoute === "progress" && isBodyScanRoute) renderProgressDestination("body-scan");
        if (safeRoute === "coach" && activeCoachSection === "support") {
            void loadSupportChat({ preserveScroll: true });
            startSupportChatRefresh();
        } else {
            stopSupportChatRefresh();
        }
        if (enteringClientPortal) {
            clientPortalSelectedMember = null;
            clientPortalSuccess = null;
            void loadClientPortalData();
            window.PWD_TRAINING_WEB?.onClientPortal();
        }
        window.PWD_TRAINING_WEB?.onNavigate(safeRoute, window.history.state || {});
        window.scrollTo({ top: 0, behavior: "auto" });
        document.querySelector(".app-workspace")?.scrollTo({ top: 0, behavior: "auto" });
        updateActiveShortcut();
    }

    function goBackOneRoute() {
        if (profileBootstrapState === "checking" || profileBootstrapState === "error" || profileSetupRequired) {
            navigateTo("profile");
            return;
        }
        if (currentAppRoute === "coach" && activeCoachSection === "support") {
            if (window.history.state?.pwdParentPath === "coach") window.history.back();
            else navigateTo("coach");
            return;
        }
        if (currentAppRoute === "meals" && activeMealsView === "diary") {
            if (window.history.state?.pwdParentPath === "meals") window.history.back();
            else navigateTo("meals");
            return;
        }
        if (currentAppRoute === "progress" && activeProgressDestination === "body-scan") {
            if (bodyScanOpenedFromHome && window.history.state?.pwdParentPath === "progress") window.history.go(-2);
            else if (window.history.state?.pwdParentPath) window.history.back();
            else navigateTo("home");
            return;
        }
        if (currentAppRoute === "progress" && activeProgressSection !== "hub") {
            const parent = window.history.state?.pwdParentPath;
            if (parent === "progress") window.history.back();
            else navigateTo("progress");
            return;
        }
        if (currentAppRoute === "progress" && activeProgressDestination) {
            setProgressSection(activeProgressSection);
            window.history.replaceState({
                pwdRoute: "progress",
                pwdRouteHistory: [...appRouteHistory],
                pwdShortcutOpen: false
            }, "", "#progress");
            return;
        }
        if (currentAppRoute === "progress" && activeProgressSection === "hub"
            && window.history.state?.pwdParentPath === "progress"
            && window.history.state?.pwdRoute !== "progress"
            && appRouteHistory.length > 0) {
            window.history.go(-2);
            return;
        }
        const previousRoute = appRouteHistory.at(-1);
        if (previousRoute && window.history.state?.pwdRoute === currentAppRoute && Array.isArray(window.history.state?.pwdRouteHistory)) {
            window.history.back();
            return;
        }
        appRouteHistory.pop();
        const fallbackRoute = previousRoute || "home";
        navigateTo(fallbackRoute, false);
        window.history.replaceState({
            pwdRoute: fallbackRoute,
            pwdRouteHistory: [...appRouteHistory],
            pwdShortcutOpen: false
        }, "", `#${fallbackRoute}`);
    }

    async function signOut() {
        const signOutButtons = [...document.querySelectorAll("[data-sign-out]")];
        signOutButtons.forEach((button) => {
            button.disabled = true;
            const label = button.querySelector("span");
            if (label) label.textContent = languageText("loggingOut");
        });
        const { error } = await client.auth.signOut({ scope: "local" });
        signOutButtons.forEach((button) => {
            button.disabled = false;
            const label = button.querySelector("span");
            if (label) label.textContent = languageText("logout");
        });
        if (error) {
            window.alert(languageText("logoutFailed"));
            return;
        }
        showSignedOut("Wylogowano. Możesz zalogować się ponownie.", "success");
    }

    async function initializeAuth() {
        if (!validConfiguration()) {
            configurationAlert.hidden = false;
            configurationAlert.textContent = "Konfiguracja Project Weight Drop jest nieprawidłowa. Odśwież stronę lub skontaktuj się z pomocą.";
            loginForm.hidden = true;
            setAuthStatus("Błąd konfiguracji aplikacji", "error");
            return;
        }
        if (!window.supabase?.createClient) {
            configurationAlert.hidden = false;
            configurationAlert.textContent = "Nie udało się załadować bezpiecznego modułu logowania. Odśwież stronę.";
            loginForm.hidden = true;
            setAuthStatus("Moduł logowania niedostępny", "error");
            return;
        }

        client = window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey, {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: false,
                storageKey: config.environment === "DEV"
                    ? `project-weight-drop-web-dev-auth-${REQUIRED_PROJECT_REF}`
                    : "project-weight-drop-web-prod-auth"
            }
        });

        client.auth.onAuthStateChange((event, session) => {
            window.setTimeout(() => {
                if (event === "SIGNED_OUT" || !session) {
                    if (activeUserId) showSignedOut();
                    return;
                }
                if (session.user?.id !== activeUserId) void verifyCurrentUser();
            }, 0);
        });

        setAuthStatus("Sprawdzanie bezpiecznej sesji…");
        const { data, error } = await client.auth.getSession();
        if (error || !data.session) {
            showSignedOut();
            return;
        }
        await verifyCurrentUser();
    }

    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!client) return;
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        if (!email || password.length < 8 || !emailInput.validity.valid) {
            setAuthStatus("Podaj poprawny e-mail i hasło mające co najmniej 8 znaków.", "error");
            return;
        }

        if (authMode === "sign-up") {
            const displayName = normalizeDisplayName(displayNameInput.value);
            if (!validDisplayName(displayName)) {
                setAuthStatus("Nazwa użytkownika musi mieć od 2 do 30 znaków i zawierać literę lub cyfrę.", "error");
                displayNameInput.focus();
                return;
            }
            if (password !== passwordConfirmInput.value) {
                setAuthStatus("Podane hasła nie są takie same.", "error");
                passwordConfirmInput.focus();
                return;
            }

            setAuthBusy(true);
            setAuthStatus("Tworzenie konta Project Weight Drop…");
            const { data, error } = await client.auth.signUp({
                email,
                password,
                options: {
                    data: { display_name: displayName },
                    emailRedirectTo: "https://projectweightdrop.com/email-confirmed.html"
                }
            });
            if (error) {
                setAuthBusy(false);
                setAuthStatus(friendlyAuthError(error, "sign-up"), "error");
                return;
            }
            if (data.session) {
                const user = await verifyCurrentUser();
                if (!user) setAuthBusy(false);
                return;
            }

            passwordInput.value = "";
            passwordConfirmInput.value = "";
            setAuthBusy(false);
            setAuthStatus("Sprawdź e-mail (również Spam) i potwierdź adres. Jeśli konto już istnieje, przejdź do logowania.", "success");
            return;
        }

        setAuthBusy(true);
        setAuthStatus("Bezpieczne logowanie…");
        const { error } = await client.auth.signInWithPassword({ email, password });
        if (error) {
            setAuthBusy(false);
            setAuthStatus(friendlyAuthError(error, "sign-in"), "error");
            passwordInput.focus();
            passwordInput.select();
            return;
        }
        const user = await verifyCurrentUser();
        if (!user) setAuthBusy(false);
    });

    authModeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setAuthMode(button.dataset.authMode);
            if (authMode === "sign-up") displayNameInput.focus();
            else emailInput.focus();
        });
    });

    document.querySelectorAll("[data-language]").forEach((button) => {
        button.addEventListener("click", () => {
            const language = button.dataset.language;
            if (!SUPPORTED_LANGUAGES.has(language) || language === currentLanguage) return;
            applyLanguage(language, { persist: true, announce: authView && !authView.hidden });
        });
    });

    passwordToggle.addEventListener("click", () => {
        const showing = passwordInput.type === "text";
        passwordInput.type = showing ? "password" : "text";
        passwordToggle.textContent = showing ? languageText("showPassword") : languageText("hidePassword");
        passwordToggle.setAttribute("aria-label", showing ? languageText("showPassword") : languageText("hidePassword"));
        passwordInput.focus();
    });

    foodSearchForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = foodSearchInput?.value.trim() || "";
        if (!client || !activeUserId) {
            setText("food-search-status", "Zaloguj się ponownie, aby przeszukać katalog produktów.");
            return;
        }
        if (query.length < 2) {
            setText("food-search-status", "Wpisz co najmniej 2 znaki.");
            foodSearchInput?.focus();
            return;
        }
        void searchFoods(query);
    });
    foodSearchInput?.addEventListener("input", () => {
        if (!foodSearchInput.value.trim()) setText("food-search-status", mealBrowserText("foodSearchIdle"));
    });

    fridgeForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const products = fridgeProducts?.value.trim() || "";
        if (!client || !activeUserId) {
            setFridgeStatus("Zaloguj się ponownie, aby użyć Lodówki.", true);
            return;
        }
        if (products.length < 3 || products.length > 2000) {
            setFridgeStatus("Podaj produkty i ilości (od 3 do 2000 znaków).", true);
            fridgeProducts?.focus();
            return;
        }
        void generateFridgeProposal(products);
    });
    fridgeProducts?.addEventListener("input", () => {
        if (fridgeGenerateButton) fridgeGenerateButton.disabled = fridgeActionBusy || fridgeProducts.value.trim().length < 3;
        if (fridgeProducts.value.trim().length >= 3) setFridgeStatus("");
    });
    document.querySelectorAll("[data-fridge-mode]").forEach((button) => {
        button.addEventListener("click", () => setFridgeMode(button.dataset.fridgeMode));
    });
    fridgeCustomCalories?.addEventListener("input", () => updateFridgeTargetCard());
    fridgeResetButton?.addEventListener("click", () => {
        if (fridgeProducts) fridgeProducts.value = "";
        if (fridgeGenerateButton) fridgeGenerateButton.disabled = true;
        if (fridgeCustomCalories) fridgeCustomCalories.value = "";
        currentFridgeProposal = null;
        currentFridgeProducts = "";
        if (fridgeEmptyState) fridgeEmptyState.hidden = false;
        document.getElementById("fridge-result")?.setAttribute("hidden", "");
        setFridgeMode("remaining", { focus: false });
        setFridgeStatus("Gotowe do wygenerowania.");
        fridgeProducts?.focus();
    });
    fridgeAddTodayButton?.addEventListener("click", () => void commitFridgeProposal());
    fridgeRegenerateButton?.addEventListener("click", () => {
        const products = currentFridgeProducts || fridgeProducts?.value.trim() || "";
        if (products.length >= 3) void generateFridgeProposal(products, { regenerate: true });
    });
    fridgeChangeProductsButton?.addEventListener("click", () => {
        currentFridgeProposal = null;
        if (fridgeEmptyState) fridgeEmptyState.hidden = false;
        document.getElementById("fridge-result")?.setAttribute("hidden", "");
        setFridgeStatus("");
        fridgeProducts?.focus();
    });
    fridgeReportButton?.addEventListener("click", () => void reportFridgeProposal());

    coachForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const message = coachInput?.value.trim() || "";
        if (!client || !activeUserId) {
            setText("coach-status", "Zaloguj się ponownie, aby użyć AI Coacha.");
            return;
        }
        if (!message || message.length > 2000) {
            setText("coach-status", "Wiadomość musi mieć od 1 do 2000 znaków.");
            coachInput?.focus();
            return;
        }
        void sendCoachMessage(message);
    });
    coachHistoryButton?.addEventListener("click", () => {
        if (activeUserId) void loadCoachHistory({ id: activeUserId });
    });
    coachResetButton?.addEventListener("click", beginNewCoachChat);
    supportChatRefreshButton?.addEventListener("click", () => void loadSupportChat({ preserveScroll: true }));
    supportChatForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const message = supportChatInput?.value.trim() || "";
        if (!client || !activeUserId) {
            setText("support-chat-status", "Zaloguj się ponownie, aby napisać do Przemali.");
            return;
        }
        void sendSupportChatMessage(message);
    });
    document.querySelectorAll("[data-coach-section]").forEach((button) => {
        button.addEventListener("click", () => {
            const isCoach = button.dataset.coachSection === "coach";
            navigateTo(isCoach ? "coach" : "support-chat");
        });
    });

    healthConsentCheckbox?.addEventListener("change", () => {
        healthConsentButton.disabled = !healthConsentCheckbox.checked;
        setToolStatus("health-consent-status", "");
    });
    healthConsentButton?.addEventListener("click", () => void recordHealthConsent());
    progressHealthConsentCheckbox?.addEventListener("change", () => {
        progressHealthConsentButton.disabled = !progressHealthConsentCheckbox.checked;
        setToolStatus("progress-health-consent-status", "");
    });
    progressHealthConsentButton?.addEventListener("click", () => void recordHealthConsent(
        progressHealthConsentCheckbox,
        progressHealthConsentButton,
        "progress-health-consent-status"
    ));

    document.querySelectorAll("[data-home-tool]").forEach((button) => {
        button.addEventListener("click", () => openHomeTool(button.dataset.homeTool));
    });
    document.querySelectorAll("[data-home-tool-open]").forEach((button) => {
        button.addEventListener("click", () => {
            const tool = button.dataset.homeToolOpen;
            setHomeTool(tool);
            document.getElementById(`home-${tool}-panel`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });
    document.querySelectorAll("[data-progress-open]").forEach((button) => {
        button.addEventListener("click", () => openProgressDestination(button.dataset.progressOpen));
    });
    document.querySelectorAll("[data-progress-section-button]").forEach((button) => {
        button.addEventListener("click", () => setProgressSection(button.dataset.progressSectionButton));
    });
    document.getElementById("progress-detail-back")?.addEventListener("click", () => {
        if (activeProgressDestination === "body-scan") navigateTo(bodyScanOpenedFromHome ? "home" : "progress");
        else setProgressSection(activeProgressSection);
    });
    progressDetailEntryForm?.addEventListener("submit", (event) => void saveProgressEntry(event));
    progressDetailEntryForm?.addEventListener("click", (event) => {
        if (event.target.closest("[data-progress-event-delete]")) void deleteProgressEvent();
    });
    document.getElementById("progress-detail-chart")?.addEventListener("click", (event) => {
        const filter = event.target.closest("[data-checkin-history-days]");
        if (filter) {
            checkInHistoryDays = Number(filter.dataset.checkinHistoryDays) === 30 ? 30 : 7;
            if (activeProgressDestination === "check-in") renderProgressDestination("check-in");
            return;
        }
        const range = event.target.closest("[data-training-progress-range]");
        if (range) {
            trainingProgressRangeDays = Number(range.dataset.trainingProgressRange) || 0;
            renderProgressDestination("training-progress");
            return;
        }
        if (event.target.closest("[data-web-training-record-add]")) {
            strengthRecordDraft = { exerciseId: "", weightKg: null, reps: 1, manualRecordId: null };
            renderProgressDestination("strength-records");
            return;
        }
        if (event.target.closest("[data-web-training-record-cancel]")) {
            strengthRecordDraft = null;
            renderProgressDestination("strength-records");
            return;
        }
        const edit = event.target.closest("[data-web-training-record-edit]");
        if (edit) {
            const record = webTrainingStrengthRecords().find((item) => item.exerciseId === edit.dataset.webTrainingRecordEdit);
            if (!record) return;
            strengthRecordDraft = { exerciseId: record.exerciseId, weightKg: record.weightKg, reps: record.reps, manualRecordId: record.manualRecordId, recordedAt: record.recordedAt };
            renderProgressDestination("strength-records");
            return;
        }
        const remove = event.target.closest("[data-web-training-record-delete]");
        if (remove) {
            window.PWD_TRAINING_WEB?.deleteStrengthRecord?.(remove.dataset.webTrainingRecordDelete, remove.dataset.manualRecordId || null);
            renderProgressDestination("strength-records");
        }
    });
    document.getElementById("progress-detail-chart")?.addEventListener("submit", (event) => {
        const form = event.target.closest("[data-web-training-record-form]");
        if (!form) return;
        event.preventDefault();
        const values = new FormData(form);
        const weightText = String(values.get("weightKg") || "").trim();
        const weightKg = weightText ? Number(weightText) : null;
        const reps = Number(values.get("reps"));
        const ok = window.PWD_TRAINING_WEB?.saveStrengthRecord?.({
            id: strengthRecordDraft?.manualRecordId || undefined,
            exerciseId: String(values.get("exerciseId") || ""),
            weightKg,
            reps,
            recordedAt: strengthRecordDraft?.recordedAt
        });
        if (!ok) {
            setText("progress-detail-summary", "Sprawdź ćwiczenie, ciężar i liczbę powtórzeń.");
            return;
        }
        strengthRecordDraft = null;
        renderProgressDestination("strength-records");
    });
    window.addEventListener("pwd-training-progress-updated", () => {
        renderTrainingProgressHubTiles();
        if (activeProgressDestination === "training-progress" || activeProgressDestination === "strength-records") {
            renderProgressDestination(activeProgressDestination);
        }
    });
    document.getElementById("progress-detail-chart")?.addEventListener("change", (event) => {
        if (event.target.id !== "weight-chart-range") return;
        activeWeightChartRange = Number(event.target.value) === 0 ? 0 : 30;
        if (activeProgressDestination === "weight") renderProgressDestination("weight");
    });
    document.querySelectorAll("[data-challenge-view]").forEach((button) => {
        button.addEventListener("click", () => challengeTab(button.dataset.challengeView));
    });
    document.addEventListener("click", (event) => {
        const join = event.target.closest("[data-challenge-join]");
        if (join) {
            join.disabled = true;
            void joinCommunityChallenge(join.dataset.challengeJoin);
            return;
        }
        const complete = event.target.closest("[data-challenge-complete]");
        if (complete) {
            complete.disabled = true;
            void completeCommunityChallengeDay(complete.dataset.challengeComplete, complete.dataset.dayId);
            return;
        }
        const weekMove = event.target.closest("[data-challenge-week-move]");
        if (weekMove) {
            const challengeId = weekMove.dataset.challengeId;
            const origin = weekMove.closest("#przemala-challenge-list") ? "przemala" : "system";
            const challenge = currentCommunitySnapshots[origin]?.active_challenges?.find((item) => item.id === challengeId);
            const days = Array.isArray(challenge?.days) ? challenge.days : [];
            const selectedNumber = challengeDaySelection.get(challengeId) || challenge?.current_day || 1;
            const selectedIndex = Math.max(0, days.findIndex((day) => Number(day.day_number) === Number(selectedNumber)));
            const currentPage = Math.floor(selectedIndex / 7);
            const nextPage = Math.min(Math.ceil(days.length / 7) - 1, Math.max(0, currentPage + Number(weekMove.dataset.challengeWeekMove)));
            const nextDay = days[nextPage * 7];
            if (nextDay) {
                challengeDaySelection.set(challengeId, Number(nextDay.day_number));
                renderChallengeList(origin === "przemala" ? "przemala-challenge-list" : "system-challenge-list", currentCommunitySnapshots[origin], origin);
            }
            return;
        }
        const day = event.target.closest("[data-challenge-day-select]");
        if (day) {
            const challengeId = day.dataset.challengeDaySelect;
            challengeDaySelection.set(challengeId, Number(day.dataset.dayNumber));
            const origin = day.closest("#przemala-challenge-list") ? "przemala" : "system";
            renderChallengeList(origin === "przemala" ? "przemala-challenge-list" : "system-challenge-list", currentCommunitySnapshots[origin], origin);
        }
    });
    document.getElementById("community-rules-form")?.addEventListener("submit", (event) => void acceptCommunityRules(event));
    communityComposeOpen?.addEventListener("click", () => {
        if (!currentCommunitySnapshots.community?.profile || communityComposeOpen.hidden) return;
        communityComposeForm.hidden = false;
        communityComposeForm.scrollIntoView({ behavior: "smooth", block: "center" });
        document.getElementById("community-post-caption")?.focus({ preventScroll: true });
    });
    communityComposerCancel?.addEventListener("click", () => closeCommunityComposer());
    communityPostImageRemove?.addEventListener("click", () => {
        clearCommunityImagePreview();
        setToolStatus("community-compose-status", "");
    });
    communityPostImageInput?.addEventListener("change", () => {
        if (communityImagePreviewUrl) URL.revokeObjectURL(communityImagePreviewUrl);
        communityImagePreviewUrl = null;
        communityPostPreviewImage?.removeAttribute("src");
        if (communityPostPreview) communityPostPreview.hidden = true;
        const file = communityPostImageInput.files?.[0];
        if (!file) return;
        communityImagePreviewUrl = URL.createObjectURL(file);
        communityPostPreviewImage.src = communityImagePreviewUrl;
        communityPostPreview.hidden = false;
        setToolStatus("community-compose-status", ["image/jpeg", "image/png", "image/webp"].includes(file.type)
            ? "Zdjęcie zostanie zmniejszone przed wysłaniem."
            : "Wybierz zdjęcie JPG, PNG lub WebP.", ["image/jpeg", "image/png", "image/webp"].includes(file.type) ? "neutral" : "error");
    });
    communityComposeForm?.addEventListener("submit", (event) => void publishCommunityPost(event));
    document.addEventListener("submit", (event) => {
        const form = event.target.closest("[data-community-comment-form]");
        if (form) void addCommunityComment(event);
    });
    document.getElementById("progress-share-report")?.addEventListener("click", () => void shareWeeklyProgressReport());
    document.getElementById("profile-memory-list")?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-memory-action]");
        if (!button || button.disabled) return;
        void reviewProfileCoachMemory(button.dataset.memoryId, button.dataset.memoryAction);
    });
    homeRefreshButton?.addEventListener("click", () => void refreshAccountData());
    openWeightEntryButton?.addEventListener("click", openWeightEntry);
    cancelWeightEntryButton?.addEventListener("click", closeWeightEntry);
    weightEntryForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        void saveWeightEntry();
    });
    weightEntryModal?.addEventListener("click", (event) => {
        if (event.target === weightEntryModal) closeWeightEntry();
    });

    document.querySelectorAll("[data-water-amount]").forEach((button) => {
        button.addEventListener("click", () => {
            if (!waterAmountInput) return;
            waterAmountInput.value = button.dataset.waterAmount || "";
            waterAmountInput.focus();
        });
    });
    waterForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const rawAmount = waterAmountInput?.value.trim() || "";
        if (!rawAmount) {
            setToolStatus("water-form-status", "Wpisz ilość wody.", "error");
            return;
        }
        void saveWater(Number(rawAmount));
    });
    stepsForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const rawSteps = stepsAmountInput?.value.trim() || "";
        if (!rawSteps) {
            setToolStatus("steps-form-status", "Wpisz dzisiejszą liczbę kroków.", "error");
            return;
        }
        void saveSteps(Number(rawSteps));
    });
    measurementsForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        void saveMeasurements();
    });
    eventForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        void saveEventGoal();
    });
    [document.getElementById("event-date"), eventCurrentWeightInput, eventGoalWeightInput].filter(Boolean).forEach((input) => {
        input.addEventListener("input", () => {
            renderEventProjection();
            setToolStatus("event-form-status", "");
        });
    });
    eventDeleteButton?.addEventListener("click", () => void deleteEventGoal());
    safetyForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        void saveSafetyProfile();
    });
    preferencesForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        void saveMealPreferences();
    });
    profileSetupGoalType?.addEventListener("change", () => {
        syncProfileSetupGoal();
        setToolStatus("profile-setup-status", "");
    });
    profileSetupForm?.addEventListener("input", () => setToolStatus("profile-setup-status", ""));
    initializeProfileSetupChoices();
    profileSetupPrevious?.addEventListener("click", () => setProfileSetupStep(activeProfileSetupStep - 1, true));
    profileSetupNext?.addEventListener("click", advanceProfileSetup);
    profileSetupForm?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-intake-flow]");
        if (!button || profileSetupBusy) return;
        if (button.dataset.intakeFlow === "diet") void submitInitialProfile({ includeTrainingIntake: false });
        else if (button.dataset.intakeFlow === "questionnaire") {
            setToolStatus("profile-setup-status", "");
            setProfileSetupStep(profileSetupSteps.length - 1, true);
        }
    });
    profileSetupForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        if (activeProfileSetupStep < profileSetupSteps.length - 2) advanceProfileSetup();
        else if (activeProfileSetupStep === profileSetupSteps.length - 1) void submitInitialProfile({ includeTrainingIntake: true });
    });
    profileBootstrapRetry?.addEventListener("click", async () => {
        if (profileBootstrapRetry.disabled) return;
        profileBootstrapRetry.disabled = true;
        profileBootstrapRetry.textContent = "Sprawdzanie…";
        const refreshed = await refreshAccountData();
        if (!refreshed && profileBootstrapState === "checking") {
            setProfileBootstrapState("error", "Nie udało się odświeżyć sesji i danych profilu. Sprawdź połączenie i spróbuj ponownie.");
        }
        profileBootstrapRetry.disabled = false;
        profileBootstrapRetry.textContent = "Sprawdź ponownie";
    });

    document.querySelectorAll("[data-meals-view]").forEach((button) => {
        button.addEventListener("click", () => setMealsView(button.dataset.mealsView));
    });
    diaryDatePicker?.addEventListener("change", () => {
        const today = userLocalToday();
        const selected = String(diaryDatePicker.value || today);
        selectedDiaryDate = selected > today ? today : selected;
        updateDiaryControls();
        void loadDiaryHistoryWeek();
    });
    diaryWeekPrevious?.addEventListener("click", () => {
        selectedDiaryDate = shiftIsoDate(selectedDiaryDate, -7);
        updateDiaryControls();
        void loadDiaryHistoryWeek();
    });
    diaryWeekNext?.addEventListener("click", () => {
        const next = shiftIsoDate(selectedDiaryDate, 7);
        selectedDiaryDate = next > userLocalToday() ? userLocalToday() : next;
        updateDiaryControls();
        void loadDiaryHistoryWeek();
    });
    document.querySelectorAll("[data-open-meals-diary]").forEach((button) => {
        button.addEventListener("click", () => setMealsView("diary"));
    });
    document.getElementById("quick-manual-food")?.addEventListener("click", () => {
        if (!hasFullMealsAccess()) return;
        window.setTimeout(() => {
            const manualForm = document.querySelector(".manual-food-search");
            manualForm?.scrollIntoView({ block: "center", behavior: "smooth" });
            document.getElementById("food-search-input")?.focus({ preventScroll: true });
        }, 120);
    });
    quickScanFoodButton?.addEventListener("click", () => {
        if (!setMealsView("diary")) return;
        if (foodBarcodePanel) foodBarcodePanel.hidden = false;
        foodBarcodePanel?.scrollIntoView({ block: "center", behavior: "smooth" });
        window.setTimeout(() => foodBarcodeInput?.focus(), 150);
    });
    quickVoiceFoodButton?.addEventListener("click", () => {
        if (!setMealsView("diary")) return;
        startMealVoiceInput("food-search");
    });
    quickPhotoFoodButton?.addEventListener("click", () => {
        if (!setMealsView("diary")) return;
        if (mealPhotoEntryDialog && !mealPhotoEntryDialog.open) mealPhotoEntryDialog.showModal();
    });
    foodBarcodeForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        void lookupBarcodeProduct(foodBarcodeInput?.value, document.getElementById("food-barcode-lookup"));
    });
    foodBarcodeCameraButton?.addEventListener("click", () => void startFoodBarcodeCamera());
    foodBarcodeCameraCancelButton?.addEventListener("click", () => {
        stopFoodBarcodeCamera();
        setText("food-barcode-status", "");
    });
    foodBarcodeCloseButton?.addEventListener("click", () => {
        stopFoodBarcodeCamera();
        if (foodBarcodePanel) foodBarcodePanel.hidden = true;
    });
    foodSearchVoiceButton?.addEventListener("click", () => startMealVoiceInput("food-search"));
    fridgeVoiceButton?.addEventListener("click", () => startMealVoiceInput("fridge"));
    document.querySelectorAll("[data-meal-type]").forEach((button) => {
        button.addEventListener("click", () => {
            selectedManualMealType = button.dataset.mealType || "breakfast";
            document.querySelectorAll("[data-meal-type]").forEach((item) => {
                const selected = item === button;
                item.classList.toggle("active", selected);
                item.setAttribute("aria-checked", String(selected));
            });
        });
    });
    mealPhotoOpenCameraButton?.addEventListener("click", () => void openMealPhotoCamera());
    mealPhotoEntryCloseButton?.addEventListener("click", () => mealPhotoEntryDialog?.close());
    mealPhotoEntryDialog?.addEventListener("close", () => stopMealPhotoCamera());
    mealPhotoEntryDialog?.addEventListener("cancel", (event) => {
        if (mealPhotoBusy || mealPhotoSaving) event.preventDefault();
        else stopMealPhotoCamera();
    });
    mealPhotoEntryDialog?.addEventListener("click", (event) => {
        if (event.target === mealPhotoEntryDialog && !mealPhotoBusy && !mealPhotoSaving) mealPhotoEntryDialog.close();
    });
    mealPhotoOpenGalleryButton?.addEventListener("click", () => {
        if (mealPhotoBusy || mealPhotoSaving || !mealPhotoWritableToday()) return;
        if (mealPhotoFileInput) { mealPhotoFileInput.value = ""; mealPhotoFileInput.click(); }
    });
    mealPhotoFileInput?.addEventListener("change", () => void prepareMealPhoto(mealPhotoFileInput.files?.[0]));
    mealPhotoCaptureButton?.addEventListener("click", captureMealPhoto);
    mealPhotoCameraCancelButton?.addEventListener("click", () => { stopMealPhotoCamera(); setToolStatus("meal-photo-status", ""); });
    mealPhotoRemoveButton?.addEventListener("click", () => clearMealPhotoState());
    mealPhotoConsent?.addEventListener("change", updateMealPhotoControls);
    mealPhotoAnalyzeButton?.addEventListener("click", () => void analyzeMealPhoto());
    mealPhotoReviewList?.addEventListener("input", (event) => {
        const nameIndex = event.target.dataset.mealPhotoName;
        const gramsIndex = event.target.dataset.mealPhotoGrams;
        if (nameIndex !== undefined) mealPhotoEstimate[Number(nameIndex)].name = event.target.value;
        if (gramsIndex !== undefined) mealPhotoEstimate[Number(gramsIndex)].grams = event.target.value;
        renderMealPhotoTotals();
    });
    mealPhotoReviewList?.addEventListener("click", (event) => {
        const remove = event.target.closest("[data-meal-photo-remove]");
        if (!remove || mealPhotoSaving) return;
        mealPhotoEstimate.splice(Number(remove.dataset.mealPhotoRemove), 1);
        renderMealPhotoReview();
    });
    mealPhotoReviewSaveButton?.addEventListener("click", () => void saveAiEstimatedMeal());
    [mealPhotoReviewCancelButton, mealPhotoReviewCloseButton].forEach((button) => button?.addEventListener("click", () => clearMealPhotoState()));
    mealPhotoReviewDialog?.addEventListener("cancel", (event) => { event.preventDefault(); if (!mealPhotoSaving) clearMealPhotoState(); });
    mealPhotoReviewDialog?.addEventListener("click", (event) => { if (event.target === mealPhotoReviewDialog && !mealPhotoSaving) clearMealPhotoState(); });
    mealGramsForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const grams = finiteNumber(mealGramsValue?.value);
        if (!selectedFoodForGrams || grams === null || grams < 1 || grams > 5000) {
            setText("meal-grams-status", "Podaj ilość od 1 do 5000 g.");
            mealGramsValue?.focus();
            return;
        }
        mealDraftItems = [...mealDraftItems, { food: selectedFoodForGrams, grams }];
        closeMealGrams();
        renderMealDraft();
        setToolStatus("meal-draft-status", "Produkt dodany. Możesz dodać kolejny lub zapisać posiłek.", "success");
    });
    cancelMealGramsButton?.addEventListener("click", closeMealGrams);
    mealGramsModal?.addEventListener("click", (event) => {
        if (event.target === mealGramsModal) closeMealGrams();
    });
    saveMealDraftButton?.addEventListener("click", () => void saveMealDraft());
    closeFoodDayButton?.addEventListener("click", () => void closeTodayFoodDay());
    bodyScanFileInput?.addEventListener("change", () => void processBodyScanFile(bodyScanFileInput.files?.[0], bodyScanPendingAngle));
    bodyScanCaptureButton?.addEventListener("click", captureBodyScanPhoto);
    bodyScanCameraCancelButton?.addEventListener("click", () => { stopBodyScanCamera(); setText("body-scan-status", ""); });
    bodyScanClearButton?.addEventListener("click", () => { clearBodyScanPhotos(); setText("body-scan-status", ""); });
    bodyScanConsent?.addEventListener("change", renderBodyScanPhotoSlots);
    bodyScanAnalyzeButton?.addEventListener("click", () => void analyzeBodyScan());
    shortcutHandle?.addEventListener("click", () => shortcutDrawer?.classList.contains("open")
        ? closeShortcutDrawer()
        : openShortcutDrawer());
    homeBrandMenuButton?.addEventListener("click", () => {
        if (!homeBrandMenu) return;
        if (!homeBrandMenu.hidden) {
            closeHomeBrandMenu(true);
            return;
        }
        homeBrandMenu.hidden = false;
        homeBrandMenuButton.setAttribute("aria-expanded", "true");
        homeBrandMenu.querySelector("a, button")?.focus();
    });
    homeBrandMenu?.addEventListener("click", (event) => {
        if (event.target.closest("a, [data-language], [data-sign-out]")) closeHomeBrandMenu(false);
    });
    document.addEventListener("click", (event) => {
        if (homeBrandMenu && !homeBrandMenu.hidden && !homeBrandMenu.contains(event.target) && !homeBrandMenuButton?.contains(event.target)) {
            closeHomeBrandMenu(false);
        }
    });
    shortcutScrim?.addEventListener("click", () => closeShortcutDrawer());
    webCalculatorBackButton?.addEventListener("click", () => closeWebCalculator());
    document.getElementById("web-running-save")?.addEventListener("click", saveRunningResult);
    webRunningForm?.addEventListener("input", updateRunningCalculator);
    webRunningForm?.addEventListener("change", updateRunningCalculator);
    webSwimResultForm?.addEventListener("input", updateSwimmingResult);
    webSwimResultForm?.addEventListener("change", updateSwimmingResult);
    webSwimCssForm?.addEventListener("input", updateSwimmingCss);
    webSwimCssForm?.addEventListener("change", updateSwimmingCss);
    document.getElementById("web-swim-save")?.addEventListener("click", saveSwimmingResult);
    document.querySelectorAll("[data-swim-tab]").forEach((button) => button.addEventListener("click", () => setSwimmingTab(button.dataset.swimTab)));
    webCyclingForm?.addEventListener("input", () => { cyclingHasCalculated = false; updateCyclingCalculator(); updateCyclingPower(); });
    webCyclingForm?.addEventListener("change", () => { cyclingHasCalculated = false; updateCyclingCalculator(); updateCyclingPower(); });
    webCyclingPowerForm?.addEventListener("input", updateCyclingPower);
    webCyclingPowerForm?.addEventListener("change", updateCyclingPower);
    document.getElementById("web-cycling-calculate")?.addEventListener("click", () => {
        cyclingHasCalculated = true;
        updateCyclingCalculator();
        if (!document.getElementById("web-cycling-results")?.hidden) document.getElementById("web-cycling-results")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    document.getElementById("web-cycling-save")?.addEventListener("click", saveCyclingResult);
    document.querySelectorAll("[data-cycling-tab]").forEach((button) => button.addEventListener("click", () => setCyclingTab(button.dataset.cyclingTab)));
    document.getElementById("web-strength-search")?.addEventListener("input", renderStrengthExerciseOptions);
    document.getElementById("web-strength-calculate")?.addEventListener("click", () => { void calculateStrengthLevel(); });
    document.getElementById("web-strength-edit")?.addEventListener("click", () => {
        document.getElementById("web-strength-results").hidden = true;
        webStrengthForm?.scrollIntoView({behavior:"smooth",block:"start"});
    });
    document.getElementById("web-strength-save")?.addEventListener("click", saveStrengthResult);
    document.querySelectorAll("[data-strength-population]").forEach((button) => button.addEventListener("click", () => setStrengthPopulation(button.dataset.strengthPopulation)));
    shortcutDrawer?.addEventListener("click", (event) => {
        if (event.target.closest("[data-shortcut-back]")) {
            setShortcutCalculatorPanel(false);
            shortcutDrawer.querySelector('[data-shortcut="calculators"]')?.focus();
            return;
        }
        const calculatorButton = event.target.closest("[data-open-calculator]");
        if (calculatorButton && !calculatorButton.disabled) {
            openWebCalculator(calculatorButton.dataset.openCalculator);
            return;
        }
        const button = event.target.closest("[data-shortcut]");
        if (!button) return;
        if (button.dataset.shortcut === "calculators") {
            setShortcutCalculatorPanel(true);
            shortcutCalculatorPanel.querySelector("[data-open-calculator]:not([disabled])")?.focus();
            return;
        }
        activateShortcut(button.dataset.shortcut);
    });
    webWatchScreen?.addEventListener("click", (event) => {
        if (event.target.closest("[data-watch-close]")) closeWatchPanel();
    });
    document.getElementById("web-watch-manual-steps")?.addEventListener("click", () => {
        closeWatchPanel({ clearHistory: false });
        window.history.replaceState({ ...(window.history.state || {}), pwdWatchPanel: false }, "", window.location.href);
        navigateTo("home");
        window.requestAnimationFrame(() => {
            openHomeTool("steps");
            document.getElementById("home-steps-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });
    shortcutEnergyForm?.addEventListener("input", updateShortcutCalculators);
    shortcutEnergyForm?.addEventListener("change", updateShortcutCalculators);
    document.getElementById("shortcut-1rm-form")?.addEventListener("input", updateShortcutOneRm);
    document.getElementById("shortcut-1rm-form")?.addEventListener("change", updateShortcutOneRm);

    document.querySelectorAll("[data-coach-prompt]").forEach((button) => {
        button.addEventListener("click", () => {
            if (!coachInput) return;
            const prompt = button.dataset.coachPrompt || "";
            if (!client || !activeUserId || !prompt) {
                coachInput.value = prompt;
                coachInput.focus();
                return;
            }
            void sendCoachMessage(prompt);
        });
    });

    document.querySelectorAll("[data-route]").forEach((button) => {
        button.addEventListener("click", () => navigateTo(button.dataset.route));
    });
    document.querySelectorAll("[data-route-link]").forEach((button) => {
        button.addEventListener("click", () => navigateTo(button.dataset.routeLink));
    });
    document.getElementById("profile-pro-support-chat")?.addEventListener("click", () => {
        closeProfileCompletionOffer();
        navigateTo("coach");
        document.getElementById("coach-support-tab")?.click();
    });
    clientPortalRefreshButton?.addEventListener("click", () => void loadClientPortalData());
    profileAdminUsersRefreshButton?.addEventListener("click", () => void loadAdminAccountUsers(activeUserId));
    profileAdminUsersContent?.addEventListener("input", (event) => {
        const input = event.target;
        if (!input.matches("[data-admin-user-search]")) return;
        adminAccountUserQuery = String(input.value || "");
        updateAdminUserSearchVisibility();
    });
    profileAdminUsersContent?.addEventListener("click", (event) => {
        const proButton = event.target.closest("[data-admin-pro-action]");
        if (proButton) void changeAdminUserPro(proButton);
    });
    managedMondayCloseButton?.addEventListener("click", closeManagedMondayNotice);
    managedMondayModal?.addEventListener("click", (event) => {
        if (event.target === managedMondayModal) closeManagedMondayNotice();
    });
    clientPortalContent?.addEventListener("input", (event) => {
        const input = event.target;
        if (input.id === "client-portal-pin") {
            clientPortalPin = input.value.replace(/\D/g, "").slice(0, 6);
            input.value = clientPortalPin;
            const submit = input.form?.querySelector("button[type='submit']");
            if (submit) submit.disabled = clientPortalPin.length !== 6 || clientPortalActivating;
            return;
        }
        const outputId = input.dataset?.ratingOutput;
        if (outputId) {
            const output = document.getElementById(outputId);
            if (output) output.value = input.value;
        }
        updateClientPortalReportButton();
    });
    clientPortalContent?.addEventListener("change", updateClientPortalReportButton);
    clientPortalContent?.addEventListener("submit", (event) => {
        if (event.target.matches("[data-client-portal-admin-form]")) {
            event.preventDefault();
            void submitClientPortalAdminForm(event.target);
        }
    });
    clientPortalContent?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-client-portal-action]");
        if (!button) return;
        const action = button.dataset.clientPortalAction;
        if (action === "refresh") {
            void loadClientPortalData();
        } else if (action === "save-plan") {
            void submitClientPortalAdminForm(button.closest("form[data-client-portal-admin-form='plan']"));
        } else if (["edit-report", "cancel-edit-report", "delete-report", "remove-member"].includes(action)) {
            void performClientPortalAdminAction(action, button);
        } else if (action === "back-to-members") {
            clientPortalSelectedMember = null;
            clientPortalMemberHistory = [];
            clientPortalTrainingIntake = null;
            clientPortalAdminNutritionPlanState = null;
            void loadClientPortalData();
        } else if (action === "open-member") {
            const member = clientPortalMembers.find((item) => item.user_id === button.dataset.userId);
            if (!member) return;
            clientPortalSelectedMember = member;
            clientPortalMemberHistory = [];
            clientPortalTrainingIntake = null;
            void loadClientPortalData();
        }
    });
    document.querySelectorAll("[data-sign-out]").forEach((button) => {
        button.addEventListener("click", () => void signOut());
    });
    backHomeButton?.addEventListener("click", goBackOneRoute);
    openProfileResetButton?.addEventListener("click", openProfileReset);
    openTrainingDataResetButton?.addEventListener("click", openTrainingDataReset);
    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element) || !event.target.closest("[data-open-training-data-reset]")) return;
        event.preventDefault();
        openTrainingDataReset();
    });
    document.querySelectorAll("[data-open-profile-reset]").forEach((button) => {
        button.addEventListener("click", openProfileReset);
    });
    profileAccessLink?.addEventListener("click", () => openProfileCompletionOffer("access"));
    profileCompletionCloseButton?.addEventListener("click", closeProfileCompletionOffer);
    profileCompletionContinueButton?.addEventListener("click", closeProfileCompletionOffer);
    profileCompletionModal?.addEventListener("click", (event) => {
        if (event.target === profileCompletionModal) closeProfileCompletionOffer();
    });
    openDeleteAccountButton?.addEventListener("click", openDeleteAccount);
    cancelDeleteAccountButton?.addEventListener("click", closeDeleteAccount);
    confirmDeleteAccountButton?.addEventListener("click", () => void deleteOwnAccount());
    deleteAccountConfirmation?.addEventListener("input", () => {
        deleteAccountConfirmation.value = deleteAccountConfirmation.value.toLocaleUpperCase("en-US");
        setDeleteAccountStatus();
        setDeleteAccountBusy(false);
    });
    deleteAccountUnderstood?.addEventListener("change", () => {
        setDeleteAccountStatus();
        setDeleteAccountBusy(false);
    });
    deleteAccountModal?.addEventListener("click", (event) => {
        if (event.target === deleteAccountModal) closeDeleteAccount();
    });
    cancelProfileResetButton?.addEventListener("click", closeProfileReset);
    confirmProfileResetButton?.addEventListener("click", () => void resetOwnProfile());
    cancelTrainingDataResetButton?.addEventListener("click", closeTrainingDataReset);
    confirmTrainingDataResetButton?.addEventListener("click", () => void clearTrainingData());
    trainingDataResetConfirmation?.addEventListener("input", () => {
        trainingDataResetConfirmation.value = trainingDataResetConfirmation.value.toLocaleUpperCase("pl-PL");
        setTrainingDataResetStatus();
        setTrainingDataResetBusy(false);
    });
    trainingDataResetModal?.addEventListener("click", (event) => {
        if (event.target === trainingDataResetModal) closeTrainingDataReset();
    });
    profileResetConfirmation?.addEventListener("input", () => {
        profileResetConfirmation.value = profileResetConfirmation.value.toLocaleUpperCase(currentLocale());
        setProfileResetStatus();
        setProfileResetBusy(false);
    });
    profileResetModal?.addEventListener("click", (event) => {
        if (event.target === profileResetModal) closeProfileReset();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && webWatchScreen && !webWatchScreen.hidden) {
            closeWatchPanel();
            return;
        }
        if (event.key === "Tab" && webWatchScreen && !webWatchScreen.hidden) {
            const focusable = [...webWatchScreen.querySelectorAll("button:not(.web-watch-scrim):not([disabled])")];
            const first = focusable[0];
            const last = focusable.at(-1);
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
            }
            return;
        }
        if (event.key === "Escape" && activeWebCalculator) {
            event.preventDefault();
            closeWebCalculator();
            return;
        }
        if (event.key === "Escape" && homeBrandMenu && !homeBrandMenu.hidden) {
            event.preventDefault();
            closeHomeBrandMenu(true);
            return;
        }
        if (shortcutDrawer?.classList.contains("open")) {
            if (event.key === "Escape") {
                event.preventDefault();
                closeShortcutDrawer();
                return;
            }
            if (event.key === "Tab") {
                const focusable = [...shortcutDrawer.querySelectorAll("button:not([disabled])")];
                if (focusable.length) {
                    const first = focusable[0], last = focusable.at(-1);
                    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
                    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
                }
            }
        }
        if (event.key === "Escape" && !managedMondayModal?.hidden) {
            closeManagedMondayNotice();
            return;
        }
        if (event.key === "Escape" && !mealGramsModal?.hidden) {
            closeMealGrams();
            return;
        }
        if (event.key === "Escape" && !weightEntryModal?.hidden) {
            closeWeightEntry();
            return;
        }
        if (event.key === "Escape" && !profileResetModal?.hidden) closeProfileReset();
        if (event.key === "Escape" && !trainingDataResetModal?.hidden) closeTrainingDataReset();
        if (event.key === "Escape" && !deleteAccountModal?.hidden) closeDeleteAccount();
        if (event.key === "Escape" && !profileCompletionModal?.hidden) closeProfileCompletionOffer();
    });
    window.addEventListener("popstate", (event) => {
        if (watchPanelHistoryEntry && event.state?.pwdWatchPanel !== true) {
            closeWatchPanel({ clearHistory: false });
            return;
        }
        if (webCalculatorHistoryEntry && event.state?.pwdCalculator !== activeWebCalculator) {
            closeWebCalculator({ clearHistory: false });
            return;
        }
        if (shortcutHistoryEntry && event.state?.pwdShortcutOpen !== true) {
            closeShortcutDrawer({ restoreFocus: true, clearHistory: false });
            return;
        }
        if (weightEntryHistoryEntry && event.state?.pwdOverlay !== "weight-entry") {
            closeWeightEntry({ clearHistory: false });
            return;
        } else if (!weightEntryHistoryEntry && event.state?.pwdOverlay === "weight-entry") {
            openWeightEntry({ pushHistory: false });
            return;
        }
        if (appView.hidden) return;
        const historyState = event.state || {};
        const targetPath = historyState.pwdRoute || window.location.hash.slice(1) || "home";
        const targetRoute = targetPath === "support-chat" ? "coach"
            : targetPath === "community" ? "progress"
                : targetPath.split("/")[0];
        if (currentAppRoute === "training" && targetRoute !== "training" && window.PWD_TRAINING_WEB?.handleBrowserBack?.()) {
            window.history.pushState({
                ...historyState,
                pwdRoute: "training",
                pwdRouteHistory: [...appRouteHistory],
                pwdShortcutOpen: false,
                pwdTrainingView: window.PWD_TRAINING_WEB.getNavigationSnapshot()
            }, "", "#training");
            return;
        }
        if (bodyScanOpenedFromHome && currentAppRoute === "progress" && activeProgressDestination === "body-scan" && targetPath === "progress") {
            window.history.back();
            return;
        }
        if (Array.isArray(historyState.pwdRouteHistory)) {
            appRouteHistory = [...historyState.pwdRouteHistory];
        } else if (currentAppRoute !== targetRoute && appRouteHistory.at(-1) === targetRoute) {
            appRouteHistory.pop();
        }
        if (targetRoute === currentAppRoute && targetPath === (historyState.pwdRoute || window.location.hash.slice(1) || "home")) return;
        navigateTo(targetPath, false);
    });
    window.addEventListener("hashchange", () => {
        if (!appView.hidden) {
            closeShortcutDrawer({ restoreFocus: false, clearHistory: false });
            navigateTo(window.location.hash.slice(1), false);
        }
    });
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState !== "visible") {
            stopFoodBarcodeCamera();
            stopMealVoiceInput();
        }
        if (document.visibilityState === "visible") {
            if (activeUserId) void touchInternetActivity(activeUserId);
            void refreshPremiumSnapshot();
            void refreshManagedPlanIfChanged();
        }
    });
    window.addEventListener("pagehide", () => {
        stopFoodBarcodeCamera();
        stopMealVoiceInput();
    });
    window.addEventListener("focus", () => {
        if (activeUserId) void touchInternetActivity(activeUserId);
        void refreshPremiumSnapshot();
        void refreshManagedPlanIfChanged();
    });
    window.addEventListener("pageshow", () => {
        void refreshPremiumSnapshot();
    });
    window.setInterval(() => {
        if (document.visibilityState === "visible" && !appView.hidden) void refreshPremiumSnapshot();
    }, 60_000);

    renderHomeDate();
    setHomeTool(null);
    applyLanguage(currentLanguage, { persist: false, announce: false });
    void initializeAuth();
})();
