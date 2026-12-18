(function () {
  var LS_KEY = "ce_rev_v1_state";
  var defaultState = {
    theme: "dark",
    view: "strategie",
    ficheId: "fiche-1",
    annaleId: "cc1-2022-p1",
    qcmFilter: "all",
    qcmOnlyErrors: false,
    fcFilter: "all",
    fcIndex: 0,
    tasksDone: {},
    qcmAnswers: {},
    fcStatus: {},
    partielChecks: {},
    sessionSecLeft: 4 * 3600,
    partielSecLeft: 2 * 3600
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return Object.assign({}, defaultState);
      return Object.assign({}, defaultState, JSON.parse(raw));
    } catch (e) {
      return Object.assign({}, defaultState);
    }
  }

  var state = loadState();
  function saveState() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function formatHMS(sec) {
    var s = Math.max(0, Math.floor(sec));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    return [h, m, r].map(function (x) { return (x < 10 ? "0" : "") + x; }).join(":");
  }

  // ======================== THEME & MOBILE NAV ========================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    var btn = document.getElementById("theme-toggle");
    var mbtn = document.getElementById("mobile-theme-btn");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️ Passer en thème Clair" : "🌙 Passer en thème Sombre";
    if (mbtn) mbtn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function closeMobileMenu() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  // ======================== GLOBAL PROGRESS & TIMERS ========================
  function totalPlanTasks() {
    return window.CE_STRATEGIE.blocks.reduce(function (acc, b) { return acc + b.tasks.length; }, 0);
  }

  function updateSidebarProgress() {
    var totalT = totalPlanTasks();
    var doneT = Object.keys(state.tasksDone).filter(function (k) { return state.tasksDone[k]; }).length;
    var qCorrect = window.CE_QCM.filter(function (q) { return state.qcmAnswers[q.id] === q.ans; }).length;
    var fcMastered = Object.keys(state.fcStatus).filter(function (k) { return state.fcStatus[k] === "ok"; }).length;

    var pct = Math.round(((doneT / totalT) * 0.5 + (qCorrect / window.CE_QCM.length) * 0.3 + (fcMastered / window.CE_FLASHCARDS.length) * 0.2) * 100);
    document.getElementById("global-progress-pct").textContent = pct + "%";
    document.getElementById("global-progress-bar").style.width = pct + "%";
    document.getElementById("global-progress-sub").textContent =
      doneT + " / " + totalT + " tâches • " + qCorrect + "/" + window.CE_QCM.length + " QCM • " + fcMastered + " cartes";
  }

  var globalTimerInterval = null;
  var partielTimerInterval = null;

  function renderGlobalTimer() {
    document.getElementById("global-timer-display").textContent = formatHMS(state.sessionSecLeft);
    var running = Boolean(globalTimerInterval);
    document.getElementById("timer-status").textContent = running ? "En cours" : "En pause";
    document.getElementById("timer-status").style.color = running ? "var(--emerald)" : "var(--text-muted)";
    document.getElementById("timer-toggle").textContent = running ? "⏸ Pause" : "▶ Démarrer";
  }

  // ======================== VIEW NAVIGATION ========================
  function navigate(view, param) {
    state.view = view;
    if (view === "cours" && param) state.ficheId = param;
    if (view === "annales" && param) state.annaleId = param;
    if (view === "qcm" && param) { state.qcmFilter = param; state.qcmOnlyErrors = false; }
    if (view === "flashcards" && param) { state.fcFilter = param; state.fcIndex = 0; }
    saveState();

    document.querySelectorAll(".nav-item").forEach(function (b) {
      b.classList.toggle("active", b.dataset.view === view);
    });
    closeMobileMenu();
    renderMain();

    if (view === "simulateurs" && param) {
      setTimeout(function () {
        var el = document.getElementById(param);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  // ======================== VIEW: STRATEGIE ========================
  function renderStrategie(main) {
    var d = window.CE_STRATEGIE;
    var html =
      '<div class="page-header">' +
        '<h1 class="page-title">🎯 Plan d\'attaque 4h00 — Maximiser CC1 + CC2</h1>' +
        '<p class="page-subtitle">Tout est filtré pour l\'épreuve d\'aujourd\'hui (18/12 à 14h00) : zéro temps perdu sur le hors-programme.</p>' +
      '</div>' +

      '<div class="callout callout-red">' +
        '<div class="callout-title">🚨 ' + d.examBanner.title + '</div>' +
        '<p style="margin:4px 0 8px;">' + d.examBanner.subtitle + '</p>' +
        '<ul style="margin:0 0 0 18px;font-size:0.9rem;">' +
          d.examBanner.checklist.map(function (c) { return '<li>' + c + '</li>'; }).join("") +
        '</ul>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-title"><span>✂️ Matrice Stratégique : Quoi réviser vs Quoi Zapper aujourd\'hui</span><span class="badge badge-emerald">Gain de temps maximal</span></div>' +
        d.scopeMatrix.map(function (r) {
          return '<div class="scope-card">' +
            '<div class="scope-head">' +
              '<div><strong>' + r.part + '</strong></div>' +
              '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
                '<span class="badge badge-accent">' + r.note + '</span>' +
                '<span class="badge">' + r.weight + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="scope-cols">' +
              '<div class="scope-col scope-col-ok">' +
                '<div class="enonce-col-title" style="color:var(--emerald)">✅ AU PROGRAMME (18/12)</div>' +
                '<ul class="enonce-list">' + r.includedItems.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul>' +
              '</div>' +
              '<div class="scope-col scope-col-no">' +
                '<div class="enonce-col-title" style="color:var(--red)">🚫 EXCLU (Ne pas réviser aujourd\'hui)</div>' +
                '<ul class="enonce-list">' + r.excludedItems.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join("") +
      '</div>' +

      '<div class="card">' +
        '<div class="card-title"><span>⏱️ Planning chronométré bloc par bloc (18 tâches)</span><button class="btn btn-sm" id="reset-tasks-btn">Réinitialiser cases</button></div>' +
        d.blocks.map(function (b) {
          return '<div class="callout" style="margin-bottom:14px;">' +
            '<div class="callout-title" style="justify-content:space-between;flex-wrap:wrap;"><span>' + b.title + '</span><span class="badge ' + b.badgeClass + '">' + b.badge + '</span></div>' +
            '<p style="margin:2px 0 10px;font-size:0.86rem;color:var(--text-secondary);">' + b.goal + '</p>' +
            b.tasks.map(function (t) {
              var checked = Boolean(state.tasksDone[t.id]);
              return '<div class="task-item ' + (checked ? 'done' : '') + '" data-task-row="' + t.id + '">' +
                '<input type="checkbox" data-task-chk="' + t.id + '" ' + (checked ? 'checked' : '') + '>' +
                '<div class="task-main">' +
                  '<div class="task-title">' + t.title + '</div>' +
                  '<div class="task-meta">' + t.meta + '</div>' +
                '</div>' +
                '<button class="btn btn-sm btn-primary" data-go-view="' + t.view + '" data-go-param="' + t.param + '">Ouvrir →</button>' +
              '</div>';
            }).join("") +
          '</div>';
        }).join("") +
      '</div>' +

      '<div class="card">' +
        '<div class="card-title"><span>✍️ Ce qu\'attend Marie Catalo sur ta copie (Préambule &amp; Barèmes)</span><span class="badge badge-violet">Points faciles</span></div>' +
        '<div class="grid-2">' +
          d.methodology.map(function (m) {
            return '<div class="callout callout-accent" style="margin-bottom:0;"><div class="callout-title">' + m.title + '</div><div style="font-size:0.88rem;">' + m.detail + '</div></div>';
          }).join("") +
        '</div>' +
      '</div>';

    main.innerHTML = html;

    main.querySelectorAll("[data-task-chk]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        state.tasksDone[chk.dataset.taskChk] = chk.checked;
        saveState();
        updateSidebarProgress();
        chk.closest("[data-task-row]").classList.toggle("done", chk.checked);
      });
    });

    main.querySelectorAll("[data-go-view]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        navigate(btn.dataset.goView, btn.dataset.goParam);
      });
    });

    main.querySelector("#reset-tasks-btn").addEventListener("click", function () {
      state.tasksDone = {};
      saveState();
      updateSidebarProgress();
      renderStrategie(main);
    });
  }

  // ======================== VIEW: COURS ========================
  function renderCours(main) {
    var fiches = window.CE_COURS;
    var active = fiches.find(function (f) { return f.id === state.ficheId; }) || fiches[0];
    var shortTabs = [
      "1. Intro",
      "2. Compta & Finance (CC1)",
      "3. Formes juridiques",
      "4. Fiscalité & Défaillances",
      "5. VA & Marché (CC2)",
      "6. Circuit & Kaldor (CC2)"
    ];

    var html =
      '<div class="page-header">' +
        '<h1 class="page-title">📘 Fiches de Synthèse Ultra-Ciblées</h1>' +
        '<p class="page-subtitle">100 % du programme du 18/12 condensé en 6 fiches (CC1 : Fiches 1 à 4 • CC2 : Fiches 5 &amp; 6).</p>' +
      '</div>' +
      '<div class="tabs-bar" id="fiche-tabs">' +
        fiches.map(function (f, i) {
          return '<button class="tab-btn ' + (f.id === active.id ? 'active' : '') + '" data-fiche="' + f.id + '">' + (shortTabs[i] || f.title) + '</button>';
        }).join("") +
      '</div>' +
      '<div class="card">' +
        '<div class="card-title"><span>' + active.title + '</span><span class="badge ' + active.badgeClass + '">' + active.badge + '</span></div>' +
        '<p class="page-subtitle" style="margin-bottom:14px;">' + active.subtitle + '</p>' +
        active.html +
      '</div>';

    main.innerHTML = html;
    main.querySelectorAll("[data-fiche]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.ficheId = btn.dataset.fiche;
        saveState();
        renderCours(main);
      });
    });
  }

  // ======================== VIEW: SIMULATEURS ========================
  function renderSimulateurs(main) {
    main.innerHTML =
      '<div class="page-header">' +
        '<h1 class="page-title">🧮 Labos &amp; Simulateurs Interactifs</h1>' +
        '<p class="page-subtitle">Vérifie tes calculs de Bilan / Trésorerie / Patrimoine, Fiscalité IR vs IS, Valeur Ajoutée, Statuts et Courbes économiques.</p>' +
      '</div>' +
      '<div id="sims-root"></div>';
    window.CE_SIMULATORS.mountAll(main.querySelector("#sims-root"));
  }

  // ======================== VIEW: ANNALES ========================
  function renderAnnales(main) {
    var list = window.CE_ANNALES;
    var active = list.find(function (a) { return a.id === state.annaleId; }) || list[0];

    var html =
      '<div class="page-header">' +
        '<h1 class="page-title">📝 Annales Officielles &amp; Cas Corrigés</h1>' +
        '<p class="page-subtitle">Rédige ou prépare tes réponses au brouillon puis affiche le corrigé officiel de Marie Catalo.</p>' +
      '</div>' +
      '<div class="tabs-bar">' +
        list.map(function (a) {
          return '<button class="tab-btn ' + (a.id === active.id ? 'active' : '') + '" data-ann="' + a.id + '">' + a.badge + '</button>';
        }).join("") +
      '</div>' +
      '<div class="card">' +
        '<div class="card-title"><span>' + active.title + '</span><span class="badge ' + active.badgeClass + '">' + active.badge + '</span></div>' +
        '<div class="enonce-box"><div class="enonce-col-title">📄 Énoncé / Contexte</div>' + active.context + '</div>' +
        '<div style="margin-bottom:12px;"><button class="btn btn-sm btn-primary" id="ann-show-all">Tout afficher / masquer</button></div>' +
        active.questions.map(function (item, idx) {
          return '<div class="question-card">' +
            '<div class="question-title">' + item.q + '</div>' +
            '<button class="btn btn-sm btn-emerald" data-toggle-sol="' + idx + '">👁️ Afficher / Masquer corrigé</button>' +
            '<div class="solution-box hidden" id="ann-sol-' + idx + '">' + item.a + '</div>' +
          '</div>';
        }).join("") +
      '</div>';

    main.innerHTML = html;
    main.querySelectorAll("[data-ann]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.annaleId = b.dataset.ann;
        saveState();
        renderAnnales(main);
      });
    });
    main.querySelectorAll("[data-toggle-sol]").forEach(function (b) {
      b.addEventListener("click", function () {
        var box = main.querySelector("#ann-sol-" + b.dataset.toggleSol);
        box.classList.toggle("hidden");
      });
    });
    main.querySelector("#ann-show-all").addEventListener("click", function () {
      var boxes = main.querySelectorAll(".solution-box");
      var anyHidden = Array.from(boxes).some(function (x) { return x.classList.contains("hidden"); });
      boxes.forEach(function (x) { x.classList.toggle("hidden", !anyHidden); });
    });
  }

  // ======================== VIEW: QCM ========================
  function renderQCM(main) {
    var all = window.CE_QCM;
    var cats = [
      { id: "all", label: "Tous (45)" },
      { id: "cc1", label: "CC1 (25)" },
      { id: "cc2", label: "CC2 (20)" },
      { id: "intro", label: "Intro (5)" },
      { id: "compta", label: "Compta/Fin (10)" },
      { id: "juridique", label: "Juridique (5)" },
      { id: "fiscalite", label: "Fiscalité/Déf. (5)" },
      { id: "eco-va", label: "VA (6)" },
      { id: "eco-marche", label: "Marché (7)" },
      { id: "eco-circuit", label: "Circuit/Kaldor (7)" }
    ];

    var filtered = all.filter(function (q) {
      if (state.qcmOnlyErrors) {
        var ans = state.qcmAnswers[q.id];
        if (ans === undefined || ans === q.ans) return false;
      }
      if (state.qcmFilter === "all") return true;
      if (state.qcmFilter === "cc1") return q.note === "CC1";
      if (state.qcmFilter === "cc2") return q.note === "CC2";
      return q.cat === state.qcmFilter;
    });

    var answered = all.filter(function (q) { return state.qcmAnswers[q.id] !== undefined; }).length;
    var correct = all.filter(function (q) { return state.qcmAnswers[q.id] === q.ans; }).length;
    var errCount = all.filter(function (q) { return state.qcmAnswers[q.id] !== undefined && state.qcmAnswers[q.id] !== q.ans; }).length;

    var html =
      '<div class="page-header">' +
        '<h1 class="page-title">✅ QCM d\'Entraînement Ciblé (45 Questions)</h1>' +
        '<p class="page-subtitle">Chaque question teste une formule, une définition exacte ou un piège classique d\'annale.</p>' +
      '</div>' +
      '<div class="sticky-bar">' +
        '<div><strong>Score global :</strong> <code>' + correct + ' / ' + answered + '</code> répondus (total 45) • <span style="color:var(--red)">' + errCount + ' erreur(s)</span></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button class="btn btn-sm ' + (state.qcmOnlyErrors ? 'btn-red' : '') + '" id="qcm-err-toggle">🎯 Mes erreurs uniquement (' + errCount + ')</button>' +
          '<button class="btn btn-sm" id="qcm-reset">⟲ Tout effacer</button>' +
        '</div>' +
      '</div>' +
      '<div class="tabs-bar">' +
        cats.map(function (c) {
          return '<button class="tab-btn ' + (state.qcmFilter === c.id ? 'active' : '') + '" data-qcat="' + c.id + '">' + c.label + '</button>';
        }).join("") +
      '</div>';

    if (filtered.length === 0) {
      html += '<div class="callout callout-emerald"><div class="callout-title">Aucune question dans ce filtre !</div>Si tu avais activé « Mes erreurs uniquement », tu as corrigé toutes tes erreurs dans cette catégorie.</div>';
    } else {
      html += filtered.map(function (q, idx) {
        var chosen = state.qcmAnswers[q.id];
        var isAnswered = chosen !== undefined;
        return '<div class="qcm-card">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">' +
            '<span class="badge ' + (q.note === 'CC1' ? 'badge-red' : 'badge-emerald') + '">' + q.note + ' • ' + q.cat.toUpperCase() + '</span>' +
            '<span style="font-size:0.8rem;color:var(--text-muted)">Q' + (idx + 1) + ' (' + q.id.toUpperCase() + ')</span>' +
          '</div>' +
          '<div class="qcm-question">' + q.q + '</div>' +
          '<div class="qcm-options">' +
            q.opts.map(function (opt, oi) {
              var cls = "qcm-opt";
              if (isAnswered) {
                if (oi === q.ans) cls += " correct";
                else if (oi === chosen) cls += " wrong";
              }
              return '<button class="' + cls + '" data-qid="' + q.id + '" data-oi="' + oi + '">' +
                '<strong>' + String.fromCharCode(65 + oi) + '.</strong><span>' + opt + '</span>' +
              '</button>';
            }).join("") +
          '</div>' +
          (isAnswered ? '<div class="qcm-expl"><strong>' + (chosen === q.ans ? '✅ Exact !' : '❌ Piège :') + '</strong> ' + q.expl + '</div>' : '') +
        '</div>';
      }).join("");
    }

    main.innerHTML = html;

    main.querySelectorAll("[data-qcat]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.qcmFilter = b.dataset.qcat;
        saveState();
        renderQCM(main);
      });
    });

    main.querySelector("#qcm-err-toggle").addEventListener("click", function () {
      state.qcmOnlyErrors = !state.qcmOnlyErrors;
      saveState();
      renderQCM(main);
    });

    main.querySelector("#qcm-reset").addEventListener("click", function () {
      state.qcmAnswers = {};
      state.qcmOnlyErrors = false;
      saveState();
      updateSidebarProgress();
      renderQCM(main);
    });

    main.querySelectorAll("[data-qid]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.qcmAnswers[btn.dataset.qid] = parseInt(btn.dataset.oi, 10);
        saveState();
        updateSidebarProgress();
        renderQCM(main);
      });
    });
  }

  // ======================== VIEW: CC BLANC 2H00 ========================
  function renderPartiel(main) {
    var p = window.CE_PARTIEL;
    var score1 = 0, max1 = 0, score2 = 0, max2 = 0;

    p.sections[0].exercises.forEach(function (ex) {
      ex.items.forEach(function (it) {
        max1 += it.pts;
        if (state.partielChecks[it.id]) score1 += it.pts;
      });
    });
    p.sections[1].exercises.forEach(function (ex) {
      ex.items.forEach(function (it) {
        max2 += it.pts;
        if (state.partielChecks[it.id]) score2 += it.pts;
      });
    });

    var html =
      '<div class="page-header">' +
        '<h1 class="page-title">⏱️ ' + p.title + '</h1>' +
        '<p class="page-subtitle">' + p.subtitle + '</p>' +
      '</div>' +

      '<div class="sticky-bar">' +
        '<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;">' +
          '<div>Chrono épreuve : <code id="partiel-chrono" style="font-size:1.05rem;">' + formatHMS(state.partielSecLeft) + '</code></div>' +
          '<button class="btn btn-sm btn-primary" id="p-timer-toggle">' + (partielTimerInterval ? '⏸ Pause' : '▶ Lancer 2h00') + '</button>' +
          '<button class="btn btn-sm" id="p-timer-reset">⟲</button>' +
        '</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          '<span class="badge badge-red" style="font-size:0.86rem;">Note CC1 : ' + score1.toFixed(1) + ' / ' + max1 + '</span>' +
          '<span class="badge badge-emerald" style="font-size:0.86rem;">Note CC2 : ' + score2.toFixed(1) + ' / ' + max2 + '</span>' +
        '</div>' +
      '</div>';

    p.sections.forEach(function (sec) {
      html += '<div class="card"><div class="card-title"><span>' + sec.title + '</span><span class="badge ' + sec.badgeClass + '">' + sec.badge + '</span></div>';
      sec.exercises.forEach(function (ex) {
        html += '<div class="callout" style="margin-bottom:16px;">' +
          '<div class="callout-title">' + ex.title + '</div>' +
          '<div class="enonce-box">' + ex.enonce + '</div>' +
          ex.items.map(function (it) {
            var ok = Boolean(state.partielChecks[it.id]);
            return '<div class="question-card">' +
              '<div class="question-title" style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">' +
                '<span>' + it.q + '</span>' +
                '<span class="badge">' + it.pts + ' pts</span>' +
              '</div>' +
              '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
                '<button class="btn btn-sm btn-primary" data-psol="' + it.id + '">👁️ Voir corrigé</button>' +
                '<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.85rem;cursor:pointer;">' +
                  '<input type="checkbox" data-pchk="' + it.id + '" ' + (ok ? 'checked' : '') + '> J\'ai réussi (+' + it.pts + ' pts)' +
                '</label>' +
              '</div>' +
              '<div class="solution-box hidden" id="psol-' + it.id + '">' + it.a + '</div>' +
            '</div>';
          }).join("") +
        '</div>';
      });
      html += '</div>';
    });

    main.innerHTML = html;

    main.querySelectorAll("[data-psol]").forEach(function (b) {
      b.addEventListener("click", function () {
        main.querySelector("#psol-" + b.dataset.psol).classList.toggle("hidden");
      });
    });

    main.querySelectorAll("[data-pchk]").forEach(function (c) {
      c.addEventListener("change", function () {
        state.partielChecks[c.dataset.pchk] = c.checked;
        saveState();
        renderPartiel(main);
      });
    });

    main.querySelector("#p-timer-toggle").addEventListener("click", function () {
      if (partielTimerInterval) {
        clearInterval(partielTimerInterval);
        partielTimerInterval = null;
      } else {
        partielTimerInterval = setInterval(function () {
          if (state.partielSecLeft > 0) {
            state.partielSecLeft -= 1;
            saveState();
            var el = document.getElementById("partiel-chrono");
            if (el) el.textContent = formatHMS(state.partielSecLeft);
          }
        }, 1000);
      }
      renderPartiel(main);
    });

    main.querySelector("#p-timer-reset").addEventListener("click", function () {
      if (partielTimerInterval) {
        clearInterval(partielTimerInterval);
        partielTimerInterval = null;
      }
      state.partielSecLeft = 2 * 3600;
      saveState();
      renderPartiel(main);
    });
  }

  // ======================== VIEW: FLASHCARDS ========================
  function getFilteredCards() {
    return window.CE_FLASHCARDS.filter(function (c) {
      if (state.fcFilter === "all") return true;
      if (state.fcFilter === "revoir") return state.fcStatus[c.id] === "revoir";
      return c.cat === state.fcFilter;
    });
  }

  function renderFlashcards(main) {
    var deck = getFilteredCards();
    if (state.fcIndex >= deck.length) state.fcIndex = 0;
    var card = deck[state.fcIndex];
    var masteredCount = window.CE_FLASHCARDS.filter(function (c) { return state.fcStatus[c.id] === "ok"; }).length;

    var cPiege = window.CE_FLASHCARDS.filter(function (c) { return c.cat === "piege"; }).length;
    var cCc1 = window.CE_FLASHCARDS.filter(function (c) { return c.cat === "cc1"; }).length;
    var cCc2 = window.CE_FLASHCARDS.filter(function (c) { return c.cat === "cc2"; }).length;
    var cRev = window.CE_FLASHCARDS.filter(function (c) { return state.fcStatus[c.id] === "revoir"; }).length;

    var filters = [
      { id: "all", label: "Toutes (" + window.CE_FLASHCARDS.length + ")" },
      { id: "piege", label: "⚠️ Pièges critiques (" + cPiege + ")" },
      { id: "cc1", label: "CC1 (" + cCc1 + ")" },
      { id: "cc2", label: "CC2 (" + cCc2 + ")" },
      { id: "revoir", label: "🔄 À revoir (" + cRev + ")" }
    ];

    var html =
      '<div class="page-header">' +
        '<h1 class="page-title">🃏 Flashcards &amp; Pièges Critiques (42 Cartes)</h1>' +
        '<p class="page-subtitle">Raccourcis : <code>Espace</code> retourner • <code>← / →</code> naviguer • <code>1</code> Maîtrisée • <code>2</code> À revoir. (' + masteredCount + ' / ' + window.CE_FLASHCARDS.length + ' maîtrisées)</p>' +
      '</div>' +
      '<div class="tabs-bar">' +
        filters.map(function (f) {
          return '<button class="tab-btn ' + (state.fcFilter === f.id ? 'active' : '') + '" data-fc="' + f.id + '">' + f.label + '</button>';
        }).join("") +
      '</div>';

    if (!card) {
      html += '<div class="callout callout-emerald"><div class="callout-title">Aucune carte « À revoir » !</div>Toutes les cartes de ce filtre sont maîtrisées ou non marquées « À revoir ».</div>';
    } else {
      var st = state.fcStatus[card.id] || "";
      html +=
        '<div style="text-align:center;font-size:0.86rem;color:var(--text-secondary);">Carte ' + (state.fcIndex + 1) + ' / ' + deck.length + ' • Statut : ' +
        (st === "ok" ? '<strong style="color:var(--emerald)">Maîtrisée</strong>' : st === "revoir" ? '<strong style="color:var(--amber)">À revoir</strong>' : 'Non évaluée') + '</div>' +
        '<div class="flashcard-stage">' +
          '<div class="flashcard" id="fc-card">' +
            '<div class="flashcard-face">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                '<span class="badge ' + (card.cat === 'piege' ? 'badge-red' : 'badge-accent') + '">' + card.tag + '</span>' +
                '<span style="font-size:0.78rem;color:var(--text-muted)">Clique pour retourner</span>' +
              '</div>' +
              '<div class="flashcard-body">' + card.q + '</div>' +
              '<div style="font-size:0.78rem;color:var(--text-muted)">Recto — Question</div>' +
            '</div>' +
            '<div class="flashcard-face flashcard-back">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                '<span class="badge badge-emerald">Réponse exacte</span>' +
                '<span style="font-size:0.78rem;color:var(--text-muted)">Clique pour retourner</span>' +
              '</div>' +
              '<div class="flashcard-body">' + card.a + '</div>' +
              '<div style="font-size:0.78rem;color:var(--text-muted)">Verso — Réponse</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
          '<button class="btn" id="fc-prev">← Précédente</button>' +
          '<button class="btn btn-emerald" id="fc-ok">✅ Maîtrisée (1)</button>' +
          '<button class="btn btn-amber" id="fc-rev">🔄 À revoir (2)</button>' +
          '<button class="btn" id="fc-next">Suivante →</button>' +
        '</div>';
    }

    main.innerHTML = html;

    main.querySelectorAll("[data-fc]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.fcFilter = b.dataset.fc;
        state.fcIndex = 0;
        saveState();
        renderFlashcards(main);
      });
    });

    var cardEl = main.querySelector("#fc-card");
    if (cardEl) {
      cardEl.addEventListener("click", function () { cardEl.classList.toggle("flipped"); });
      main.querySelector("#fc-prev").addEventListener("click", function () {
        state.fcIndex = (state.fcIndex - 1 + deck.length) % deck.length;
        saveState();
        renderFlashcards(main);
      });
      main.querySelector("#fc-next").addEventListener("click", function () {
        state.fcIndex = (state.fcIndex + 1) % deck.length;
        saveState();
        renderFlashcards(main);
      });
      main.querySelector("#fc-ok").addEventListener("click", function () {
        state.fcStatus[card.id] = "ok";
        state.fcIndex = (state.fcIndex + 1) % deck.length;
        saveState();
        updateSidebarProgress();
        renderFlashcards(main);
      });
      main.querySelector("#fc-rev").addEventListener("click", function () {
        state.fcStatus[card.id] = "revoir";
        state.fcIndex = (state.fcIndex + 1) % deck.length;
        saveState();
        updateSidebarProgress();
        renderFlashcards(main);
      });
    }
  }

  // ======================== GLOSSAIRE & TOOLTIPS ACRONYMES ========================
  var ACRONYM_GLOSSARY = [
    ["VNC", "Valeur Nette Comptable = Valeur brute d'achat − Cumul des amortissements"],
    ["VP", "Valeur du Patrimoine = Biens (en VNC) + Créances + Disponibilités − Dettes (= Capitaux propres)"],
    ["CR", "Compte de Résultat = Produits − Charges sur l'exercice (film de l'activité)"],
    ["CA", "Chiffre d'Affaires = Total des ventes HT facturées sur la période"],
    ["CI", "Consommations Intermédiaires = Biens & services achetés à des tiers non financiers et détruits/transformés dans la production"],
    ["VA", "Valeur Ajoutée = Chiffre d'affaires (ou Production) − Consommations Intermédiaires"],
    ["HT", "Hors Taxes (montant avant application de la TVA, utilisé au Compte de Résultat)"],
    ["TTC", "Toutes Taxes Comprises = Prix HT × (1 + taux de TVA), payé par le consommateur final"],
    ["TVA", "Taxe sur la Valeur Ajoutée (impôt indirect sur la consommation, neutre pour l'entreprise)"],
    ["IS", "Impôt sur les Sociétés (25 % normal ; 15 % jusqu'à 42 500 € si CA ≤ 10 M€ et ≥ 75 % détenu par des personnes physiques)"],
    ["IR", "Impôt sur le Revenu (barème progressif par tranches et quotient familial)"],
    ["IRPP", "Impôt sur le Revenu des Personnes Physiques"],
    ["PP", "Personne Physique (individu, être humain, par opposition à une personne morale/société)"],
    ["PM", "Personne Morale (entité juridique distincte : société, association, coopérative)"],
    ["RAN", "Report à Nouveau (bénéfices non encore affectés ou pertes antérieures reportables)"],
    ["TNS", "Travailleur Non Salarié (EI, gérant d'EURL, gérant majoritaire de SARL : cotisations moindres, pas d'AT de base ni chômage)"],
    ["ABS", "Abus de Biens Sociaux (utilisation personnelle des fonds/biens d'une société : engage la responsabilité du dirigeant)"],
    ["BIC", "Bénéfices Industriels et Commerciaux (catégorie fiscale commerce/artisanat ; micro : abattement 71 % vente ou 50 % services)"],
    ["BNC", "Bénéfices Non Commerciaux (professions libérales ; micro : abattement 34 %)"],
    ["MDD", "Marques de Distributeurs (produits fabriqués en sous-traitance pour les grandes enseignes comme Leclerc, Carrefour)"],
    ["ESS", "Économie Sociale et Solidaire (coopératives, mutuelles, associations : utilité sociale et gestion démocratique)"],
    ["AG", "Assemblée Générale (réunion des associés/coopérateurs pour voter l'affectation du résultat et les décisions clés)"],
    ["EI", "Entreprise Individuelle (personne physique exerçant en nom propre, sans créer de société distincte)"],
    ["EURL", "Entreprise Unipersonnelle à Responsabilité Limitée (SARL à 1 seul associé ; gérant associé unique = TNS)"],
    ["SASU", "Société par Actions Simplifiée Unipersonnelle (SAS à 1 seul associé ; président = assimilé salarié)"],
    ["SARL", "Société à Responsabilité Limitée (2 à 100 associés, encadrement légal strict)"],
    ["SAS", "Société par Actions Simplifiée (≥ 2 associés, grande liberté statutaire, président = assimilé salarié)"],
    ["SA", "Société Anonyme (capital minimum 37 000 €, seule forme permettant la cotation en bourse)"],
    ["SCOP", "Société Coopérative et Participative (salariés associés majoritaires, gouvernance 1 homme = 1 voix)"],
    ["TPE", "Très Petite Entreprise (< 10 salariés selon l'INSEE ; appelée aussi micro-entreprise statistique)"],
    ["PME", "Petite et Moyenne Entreprise (10 à 249 salariés selon l'INSEE)"],
    ["ETI", "Entreprise de Taille Intermédiaire (250 à 4 999 salariés selon l'INSEE)"],
    ["GE", "Grande Entreprise (≥ 5 000 salariés selon l'INSEE)"],
    ["CPP", "Concurrence Pure et Parfaite (modèle théorique à 5 conditions : atomicité, homogénéité, fluidité, transparence, mobilité)"],
    ["PIB", "Produit Intérieur Brut (somme des valeurs ajoutées créées sur le territoire national sur 1 an)"],
    ["IPC", "Indice des Prix à la Consommation (mesure officielle de l'inflation par l'INSEE)"],
    ["BIT", "Bureau International du Travail (critères officiels du chômeur : sans emploi, disponible, en recherche active)"],
    ["SNF", "Sociétés Non Financières (entreprises produisant des biens et services marchands non financiers)"],
    ["SF", "Sociétés Financières (banques, assurances : intermédiation financière et création monétaire via le crédit)"],
    ["APU", "Administrations Publiques (État, collectivités, Sécurité sociale : services non marchands et redistribution)"],
    ["ISBLSM", "Institutions Sans But Lucratif au Service des Ménages (associations, syndicats, ONG)"],
    ["RDM", "Reste du Monde (secteur regroupant les échanges internationaux : exportations X et importations M)"]
  ];

  var ACRONYM_MAP = {};
  ACRONYM_GLOSSARY.forEach(function (pair) { ACRONYM_MAP[pair[0]] = pair[1]; });
  var ACRONYM_REGEX = new RegExp("\\b(" + ACRONYM_GLOSSARY.map(function (p) { return p[0]; }).join("|") + ")\\b", "g");
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, INPUT: 1, SELECT: 1, TEXTAREA: 1, OPTION: 1, ABBR: 1, BUTTON: 1, SVG: 1, TEXT: 1, TSPAN: 1, H1: 1, H2: 1 };

  function annotateAcronyms(container) {
    if (!container || typeof document.createTreeWalker !== "function") return;
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !ACRONYM_REGEX.test(n.nodeValue)) {
        ACRONYM_REGEX.lastIndex = 0;
        continue;
      }
      ACRONYM_REGEX.lastIndex = 0;
      var p = n.parentNode;
      var skip = false;
      while (p && p !== container) {
        if (SKIP_TAGS[String(p.nodeName).toUpperCase()]) { skip = true; break; }
        p = p.parentNode;
      }
      if (!skip) nodes.push(n);
    }
    nodes.forEach(function (textNode) {
      var text = textNode.nodeValue;
      var frag = document.createDocumentFragment();
      var lastIdx = 0;
      var m;
      ACRONYM_REGEX.lastIndex = 0;
      while ((m = ACRONYM_REGEX.exec(text)) !== null) {
        if (m.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, m.index)));
        }
        var abbr = document.createElement("abbr");
        abbr.title = ACRONYM_MAP[m[1]];
        abbr.textContent = m[1];
        frag.appendChild(abbr);
        lastIdx = ACRONYM_REGEX.lastIndex;
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      if (textNode.parentNode) textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  function renderGlossaryModal() {
    var body = document.getElementById("glossary-body");
    if (!body) return;
    body.innerHTML =
      '<p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:12px;">Astuce : partout sur le site, survole ou touche un sigle souligné en pointillés (ex. <abbr title="Valeur Nette Comptable = Valeur brute − Amortissements">VNC</abbr>) pour voir sa définition instantanément.</p>' +
      '<div class="table-wrap"><table class="data-table">' +
        '<thead><tr><th>Sigle</th><th>Signification complète &amp; formule</th></tr></thead>' +
        '<tbody>' +
          ACRONYM_GLOSSARY.map(function (p) {
            return '<tr><td><code>' + p[0] + '</code></td><td>' + p[1] + '</td></tr>';
          }).join("") +
        '</tbody>' +
      '</table></div>';
  }

  // ======================== MAIN RENDER & EVENTS ========================
  function renderMain() {
    var main = document.getElementById("main-content");
    if (state.view === "strategie") renderStrategie(main);
    else if (state.view === "cours") renderCours(main);
    else if (state.view === "simulateurs") renderSimulateurs(main);
    else if (state.view === "annales") renderAnnales(main);
    else if (state.view === "qcm") renderQCM(main);
    else if (state.view === "partiel") renderPartiel(main);
    else if (state.view === "flashcards") renderFlashcards(main);
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme();
    updateSidebarProgress();
    renderGlobalTimer();
    renderGlossaryModal();

    var mainEl = document.getElementById("main-content");
    var isAnnotating = false;
    var mainObserver = new MutationObserver(function () {
      if (isAnnotating) return;
      isAnnotating = true;
      mainObserver.disconnect();
      try {
        annotateAcronyms(mainEl);
      } finally {
        isAnnotating = false;
        mainObserver.observe(mainEl, { childList: true, subtree: true });
      }
    });
    mainObserver.observe(mainEl, { childList: true, subtree: true });

    var gModal = document.getElementById("glossary-modal");
    document.getElementById("glossary-btn").addEventListener("click", function () {
      closeMobileMenu();
      gModal.classList.remove("hidden");
    });
    document.getElementById("glossary-close").addEventListener("click", function () {
      gModal.classList.add("hidden");
    });
    gModal.addEventListener("click", function (e) {
      if (e.target === gModal) gModal.classList.add("hidden");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !gModal.classList.contains("hidden")) {
        gModal.classList.add("hidden");
      }
    });

    document.querySelectorAll(".nav-item").forEach(function (b) {
      b.addEventListener("click", function () { navigate(b.dataset.view); });
    });

    document.getElementById("theme-toggle").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });
    document.getElementById("mobile-theme-btn").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });
    document.getElementById("mobile-menu-btn").addEventListener("click", function () {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebar-backdrop").classList.add("open");
    });
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileMenu);

    document.getElementById("timer-toggle").addEventListener("click", function () {
      if (globalTimerInterval) {
        clearInterval(globalTimerInterval);
        globalTimerInterval = null;
      } else {
        globalTimerInterval = setInterval(function () {
          if (state.sessionSecLeft > 0) {
            state.sessionSecLeft -= 1;
            saveState();
            renderGlobalTimer();
          }
        }, 1000);
      }
      renderGlobalTimer();
    });

    document.getElementById("timer-reset").addEventListener("click", function () {
      if (globalTimerInterval) {
        clearInterval(globalTimerInterval);
        globalTimerInterval = null;
      }
      state.sessionSecLeft = 4 * 3600;
      saveState();
      renderGlobalTimer();
    });

    document.addEventListener("keydown", function (e) {
      if (state.view !== "flashcards") return;
      if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.code === "Space") {
        var cardEl = document.getElementById("fc-card");
        if (cardEl) { e.preventDefault(); cardEl.classList.toggle("flipped"); }
      } else if (e.code === "ArrowRight") {
        var nxt = document.getElementById("fc-next");
        if (nxt) nxt.click();
      } else if (e.code === "ArrowLeft") {
        var prv = document.getElementById("fc-prev");
        if (prv) prv.click();
      } else if (e.key === "1") {
        var ok = document.getElementById("fc-ok");
        if (ok) ok.click();
      } else if (e.key === "2") {
        var rev = document.getElementById("fc-rev");
        if (rev) rev.click();
      }
    });

    navigate(state.view);
  });
})();
