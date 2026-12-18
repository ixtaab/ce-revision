window.CE_PARTIEL = {
  title: "CC Blanc 2h00 — Sujet n° 2 inédit (CC1 + CC2)",
  subtitle: "Nouveau sujet d'entraînement avec données différentes et barème complet (CC1 /20 + CC2 /20) dans les conditions exactes d'aujourd'hui (2h00, sans document, calculatrice collège uniquement).",
  durationSec: 7200,
  sections: [
    {
      id: "cc1",
      title: "PARTIE CC1 (/20) — Introduction, Comptabilité/Finance & Juridique (1h10 conseillée)",
      badge: "Note CC1",
      badgeClass: "badge-red",
      exercises: [
        {
          id: "ex1",
          title: "Exercice 1 (11 pts) — Cas chiffré « Café-Loire Négoce »",
          enonce:
            '<div class="enonce-lead">Le 01/01/N, un entrepreneur démarre l\'Entreprise Individuelle (EI) <strong>Café-Loire Négoce</strong> (achat-revente de café en grains et machines, <span class="val-chip">2 salariés</span>). Pays sans TVA, aucun prélèvement personnel durant l\'exercice N.</div>' +
            '<div class="enonce-grid">' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">📅 Opérations de départ (01/01/N)</div>' +
                '<ul class="enonce-list">' +
                  '<li><strong>Apport personnel en banque :</strong> <span class="val-chip">18 000 €</span></li>' +
                  '<li><strong>Emprunt bancaire :</strong> <span class="val-chip">16 000 €</span> sur <span class="val-chip">4 ans</span> (remboursement constant + intérêts <span class="val-chip">5 %/an</span> prélevés le 31/12/N)</li>' +
                  '<li><strong>Camionnette + matériel (comptant) :</strong> <span class="val-chip">24 000 €</span>, amortis linéairement sur <span class="val-chip">4 ans</span></li>' +
                '</ul>' +
              '</div>' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">🔄 Opérations de l\'année N</div>' +
                '<ul class="enonce-list">' +
                  '<li><strong>Achats de marchandises :</strong> <span class="val-chip">36 000 €</span> (tout revendu, crédit fournisseur <span class="val-chip">2 mois</span>)</li>' +
                  '<li><strong>Ventes de marchandises :</strong> <span class="val-chip">72 000 €</span> (crédit client <span class="val-chip">1 mois</span>)</li>' +
                  '<li><strong>Autres charges payées comptant :</strong> <span class="val-chip">9 000 €</span> (carburant, assurance, télécoms)</li>' +
                '</ul>' +
              '</div>' +
            '</div>',
          items: [
            {
              id: "cc1_v2_q1",
              pts: 1.5,
              q: "1. Caractérisez le TYPE d'entreprise présentée (attention au piège : type d'entreprise ≠ statut juridique).",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Taille :</strong> <strong>TPE</strong> (Très Petite Entreprise, &lt; 10 salariés selon l\'INSEE).</li>' +
                  '<li><strong>Secteur d\'activité :</strong> <strong>secteur tertiaire</strong> (activité de négoce / commerce sans transformation).</li>' +
                  '<li><strong>Finalité :</strong> <strong>entreprise au sens strict (lucrative)</strong>, visant l\'enrichissement de son propriétaire, avec une production marchande (prix couvrant &gt; 50 % des coûts).</li>' +
                  '<li><strong>Champ géographique :</strong> local / régional.</li>' +
                '</ul>'
            },
            {
              id: "cc1_v2_q2",
              pts: 2.5,
              q: "2. Calculez la Trésorerie et la Valeur du Patrimoine (VP) au 01/01/N et dressez le Bilan d'ouverture.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Trésorerie au 01/01/N :</strong> <code>18 000 (apport) + 16 000 (emprunt) − 24 000 (véhicule/matériel) = 10 000 €</code></li>' +
                  '<li><strong>VP au 01/01/N :</strong> <code>24 000 (biens) + 10 000 (argent) − 16 000 (dettes) = 18 000 €</code> (= capital individuel)</li>' +
                '</ul>' +
                '<div class="table-wrap"><table class="data-table">' +
                  '<thead><tr><th>ACTIF au 01/01/N</th><th class="num">€</th><th>PASSIF au 01/01/N</th><th class="num">€</th></tr></thead>' +
                  '<tbody>' +
                    '<tr><td>Actif immobilisé (Matériel &amp; véhicule)</td><td class="num">24 000</td><td>Capital individuel</td><td class="num">18 000</td></tr>' +
                    '<tr><td>Actif circulant (Disponibilités)</td><td class="num">10 000</td><td>Dettes (Emprunt)</td><td class="num">16 000</td></tr>' +
                    '<tr class="row-total"><td>Total Actif</td><td class="num">34 000</td><td>Total Passif</td><td class="num">34 000</td></tr>' +
                  '</tbody>' +
                '</table></div>'
            },
            {
              id: "cc1_v2_q3",
              pts: 2,
              q: "3. Établissez le tableau de Trésorerie de l'exercice N et calculez le niveau de trésorerie au 31/12/N.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Encaissements ventes (crédit client 1 mois) :</strong> <code>11/12 × 72 000 = 66 000 €</code> <em>(reste 6 000 € en créances clients)</em>.</li>' +
                  '<li><strong>Décaissements achats (crédit fournisseur 2 mois) :</strong> <code>10/12 × 36 000 = 30 000 €</code> <em>(reste 6 000 € en dettes fournisseurs)</em>.</li>' +
                  '<li><strong>Échéance emprunt :</strong> remboursement capital <code>16 000 / 4 = 4 000 €</code> + intérêts <code>16 000 × 5 % = 800 €</code>.</li>' +
                '</ul>' +
                '<div class="table-wrap"><table class="data-table">' +
                  '<thead><tr><th>Tableau de Trésorerie (Exercice N)</th><th class="num">€</th></tr></thead>' +
                  '<tbody>' +
                    '<tr><td>Trésorerie début (01/01/N)</td><td class="num">10 000</td></tr>' +
                    '<tr><td>(+) Encaissements ventes (11/12)</td><td class="num">+ 66 000</td></tr>' +
                    '<tr><td>(−) Achats payés (10/12)</td><td class="num">− 30 000</td></tr>' +
                    '<tr><td>(−) Autres charges payées</td><td class="num">− 9 000</td></tr>' +
                    '<tr><td>(−) Remboursement capital emprunt</td><td class="num">− 4 000</td></tr>' +
                    '<tr><td>(−) Intérêts emprunt (5 %)</td><td class="num">− 800</td></tr>' +
                    '<tr class="row-total"><td>Trésorerie fin (31/12/N)</td><td class="num">32 200 €</td></tr>' +
                  '</tbody>' +
                '</table></div>'
            },
            {
              id: "cc1_v2_q4",
              pts: 2,
              q: "4. Calculez l'amortissement annuel puis établissez le Compte de Résultat de l'exercice N (avant impôt).",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Amortissement linéaire :</strong> <code>24 000 / 4 = 6 000 €</code> (Valeur Nette Comptable / VNC au 31/12/N = <code>18 000 €</code>).</li>' +
                '</ul>' +
                '<div class="table-wrap"><table class="data-table">' +
                  '<thead><tr><th>CHARGES (Exercice N)</th><th class="num">€</th><th>PRODUITS (Exercice N)</th><th class="num">€</th></tr></thead>' +
                  '<tbody>' +
                    '<tr><td>Achats de marchandises</td><td class="num">36 000</td><td>Ventes de marchandises</td><td class="num">72 000</td></tr>' +
                    '<tr><td>Autres charges externes</td><td class="num">9 000</td><td></td><td></td></tr>' +
                    '<tr><td>Dotation aux amortissements</td><td class="num">6 000</td><td></td><td></td></tr>' +
                    '<tr><td>Charges financières (intérêts)</td><td class="num">800</td><td></td><td></td></tr>' +
                    '<tr><td><strong>Bénéfice (solde créditeur)</strong></td><td class="num"><strong>20 200</strong></td><td></td><td></td></tr>' +
                    '<tr class="row-total"><td>Total Charges</td><td class="num">72 000</td><td>Total Produits</td><td class="num">72 000</td></tr>' +
                  '</tbody>' +
                '</table></div>' +
                '<div class="sol-final">✅ Résultat comptable avant impôt = 72 000 − 51 800 = +20 200 € (bénéfice).</div>'
            },
            {
              id: "cc1_v2_q5",
              pts: 1.5,
              q: "5. Calculez la Valeur du Patrimoine au 31/12/N, vérifiez le Résultat et l'équilibre du Bilan de clôture.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Actif fin :</strong> Immo en Valeur Nette Comptable (VNC) <code>18 000</code> + Créances clients <code>6 000</code> + Disponibilités <code>32 200</code> = <strong>56 200 €</strong>.</li>' +
                  '<li><strong>Dettes fin :</strong> Emprunt restant (<code>16 000 − 4 000 = 12 000</code>) + Dettes fournisseurs <code>6 000</code> = <strong>18 000 €</strong>.</li>' +
                  '<li><strong>VP au 31/12/N :</strong> <code>56 200 − 18 000 = 38 200 €</code>.</li>' +
                '</ul>' +
                '<div class="sol-final">✅ Vérification : VP fin (38 200) − VP début (18 000) = +20 200 € = Résultat ! Total Passif = 18 000 + 20 200 + 12 000 + 6 000 = 56 200 € = Total Actif.</div>'
            },
            {
              id: "cc1_v2_q6",
              pts: 1.5,
              q: "6. Expliquez pourquoi la Trésorerie a augmenté de +22 200 € (32 200 − 10 000) alors que le Résultat est de +20 200 €, et précisez ce qui garantit une « image juste et fidèle ».",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Décomposition exacte de l\'écart (+2 000 €) :</strong>' +
                    '<br><code>+6 000 €</code> (amortissement non décaissé) <code>− 4 000 €</code> (remboursement capital emprunt hors Compte de Résultat) <code>− 6 000 €</code> (créances clients non encaissées) <code>+ 6 000 €</code> (dettes fournisseurs non payées) = <strong>+2 000 €</strong>.' +
                  '</li>' +
                  '<li><strong>Image juste et fidèle :</strong> exige l\'enregistrement de <em>toutes</em> les opérations d\'inventaire de fin d\'exercice : inventaire des <strong>stocks</strong> ET constatation des <strong>amortissements</strong>.</li>' +
                '</ul>'
            }
          ]
        },
        {
          id: "ex2",
          title: "Exercice 2 (9 pts) — Fiscalité (IR / IS), Statuts & Défaillances",
          enonce:
            '<div class="enonce-lead">Deux situations fiscales &amp; juridiques indépendantes à traiter avec précision :</div>' +
            '<div class="enonce-grid">' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">🏛️ Situation A : EI Café-Loire Négoce</div>' +
                '<ul class="enonce-list">' +
                  '<li>Bénéfice année N : <span class="val-chip">20 200 €</span></li>' +
                  '<li>Dirigeant célibataire (<span class="val-chip">1 part</span>, sans autre revenu)</li>' +
                  '<li>Barème IR 2026 : 0 % ≤ 11 600 € ; 11 % de 11 601 à 29 579 €</li>' +
                '</ul>' +
              '</div>' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">🏢 Situation B : SARL Loire-Équipement (IS)</div>' +
                '<ul class="enonce-list">' +
                  '<li>Chiffre d\'affaires : <span class="val-chip">180 000 €</span> (capital 100 % personnes physiques)</li>' +
                  '<li>Résultat avant impôt : <span class="val-chip">60 000 €</span></li>' +
                  '<li>Hypothèse 2 : Report à nouveau négatif de <span class="val-chip">25 000 €</span></li>' +
                '</ul>' +
              '</div>' +
            '</div>',
          items: [
            {
              id: "cc1_v2_q7",
              pts: 3,
              q: "7. (a) Pour l'EI (20 200 €), comparez IR vs option IS. (b) Pour la SARL (60 000 €), calculez l'IS et le résultat net sans pertes antérieures, puis avec 25 000 € de pertes reportables.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>(a) EI à 20 200 € :</strong>' +
                    '<ul>' +
                      '<li><strong>IR (1 part) :</strong> 0 à 11 600 € = 0 € ; <code>(20 200 − 11 600) × 11 % = 946 €</code> <em>(945,89 € avec borne 11 601)</em>.</li>' +
                      '<li><strong>Option IS (15 %) :</strong> <code>20 200 × 15 % = 3 030 €</code> → l\'<strong>IR reste nettement plus avantageux</strong>.</li>' +
                    '</ul>' +
                  '</li>' +
                  '<li><strong>(b) SARL à 60 000 € (CA ≤ 10 M€ &amp; ≥ 75 % détenus par des personnes physiques → taux réduit 15 % jusqu\'à 42 500 €) :</strong>' +
                    '<ul>' +
                      '<li><strong>Sans pertes antérieures :</strong> <code>42 500 × 15 % (6 375) + 17 500 × 25 % (4 375) = 10 750 €</code> → Résultat net = <strong>49 250 €</strong>.</li>' +
                      '<li><strong>Avec 25 000 € de pertes reportables :</strong> Assiette = <code>60 000 − 25 000 = 35 000 €</code> → tout dans la tranche 15 % : <code>IS = 35 000 × 15 % = 5 250 €</code> → Résultat net = <code>60 000 − 5 250 = 54 750 €</code>.</li>' +
                    '</ul>' +
                  '</li>' +
                '</ul>'
            },
            {
              id: "cc1_v2_q8",
              pts: 3,
              q: "8. Pour livrer le café à vélo à Nantes, la société envisage de faire appel à des livreurs auto-entrepreneurs travaillant exclusivement pour elle, à horaires et tarifs imposés via une appli. Quels risques juridiques ? Comparez aussi brièvement SARL, SAS et SA.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Risque de « salarié déguisé » :</strong> le régime micro-entrepreneur est un régime simplifié de l\'EI qui ne doit pas masquer un contrat de travail. Face à des <strong>directives</strong>, un <strong>contrôle</strong> permanent et un pouvoir de <strong>sanction</strong> (lien de subordination), le juge peut requalifier la relation en contrat de travail (rappel de cotisations patronales + droits salariés). De plus, le micro-entrepreneur paie charges/impôt sur son CA sans déduire ses charges réelles.</li>' +
                  '<li><strong>SARL vs SAS vs SA :</strong> <strong>SARL</strong> (2–100 associés, encadrement légal strict, gérant majoritaire = TNS [Travailleur Non Salarié]) ; <strong>SAS</strong> (≥ 2 associés, grande liberté statutaire, président assimilé salarié) ; <strong>SA</strong> (capital min. <strong>37 000 €</strong>, seule forme autorisant l\'appel public à l\'épargne / bourse).</li>' +
                '</ul>'
            },
            {
              id: "cc1_v2_q9",
              pts: 3,
              q: "9. Un gros client fait défaut : la trésorerie devient négative (−3 800 €) alors que les dettes fournisseurs de 6 000 € arrivent à échéance. Où apparaît ce découvert au bilan ? Expliquez cessation de paiement, redressement vs liquidation et les limites à la responsabilité limitée.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Au Bilan :</strong> une trésorerie négative (découvert bancaire) figure au <strong>Passif dans les Dettes</strong> (jamais en négatif à l\'Actif).</li>' +
                  '<li><strong>Cessation de paiement :</strong> impossibilité de payer le <strong>passif exigible avec l\'actif disponible</strong> → impose un dépôt de bilan au <strong>Tribunal de commerce</strong>.</li>' +
                  '<li><strong>Issues :</strong> <strong>redressement judiciaire</strong> (poursuite sous contrôle si redressement possible) vs <strong>liquidation judiciaire</strong> (« mort » de l\'entreprise : vente des actifs pour désintéresser les créanciers si redressement manifestement impossible).</li>' +
                  '<li><strong>Exceptions à la responsabilité limitée :</strong> faute de gestion, caution personnelle ou abus de biens sociaux (ABS).</li>' +
                '</ul>'
            }
          ]
        }
      ]
    },
    {
      id: "cc2",
      title: "PARTIE CC2 (/20) — Valeur ajoutée, Marché & Circuit économique (50 min conseillée)",
      badge: "Note CC2",
      badgeClass: "badge-emerald",
      exercises: [
        {
          id: "ex3",
          title: "Exercice 3 (8 pts) — Valeur Ajoutée, Partage & Valeur Client — « Torréfacteur Loire »",
          enonce:
            '<div class="enonce-lead">La SAS <strong>Torréfacteur Loire</strong> achète du café vert, le torréfie à Nantes et le vend en sachets bio équitables. Voici ses données annuelles (à trier entre CI et non-CI) :</div>' +
            '<div class="enonce-grid">' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">📦 Production &amp; Achats externes</div>' +
                '<ul class="enonce-list">' +
                  '<li><strong>Chiffre d\'affaires HT :</strong> <span class="val-chip">250 000 €</span></li>' +
                  '<li><strong>Achats café vert &amp; emballages :</strong> <span class="val-chip">95 000 €</span></li>' +
                  '<li><strong>Énergie, loyers &amp; transports externes :</strong> <span class="val-chip">25 000 €</span></li>' +
                '</ul>' +
              '</div>' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">👥 Rémunérations &amp; Dotations</div>' +
                '<ul class="enonce-list">' +
                  '<li><strong>Salaires &amp; charges sociales :</strong> <span class="val-chip">70 000 €</span> &nbsp;|&nbsp; <strong>Impôts &amp; taxes (+ IS) :</strong> <span class="val-chip">15 000 €</span></li>' +
                  '<li><strong>Intérêts bancaires :</strong> <span class="val-chip">5 000 €</span> &nbsp;|&nbsp; <strong>Amortissements :</strong> <span class="val-chip">16 000 €</span></li>' +
                  '<li><strong>Dividendes votés en AG :</strong> <span class="val-chip">10 000 €</span></li>' +
                '</ul>' +
              '</div>' +
            '</div>',
          items: [
            {
              id: "cc2_v2_q1",
              pts: 2.5,
              q: "1. Calculez les Consommations Intermédiaires (CI), la Valeur Ajoutée (VA) et le taux de VA (VA / CA). Justifiez ce que vous excluez des CI.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>CI :</strong> <code>95 000 (café vert &amp; emballages) + 25 000 (énergie, loyers, transports) = 120 000 €</code>.</li>' +
                  '<li><strong>Exclusions :</strong> les salaires (70 000 €), impôts (15 000 €), intérêts bancaires (5 000 €) et amortissements (16 000 €) ne sont <strong>JAMAIS des CI</strong> (ce ne sont pas des biens/services détruits achetés à des entreprises non financières tierces).</li>' +
                '</ul>' +
                '<div class="sol-final">✅ VA = 250 000 − 120 000 = 130 000 € (Taux de VA = 130 000 / 250 000 = 52 %).</div>'
            },
            {
              id: "cc2_v2_q2",
              pts: 3,
              q: "2. Calculez le Résultat net, puis dressez le tableau chiffré du partage de la VA (130 000 €) entre les 5 bénéficiaires en justifiant leur part. Quelle différence entre VA et Résultat ?",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Résultat net :</strong> <code>130 000 − 70 000 − 15 000 − 5 000 − 16 000 = 24 000 €</code> (dont <code>10 000 €</code> en dividendes et <code>14 000 €</code> mis en réserves).</li>' +
                  '<li><strong>Autofinancement conservé dans l\'entreprise :</strong> <code>16 000 (amortissements) + 14 000 (réserves) = 30 000 €</code>.</li>' +
                '</ul>' +
                '<div class="table-wrap"><table class="data-table">' +
                  '<thead><tr><th>Bénéficiaire (contribution)</th><th class="num">Part (€)</th><th class="num">% de la VA</th></tr></thead>' +
                  '<tbody>' +
                    '<tr><td><strong>1. Salariés</strong> (travail, savoir-faire)</td><td class="num">70 000 €</td><td class="num">53,8 %</td></tr>' +
                    '<tr><td><strong>2. État / APU</strong> (infrastructures, services publics)</td><td class="num">15 000 €</td><td class="num">11,5 %</td></tr>' +
                    '<tr><td><strong>3. Prêteurs / Banques</strong> (financement)</td><td class="num">5 000 €</td><td class="num">3,8 %</td></tr>' +
                    '<tr><td><strong>4. Actionnaires</strong> (apport en capital, prise de risque)</td><td class="num">10 000 €</td><td class="num">7,7 %</td></tr>' +
                    '<tr><td><strong>5. Entreprise</strong> (autofinancement : amortissements + réserves)</td><td class="num">30 000 €</td><td class="num">23,1 %</td></tr>' +
                    '<tr class="row-total"><td>Total Valeur Ajoutée partagée</td><td class="num">130 000 €</td><td class="num">100,0 %</td></tr>' +
                  '</tbody>' +
                '</table></div>' +
                '<p style="font-size:0.86rem;margin-bottom:0;"><strong>VA vs Résultat :</strong> la VA (130 000 €) mesure la richesse brute créée à partager entre les 5 acteurs ; le résultat (24 000 €) est le solde restant après rémunération des salariés, de l\'État, des banques et déduction des amortissements.</p>'
            },
            {
              id: "cc2_v2_q3",
              pts: 2.5,
              q: "3. Le sachet de café est vendu plus cher que la moyenne grâce aux labels « Bio, Commerce Équitable, Torréfaction artisanale à Nantes ». Expliquez le comportement d'achat du client par la théorie de la Valeur Client.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Règle d\'arbitrage :</strong> le consommateur achète si <code>Prix ≤ Valeur perçue</code>.</li>' +
                  '<li><strong>Valeur d\'usage :</strong> fraîcheur de la torréfaction locale, qualité gustative, absence de pesticides (bio).</li>' +
                  '<li><strong>Valeur d\'estime :</strong> soutien éthique aux producteurs (commerce équitable) et à l\'économie locale nantaise → hausse de la valeur perçue justifiant un prix supérieur.</li>' +
                '</ul>'
            }
          ]
        },
        {
          id: "ex4",
          title: "Exercice 4 (12 pts) — Marché, Concurrence, Circuit économique & Agrégats",
          enonce:
            '<div class="enonce-lead">Analyse économique du marché du café et données macroéconomiques d\'un pays fictif sur l\'année N :</div>' +
            '<div class="enonce-grid">' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">☕ Contexte Marché &amp; Acteurs</div>' +
                '<ul class="enonce-list">' +
                  '<li><strong>Choc 1 :</strong> sécheresse majeure au Brésil détruisant une partie des récoltes de café.</li>' +
                  '<li><strong>Choc 2 :</strong> hausse de la TVA sur le café de 5,5 % à 20 % payée par le consommateur.</li>' +
                  '<li><strong>Concurrence :</strong> 4 grands torréfacteurs dominent la distribution en France ; en face, quelques centrales d\'achat ; à l\'origine, bourse mondiale standardisée des grains.</li>' +
                '</ul>' +
              '</div>' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">📊 Tableau de bord Macroéconomique</div>' +
                '<ul class="enonce-list">' +
                  '<li><strong>Hausse moyenne des salaires nominaux :</strong> <span class="val-chip">+1,5 %</span></li>' +
                  '<li><strong>Inflation (IPC = Indice des Prix à la Consommation) :</strong> <span class="val-chip">+3,5 %</span> &nbsp;|&nbsp; <strong>PIB nominal :</strong> <span class="val-chip">+3,0 %</span></li>' +
                  '<li><strong>Population active :</strong> <span class="val-chip">30 M</span> | <strong>Chômeurs BIT (Bureau International du Travail) :</strong> <span class="val-chip">2,4 M</span></li>' +
                  '<li><strong>Exportations (X) :</strong> <span class="val-chip">500 Md€</span> | <strong>Importations (M) :</strong> <span class="val-chip">560 Md€</span></li>' +
                '</ul>' +
              '</div>' +
            '</div>',
          items: [
            {
              id: "cc2_v2_q4",
              pts: 5,
              q: "4. (a) Prévoir l'effet sur P* et Q* des Chocs 1 et 2. (b) Qualifiez les 3 structures de marché citées (Stackelberg) + risque d'entente. (c) Donnez un exemple d'externalité négative et un d'asymétrie d'information sur ce marché.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>(a) Effets des chocs :</strong>' +
                    '<ul>' +
                      '<li><strong>Sécheresse Brésil :</strong> choc d\'offre négatif (offre ↓, courbe O vers la gauche) → <strong>Prix d\'équilibre P* ↑ et Quantité Q* ↓</strong>.</li>' +
                      '<li><strong>Hausse TVA (5,5 % → 20 %) :</strong> renchérit le prix TTC pour les ménages → baisse de la demande (courbe D vers la gauche) → <strong>Q* ↓ et P* HT ↓</strong>.</li>' +
                    '</ul>' +
                  '</li>' +
                  '<li><strong>(b) Structures de marché (Stackelberg) :</strong>' +
                    '<ul>' +
                      '<li><strong>4 grands torréfacteurs :</strong> <strong>oligopole</strong> (quelques offreurs, nombreux demandeurs) → risque d\'<strong>entente / cartel interdit</strong> sur les prix, sanctionné par l\'<strong>Autorité de la concurrence</strong>.</li>' +
                      '<li><strong>Quelques centrales d\'achat face à de nombreux producteurs :</strong> <strong>oligopsone</strong>.</li>' +
                      '<li><strong>Bourse mondiale du café :</strong> proche de la <strong>CPP (Concurrence Pure et Parfaite)</strong> (atomicité, homogénéité, transparence → agents <strong>preneurs de prix</strong>).</li>' +
                    '</ul>' +
                  '</li>' +
                  '<li><strong>(c) Défaillances de marché :</strong> <strong>Externalité négative</strong> = pollution/déforestation liée au transport maritime ou à la culture intensive sans coût payé par le marché (d\'où quotas CO₂). <strong>Asymétrie d\'information</strong> = le vendeur connaît la vraie qualité/origine du café alors que l\'acheteur ne peut la vérifier avant achat (d\'où rôle des labels certifiés).</li>' +
                '</ul>'
            },
            {
              id: "cc2_v2_q5",
              pts: 3,
              q: "5. Classez dans les 6 secteurs institutionnels : Torréfacteur Loire, la banque qui lui prête, ses fournisseurs brésiliens, l'État qui perçoit l'IS, les clients particuliers et l'association locale de commerce équitable (puis distinguez flux réel et flux monétaire).",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Torréfacteur Loire (SAS) :</strong> Société Non Financière (SNF).</li>' +
                  '<li><strong>Banque prêteuse :</strong> Société Financière (SF).</li>' +
                  '<li><strong>Fournisseurs brésiliens :</strong> Reste du Monde (RDM).</li>' +
                  '<li><strong>État (collecteur IS) :</strong> Administration Publique (APU).</li>' +
                  '<li><strong>Clients particuliers :</strong> Ménages.</li>' +
                  '<li><strong>Association commerce équitable :</strong> ISBLSM.</li>' +
                  '<li><strong>Flux réel vs monétaire :</strong> livraison des sachets de café / heures de travail = <strong>flux réel</strong> ; paiement du prix / versement du salaire = <strong>flux monétaire</strong> en sens inverse.</li>' +
                '</ul>'
            },
            {
              id: "cc2_v2_q6",
              pts: 4,
              q: "6. Exploitez le tableau de bord macroéconomique : calculez/analysez pouvoir d'achat, croissance réelle (PIB réel), taux de chômage (conjoncturel vs structurel), balance commerciale, et reliez l'ensemble au Carré magique de Kaldor.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Pouvoir d\'achat :</strong> salaires +1,5 % &lt; inflation +3,5 % → <strong>baisse du pouvoir d\'achat</strong> (environ −2 %).</li>' +
                  '<li><strong>Croissance réelle :</strong> PIB nominal (+3,0 %) − inflation (+3,5 %) ≈ <strong>−0,5 % en volume (PIB réel)</strong> → légère <strong>récession</strong>.</li>' +
                  '<li><strong>Taux de chômage :</strong> <code>(2,4 / 30) × 100 = 8,0 %</code>. Distinguer chômage <strong>conjoncturel</strong> (dû au ralentissement d\'activité) et <strong>structurel</strong> (inadéquation des qualifications / rigidités).</li>' +
                  '<li><strong>Balance commerciale :</strong> <code>X − M = 500 − 560 = −60 Md€</code> → <strong>déficit commercial</strong>.</li>' +
                  '<li><strong>Carré magique de Kaldor :</strong> illustre la difficulté d\'atteindre ensemble les 4 sommets (Croissance, Stabilité des prix, Plein emploi, Équilibre extérieur) : ici les 4 indicateurs sont dégradés simultanément (stagflation + déficit).</li>' +
                '</ul>'
            }
          ]
        }
      ]
    }
  ]
};
