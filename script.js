"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const data = window.ARS_DATA;
    if (!data) {
        console.error("ARS_DATA не знайдено. Перевір data.js.");
        return;
    }

    const $ = (selector, parent = document) => parent.querySelector(selector);
    const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
    const escapeHTML = (value) => String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

    const dictionary = {
        uk: {
            navHome: "Головна", navTournament: "Турнір", navGroups: "Групи", navPlayoffs: "Плей-оф", navHistory: "Історія", navAbout: "Про лігу", navChampions: "Чемпіони",
            heroDescription: "ARS LEAGUE — це місце, де кожен сезон стає новою історією, а кожен матч має значення.",
            join: "Приєднатись", currentTournament: "Актуальний турнір", currentTournamentLabel: "Поточний турнір",
            registrationLabel: "Статус", participantsNeeded: "Зараз турнірів немає", formatLabel: "Формат", groupsFormat: "Буде оголошено",
            tournamentLead: "Наразі в ARS LEAGUE немає активного турніру. Стеж за анонсами — інформацію про наступний сезон опублікуємо в Telegram.",
            registrationOpen: "НЕМАЄ АКТИВНОГО ТУРНІРУ", registrationInProgress: "Зараз турніри не проводяться",
            registrationDescription: "Наразі реєстрація на турніри не відкрита. Новий турнір буде анонсовано окремо.",
            nameLabel: "Назва", deadlineLabel: "Дедлайн", registerButton: "Зареєструватись", viewGroups: "Переглянути групи",
            registrationStatus: "Статус ліги", registrationSidebar: "ARS LEAGUE наразі між сезонами. Слідкуй за новинами, щоб не пропустити старт наступного турніру.",
            filledSlots: "Заповнено місць", participantsLabel: "Учасників", groupsLabel: "Груп", teamsPerGroup: "Команд у групі", statusLabel: "Статус", registration: "РЕЄСТРАЦІЯ",
            registeredLabel: "REGISTERED", registeredParticipants: "Зареєстровані учасники", registrationListEmpty: "Список буде поповнюватися в міру реєстрації учасників.",
            groupsTitle: "6 груп × 4 команди", groupsDescription: "Групи A–F будуть сформовані після завершення реєстрації та офіційного жеребкування.",
            groupsNote: "Поки триває набір, місця в групах зарезервовані. Після жеребкування команди з'являться тут автоматично з data.js.",
            group: "ГРУПА", waitingDraw: "Очікує жеребкування", vacantSlot: "Вільне місце",
            historyTitle: "Історія турнірів", historyDescription: "Завершені турніри ARS LEAGUE та їхні чемпіони.", tournamentLabel: "Турнір", championLabel: "Чемпіон", seasonLabel: "Сезон",
            aboutTitle: "Що таке ARS LEAGUE?", aboutLead: "Не просто Telegram-турніри. Це окрема кіберспортивна ліга, де кожен сезон має власну історію.",
            uniqueFormats: "Унікальні формати", uniqueFormatsText: "Кожен турнір створюється вручну та відрізняється від попереднього власними правилами й атмосферою.",
            liveSeason: "Живий сезон", liveSeasonText: "Учасники, групи, результати та вся ключова інформація оновлюються протягом турніру.",
            premiumAtmosphere: "Преміальна атмосфера", premiumAtmosphereText: "Мінімалістичний дизайн, офіційні анонси та максимальна увага до деталей.",
            hallOfFame: "Зал слави", hallDescription: "Тут назавжди залишаються переможці, які вже вписали свої імена в історію ARS LEAGUE.",
            announcedSoon: "Буде оголошено"
        },
        ru: {
            navHome: "Главная", navTournament: "Турнир", navGroups: "Группы", navPlayoffs: "Плей-офф", navHistory: "История", navAbout: "О лиге", navChampions: "Чемпионы",
            heroDescription: "ARS LEAGUE — это место, где каждый сезон становится новой историей, а каждый матч имеет значение.",
            join: "Присоединиться", currentTournament: "Актуальный турнир", currentTournamentLabel: "Текущий турнир",
            registrationLabel: "Статус", participantsNeeded: "Сейчас турниров нет", formatLabel: "Формат", groupsFormat: "Будет объявлен",
            tournamentLead: "Сейчас в ARS LEAGUE нет активного турнира. Следи за анонсами — информацию о следующем сезоне опубликуем в Telegram.",
            registrationOpen: "НЕТ АКТИВНОГО ТУРНИРА", registrationInProgress: "Сейчас турниры не проводятся",
            registrationDescription: "Сейчас регистрация на турниры не открыта. Новый турнир будет анонсирован отдельно.",
            nameLabel: "Название", deadlineLabel: "Дедлайн", registerButton: "Зарегистрироваться", viewGroups: "Посмотреть группы",
            registrationStatus: "Статус лиги", registrationSidebar: "ARS LEAGUE сейчас между сезонами. Следи за новостями, чтобы не пропустить старт следующего турнира.",
            filledSlots: "Заполнено мест", participantsLabel: "Участников", groupsLabel: "Групп", teamsPerGroup: "Команд в группе", statusLabel: "Статус", registration: "РЕГИСТРАЦИЯ",
            registeredLabel: "REGISTERED", registeredParticipants: "Зарегистрированные участники", registrationListEmpty: "Список будет пополняться по мере регистрации участников.",
            groupsTitle: "6 групп × 4 команды", groupsDescription: "Группы A–F будут сформированы после завершения регистрации и официальной жеребьёвки.",
            groupsNote: "Пока идёт набор, места в группах зарезервированы. После жеребьёвки команды появятся здесь автоматически из data.js.",
            group: "ГРУППА", waitingDraw: "Ожидает жеребьёвки", vacantSlot: "Свободное место",
            historyTitle: "История турниров", historyDescription: "Завершённые турниры ARS LEAGUE и их чемпионы.", tournamentLabel: "Турнир", championLabel: "Чемпион", seasonLabel: "Сезон",
            aboutTitle: "Что такое ARS LEAGUE?", aboutLead: "Не просто Telegram-турниры. Это отдельная киберспортивная лига, где у каждого сезона своя история.",
            uniqueFormats: "Уникальные форматы", uniqueFormatsText: "Каждый турнир создаётся вручную и отличается от предыдущего собственными правилами и атмосферой.",
            liveSeason: "Живой сезон", liveSeasonText: "Участники, группы, результаты и вся ключевая информация обновляются по ходу турнира.",
            premiumAtmosphere: "Премиальная атмосфера", premiumAtmosphereText: "Минималистичный дизайн, официальные анонсы и максимальное внимание к деталям.",
            hallOfFame: "Зал славы", hallDescription: "Здесь навсегда остаются победители, которые уже вписали свои имена в историю ARS LEAGUE.",
            announcedSoon: "Будет объявлено"
        }
    };

    let currentLanguage = localStorage.getItem("ars-language") === "ru" ? "ru" : "uk";
    const t = (key) => dictionary[currentLanguage][key] || key;

    function applyStaticTranslations() {
        document.documentElement.lang = currentLanguage;
        $$('[data-i18n]').forEach((element) => {
            const key = element.dataset.i18n;
            if (dictionary[currentLanguage][key]) element.textContent = dictionary[currentLanguage][key];
        });
        $$(".language-btn").forEach((button) => {
            const active = button.dataset.lang === currentLanguage;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
        document.title = currentLanguage === "ru"
            ? "ARS LEAGUE — Официальная eFootball-лига"
            : "ARS LEAGUE — Офіційна eFootball-ліга";
    }

    function renderLeagueInfo() {
        $$(".logo-text p").forEach((item) => item.textContent = data.league.subtitle);
        $$(".header-btn").forEach((link) => link.href = data.league.telegramMain);
        $$('.hero-buttons a[target="_blank"], .tournament-buttons a[target="_blank"]').forEach((link) => link.href = data.league.telegramTournament);
        const footerLeft = $(".footer-bottom p:first-child");
        const footerRight = $(".footer-bottom p:last-child");
        if (footerLeft) footerLeft.textContent = data.league.copyright;
        if (footerRight) footerRight.textContent = data.league.footerText;
    }

    function renderTournament() {
        if (data.tournament.active === false) {
            const title = "Немає активного турніру";
            $$(".current-tournament-title").forEach((el) => el.textContent = title);
            const code = $(".stat-tournament-code");
            const name = $(".stat-tournament-name");
            const reg = $(".stat-registration");
            const groups = $(".stat-groups");
            const stage = $(".current-stage");
            if (code) code.textContent = "—";
            if (name) name.textContent = title;
            if (reg) reg.textContent = "—";
            if (groups) groups.textContent = "—";
            if (stage) stage.textContent = "OFF-SEASON";
            const badge = $(".live-badge");
            if (badge) badge.textContent = t("registrationOpen");
            const cardTitle = $(".tournament-card h3");
            if (cardTitle) cardTitle.textContent = t("registrationInProgress");
            const description = $(".tournament-card > p");
            if (description) description.textContent = t("registrationDescription");
            const buttons = $(".tournament-buttons");
            if (buttons) buttons.style.display = "none";
            const deadline = $(".registration-deadline");
            if (deadline) deadline.textContent = t("announcedSoon");
            const count = $(".registration-count");
            if (count) count.textContent = "—";
            const progress = $(".registration-progress");
            if (progress) progress.style.width = "0%";
            const grid = $(".participants-grid");
            if (grid) grid.innerHTML = "";
            const empty = $(".empty-registration");
            if (empty) { empty.textContent = t("registrationDescription"); empty.style.display = "block"; }
            return;
        }
        const current = data.participants.length;
        const target = data.tournament.targetParticipants;
        const percentage = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;

        $$(".current-tournament-title").forEach((el) => el.textContent = data.tournament.name);
        const code = $(".stat-tournament-code");
        const name = $(".stat-tournament-name");
        const reg = $(".stat-registration");
        const groups = $(".stat-groups");
        const stage = $(".current-stage");
        if (code) code.textContent = data.tournament.shortName;
        if (name) name.textContent = data.tournament.name;
        if (reg) reg.textContent = `${current}/${target}`;
        if (groups) groups.textContent = `${data.tournament.groupCount}×${data.tournament.teamsPerGroup}`;
        if (stage) stage.textContent = data.hero.currentStageEnglish;

        const deadline = $(".registration-deadline");
        if (deadline) {
            deadline.textContent = data.tournament.registrationDeadline === "Буде оголошено"
                ? t("announcedSoon")
                : data.tournament.registrationDeadline;
        }

        $$(".registration-count, .sidebar-participants, .participants-count").forEach((el) => el.textContent = `${current} / ${target}`);
        const progress = $(".registration-progress");
        if (progress) progress.style.width = `${percentage}%`;

        const grid = $(".participants-grid");
        const empty = $(".empty-registration");
        if (grid) {
            grid.innerHTML = data.participants.map((player, index) => `
                <article class="participant-card">
                    <span class="participant-number">${String(index + 1).padStart(2, "0")}</span>
                    <div><strong>${escapeHTML(player.username)}</strong><p>${escapeHTML(player.club)}</p></div>
                </article>
            `).join("");
        }
        if (empty) empty.style.display = data.participants.length ? "none" : "block";
    }

    function renderGroups() {
        const container = $(".groups-grid");
        if (!container) return;

        const playerByUser = Object.fromEntries(data.participants.map((p) => [p.username, p]));
        const letters = Object.keys(data.groups);

        container.innerHTML = letters.map((letter) => {
            const teams = data.groups[letter] || [];
            const matches = (data.matches && data.matches[letter]) || [];
            const table = Object.fromEntries(teams.map((team) => [team.username, {
                ...team, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0
            }]));

            matches.forEach((match) => {
                if (!Number.isFinite(match.homeScore) || !Number.isFinite(match.awayScore)) return;
                const home = table[match.home];
                const away = table[match.away];
                if (!home || !away) return;
                home.p++; away.p++;
                home.gf += match.homeScore; home.ga += match.awayScore;
                away.gf += match.awayScore; away.ga += match.homeScore;
                if (match.homeScore > match.awayScore) { home.w++; away.l++; home.pts += 3; }
                else if (match.homeScore < match.awayScore) { away.w++; home.l++; away.pts += 3; }
                else { home.d++; away.d++; home.pts++; away.pts++; }
            });

            const standings = Object.values(table).map((x) => ({ ...x, gd: x.gf - x.ga }))
                .sort((a,b) => b.pts-a.pts || b.gd-a.gd || b.gf-a.gf || a.club.localeCompare(b.club));

            const tableRows = standings.map((team,index) => `
                <div class="standing-row">
                    <span>${index+1}</span><strong>${escapeHTML(team.club)}</strong>
                    <span>${team.p}</span><span>${team.w}</span><span>${team.d}</span><span>${team.l}</span>
                    <span>${team.gf}:${team.ga}</span><b>${team.pts}</b>
                </div>`).join("");

            const matchRows = matches.map((match) => {
                const home = playerByUser[match.home] || { club: match.home };
                const away = playerByUser[match.away] || { club: match.away };
                const played = Number.isFinite(match.homeScore) && Number.isFinite(match.awayScore);
                return `<div class="group-match"><span>${escapeHTML(home.club)}</span><strong>${played ? `${match.homeScore} : ${match.awayScore}` : '— : —'}</strong><span>${escapeHTML(away.club)}</span></div>`;
            }).join("");

            return `<article class="group-card group-card-full">
                <div class="group-card-head"><span>${t("group")}</span><strong>${escapeHTML(letter)}</strong></div>
                <div class="standing-head"><span>#</span><strong>КОМАНДА</strong><span>І</span><span>В</span><span>Н</span><span>П</span><span>Г</span><b>О</b></div>
                <div class="standing-body">${tableRows}</div>
                <div class="group-matches-title">МАТЧІ</div>
                <div class="group-matches">${matchRows}</div>
            </article>`;
        }).join("");
    }

    function renderHistory() {
        const body = $(".history-body");
        if (!body) return;
        body.innerHTML = data.history.map((item, index) => `
            <div class="history-row history-item">
                <span class="history-number">${String(index + 1).padStart(2, "0")}</span>
                <div class="history-tournament">
                    <span class="history-icon">${escapeHTML(item.icon)}</span>
                    <div><strong>${escapeHTML(currentLanguage === "ru" ? item.tournamentRu : item.tournament)}</strong><small>${escapeHTML(item.subtitle)}</small></div>
                </div>
                <strong class="history-winner">${escapeHTML(item.champion)}</strong>
                <span class="history-season">${escapeHTML(item.season)}</span>
            </div>
        `).join("");
    }

    function renderChampions() {
        const container = $(".champions");
        if (!container) return;
        container.innerHTML = data.champions.map((item) => `
            <article class="champion-card">
                <div class="champion-cup">${escapeHTML(item.icon)}</div>
                <span class="champion-season">${escapeHTML(item.season)}</span>
                <h3>${escapeHTML(item.name)}</h3>
                <p>${escapeHTML(currentLanguage === "ru" ? item.descriptionRu : item.descriptionUk)}</p>
            </article>
        `).join("");
    }



    function renderPlayoffs() {
        const bracketRoot = document.getElementById("playoffBracket");
        const note = document.getElementById("playoffNote");
        if (!bracketRoot || !data.playoffs) return;

        const playerMap = Object.fromEntries((data.participants || []).map((p) => [p.username, p]));

        const scoreText = (value) =>
            value === null || value === undefined || value === "" ? "—" : String(value);

        const resolveName = (tie, side) => {
            const username = tie?.[side];
            if (username && playerMap[username]) return playerMap[username].club;
            return tie?.[side === "home" ? "sourceHome" : "sourceAway"] || "TBD";
        };

        const resolveSeed = (tie, side) =>
            tie?.[side === "home" ? "homeSeed" : "awaySeed"] || "";

        const aggregate = (tie, side) => {
            const key = side === "home" ? "homeScore" : "awayScore";
            const a = tie?.leg1?.[key];
            const b = tie?.leg2?.[key];
            if (!Number.isFinite(a) || !Number.isFinite(b)) return "—";
            return a + b;
        };

        const teamRow = (tie, side) => {
            const seed = resolveSeed(tie, side);
            const name = resolveName(tie, side);
            const scoreKey = side === "home" ? "homeScore" : "awayScore";

            return `
                <div class="po-team-row">
                    <div class="po-team">
                        ${seed ? `<span class="po-seed">${escapeHTML(seed)}</span>` : `<span class="po-seed po-seed-muted">—</span>`}
                        <strong>${escapeHTML(name)}</strong>
                    </div>
                    <span class="po-leg">${scoreText(tie?.leg1?.[scoreKey])}</span>
                    <span class="po-leg">${scoreText(tie?.leg2?.[scoreKey])}</span>
                    <span class="po-agg">${scoreText(aggregate(tie, side))}</span>
                </div>
            `;
        };

        const tieCard = (tie, index) => `
            <article class="po-match-card">
                <div class="po-match-top">
                    <span>${escapeHTML(tie.code || `MATCH ${index + 1}`)}</span>
                    <small>TWO LEGS</small>
                </div>
                <div class="po-columns">
                    <span>TEAM</span><span>LEG 1</span><span>LEG 2</span><span>AGG</span>
                </div>
                ${teamRow(tie, "home")}
                ${teamRow(tie, "away")}
            </article>
        `;

        const roundColumn = (roundClass, englishTitle, shortTitle, matches) => `
            <section class="po-round ${roundClass}">
                <header class="po-round-title">
                    <small>${englishTitle}</small>
                    <strong>${shortTitle}</strong>
                </header>
                <div class="po-round-matches">
                    ${(matches || []).map(tieCard).join("")}
                </div>
            </section>
        `;

        bracketRoot.innerHTML = `
            ${roundColumn("po-r16", "ROUND OF 16", "1/8 FINAL", data.playoffs.roundOf16)}
            ${roundColumn("po-qf", "QUARTERFINALS", "1/4 FINAL", data.playoffs.quarterfinals)}
            ${roundColumn("po-sf", "SEMIFINALS", "1/2 FINAL", data.playoffs.semifinals)}
            ${roundColumn("po-final", "FINAL", "FINAL", data.playoffs.final)}
        `;

        if (note) {
            note.textContent = currentLanguage === "ru"
                ? data.playoffs.noteRu
                : data.playoffs.noteUk;
        }
    }

    function renderAll() {
        applyStaticTranslations();
        renderLeagueInfo();
        renderTournament();
        renderGroups();
        renderPlayoffs();
        renderHistory();
        renderChampions();
    }

    function setupLanguageSwitcher() {
        $$(".language-btn").forEach((button) => {
            button.addEventListener("click", () => {
                currentLanguage = button.dataset.lang === "ru" ? "ru" : "uk";
                localStorage.setItem("ars-language", currentLanguage);
                renderAll();
            });
        });
    }

    function setupNavigation() {
        $$('a[href^="#"]').forEach((link) => {
            link.addEventListener("click", (event) => {
                const id = link.getAttribute("href");
                const target = id && id !== "#" ? $(id) : null;
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        });
    }

    function setupScrollEffects() {
        const header = $(".main-header");
        const bar = $(".progress-bar");
        const update = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
            if (bar) bar.style.width = `${percent}%`;
            if (header) header.classList.toggle("scrolled", window.scrollY > 24);
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
    }

    setupLanguageSwitcher();
    setupNavigation();
    setupScrollEffects();
    renderAll();
});
