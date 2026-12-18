window.CE_PARTIEL = {
  title: "CC Blanc 2h00 — Double Note (CC1 + CC2)",
  subtitle: "Reproduit exactement les conditions d'aujourd'hui (18/12, 2h00, sans document, calculatrice collège uniquement). Note CC1 /20 + Note CC2 /20 calculées automatiquement.",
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
          title: "Exercice 1 (11 pts) — Cas chiffré « Atelier Vélo-Élec »",
          enonce:
            '<div class="enonce-lead">Une entrepreneuse crée l\'EURL <strong>Atelier Vélo-Élec</strong> (achat-revente et entretien de vélos électriques, <span class="val-chip">1 salarié</span>). Pays sans TVA, aucun dividende prélevé.</div>' +
            '<div class="enonce-grid">' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">📅 Opérations de départ (01/01/N)</div>' +
                '<ul class="enonce-list">' +
                  '<li><strong>Apport en capital :</strong> <span class="val-chip">15 000 €</span></li>' +
                  '<li><strong>Emprunt bancaire :</strong> <span class="val-chip">12 000 €</span> sur <span class="val-chip">4 ans</span> (remboursement constant + intérêts <span class="val-chip">5 %/an</span> prélevés le 31/12/N)</li>' +
                  '<li><strong>Achat atelier équipé (comptant) :</strong> <span class="val-chip">20 000 €</span>, amorti linéairement sur <span class="val-chip">5 ans</span></li>' +
                '</ul>' +
              '</div>' +
              '<div class="enonce-col">' +
                '<div class="enonce-col-title">🔄 Opérations de l\'année N</div>' +
                '<ul class="enonce-list">' +
                  '<li><strong>Achats de vélos/pièces :</strong> <span class="val-chip">24 000 €</span> (tout revendu, crédit fournisseur <span class="val-chip">1 mois</span>)</li>' +
                  '<li><strong>Ventes de l\'année :</strong> <span class="val-chip">48 000 €</span> (crédit client <span class="val-chip">1 mois</span>)</li>' +
                  '<li><strong>Loyers / électricité / assurances :</strong> <span class="val-chip">6 000 €</span> payés comptant</li>' +
                '</ul>' +
              '</div>' +
            '</div>',
          items: [
            {
              id: "cc1_q1",
              pts: 1.5,
              q: "1. Caractérisez le TYPE d'entreprise présentée (sans confondre avec le statut juridique EURL).",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Taille :</strong> TPE (&lt; 10 salariés).</li>' +
                  '<li><strong>Secteur d\'activité :</strong> secteur tertiaire (négoce et services de réparation/entretien).</li>' +
                  '<li><strong>Finalité :</strong> entreprise au sens strict (lucrative, production marchande vendue à un prix &gt; 50 % des coûts).</li>' +
                  '<li><strong>Champ géographique :</strong> local / régional.</li>' +
                '</ul>'
            },
            {
              id: "cc1_q2",
              pts: 2.5,
              q: "2. Calculez la Trésorerie et la Valeur du Patrimoine (VP) au 01/01/N et présentez le Bilan d'ouverture.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Trésorerie 01/01 :</strong> <code>15 000 + 12 000 − 20 000 = 7 000 €</code></li>' +
                  '<li><strong>VP 01/01 :</strong> <code>20 000 (atelier) + 7 000 (argent) − 12 000 (emprunt) = 15 000 €</code> (= capital social)</li>' +
                '</ul>' +
                '<div class="table-wrap"><table class="data-table">' +
                  '<thead><tr><th>ACTIF au 01/01/N</th><th class="num">€</th><th>PASSIF au 01/01/N</th><th class="num">€</th></tr></thead>' +
                  '<tbody>' +
                    '<tr><td>Actif immobilisé (Atelier)</td><td class="num">20 000</td><td>Capitaux propres (Capital)</td><td class="num">15 000</td></tr>' +
                    '<tr><td>Actif circulant (Disponibilités)</td><td class="num">7 000</td><td>Dettes (Emprunt)</td><td class="num">12 000</td></tr>' +
                    '<tr class="row-total"><td>Total Actif</td><td class="num">27 000</td><td>Total Passif</td><td class="num">27 000</td></tr>' +
                  '</tbody>' +
                '</table></div>'
            },
            {
              id: "cc1_q3",
              pts: 2,
              q: "3. Établissez le tableau de Trésorerie et calculez la Trésorerie au 31/12/N.",
              a:
                '<ul class="sol-list">' +
                  '<li>Encaissements ventes (11/12 de 48 000 €) = <strong>44 000 €</strong> <em>(reste 4 000 € de créances clients)</em>.</li>' +
                  '<li>Décaissements achats (11/12 de 24 000 €) = <strong>22 000 €</strong> <em>(reste 2 000 € de dettes fournisseurs)</em>.</li>' +
                  '<li>Échéance emprunt : capital <code>12 000 / 4 = 3 000 €</code> + intérêts <code>12 000 × 5 % = 600 €</code>.</li>' +
                '</ul>' +
                '<div class="table-wrap"><table class="data-table">' +
                  '<thead><tr><th>Tableau de Trésorerie (Exercice N)</th><th class="num">Montant (€)</th></tr></thead>' +
                  '<tbody>' +
                    '<tr><td>Trésorerie début (01/01/N)</td><td class="num">7 000</td></tr>' +
                    '<tr><td>(+) Encaissements ventes (11/12)</td><td class="num">+ 44 000</td></tr>' +
                    '<tr><td>(−) Achats payés (11/12)</td><td class="num">− 22 000</td></tr>' +
                    '<tr><td>(−) Loyers / électricité / assurances</td><td class="num">− 6 000</td></tr>' +
                    '<tr><td>(−) Remboursement capital emprunt</td><td class="num">− 3 000</td></tr>' +
                    '<tr><td>(−) Intérêts payés (5 %)</td><td class="num">− 600</td></tr>' +
                    '<tr class="row-total"><td>Trésorerie fin (31/12/N)</td><td class="num">19 400 €</td></tr>' +
                  '</tbody>' +
                '</table></div>'
            },
            {
              id: "cc1_q4",
              pts: 2,
              q: "4. Établissez le Compte de Résultat de l'exercice N (avant impôt) et calculez l'amortissement annuel.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Amortissement atelier :</strong> <code>20 000 / 5 = 4 000 €</code> (VNC fin = 16 000 €).</li>' +
                '</ul>' +
                '<div class="table-wrap"><table class="data-table">' +
                  '<thead><tr><th>CHARGES (Exercice N)</th><th class="num">€</th><th>PRODUITS (Exercice N)</th><th class="num">€</th></tr></thead>' +
                  '<tbody>' +
                    '<tr><td>Achats marchandises</td><td class="num">24 000</td><td>Ventes de vélos &amp; services</td><td class="num">48 000</td></tr>' +
                    '<tr><td>Loyers / élec. / assurances</td><td class="num">6 000</td><td></td><td></td></tr>' +
                    '<tr><td>Dotation aux amortissements</td><td class="num">4 000</td><td></td><td></td></tr>' +
                    '<tr><td>Charges financières (intérêts)</td><td class="num">600</td><td></td><td></td></tr>' +
                    '<tr><td><strong>Bénéfice (solde créditeur)</strong></td><td class="num"><strong>13 400</strong></td><td></td><td></td></tr>' +
                    '<tr class="row-total"><td>Total Charges</td><td class="num">48 000</td><td>Total Produits</td><td class="num">48 000</td></tr>' +
                  '</tbody>' +
                '</table></div>' +
                '<div class="sol-final">✅ Résultat comptable avant impôt = 48 000 − 34 600 = +13 400 € (bénéfice).</div>'
            },
            {
              id: "cc1_q5",
              pts: 1.5,
              q: "5. Calculez la Valeur du Patrimoine au 31/12/N, vérifiez le Résultat et l'équilibre du Bilan de clôture.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Actif fin :</strong> Immo VNC 16 000 + Créances clients 4 000 + Disponibilités 19 400 = <strong>39 400 €</strong>.</li>' +
                  '<li><strong>Dettes fin :</strong> Emprunt restant (12 000 − 3 000 = 9 000) + Dettes fournisseurs 2 000 = <strong>11 000 €</strong>.</li>' +
                  '<li><strong>VP 31/12 :</strong> <code>39 400 − 11 000 = 28 400 €</code>.</li>' +
                '</ul>' +
                '<div class="sol-final">✅ Vérification : VP fin (28 400) − VP début (15 000) = +13 400 € = Résultat ! Total Passif = 15 000 + 13 400 + 9 000 + 2 000 = 39 400 € = Total Actif.</div>'
            },
            {
              id: "cc1_q6",
              pts: 1.5,
              q: "6. Expliquez l'écart entre le Résultat (+13 400 €) et la variation de Trésorerie (+12 400 €), puis rappelez le rôle des amortissements pour « l'image juste et fidèle ».",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Décomposition de l\'écart (−1 000 €) :</strong>' +
                    '<br><code>+4 000 €</code> (amortissement non décaissé) <code>− 3 000 €</code> (remboursement capital emprunt hors CR) <code>− 4 000 €</code> (créances clients non encaissées) <code>+ 2 000 €</code> (dettes fournisseurs non payées) = <strong>−1 000 €</strong>.' +
                  '</li>' +
                  '<li><strong>Image juste et fidèle :</strong> il est obligatoire d\'enregistrer toutes les opérations d\'inventaire (stocks <strong>et</strong> amortissements) pour ne pas surestimer le patrimoine ni le résultat.</li>' +
                '</ul>'
            }
          ]
        },
        {
          id: "ex2",
          title: "Exercice 2 (9 pts) — Fiscalité, Choix du statut & Risque de défaillance",
          enonce:
            '<div class="enonce-lead">Suite du cas <strong>Atelier Vélo-Élec</strong> :</div>' +
            '<ul class="enonce-list">' +
              '<li><strong>Résultat avant impôt :</strong> <span class="val-chip">13 400 €</span></li>' +
              '<li><strong>Chiffre d\'affaires :</strong> <span class="val-chip">48 000 €</span></li>' +
              '<li><strong>Foyer fiscal de l\'associée unique :</strong> célibataire, <span class="val-chip">1 part</span>, sans autre revenu</li>' +
            '</ul>',
          items: [
            {
              id: "cc1_q7",
              pts: 3,
              q: "7. Comparez l'impôt dû à l'IR vs à l'IS. Quel serait l'IS si l'EURL disposait de 10 000 € de pertes antérieures reportables ?",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>IR 2026 (1 part sur 13 400 €) :</strong> 0 à 11 600 € = 0 € ; <code>(13 400 − 11 600) × 11 % = 198 €</code> <em>(197,89 € avec borne 11 601)</em>.</li>' +
                  '<li><strong>IS (sans pertes) :</strong> CA ≤ 10 M€ et 100 % PP → taux réduit <strong>15 %</strong> : <code>13 400 × 15 % = 2 010 €</code>.</li>' +
                  '<li><strong>IS avec 10 000 € de pertes antérieures reportables :</strong> Assiette = <code>13 400 − 10 000 = 3 400 €</code> → <code>IS = 3 400 × 15 % = 510 €</code> (Résultat net = <code>12 890 €</code>).</li>' +
                '</ul>' +
                '<div class="sol-final">✅ L\'IR (~198 €) est nettement plus avantageux que l\'IS (2 010 €) sur un petit bénéfice grâce à la tranche à 0 %.</div>'
            },
            {
              id: "cc1_q8",
              pts: 3,
              q: "8. L'associée souhaite accueillir 2 salariés pour gérer l'entreprise démocratiquement à égalité. Quel statut juridique recommander et pourquoi ? Comparez aussi brièvement EURL (TNS) vs SASU.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Statut recommandé :</strong> <strong>SCOP</strong> (SARL ou SAS coopérative) → propriété collective, les 3 salariés sont associés majoritaires, gouvernance <strong>1 homme = 1 voix</strong>, réserves impartageables, protection sociale salariée complète.</li>' +
                  '<li><strong>EURL vs SASU :</strong> en EURL, le gérant associé unique est <strong>TNS</strong> (cotisations moindres, pas d\'accident du travail de base ni chômage) ; en SASU, le président est <strong>assimilé salarié</strong> (meilleure retraite/prévoyance, cotisations plus élevées, pas de chômage sur mandat).</li>' +
                '</ul>'
            },
            {
              id: "cc1_q9",
              pts: 3,
              q: "9. Si les clients imposaient un délai de paiement de 6 mois (encaissement 24 000 € au lieu de 44 000 €), la trésorerie passerait à −600 €. Quelle menace juridique apparaît ? Distinguez cessation de paiement, redressement et liquidation judiciaire.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Menace :</strong> risque de <strong>cessation de paiement</strong> (actif disponible &lt; passif exigible : impossible de régler les dettes échues) malgré un bénéfice comptable de 13 400 €.</li>' +
                  '<li><strong>Dépôt de bilan</strong> obligatoire au <strong>Tribunal de commerce</strong> :' +
                    '<ul>' +
                      '<li><strong>Redressement judiciaire :</strong> poursuite d\'activité sous contrôle si un plan de redressement est possible.</li>' +
                      '<li><strong>Liquidation judiciaire :</strong> arrêt définitif et vente des actifs pour payer les créanciers si le redressement est manifestement impossible.</li>' +
                    '</ul>' +
                  '</li>' +
                  '<li><strong>Responsabilité du dirigeant :</strong> limitée aux apports, <em>SAUF</em> faute de gestion, caution personnelle ou abus de biens sociaux (ABS).</li>' +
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
          title: "Exercice 3 (8 pts) — Valeur Ajoutée, Partage & Valeur Client",
          enonce:
            '<div class="enonce-lead">Données de l\'année N d\'<strong>Atelier Vélo-Élec</strong> (à trier entre CI et non-CI) :</div>' +
            '<ul class="enonce-list">' +
              '<li><strong>Chiffre d\'affaires :</strong> <span class="val-chip">48 000 €</span></li>' +
              '<li><strong>Achats de vélos / pièces :</strong> <span class="val-chip">24 000 €</span></li>' +
              '<li><strong>Loyers / électricité / assurances :</strong> <span class="val-chip">6 000 €</span></li>' +
              '<li><strong>Dotations aux amortissements :</strong> <span class="val-chip">4 000 €</span> &nbsp;|&nbsp; <strong>Intérêts d\'emprunt :</strong> <span class="val-chip">600 €</span> &nbsp;|&nbsp; <strong>Résultat avant impôt :</strong> <span class="val-chip">13 400 €</span></li>' +
            '</ul>',
          items: [
            {
              id: "cc2_q1",
              pts: 2.5,
              q: "1. Calculez les Consommations Intermédiaires (CI) et la Valeur Ajoutée (VA) de l'entreprise. Pourquoi les amortissements et les intérêts ne sont-ils pas déduits ?",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>CI :</strong> <code>24 000 (marchandises/pièces) + 6 000 (loyers/élec./assurances) = 30 000 €</code>.</li>' +
                  '<li><strong>Pourquoi exclure amortissements et intérêts ?</strong> Les amortissements (dotation interne) et les intérêts (rémunération du prêteur) ne sont <strong>pas</strong> des biens/services achetés et détruits auprès d\'entreprises non financières tierces : ce ne sont donc <strong>pas des CI</strong>.</li>' +
                '</ul>' +
                '<div class="sol-final">✅ Valeur Ajoutée (VA) = 48 000 − 30 000 = 18 000 €.</div>'
            },
            {
              id: "cc2_q2",
              pts: 3,
              q: "2. Citez les 5 bénéficiaires théoriques du partage de la VA en justifiant leur part, puis expliquez la différence entre la VA (18 000 €) et le Résultat (13 400 €).",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>5 bénéficiaires légitimes :</strong>' +
                    '<ol style="margin-top:4px">' +
                      '<li><strong>Salariés :</strong> salaires (force de travail / compétences).</li>' +
                      '<li><strong>État :</strong> impôts &amp; taxes (infrastructures / services publics).</li>' +
                      '<li><strong>Prêteurs / Banques :</strong> intérêts (financement : 600 € ici).</li>' +
                      '<li><strong>Associés / Actionnaires :</strong> dividendes (apport en capital &amp; prise de risque).</li>' +
                      '<li><strong>Entreprise :</strong> autofinancement = amortissements (4 000 €) + réserves (investissement &amp; pérennité).</li>' +
                    '</ol>' +
                  '</li>' +
                  '<li><strong>VA (18 000 €) vs Résultat (13 400 €) :</strong> la VA est la richesse brute créée à partager ; le résultat est ce qui reste après déduction des charges de personnel, impôts hors IS, intérêts (600 €) et amortissements (4 000 €).</li>' +
                '</ul>'
            },
            {
              id: "cc2_q3",
              pts: 2.5,
              q: "3. L'atelier propose un label « Réparation locale & pièces reconditionnées garanties ». Expliquez l'impact sur la valeur perçue et la décision d'achat du client.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Arbitrage prix-valeur :</strong> le client achète si <code>Prix ≤ Valeur perçue</code>.</li>' +
                  '<li><strong>Attributs de valeur du label :</strong> renforce la <strong>valeur d\'usage</strong> (fiabilité, garantie, sécurité) et la <strong>valeur d\'estime</strong> (démarche écologique, circuit court local), augmentant la valeur perçue et le consentement à payer.</li>' +
                '</ul>'
            }
          ]
        },
        {
          id: "ex4",
          title: "Exercice 4 (12 pts) — Marché, Concurrence, Circuit économique & Carré magique",
          enonce:
            '<div class="enonce-lead">Questions de synthèse économique appliquées au secteur de la mobilité urbaine (vélos/trottinettes électriques).</div>',
          items: [
            {
              id: "cc2_q4",
              pts: 5,
              q: "4. Rappelez les 5 conditions de la Concurrence Pure et Parfaite (CPP). Que se passe-t-il sur le marché des vélos si le prix du lithium/batteries flambe ? Enfin, distinguez oligopole et cartel illégal.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>5 conditions CPP :</strong> 1) Atomicité (preneurs de prix), 2) Homogénéité du produit, 3) Fluidité (libre entrée/sortie), 4) Transparence de l\'information, 5) Mobilité des facteurs.</li>' +
                  '<li><strong>Hausse du prix des batteries :</strong> choc d\'offre négatif (coûts de production ↑) → la courbe d\'offre se déplace vers la gauche → le <strong>prix d\'équilibre augmente</strong> et les <strong>quantités échangées diminuent</strong>.</li>' +
                  '<li><strong>Oligopole vs Cartel :</strong> un oligopole (quelques grands offreurs) est légal ; mais s\'ils s\'entendent secrètement sur les prix ou les parts de marché, ils forment un <strong>cartel interdit</strong> (droit antitrust), sanctionné par l\'<strong>Autorité de la concurrence</strong>.</li>' +
                '</ul>'
            },
            {
              id: "cc2_q5",
              pts: 3,
              q: "5. En comptabilité nationale, classez dans les 6 secteurs institutionnels : Atelier Vélo-Élec, sa banque, ses clients particuliers, la mairie qui subventionne l'achat de vélos, et l'association vélo du quartier.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Atelier Vélo-Élec :</strong> Société Non Financière (SNF) — ou Ménage si EI.</li>' +
                  '<li><strong>Banque :</strong> Société Financière (SF) — intermédiation &amp; création monétaire via crédit.</li>' +
                  '<li><strong>Clients particuliers :</strong> Ménages.</li>' +
                  '<li><strong>Mairie / État :</strong> Administration Publique (APU) — services non marchands &amp; redistribution.</li>' +
                  '<li><strong>Association vélo :</strong> ISBLSM (services non marchands aux ménages financés par dons/cotisations).</li>' +
                  '<li><em>(6e secteur : Reste du monde — import/export.)</em></li>' +
                '</ul>'
            },
            {
              id: "cc2_q6",
              pts: 4,
              q: "6. Citez les 4 sommets du Carré magique de Kaldor et expliquez pourquoi il est dit « magique ». Puis distinguez désinflation et déflation (avec son danger) et donnez 2 limites du PIB.",
              a:
                '<ul class="sol-list">' +
                  '<li><strong>Carré magique de Kaldor :</strong> 1) Croissance (PIB réel ↑), 2) Stabilité des prix (inflation maîtrisée), 3) Plein emploi (chômage faible), 4) Équilibre ou excédent extérieur (X − M ≥ 0). « Magique » car <strong>impossible à atteindre simultanément</strong>.</li>' +
                  '<li><strong>Désinflation vs Déflation :</strong> désinflation = ralentissement de l\'inflation (les prix montent moins vite) ; <strong>déflation</strong> = baisse générale et durable des prix. Danger : les ménages reportent leurs achats → chute de la demande → baisse profits/salaires → chômage.</li>' +
                  '<li><strong>2 limites du PIB :</strong> ignore le travail bénévole/domestique, ne mesure ni le bien-être ni les inégalités, et comptabilise positivement la réparation des dégâts écologiques/accidents.</li>' +
                '</ul>'
            }
          ]
        }
      ]
    }
  ]
};
