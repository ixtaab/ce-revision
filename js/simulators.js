window.CE_SIMULATORS = (function () {
  function fmtEuro(n) {
    var val = Math.round(Number(n) * 100) / 100;
    return val.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " €";
  }

  function fmtPct(n) {
    return (Math.round(Number(n) * 10) / 10).toLocaleString("fr-FR") + " %";
  }

  /* ======================================================================
     LABO 1 : SIMULATEUR COMPTABLE COMPLET (BILAN / TRESO / CR / VP)
     ====================================================================== */
  function mountLab1(root) {
    var presets = {
      annale2022: {
        label: "Annale CC1 2022-2023 (exact)",
        apport: 12000, emprunt: 10000, taux: 5, dureeEmprunt: 5,
        immo: 20000, dureeImmo: 5, achats: 15000, delaiFourn: 1,
        ventes: 30000, delaiClient: 0, autresCharges: 3500
      },
      scopti: {
        label: "Effet Scop-Ti (Crédit client 6 mois)",
        apport: 10000, emprunt: 15000, taux: 4, dureeEmprunt: 5,
        immo: 20000, dureeImmo: 5, achats: 24000, delaiFourn: 1,
        ventes: 60000, delaiClient: 6, autresCharges: 18000
      },
      cash: {
        label: "Sans emprunt ni crédit",
        apport: 25000, emprunt: 0, taux: 5, dureeEmprunt: 5,
        immo: 15000, dureeImmo: 5, achats: 12000, delaiFourn: 0,
        ventes: 28000, delaiClient: 0, autresCharges: 4000
      }
    };

    var st = Object.assign({}, presets.annale2022);

    root.innerHTML =
      '<div class="card">' +
        '<div class="card-title">' +
          '<span>🧮 Labo 1 — Simulateur Bilan, Trésorerie, Compte de Résultat &amp; Patrimoine</span>' +
          '<span class="badge badge-red">CC1 Priorité #1</span>' +
        '</div>' +
        '<p class="page-subtitle" style="margin-bottom:12px;">Modifie les paramètres (ou charge un cas type) pour voir instantanément pourquoi <strong>Résultat ≠ Trésorerie</strong> tout en vérifiant <code>Total Actif = Total Passif</code> et <code>VP fin − VP début = Résultat</code>.</p>' +
        '<div class="tabs-bar" id="sim1-presets">' +
          '<button class="btn btn-sm btn-primary" data-preset="annale2022">📌 Annale CC1 2022-2023 (exact)</button>' +
          '<button class="btn btn-sm btn-amber" data-preset="scopti">⚠️ Effet Scop-Ti (client 6 mois)</button>' +
          '<button class="btn btn-sm" data-preset="cash">💵 Tout comptant</button>' +
        '</div>' +
        '<div class="grid-4" id="sim1-inputs"></div>' +
        '<div id="sim1-output" style="margin-top:16px;"></div>' +
      '</div>';

    var fields = [
      { key: "apport", label: "Apport capital initial (€)" },
      { key: "emprunt", label: "Emprunt au 01/01 (€)" },
      { key: "taux", label: "Taux intérêt annuel (%)" },
      { key: "dureeEmprunt", label: "Durée emprunt (ans)" },
      { key: "immo", label: "Achat matériel 01/01 (€)" },
      { key: "dureeImmo", label: "Durée amortissement (ans)" },
      { key: "achats", label: "Achats marchandises N (€)" },
      { key: "delaiFourn", label: "Crédit fournisseur (mois)" },
      { key: "ventes", label: "Ventes HT de l'année N (€)" },
      { key: "delaiClient", label: "Crédit client (mois)" },
      { key: "autresCharges", label: "Autres charges payées (€)" }
    ];

    var inputsBox = root.querySelector("#sim1-inputs");
    inputsBox.innerHTML = fields.map(function (f) {
      return '<div class="input-group">' +
        '<label for="s1-' + f.key + '">' + f.label + '</label>' +
        '<input class="input-control" type="number" step="any" min="0" id="s1-' + f.key + '" value="' + st[f.key] + '">' +
      '</div>';
    }).join("");

    function readInputs() {
      fields.forEach(function (f) {
        var v = parseFloat(root.querySelector("#s1-" + f.key).value);
        st[f.key] = isNaN(v) || v < 0 ? 0 : v;
      });
    }

    function render() {
      var treso0 = st.apport + st.emprunt - st.immo;
      var vp0 = st.immo + treso0 - st.emprunt; // == apport

      var df = Math.min(12, Math.max(0, st.delaiFourn));
      var dc = Math.min(12, Math.max(0, st.delaiClient));

      var encaissements = st.ventes * (12 - dc) / 12;
      var creancesFin = st.ventes - encaissements;

      var achatsPayes = st.achats * (12 - df) / 12;
      var dettesFournFin = st.achats - achatsPayes;

      var rembCapital = (st.emprunt > 0 && st.dureeEmprunt > 0) ? st.emprunt / st.dureeEmprunt : 0;
      var interets = st.emprunt * (st.taux / 100);
      var empruntFin = Math.max(0, st.emprunt - rembCapital);

      var amortissement = (st.immo > 0 && st.dureeImmo > 0) ? st.immo / st.dureeImmo : 0;
      var immoVncFin = Math.max(0, st.immo - amortissement);

      var decaissements = achatsPayes + st.autresCharges + rembCapital + interets;
      var tresoFin = treso0 + encaissements - decaissements;

      var totalCharges = st.achats + st.autresCharges + amortissement + interets;
      var totalProduits = st.ventes;
      var resultat = totalProduits - totalCharges;

      var vpFin = immoVncFin + creancesFin + tresoFin - empruntFin - dettesFournFin;
      var checkDeltaVP = vpFin - vp0;

      var actifDispoFin = tresoFin >= 0 ? tresoFin : 0;
      var decouvertPassifFin = tresoFin < 0 ? -tresoFin : 0;

      var totalActif0 = st.immo + Math.max(0, treso0);
      var totalPassif0 = st.apport + st.emprunt + (treso0 < 0 ? -treso0 : 0);
      var totalActifFin = immoVncFin + creancesFin + actifDispoFin;
      var totalPassifFin = st.apport + resultat + empruntFin + dettesFournFin + decouvertPassifFin;

      var out = root.querySelector("#sim1-output");
      var alertTreso = tresoFin < 0
        ? '<div class="callout callout-red"><div class="callout-title">🚨 Trésorerie négative (' + fmtEuro(tresoFin) + ') : Découvert bancaire &amp; Risque de cessation de paiement !</div>Même si le résultat comptable est de <strong>' + fmtEuro(resultat) + '</strong>, le décalage des encaissements empêche de payer les échéances → l\'avance de trésorerie figure en <strong>dettes au passif</strong> (Cas Scop-Ti !).</div>'
        : "";

      out.innerHTML =
        alertTreso +
        '<div class="grid-4" style="margin-bottom:14px;">' +
          '<div class="stat-card"><div class="stat-label">Trésorerie 01/01</div><div class="stat-val" style="color:var(--accent)">' + fmtEuro(treso0) + '</div></div>' +
          '<div class="stat-card"><div class="stat-label">Trésorerie 31/12</div><div class="stat-val" style="color:' + (tresoFin >= 0 ? 'var(--emerald)' : 'var(--red)') + '">' + fmtEuro(tresoFin) + '</div></div>' +
          '<div class="stat-card"><div class="stat-label">Résultat comptable N</div><div class="stat-val" style="color:' + (resultat >= 0 ? 'var(--emerald)' : 'var(--red)') + '">' + fmtEuro(resultat) + '</div></div>' +
          '<div class="stat-card"><div class="stat-label">Patrimoine fin (VP)</div><div class="stat-val" style="color:var(--violet)">' + fmtEuro(vpFin) + '</div></div>' +
        '</div>' +

        '<div class="callout callout-accent" style="font-size:0.88rem;">' +
          '<div class="callout-title">🔍 Vérification automatique des 2 identités fondamentales</div>' +
          '• <strong>Δ Patrimoine = Résultat</strong> : VP fin (<code>' + fmtEuro(vpFin) + '</code>) − VP début (<code>' + fmtEuro(vp0) + '</code>) = <code>' + fmtEuro(checkDeltaVP) + '</code> = Résultat (<code>' + fmtEuro(resultat) + '</code>).<br>' +
          '• <strong>Écart Trésorerie vs Résultat</strong> : Variation Trésorerie = <code>' + fmtEuro(tresoFin - treso0) + '</code> vs Résultat = <code>' + fmtEuro(resultat) + '</code> → expliqué par : ' +
          '+ Amortissement non décaissé (<code>+' + fmtEuro(amortissement) + '</code>), ' +
          '− Remboursement capital emprunt (<code>−' + fmtEuro(rembCapital) + '</code>), ' +
          '− Créances clients non encaissées (<code>−' + fmtEuro(creancesFin) + '</code>), ' +
          '+ Dettes fournisseurs non payées (<code>+' + fmtEuro(dettesFournFin) + '</code>).' +
        '</div>' +

        '<div class="grid-2">' +
          '<div>' +
            '<h4 style="margin:8px 0;">1. Tableau de Trésorerie (exercice N)</h4>' +
            '<div class="table-wrap"><table class="data-table">' +
              '<tbody>' +
                '<tr><td>Trésorerie début (01/01)</td><td class="num">' + fmtEuro(treso0) + '</td></tr>' +
                '<tr><td>(+) Encaissements ventes (' + (12 - dc) + '/12)</td><td class="num">' + fmtEuro(encaissements) + '</td></tr>' +
                '<tr><td>(−) Achats marchandises payés (' + (12 - df) + '/12)</td><td class="num">−' + fmtEuro(achatsPayes) + '</td></tr>' +
                '<tr><td>(−) Autres charges payées</td><td class="num">−' + fmtEuro(st.autresCharges) + '</td></tr>' +
                '<tr><td>(−) Remboursement capital emprunt</td><td class="num">−' + fmtEuro(rembCapital) + '</td></tr>' +
                '<tr><td>(−) Intérêts payés (' + st.taux + '%)</td><td class="num">−' + fmtEuro(interets) + '</td></tr>' +
                '<tr class="row-total"><td>Trésorerie fin (31/12)</td><td class="num">' + fmtEuro(tresoFin) + '</td></tr>' +
              '</tbody>' +
            '</table></div>' +
          '</div>' +

          '<div>' +
            '<h4 style="margin:8px 0;">2. Compte de Résultat (exercice N)</h4>' +
            '<div class="table-wrap"><table class="data-table">' +
              '<thead><tr><th>Charges</th><th class="num">€</th><th>Produits</th><th class="num">€</th></tr></thead>' +
              '<tbody>' +
                '<tr><td>Achats marchandises</td><td class="num">' + fmtEuro(st.achats) + '</td><td>Ventes HT (CA)</td><td class="num">' + fmtEuro(st.ventes) + '</td></tr>' +
                '<tr><td>Autres charges</td><td class="num">' + fmtEuro(st.autresCharges) + '</td><td></td><td></td></tr>' +
                '<tr><td>Dotation amortissement</td><td class="num">' + fmtEuro(amortissement) + '</td><td></td><td></td></tr>' +
                '<tr><td>Charges financières (intérêts)</td><td class="num">' + fmtEuro(interets) + '</td><td></td><td></td></tr>' +
                '<tr><td>' + (resultat >= 0 ? '<strong>Bénéfice</strong>' : '') + '</td><td class="num">' + (resultat >= 0 ? fmtEuro(resultat) : '') + '</td><td>' + (resultat < 0 ? '<strong>Perte</strong>' : '') + '</td><td class="num">' + (resultat < 0 ? fmtEuro(-resultat) : '') + '</td></tr>' +
                '<tr class="row-total"><td>Total</td><td class="num">' + fmtEuro(Math.max(totalCharges, totalProduits)) + '</td><td>Total</td><td class="num">' + fmtEuro(Math.max(totalCharges, totalProduits)) + '</td></tr>' +
              '</tbody>' +
            '</table></div>' +
          '</div>' +
        '</div>' +

        '<div class="grid-2">' +
          '<div>' +
            '<h4 style="margin:8px 0;">3. Bilan d\'ouverture (01/01)</h4>' +
            '<div class="table-wrap"><table class="data-table">' +
              '<thead><tr><th>ACTIF</th><th class="num">€</th><th>PASSIF</th><th class="num">€</th></tr></thead>' +
              '<tbody>' +
                '<tr><td>Immo corporelle</td><td class="num">' + fmtEuro(st.immo) + '</td><td>Capital</td><td class="num">' + fmtEuro(st.apport) + '</td></tr>' +
                '<tr><td>Disponibilités</td><td class="num">' + fmtEuro(Math.max(0, treso0)) + '</td><td>Emprunt (dettes)</td><td class="num">' + fmtEuro(st.emprunt + (treso0 < 0 ? -treso0 : 0)) + '</td></tr>' +
                '<tr class="row-total"><td>Total Actif</td><td class="num">' + fmtEuro(totalActif0) + '</td><td>Total Passif</td><td class="num">' + fmtEuro(totalPassif0) + '</td></tr>' +
              '</tbody>' +
            '</table></div>' +
          '</div>' +

          '<div>' +
            '<h4 style="margin:8px 0;">4. Bilan de clôture avant affectation (31/12)</h4>' +
            '<div class="table-wrap"><table class="data-table">' +
              '<thead><tr><th>ACTIF</th><th class="num">€</th><th>PASSIF</th><th class="num">€</th></tr></thead>' +
              '<tbody>' +
                '<tr><td>Immo nette (VNC = Valeur Nette Comptable)</td><td class="num">' + fmtEuro(immoVncFin) + '</td><td>Capital</td><td class="num">' + fmtEuro(st.apport) + '</td></tr>' +
                '<tr><td>Créances clients</td><td class="num">' + fmtEuro(creancesFin) + '</td><td>Résultat exercice</td><td class="num">' + fmtEuro(resultat) + '</td></tr>' +
                '<tr><td>Disponibilités</td><td class="num">' + fmtEuro(actifDispoFin) + '</td><td>Emprunt restant</td><td class="num">' + fmtEuro(empruntFin) + '</td></tr>' +
                '<tr><td></td><td></td><td>Dettes fournisseurs' + (decouvertPassifFin > 0 ? ' + Découvert' : '') + '</td><td class="num">' + fmtEuro(dettesFournFin + decouvertPassifFin) + '</td></tr>' +
                '<tr class="row-total"><td>Total Actif</td><td class="num">' + fmtEuro(totalActifFin) + '</td><td>Total Passif</td><td class="num">' + fmtEuro(totalPassifFin) + '</td></tr>' +
              '</tbody>' +
            '</table></div>' +
          '</div>' +
        '</div>';
    }

    inputsBox.addEventListener("input", function () {
      readInputs();
      render();
    });

    root.querySelector("#sim1-presets").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-preset]");
      if (!btn) return;
      var p = presets[btn.dataset.preset];
      if (!p) return;
      st = Object.assign({}, p);
      fields.forEach(function (f) {
        root.querySelector("#s1-" + f.key).value = st[f.key];
      });
      render();
    });

    render();
  }

  /* ======================================================================
     LABO 2 : FISCALITE (IR 2026 / IS / MICRO) & VALEUR AJOUTEE (PARTAGE)
     ====================================================================== */
  function computeIR2026(revenuNet, parts) {
    var q = parts > 0 ? revenuNet / parts : revenuNet;
    var tranches = [
      { min: 0, max: 11600, rate: 0, label: "≤ 11 600 €" },
      { min: 11600, max: 29579, rate: 0.11, label: "11 601 → 29 579 €" },
      { min: 29579, max: 84577, rate: 0.30, label: "29 580 → 84 577 €" },
      { min: 84577, max: 181917, rate: 0.41, label: "84 578 → 181 917 €" },
      { min: 181917, max: Infinity, rate: 0.45, label: "> 181 917 €" }
    ];
    var imp1 = 0;
    var details = [];
    tranches.forEach(function (t) {
      var base = Math.max(0, Math.min(q, t.max) - t.min);
      var tax = base * t.rate;
      imp1 += tax;
      if (base > 0 || t.rate === 0) {
        details.push(t.label + " (" + (t.rate * 100) + "%) : " + fmtEuro(tax));
      }
    });
    return { quotient: q, imp1: imp1, total: imp1 * parts, details: details };
  }

  function mountLab2(root) {
    root.innerHTML =
      '<div class="card">' +
        '<div class="card-title">' +
          '<span>⚖️📈 Labo 2 — Calculateur Fiscalité (IR / IS / Micro) &amp; Valeur Ajoutée</span>' +
          '<span class="badge badge-emerald">CC1 + CC2</span>' +
        '</div>' +
        '<div class="tabs-bar" id="sim2-tabs">' +
          '<button class="tab-btn active" data-s2tab="fisc">🏛️ Fiscalité IR vs IS vs Micro (CC1)</button>' +
          '<button class="tab-btn" data-s2tab="va">🍰 Valeur Ajoutée &amp; Partage 5 Acteurs (CC2)</button>' +
        '</div>' +
        '<div id="sim2-fisc"></div>' +
        '<div id="sim2-va" class="hidden"></div>' +
      '</div>';

    // --- TAB FISC ---
    var fiscBox = root.querySelector("#sim2-fisc");
    fiscBox.innerHTML =
      '<div class="tabs-bar">' +
        '<button class="btn btn-sm btn-primary" id="fisc-p1">📌 TD 2026 : 50 000 € (célibataire)</button>' +
        '<button class="btn btn-sm" id="fisc-p2">👨‍👩‍👧‍👦 TD 2026 : 50 000 € (couple 2 enf., 3 parts)</button>' +
        '<button class="btn btn-sm" id="fisc-p3">🏢 TD 2026 Sujet B (CA 50 M€, pertes 20 000 €)</button>' +
        '<button class="btn btn-sm btn-amber" id="fisc-p4">📋 Annale 2022 : petit bénéfice 7 000 €</button>' +
      '</div>' +
      '<div class="grid-3" style="margin-bottom:14px;">' +
        '<div class="input-group"><label>Bénéfice avant impôt (€)</label><input id="f-ben" class="input-control" type="number" value="50000"></div>' +
        '<div class="input-group"><label>Parts quotient familial (IR)</label><input id="f-parts" class="input-control" type="number" step="0.5" min="1" value="1"></div>' +
        '<div class="input-group"><label>Pertes antérieures reportables IS (€)</label><input id="f-pertes" class="input-control" type="number" min="0" value="0"></div>' +
        '<div class="input-group"><label>Chiffre d\'affaires annuel (€)</label><input id="f-ca" class="input-control" type="number" min="0" value="120000"></div>' +
        '<div class="input-group"><label>% capital détenu par pers. physiques</label><input id="f-pp" class="input-control" type="number" min="0" max="100" value="100"></div>' +
        '<div class="input-group"><label>Régime Micro (type activité)</label>' +
          '<select id="f-micro" class="input-control">' +
            '<option value="0.71,0.01">Achat-revente BIC [Bénéfices Ind. &amp; Comm.] (abat. 71 %, lib. 1 %)</option>' +
            '<option value="0.50,0.017">Prestations services BIC (abat. 50 %, lib. 1,7 %)</option>' +
            '<option value="0.34,0.022">Activité libérale BNC [Bénéfices Non Comm.] (abat. 34 %, lib. 2,2 %)</option>' +
          '</select>' +
        '</div>' +
      '</div>' +
      '<div id="fisc-res"></div>';

    function renderFisc() {
      var ben = Math.max(0, parseFloat(fiscBox.querySelector("#f-ben").value) || 0);
      var parts = Math.max(1, parseFloat(fiscBox.querySelector("#f-parts").value) || 1);
      var pertes = Math.max(0, parseFloat(fiscBox.querySelector("#f-pertes").value) || 0);
      var ca = Math.max(0, parseFloat(fiscBox.querySelector("#f-ca").value) || 0);
      var pp = Math.max(0, Math.min(100, parseFloat(fiscBox.querySelector("#f-pp").value) || 0));
      var microVals = fiscBox.querySelector("#f-micro").value.split(",");
      var abat = parseFloat(microVals[0]);
      var txLib = parseFloat(microVals[1]);

      var ir = computeIR2026(ben, parts);
      var assietteIS = Math.max(0, ben - pertes);
      var condCA = ca <= 10000000;
      var condPP = pp >= 75;
      var eligReduit = condCA && condPP;
      var is15 = eligReduit ? Math.min(assietteIS, 42500) * 0.15 : 0;
      var is25 = eligReduit ? Math.max(0, assietteIS - 42500) * 0.25 : assietteIS * 0.25;
      var totalIS = is15 + is25;
      var resNetIS = ben - totalIS;

      var caMicroEquiv = ben / (1 - abat);
      var irLibMicro = caMicroEquiv * txLib;

      var winner = ir.total < totalIS
        ? "L'IR (" + fmtEuro(ir.total) + ") est plus avantageux que l'IS (" + fmtEuro(totalIS) + ")."
        : ir.total > totalIS
          ? "L'IS (" + fmtEuro(totalIS) + ") est plus avantageux que l'IR (" + fmtEuro(ir.total) + ")."
          : "IR et IS sont identiques (" + fmtEuro(totalIS) + ").";

      fiscBox.querySelector("#fisc-res").innerHTML =
        '<div class="grid-3">' +
          '<div class="card" style="margin-bottom:0">' +
            '<div class="card-title">1. Impôt sur le Revenu (IR 2026)</div>' +
            '<p style="margin:0 0 6px;font-size:0.86rem;">Quotient familial : <code>' + fmtEuro(ir.quotient) + '</code> / part (' + parts + ' part(s))</p>' +
            '<div style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:8px;">' + ir.details.join("<br>") + '</div>' +
            '<div class="stat-card"><div class="stat-label">IR total dû (× ' + parts + ' parts)</div><div class="stat-val" style="color:var(--accent)">' + fmtEuro(ir.total) + '</div></div>' +
          '</div>' +
          '<div class="card" style="margin-bottom:0">' +
            '<div class="card-title">2. Impôt sur les Sociétés (IS)</div>' +
            '<p style="margin:0 0 6px;font-size:0.86rem;">Assiette = <code>' + fmtEuro(ben) + ' − ' + fmtEuro(pertes) + ' = ' + fmtEuro(assietteIS) + '</code></p>' +
            '<p style="margin:0 0 6px;font-size:0.82rem;">' +
              'CA ≤ 10 M€ : ' + (condCA ? '✅ Oui' : '❌ Non') + ' | ≥ 75 % Pers. Physiques : ' + (condPP ? '✅ Oui' : '❌ Non') + '<br>' +
              '→ Taux réduit 15 % : <strong>' + (eligReduit ? 'Applicable (' + fmtEuro(is15) + ')' : 'Non applicable') + '</strong><br>' +
              '→ Taux normal 25 % : ' + fmtEuro(is25) +
            '</p>' +
            '<div class="stat-card"><div class="stat-label">IS dû / Résultat net comptable</div><div class="stat-val" style="color:var(--violet)">' + fmtEuro(totalIS) + ' <span style="font-size:0.85rem;color:var(--text-muted)">(Net : ' + fmtEuro(resNetIS) + ')</span></div></div>' +
          '</div>' +
          '<div class="card" style="margin-bottom:0">' +
            '<div class="card-title">3. Micro-entrepreneur (équivalence)</div>' +
            '<p style="margin:0 0 6px;font-size:0.86rem;">Pour obtenir un bénéfice imposable de <code>' + fmtEuro(ben) + '</code> après abattement de <strong>' + (abat * 100) + '%</strong> :</p>' +
            '<p style="margin:0 0 8px;font-size:0.84rem;"><code>CA = ' + fmtEuro(ben) + ' / ' + (1 - abat).toFixed(2) + ' = ' + fmtEuro(caMicroEquiv) + '</code></p>' +
            '<div class="stat-card"><div class="stat-label">Si option versement libératoire (' + (txLib * 100).toFixed(1) + '% CA)</div><div class="stat-val" style="color:var(--emerald)">' + fmtEuro(irLibMicro) + '</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="callout callout-emerald" style="margin-top:12px;margin-bottom:0;"><strong>Comparaison directe :</strong> ' + winner + ' <span style="font-size:0.82rem;color:var(--text-secondary)">(Note : calcul continu sur les seuils 11 600 / 29 579 / 84 577 / 181 917 €).</span></div>';
    }

    function setFiscPreset(ben, parts, pertes, ca, pp) {
      fiscBox.querySelector("#f-ben").value = ben;
      fiscBox.querySelector("#f-parts").value = parts;
      fiscBox.querySelector("#f-pertes").value = pertes;
      fiscBox.querySelector("#f-ca").value = ca;
      fiscBox.querySelector("#f-pp").value = pp;
      renderFisc();
    }
    fiscBox.querySelector("#fisc-p1").addEventListener("click", function () { setFiscPreset(50000, 1, 0, 120000, 100); });
    fiscBox.querySelector("#fisc-p2").addEventListener("click", function () { setFiscPreset(50000, 3, 0, 120000, 100); });
    fiscBox.querySelector("#fisc-p3").addEventListener("click", function () { setFiscPreset(50000, 1, 20000, 50000000, 100); });
    fiscBox.querySelector("#fisc-p4").addEventListener("click", function () { setFiscPreset(7000, 1, 0, 30000, 100); });
    fiscBox.addEventListener("input", renderFisc);
    renderFisc();

    // --- TAB VA ---
    var vaBox = root.querySelector("#sim2-va");
    vaBox.innerHTML =
      '<div class="tabs-bar">' +
        '<button class="btn btn-sm btn-primary" id="va-p1">📌 Cas Renault 2010 (en M€)</button>' +
        '<button class="btn btn-sm" id="va-p2">🏭 PME Standard (en €)</button>' +
      '</div>' +
      '<div class="grid-4" style="margin-bottom:14px;">' +
        '<div class="input-group"><label>Chiffre d\'affaires (CA)</label><input id="va-ca" class="input-control" type="number" value="32008"></div>' +
        '<div class="input-group"><label>Achats matières/march. (CI)</label><input id="va-mat" class="input-control" type="number" value="23051"></div>' +
        '<div class="input-group"><label>Autres serv. extérieurs (CI)</label><input id="va-ext" class="input-control" type="number" value="6771"></div>' +
        '<div class="input-group"><label>Salaires &amp; charges (≠ CI !)</label><input id="va-sal" class="input-control" type="number" value="2470"></div>' +
        '<div class="input-group"><label>Impôts &amp; taxes + IS (≠ CI !)</label><input id="va-imp" class="input-control" type="number" value="201"></div>' +
        '<div class="input-group"><label>Intérêts bancaires (≠ CI !)</label><input id="va-int" class="input-control" type="number" value="0"></div>' +
        '<div class="input-group"><label>Amortissements (≠ CI !)</label><input id="va-amo" class="input-control" type="number" value="0"></div>' +
        '<div class="input-group"><label>% résultat en dividendes</label><input id="va-divpct" class="input-control" type="number" min="0" max="100" value="40"></div>' +
      '</div>' +
      '<div id="va-res"></div>';

    function renderVA() {
      var ca = parseFloat(vaBox.querySelector("#va-ca").value) || 0;
      var mat = parseFloat(vaBox.querySelector("#va-mat").value) || 0;
      var ext = parseFloat(vaBox.querySelector("#va-ext").value) || 0;
      var sal = parseFloat(vaBox.querySelector("#va-sal").value) || 0;
      var imp = parseFloat(vaBox.querySelector("#va-imp").value) || 0;
      var inter = parseFloat(vaBox.querySelector("#va-int").value) || 0;
      var amo = parseFloat(vaBox.querySelector("#va-amo").value) || 0;
      var divPct = Math.max(0, Math.min(100, parseFloat(vaBox.querySelector("#va-divpct").value) || 0));

      var ci = mat + ext;
      var va = ca - ci;
      var resultat = va - sal - imp - inter - amo;
      var dividendes = resultat > 0 ? resultat * (divPct / 100) : 0;
      var reserves = resultat - dividendes;
      var conserveEntreprise = amo + reserves;

      var parts = [
        { name: "Salariés", val: sal, color: "#38bdf8" },
        { name: "État (impôts)", val: imp, color: "#fbbf24" },
        { name: "Prêteurs (intérêts)", val: inter, color: "#f87171" },
        { name: "Actionnaires (div.)", val: dividendes, color: "#a78bfa" },
        { name: "Entreprise (autofin.)", val: Math.max(0, conserveEntreprise), color: "#34d399" }
      ];
      var denom = parts.reduce(function (a, b) { return a + Math.max(0, b.val); }, 0) || 1;

      var barHtml = '<div class="stacked-bar">' + parts.map(function (p) {
        var pct = (Math.max(0, p.val) / denom) * 100;
        return pct > 0.5 ? '<div class="stacked-seg" style="width:' + pct.toFixed(1) + '%;background:' + p.color + ';" title="' + p.name + ': ' + pct.toFixed(1) + '%">' + (pct >= 9 ? pct.toFixed(0) + '%' : '') + '</div>' : '';
      }).join("") + '</div>';

      vaBox.querySelector("#va-res").innerHTML =
        '<div class="grid-4" style="margin-bottom:10px;">' +
          '<div class="stat-card"><div class="stat-label">Consommations Intermédiaires</div><div class="stat-val" style="color:var(--amber)">' + fmtEuro(ci) + '</div></div>' +
          '<div class="stat-card"><div class="stat-label">Valeur Ajoutée (CA − CI)</div><div class="stat-val" style="color:var(--emerald)">' + fmtEuro(va) + '</div></div>' +
          '<div class="stat-card"><div class="stat-label">Résultat (VA − sal/imp/int/amo)</div><div class="stat-val" style="color:' + (resultat >= 0 ? 'var(--accent)' : 'var(--red)') + '">' + fmtEuro(resultat) + '</div></div>' +
          '<div class="stat-card"><div class="stat-label">Taux de VA (VA / CA)</div><div class="stat-val">' + (ca > 0 ? fmtPct((va / ca) * 100) : '0 %') + '</div></div>' +
        '</div>' +
        barHtml +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Acteur</th><th class="num">Montant</th><th class="num">Part de VA</th></tr></thead><tbody>' +
          parts.map(function (p) {
            return '<tr><td><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:' + p.color + ';margin-right:6px;"></span>' + p.name + '</td><td class="num">' + fmtEuro(p.val) + '</td><td class="num">' + (va > 0 ? fmtPct((p.val / va) * 100) : '—') + '</td></tr>';
          }).join("") +
        '</tbody></table></div>';
    }

    vaBox.querySelector("#va-p1").addEventListener("click", function () {
      vaBox.querySelector("#va-ca").value = 32008;
      vaBox.querySelector("#va-mat").value = 23051;
      vaBox.querySelector("#va-ext").value = 6771;
      vaBox.querySelector("#va-sal").value = 2470;
      vaBox.querySelector("#va-imp").value = 201;
      vaBox.querySelector("#va-int").value = 0;
      vaBox.querySelector("#va-amo").value = 0;
      vaBox.querySelector("#va-divpct").value = 0;
      renderVA();
    });
    vaBox.querySelector("#va-p2").addEventListener("click", function () {
      vaBox.querySelector("#va-ca").value = 500000;
      vaBox.querySelector("#va-mat").value = 180000;
      vaBox.querySelector("#va-ext").value = 70000;
      vaBox.querySelector("#va-sal").value = 150000;
      vaBox.querySelector("#va-imp").value = 25000;
      vaBox.querySelector("#va-int").value = 10000;
      vaBox.querySelector("#va-amo").value = 20000;
      vaBox.querySelector("#va-divpct").value = 40;
      renderVA();
    });
    vaBox.addEventListener("input", renderVA);
    renderVA();

    root.querySelector("#sim2-tabs").addEventListener("click", function (e) {
      var b = e.target.closest("[data-s2tab]");
      if (!b) return;
      root.querySelectorAll("#sim2-tabs .tab-btn").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      var tab = b.dataset.s2tab;
      fiscBox.classList.toggle("hidden", tab !== "fisc");
      vaBox.classList.toggle("hidden", tab !== "va");
    });
  }

  /* ======================================================================
     LABO 3 : ARBRE STATUTS + CHOCS OFFRE/DEMANDE SVG + CARRE KALDOR SVG
     ====================================================================== */
  function mountLab3(root) {
    root.innerHTML =
      '<div class="grid-2">' +
        '<div class="card">' +
          '<div class="card-title"><span>🧭 Labo 3A — Arbre de décision : Statut Juridique</span><span class="badge badge-amber">CC1</span></div>' +
          '<div class="grid-2" style="margin-bottom:10px;">' +
            '<div class="input-group"><label>Nombre de propriétaires</label>' +
              '<select id="j-nb" class="input-control"><option value="1">Seul (1 personne)</option><option value="multi">À plusieurs (≥ 2)</option></select>' +
            '</div>' +
            '<div class="input-group"><label>Finalité principale</label>' +
              '<select id="j-fin" class="input-control"><option value="lucratif">Lucrative (profit / patrimoine)</option><option value="coop">Coopérative (1 homme = 1 voix)</option></select>' +
            '</div>' +
            '<div class="input-group"><label>Statut social / flexibilité</label>' +
              '<select id="j-soc" class="input-control"><option value="simple">Simple / faibles charges / micro</option><option value="tns">TNS (Travailleur Non Salarié) / cadre légal sécurisé</option><option value="assim">Assimilé salarié / grande liberté statuts</option></select>' +
            '</div>' +
            '<div class="input-group"><label>Bourse / Appel public à l\'épargne</label>' +
              '<select id="j-ape" class="input-control"><option value="non">Non (PME / startup fermée)</option><option value="oui">Oui (besoin ≥ 37 000 € capital)</option></select>' +
            '</div>' +
          '</div>' +
          '<div id="j-res" class="callout callout-emerald" style="margin-bottom:0"></div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-title"><span>📊 Labo 3B — Chocs Offre / Demande (Équilibre du marché)</span><span class="badge badge-emerald">CC2</span></div>' +
          '<div class="tabs-bar" id="od-btns">' +
            '<button class="btn btn-sm btn-primary" data-choc="base">Équilibre initial</button>' +
            '<button class="btn btn-sm" data-choc="d_up">📈 Demande ↑ (revenus ↑)</button>' +
            '<button class="btn btn-sm" data-choc="d_down">📉 Demande ↓ (TVA ↑ / crise)</button>' +
            '<button class="btn btn-sm" data-choc="o_down">🔥 Offre ↓ (coût matières ↑)</button>' +
            '<button class="btn btn-sm" data-choc="o_up">⚙️ Offre ↑ (innovation)</button>' +
          '</div>' +
          '<div id="od-svg"></div>' +
          '<div id="od-expl" style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px;"></div>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-title"><span>💠 Labo 3C — Le Carré Magique de Nicholas Kaldor (SVG)</span><span class="badge badge-emerald">CC2</span></div>' +
        '<div class="tabs-bar" id="kaldor-btns">' +
          '<button class="btn btn-sm btn-primary" data-k="ideal">✨ Carré idéal (théorique)</button>' +
          '<button class="btn btn-sm" data-k="surchauffe">🔥 Surchauffe (croissance + inflation + déficit ext.)</button>' +
          '<button class="btn btn-sm" data-k="crise">❄️ Récession / Crise (chômage ↑, croissance ↓)</button>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div id="kaldor-svg"></div>' +
          '<div id="kaldor-info"></div>' +
        '</div>' +
      '</div>';

    // --- 3A Juridique ---
    function renderJur() {
      var nb = root.querySelector("#j-nb").value;
      var fin = root.querySelector("#j-fin").value;
      var soc = root.querySelector("#j-soc").value;
      var ape = root.querySelector("#j-ape").value;

      var rec = "", expl = "";
      if (fin === "coop") {
        rec = "SCOP (ou Coopérative agricole si producteurs agricoles)";
        expl = "Propriété collective, <strong>1 homme = 1 voix</strong>, capital variable, réserves impartageables. En SCOP, les salariés sont associés majoritaires (ex : Scop-Ti, Duralex).";
      } else if (nb === "1") {
        if (soc === "simple") {
          rec = "EI sous régime Micro-entrepreneur (si CA sous seuils et peu de charges)";
          expl = "Attention : le micro-entrepreneur reste une <strong>EI</strong> (personne physique). Pas de déduction des charges réelles (abattement forfaitaire 71% / 50% / 34%).";
        } else if (soc === "tns") {
          rec = "EURL (ou EI au réel si pas de besoin de société)";
          expl = "EURL = personne morale (1 associé, responsabilité limitée aux apports, gérant associé unique = TNS [Travailleur Non Salarié], IR de base avec option IS).";
        } else {
          rec = "SASU";
          expl = "SASU = personne morale (1 associé, président assimilé salarié, souplesse statutaire, IS par défaut).";
        }
      } else {
        if (ape === "oui") {
          rec = "SA (Société Anonyme)";
          expl = "Seule forme permettant l'appel public à l'épargne (bourse). Exige un <strong>capital minimum de 37 000 €</strong>.";
        } else if (soc === "tns") {
          rec = "SARL";
          expl = "2 à 100 associés, fonctionnement très encadré par la loi (rassurant), gérant majoritaire = TNS (Travailleur Non Salarié), cession de parts soumise à agrément.";
        } else {
          rec = "SAS (Société par Actions Simplifiée)";
          expl = "≥ 2 associés, <strong>grande liberté statutaire</strong>, président assimilé salarié, actions librement cessibles (sauf clause statutaire), adaptée aux levées de fonds.";
        }
      }
      root.querySelector("#j-res").innerHTML = '<div class="callout-title">Statut recommandé : ' + rec + '</div><div>' + expl + '</div>';
    }
    ["#j-nb", "#j-fin", "#j-soc", "#j-ape"].forEach(function (sel) {
      root.querySelector(sel).addEventListener("change", renderJur);
    });
    renderJur();

    // --- 3B Offre / Demande SVG ---
    var chocs = {
      base: { dx: 0, ox: 0, msg: "À l'équilibre initial (P* = 50, Q* = 50), la quantité offerte égale exactement la quantité demandée." },
      d_up: { dx: 35, ox: 0, msg: "Hausse de la demande (revenu ↑, goût ↑) : la courbe D se déplace à droite → P* augmente et Q* augmente." },
      d_down: { dx: -35, ox: 0, msg: "Baisse de la demande (crise, hausse TVA payée par le client) : D se déplace à gauche → P* baisse et Q* baisse." },
      o_down: { dx: 0, ox: -35, msg: "Baisse de l'offre (hausse coûts matières, mauvaise récolte) : O se déplace à gauche → P* augmente et Q* baisse." },
      o_up: { dx: 0, ox: 35, msg: "Hausse de l'offre (innovation, baisse des coûts) : O se déplace à droite → P* baisse et Q* augmente." }
    };

    function renderOD(key) {
      var c = chocs[key];
      // Coordinates in SVG (width 360, height 220): origin (45, 190), plot size 280x160
      // Base Demand: Q from 0..100 => P = 100 - Q. With shift dx: P = (100 + dx) - Q => Q* = (100 + dx + 0 - ox)/2? Wait:
      // Supply: P = Q - ox => Demand: P = 100 + dx - Q => intersection Q* = (100 + dx + ox)/2, P* = (100 + dx - ox)/2
      var q0 = 50, p0 = 50;
      var q1 = (100 + c.dx + c.ox) / 2;
      var p1 = (100 + c.dx - c.ox) / 2;

      function sx(q) { return 45 + q * 2.7; }
      function sy(p) { return 185 - p * 1.55; }

      var svg = '<svg viewBox="0 0 360 215" style="width:100%;max-width:440px;background:var(--bg-code);border:1px solid var(--border);border-radius:10px;">' +
        '<line x1="45" y1="20" x2="45" y2="185" stroke="var(--text-muted)" stroke-width="1.5"/>' +
        '<line x1="45" y1="185" x2="335" y2="185" stroke="var(--text-muted)" stroke-width="1.5"/>' +
        '<text x="16" y="28" fill="var(--text-secondary)" font-size="11">Prix</text>' +
        '<text x="295" y="203" fill="var(--text-secondary)" font-size="11">Quantité</text>' +
        // Base Supply & Demand
        '<line x1="' + sx(5) + '" y1="' + sy(5) + '" x2="' + sx(95) + '" y2="' + sy(95) + '" stroke="var(--emerald)" stroke-width="2" stroke-dasharray="' + (c.ox !== 0 ? '4 4' : '0') + '" opacity="' + (c.ox !== 0 ? '0.45' : '1') + '"/>' +
        '<line x1="' + sx(5) + '" y1="' + sy(95) + '" x2="' + sx(95) + '" y2="' + sy(5) + '" stroke="var(--accent)" stroke-width="2" stroke-dasharray="' + (c.dx !== 0 ? '4 4' : '0') + '" opacity="' + (c.dx !== 0 ? '0.45' : '1') + '"/>';

      if (c.dx !== 0) {
        var dq1 = Math.max(5, 5 + c.dx), dp1 = 100 + c.dx - dq1;
        var dq2 = Math.min(95, 95 + c.dx), dp2 = 100 + c.dx - dq2;
        svg += '<line x1="' + sx(dq1) + '" y1="' + sy(dp1) + '" x2="' + sx(dq2) + '" y2="' + sy(dp2) + '" stroke="var(--accent)" stroke-width="2.6"/>';
      }
      if (c.ox !== 0) {
        var oq1 = Math.max(5, 5 + c.ox), op1 = oq1 - c.ox;
        var oq2 = Math.min(95, 95 + c.ox), op2 = oq2 - c.ox;
        svg += '<line x1="' + sx(oq1) + '" y1="' + sy(op1) + '" x2="' + sx(oq2) + '" y2="' + sy(op2) + '" stroke="var(--emerald)" stroke-width="2.6"/>';
      }

      svg +=
        '<circle cx="' + sx(q0) + '" cy="' + sy(p0) + '" r="4" fill="var(--text-muted)"/>' +
        '<circle cx="' + sx(q1) + '" cy="' + sy(p1) + '" r="5.5" fill="var(--amber)"/>' +
        '<text x="' + (sx(q1) + 8) + '" y="' + (sy(p1) - 6) + '" fill="var(--amber)" font-size="11" font-weight="700">E* (P=' + p1.toFixed(0) + ', Q=' + q1.toFixed(0) + ')</text>' +
        '<text x="275" y="42" fill="var(--emerald)" font-size="11" font-weight="700">Offre (O)</text>' +
        '<text x="255" y="162" fill="var(--accent)" font-size="11" font-weight="700">Demande (D)</text>' +
        '</svg>';

      root.querySelector("#od-svg").innerHTML = svg;
      root.querySelector("#od-expl").innerHTML = "<strong>Effet :</strong> " + c.msg;
    }

    root.querySelector("#od-btns").addEventListener("click", function (e) {
      var b = e.target.closest("[data-choc]");
      if (!b) return;
      renderOD(b.dataset.choc);
    });
    renderOD("base");

    // --- 3C Kaldor SVG ---
    var kaldors = {
      ideal: {
        name: "Carré idéal (théorique — impossible simultanément)",
        vals: { crois: 0.9, prix: 0.9, emploi: 0.9, ext: 0.9 },
        stats: ["Croissance PIB : +4 %", "Inflation : ~1,5 %", "Chômage : ~3 %", "Solde commercial : +2 % PIB"],
        note: "Kaldor démontre qu'atteindre ces 4 sommets simultanément est impossible : forte croissance et plein emploi créent des tensions sur les prix (inflation) et attirent des importations."
      },
      surchauffe: {
        name: "Surchauffe économique (demande trop forte)",
        vals: { crois: 0.85, prix: 0.28, emploi: 0.8, ext: 0.32 },
        stats: ["Croissance PIB : +3,5 % (forte)", "Inflation : +6 % (dérive des prix !)", "Chômage : 4,5 % (faible)", "Balance commerciale : déficitaire (−3 % PIB)"],
        note: "L'économie tourne à plein régime (croissance & emploi bons), mais la demande excessive provoque inflation et hausse des importations."
      },
      crise: {
        name: "Crise / Récession",
        vals: { crois: 0.2, prix: 0.78, emploi: 0.25, ext: 0.55 },
        stats: ["Croissance PIB : −1,5 % (récession)", "Inflation : +0,5 % (désinflation / risque déflation)", "Chômage : 11 % (chômage conjoncturel ↑)", "Solde extérieur : ~0 % (importations ↓)"],
        note: "La chute d'activité fait monter le chômage conjoncturel et ralentit les prix (jusqu'au risque de déflation si les ménages reportent leurs achats)."
      }
    };

    function renderKaldor(k) {
      var d = kaldors[k];
      var cx = 170, cy = 120, r = 82;
      // 4 axes: Top (Croissance), Right (Stabilité prix), Bottom (Plein emploi), Left (Équilibre extérieur)
      var p1 = [cx, cy - r * d.vals.crois];
      var p2 = [cx + r * d.vals.prix, cy];
      var p3 = [cx, cy + r * d.vals.emploi];
      var p4 = [cx - r * d.vals.ext, cy];
      var pts = [p1, p2, p3, p4].map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");

      root.querySelector("#kaldor-svg").innerHTML =
        '<svg viewBox="0 0 340 240" style="width:100%;max-width:400px;background:var(--bg-code);border:1px solid var(--border);border-radius:10px;">' +
          '<polygon points="' + cx + ',' + (cy - r) + ' ' + (cx + r) + ',' + cy + ' ' + cx + ',' + (cy + r) + ' ' + (cx - r) + ',' + cy + '" fill="none" stroke="var(--border-strong)" stroke-dasharray="3 3"/>' +
          '<line x1="' + (cx - r) + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="var(--border)" stroke-width="1"/>' +
          '<line x1="' + cx + '" y1="' + (cy - r) + '" x2="' + cx + '" y2="' + (cy + r) + '" stroke="var(--border)" stroke-width="1"/>' +
          '<polygon points="' + pts + '" fill="rgba(56, 189, 248, 0.25)" stroke="var(--accent)" stroke-width="2.5"/>' +
          '<text x="' + cx + '" y="22" text-anchor="middle" fill="var(--emerald)" font-size="11" font-weight="700">Croissance (PIB ↑)</text>' +
          '<text x="332" y="' + (cy + 4) + '" text-anchor="end" fill="var(--amber)" font-size="11" font-weight="700">Stabilité prix</text>' +
          '<text x="' + cx + '" y="224" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">Plein emploi (Chômage ↓)</text>' +
          '<text x="8" y="' + (cy + 4) + '" text-anchor="start" fill="var(--violet)" font-size="11" font-weight="700">Éq. extérieur</text>' +
        '</svg>';

      root.querySelector("#kaldor-info").innerHTML =
        '<div class="callout callout-accent" style="margin-bottom:0">' +
          '<div class="callout-title">' + d.name + '</div>' +
          '<ul style="margin:6px 0 8px 18px;font-size:0.88rem;">' + d.stats.map(function (s) { return '<li>' + s + '</li>'; }).join("") + '</ul>' +
          '<p style="margin:0;font-size:0.85rem;color:var(--text-secondary);">' + d.note + '</p>' +
        '</div>';
    }

    root.querySelector("#kaldor-btns").addEventListener("click", function (e) {
      var b = e.target.closest("[data-k]");
      if (!b) return;
      renderKaldor(b.dataset.k);
    });
    renderKaldor("ideal");
  }

  return {
    mountAll: function (container) {
      container.innerHTML =
        '<div id="sim-1"></div>' +
        '<div id="sim-2"></div>' +
        '<div id="sim-3"></div>';
      mountLab1(container.querySelector("#sim-1"));
      mountLab2(container.querySelector("#sim-2"));
      mountLab3(container.querySelector("#sim-3"));
    }
  };
})();
