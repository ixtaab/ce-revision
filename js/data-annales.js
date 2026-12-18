window.CE_ANNALES = [
  {
    id: "cc1-2022-p1",
    badge: "CC1 • Annale 2022-2023 (12 pts)",
    badgeClass: "badge-red",
    title: "Annale CC1 2022-2023 — Partie 1 : Cas complet Compta, Trésorerie, Patrimoine & Fiscalité",
    context:
      '<div class="enonce-lead">Activité commerciale itinérante sous statut d\'<strong>Entreprise Individuelle (EI)</strong>. Pays sans TVA, aucun prélèvement durant le 1er exercice.</div>' +
      '<div class="enonce-grid">' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">📅 Au 01/01/N (Démarrage)</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Dépôt personnel en banque :</strong> <span class="val-chip">12 000 €</span></li>' +
            '<li><strong>Emprunt contracté :</strong> <span class="val-chip">10 000 €</span> sur <span class="val-chip">5 ans</span> (remboursement constant + intérêts <span class="val-chip">5 %/an</span> prélevés le 31/12/N)</li>' +
            '<li><strong>Achat voiture (comptant) :</strong> <span class="val-chip">20 000 €</span>, amortie linéairement sur <span class="val-chip">5 ans</span></li>' +
          '</ul>' +
        '</div>' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">🔄 Durant l\'année N</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Achats marchandises :</strong> <span class="val-chip">15 000 €</span> (tout revendu, crédit fournisseur <span class="val-chip">1 mois</span>)</li>' +
            '<li><strong>Ventes de marchandises :</strong> <span class="val-chip">30 000 €</span> (réglées au <strong>comptant</strong>)</li>' +
            '<li><strong>Pleins d\'essence :</strong> <span class="val-chip">1 500 €</span> &nbsp;|&nbsp; <strong>Dépenses diverses :</strong> <span class="val-chip">2 000 €</span></li>' +
          '</ul>' +
        '</div>' +
      '</div>',
    questions: [
      {
        q: "1. Caractérisez le TYPE d'entreprise présentée dans l'énoncé (attention au piège !)",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Piège :</strong> la question porte sur le <em>type d\'entreprise</em> (≠ statut juridique) → mobiliser Taille, Finalité, Secteur, Champ géo.</li>' +
            '<li><strong>Taille :</strong> <strong>TPE</strong> (Très Petite Entreprise, &lt; 10 salariés selon l\'INSEE).</li>' +
            '<li><strong>Finalité :</strong> <strong>entreprise au sens strict (lucrative)</strong>, visant l\'enrichissement de son unique propriétaire en EI.</li>' +
            '<li><strong>Secteur :</strong> activité de négoce (achat-revente de marchandises) → <strong>secteur tertiaire</strong> (marchand).</li>' +
          '</ul>'
      },
      {
        q: "2. Quelle est la valeur du patrimoine (VP) au 01/01/N et le Bilan d'ouverture ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Trésorerie au 01/01 :</strong> <code>12 000 + 10 000 − 20 000 = 2 000 €</code></li>' +
            '<li><strong>VP au 01/01 :</strong> <code>20 000 (voiture) + 2 000 (argent) − 10 000 (dettes) = 12 000 €</code></li>' +
          '</ul>' +
          '<div class="table-wrap"><table class="data-table">' +
            '<thead><tr><th>ACTIF au 01/01/N</th><th class="num">€</th><th>PASSIF au 01/01/N</th><th class="num">€</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>Matériel de transport</td><td class="num">20 000</td><td>Capital individuel</td><td class="num">12 000</td></tr>' +
              '<tr><td>Disponibilités</td><td class="num">2 000</td><td>Emprunt</td><td class="num">10 000</td></tr>' +
              '<tr class="row-total"><td>Total Actif</td><td class="num">22 000</td><td>Total Passif</td><td class="num">22 000</td></tr>' +
            '</tbody>' +
          '</table></div>'
      },
      {
        q: "3. Tableau de trésorerie fin d'exercice N & Valeur du patrimoine au 31/12/N ?",
        a:
          '<div class="table-wrap"><table class="data-table">' +
            '<thead><tr><th>Tableau de Trésorerie (Exercice N)</th><th class="num">€</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>Niveau début janvier (01/01)</td><td class="num">2 000</td></tr>' +
              '<tr><td>(+) Encaissements ventes</td><td class="num">+ 30 000</td></tr>' +
              '<tr><td>(−) Achats payés (11/12 × 15 000 €)</td><td class="num">− 13 750</td></tr>' +
              '<tr><td>(−) Essence (1 500) + Charges diverses (2 000)</td><td class="num">− 3 500</td></tr>' +
              '<tr><td>(−) Remboursement emprunt (10 000 / 5)</td><td class="num">− 2 000</td></tr>' +
              '<tr><td>(−) Intérêts (5 % × 10 000)</td><td class="num">− 500</td></tr>' +
              '<tr class="row-total"><td>Niveau fin décembre (31/12)</td><td class="num">12 250 €</td></tr>' +
            '</tbody>' +
          '</table></div>' +
          '<ul class="sol-list">' +
            '<li><strong>Voiture en Valeur Nette Comptable (VNC) :</strong> <code>20 000 − (20 000 / 5) = 16 000 €</code> (amortissement = 4 000 €).</li>' +
            '<li><strong>Dettes fin :</strong> Emprunt restant <code>8 000 €</code> (10 000 − 2 000) + Dettes fournisseurs <code>1 250 €</code> (15 000 − 13 750).</li>' +
          '</ul>' +
          '<div class="sol-final">✅ VP au 31/12/N = 16 000 + 12 250 − 8 000 − 1 250 = 19 000 €</div>'
      },
      {
        q: "4. Résultat comptable (2 méthodes), Compte de résultat et pourquoi Résultat ≠ Trésorerie ?",
        a:
          '<div class="table-wrap"><table class="data-table">' +
            '<thead><tr><th>CHARGES (Exercice N)</th><th class="num">€</th><th>PRODUITS (Exercice N)</th><th class="num">€</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>Achats marchandises</td><td class="num">15 000</td><td>Ventes de marchandises</td><td class="num">30 000</td></tr>' +
              '<tr><td>Essence (1 500) + Divers (2 000)</td><td class="num">3 500</td><td></td><td></td></tr>' +
              '<tr><td>Dotation amortissement voiture</td><td class="num">4 000</td><td></td><td></td></tr>' +
              '<tr><td>Charges financières (intérêts)</td><td class="num">500</td><td></td><td></td></tr>' +
              '<tr><td><strong>Bénéfice (solde créditeur)</strong></td><td class="num"><strong>7 000</strong></td><td></td><td></td></tr>' +
              '<tr class="row-total"><td>Total Charges</td><td class="num">30 000</td><td>Total Produits</td><td class="num">30 000</td></tr>' +
            '</tbody>' +
          '</table></div>' +
          '<ul class="sol-list">' +
            '<li><strong>Méthode VP :</strong> <code>VP fin (19 000) − VP début (12 000) = +7 000 €</code>.</li>' +
            '<li><strong>Pourquoi Résultat (7 000 €) ≠ Trésorerie (12 250 €) ?</strong> Présence de la trésorerie initiale (2 000 €), amortissement non décaissé (+4 000 €), remboursement du capital emprunté (−2 000 € hors Compte de Résultat), et dette fournisseur non encore réglée (+1 250 €).</li>' +
          '</ul>'
      },
      {
        q: "5. Choix fiscal sur les bénéfices (IR vs IS) pour cette EI ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Régime de base :</strong> en EI, le bénéfice est imposé à l\'<strong>IR (IRPP)</strong> dans les mains du propriétaire (option possible vers l\'<strong>IS</strong>).</li>' +
            '<li><strong>Arbitrage à 7 000 € :</strong> si l\'entrepreneur est seul dans le foyer fiscal sans autre revenu, l\'<strong>IR est plus intéressant</strong> car la 1ère tranche est à <strong>0 %</strong> (jusqu\'à 11 600 €/part), alors que l\'IS taxe dès le 1er euro à <strong>15 %</strong>.</li>' +
          '</ul>'
      }
    ]
  },
  {
    id: "cc1-2022-p2",
    badge: "CC1 • Annale 2022-2023 (8 pts)",
    badgeClass: "badge-amber",
    title: "Annale CC1 2022-2023 — Partie 2 : Auto-entrepreneur, « Salarié déguisé » & Coopérative",
    context:
      '<div class="enonce-lead">Questions argumentées à partir d\'un article sur les <strong>plateformes de livraison</strong> (Deliveroo / Uber) et le modèle coopératif.</div>' +
      '<ul class="enonce-list">' +
        '<li>Thèmes croisés : régime du <strong>micro-entrepreneur</strong>, critères du <strong>salarié déguisé</strong> et pertinence d\'une <strong>SCOP</strong>.</li>' +
      '</ul>',
    questions: [
      {
        q: "1. Pourquoi parle-t-on d'un « modèle d'affaires assis sur l'indépendance fictive des travailleurs » ?",
        a:
          '<ul class="sol-list">' +
            '<li>Le régime du <strong>micro-entrepreneur</strong> (régime simplifié fiscal/social de l\'EI) est détourné de son objet.</li>' +
            '<li>La plateforme fixe unilatéralement les tarifs, distribue les commandes par algorithme, contrôle par géolocalisation et peut déconnecter (sanctionner) le livreur.</li>' +
            '<li>L\'indépendance est <em>fictive</em> : la plateforme économise les cotisations sociales patronales et évite le Code du travail (congés, accidents du travail, SMIC) tout en transférant le risque économique sur le livreur.</li>' +
          '</ul>'
      },
      {
        q: "2. Critères distinguant l'auto-entrepreneur « entreprise » du « salarié déguisé » ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Critère juridique central :</strong> le <strong>lien de subordination</strong> (3 indices : pouvoir de <strong>direction</strong>, de <strong>contrôle</strong> et de <strong>sanction</strong>).</li>' +
            '<li><strong>Vrai indépendant :</strong> pluralité de clients, liberté de fixer ses tarifs et ses horaires, choix libre de ses méthodes.</li>' +
            '<li><strong>Salarié déguisé :</strong> dépendance économique envers un donneur d\'ordre unique, tarifs/process imposés, contrôle continu, pouvoir disciplinaire → risque de <strong>requalification en contrat de travail</strong>.</li>' +
          '</ul>'
      },
      {
        q: "3. Pertinence du statut de coopérative (et quel type) pour des livreurs ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Statut adapté :</strong> <strong>SCOP</strong> (Société Coopérative et Participative, <code>1 homme = 1 voix</code>, salariés associés majoritaires) ou CAE sous forme de SCOP/SCIC.</li>' +
            '<li><strong>Point de vue des livreurs :</strong> gouvernance démocratique de l\'outil/algorithme, statut de salarié associé (protection sociale complète : accidents du travail, chômage), partage juste des excédents.</li>' +
            '<li><strong>Point de vue des pouvoirs publics :</strong> lutte contre le travail dissimulé et la précarité sociale, maintien des cotisations sociales et pérennité locale (réserves impartageables).</li>' +
          '</ul>'
      }
    ]
  },
  {
    id: "cc1-2024-p1",
    badge: "CC1 • Annale 2024-2025 (6 pts)",
    badgeClass: "badge-red",
    title: "Annale CC1 2024-2025 — Partie 1 : Bilan comparatif, VP, Emprunt & « Image juste et fidèle »",
    context:
      '<div class="enonce-grid">' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">📅 Bilan au 01/01/2020</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Immo corporelles :</strong> <span class="val-chip">25 500 €</span></li>' +
            '<li><strong>Stocks :</strong> <span class="val-chip">1 000 €</span> &nbsp;|&nbsp; <strong>Disponibilités :</strong> <span class="val-chip">3 500 €</span></li>' +
            '<li><strong>Capital social :</strong> <span class="val-chip">20 000 €</span> &nbsp;|&nbsp; <strong>Emprunt :</strong> <span class="val-chip">10 000 €</span></li>' +
          '</ul>' +
        '</div>' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">🔍 Au 31/12/2020 (Provisoire)</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>VP fin estimée :</strong> <span class="val-chip">23 500 €</span></li>' +
            '<li><strong>Emprunt remboursé :</strong> <span class="val-chip">3 400 €</span></li>' +
            '<li><strong>Bilan provisoire :</strong> Immo restées à <span class="val-chip">25 500 €</span> (Total actif <span class="val-chip">30 100 €</span>, aucun amortissement constaté)</li>' +
          '</ul>' +
        '</div>' +
      '</div>',
    questions: [
      {
        q: "1. Valeur du patrimoine au 01/01/2020 et équilibre du Bilan d'ouverture ?",
        a:
          '<ul class="sol-list">' +
            '<li><code>VP 01/01/2020 = 25 500 + 1 000 + 3 500 − 10 000 = 20 000 €</code> (= Capital social).</li>' +
            '<li><strong>Équilibre :</strong> Total Actif = <code>25 500 + 1 000 + 3 500 = 30 000 €</code> = Total Passif (<code>20 000 + 10 000</code>).</li>' +
          '</ul>'
      },
      {
        q: "2. Déduction du résultat par la variation de VP et emprunt restant dû ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Résultat 2020 :</strong> <code>VP fin (23 500) − VP début (20 000) = +3 500 €</code> (= Produits − Charges).</li>' +
            '<li><strong>Emprunt restant dû :</strong> <code>10 000 − 3 400 = 6 600 €</code> (Passif provisoire = 20 000 + 3 500 + 6 600 = <code>30 100 €</code>).</li>' +
          '</ul>'
      },
      {
        q: "3. Ce bilan et ce compte de résultat donnent-ils une « image juste et fidèle » ?",
        a:
          '<div class="sol-final" style="background:var(--red-soft);border-color:var(--red-border);">❌ NON ! Il manque la constatation des amortissements sur les immobilisations corporelles.</div>' +
          '<ul class="sol-list" style="margin-top:8px">' +
            '<li>Pour donner une <strong>image juste et fidèle</strong>, il faut intégrer <em>toutes</em> les opérations d\'inventaire en fin d\'exercice.</li>' +
            '<li>Ici, les stocks ont été pris en compte, mais les immobilisations sont restées à 25 500 € sans amortissement → valeur des biens et résultat surestimés.</li>' +
          '</ul>'
      }
    ]
  },
  {
    id: "scop-ti",
    badge: "CC1 • Devoir sur table type",
    badgeClass: "badge-amber",
    title: "Cas transversal Scop-Ti (ex-Fralib) — SCOP, CA, Trésorerie, Cessation de paiement & Valeur perçue",
    context:
      '<div class="enonce-lead">Reprise en 2014 de l\'usine Unilever de Gémenos (thés Éléphant) par les salariés sous statut <strong>SCOP</strong>.</div>' +
      '<div class="enonce-grid">' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">🏭 Situation de départ &amp; modèle</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Capital ouvriers :</strong> <span class="val-chip">177 000 €</span> + apport Unilever <span class="val-chip">1,5 M€</span> + machines</li>' +
            '<li><strong>Handicap commercial :</strong> perte de la marque phare <em>Éléphant</em> + 6 mois sans ventes au début</li>' +
            '<li><strong>Marques lancées :</strong> <em>1336</em> et <em>Paysan d\'ici</em> (bio, 100 % France, équitable)</li>' +
          '</ul>' +
        '</div>' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">💸 Tension de trésorerie</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Clients grande distribution (MDD = Marques de Distributeurs) :</strong> délais de paiement de <span class="val-chip">6 mois</span></li>' +
            '<li><strong>Déficit mensuel de trésorerie :</strong> <span class="val-chip">−100 000 € / mois</span> malgré un CA en hausse</li>' +
            '<li><strong>Solutions mobilisées :</strong> refus banques → crowdfunding militant + <strong>affacturage</strong></li>' +
          '</ul>' +
        '</div>' +
      '</div>',
    questions: [
      {
        q: "1. Caractéristiques d'une SCOP et pertinence pour Scop-Ti ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>SCOP :</strong> coopérative (propriété collective, <code>1 homme = 1 voix</code> en AG, réserves impartageables, finalité de service aux membres) où les <strong>salariés sont associés majoritaires</strong>.</li>' +
            '<li><strong>Pertinence :</strong> permet aux ex-salariés Unilever de reprendre leur outil de production pour <strong>sauvegarder les emplois</strong> après le plan social, en cohérence avec leur culture militante.</li>' +
          '</ul>'
      },
      {
        q: "2. Définition du Chiffre d'Affaires (CA) & pourquoi « pérennité incertaine » ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>CA :</strong> valeur des ventes HT facturées de biens/services enregistrées en produits au Compte de Résultat (comptabilité d\'engagement : qu\'elles soient encaissées ou non).</li>' +
            '<li><strong>Pérennité incertaine :</strong> risque de <strong>cessation de paiement</strong> (incapacité de régler les dettes exigibles avec l\'actif disponible) imposant le dépôt de bilan au <strong>Tribunal de commerce</strong>, pouvant aboutir au redressement ou à la <strong>liquidation judiciaire</strong> (« mort » de l\'entreprise).</li>' +
          '</ul>'
      },
      {
        q: "3. Chaîne cause-conséquence du problème de trésorerie & remèdes ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Formule :</strong> <code>Trésorerie fin = Tréso début + Encaissements − Décaissements</code>.</li>' +
            '<li><strong>Chaîne causale :</strong> perte de la marque Éléphant + 6 mois sans ventes → CA insuffisant face aux charges fixes + clients grande distribution payant à <strong>6 mois</strong> (il faut décaisser salaires/achats bien avant d\'encaisser) → trésorerie fond.</li>' +
            '<li><strong>Remèdes court terme :</strong> crowdfunding militant, <strong>affacturage</strong> (cession des créances à un factor contre cash immédiat moyennant intérêt), modération salariale.</li>' +
            '<li><strong>Moyen terme :</strong> marques propres (<em>1336</em>, <em>Paysan d\'ici</em>) et référencement en centrale d\'achat.</li>' +
          '</ul>'
      },
      {
        q: "4. Attributs de valeur & valeur perçue de la marque « Paysan d'ici » ?",
        a:
          '<ul class="sol-list">' +
            '<li>Le consommateur achète si <code>Prix ≤ Valeur perçue</code>.</li>' +
            '<li><strong>Valeur d\'usage :</strong> qualité médicinale des plantes, 100 % bio, sécurité et traçabilité française.</li>' +
            '<li><strong>Valeur d\'estime :</strong> 100 % équitable, soutien militant au modèle coopératif Scop-Ti et à la filière française.</li>' +
          '</ul>'
      }
    ]
  },
  {
    id: "fisc-coop-2026",
    badge: "CC1 • TD 2026 corrigés",
    badgeClass: "badge-emerald",
    title: "TD Fiscalité 2026 (IR / Micro / IS) & TD Coopérative agricole 2026",
    context:
      '<div class="enonce-grid">' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">🏛️ TD Fiscalité 2026 (Sujets A &amp; B)</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Sujet A (EI / Micro) :</strong> Bénéfice = <span class="val-chip">50 000 €</span> (célibataire 1 part vs couple 3 parts vs micro BIC [Bénéfices Industriels et Commerciaux] achat-revente)</li>' +
            '<li><strong>Sujet B (IS) :</strong> Résultat avant impôt = <span class="val-chip">50 000 €</span>, CA = <span class="val-chip">50 M€</span>, pertes reportables = <span class="val-chip">20 000 €</span></li>' +
          '</ul>' +
        '</div>' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">🌾 TD Coopérative agricole 2026</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Achats de lait aux coopérateurs :</strong> <span class="val-chip">100 000 €</span></li>' +
            '<li><strong>Autres charges :</strong> <span class="val-chip">500 000 €</span> &nbsp;|&nbsp; <strong>CA :</strong> <span class="val-chip">700 000 €</span></li>' +
            '<li><strong>Affectation prévue :</strong> <span class="val-chip">40 %</span> en réserves, reste en ristournes</li>' +
          '</ul>' +
        '</div>' +
      '</div>',
    questions: [
      {
        q: "1. TD Fiscalité — Bénéfice EI = 50 000 € : IR célibataire vs couple 2 enfants vs Micro-entrepreneur BIC ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Micro-entrepreneur achat-revente (abattement 71 %) :</strong> Bénéfice = 29 % CA → <code>CA = 50 000 / 0,29 = 172 413,79 €</code>. Avec versement libératoire (1 % CA) : <code>IR = 1 724,14 €</code>.</li>' +
            '<li><strong>Couple + 2 enfants (3 parts) :</strong> Quotient = <code>50 000 / 3 = 16 666,67 €</code>/part (tranche 11 %) → IR ≈ <code>1 672 €</code>.</li>' +
            '<li><strong>Célibataire (1 part) :</strong> monte jusqu\'à la tranche 30 % (de 29 580 à 50 000 €) → IR ≈ <code>8 104 €</code>.</li>' +
          '</ul>'
      },
      {
        q: "2. TD Fiscalité Sujet B — PME CA = 50 M€, résultat avant impôt = 50 000 € et pertes reportables = 20 000 € ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Sans pertes antérieures :</strong> CA &gt; 10 M€ donc pas de taux réduit 15 % → <code>IS = 50 000 × 25 % = 12 500 €</code> → Résultat net = <code>37 500 €</code>.</li>' +
            '<li><strong>Avec 20 000 € de pertes antérieures reportables :</strong> Assiette = <code>50 000 − 20 000 = 30 000 €</code> → <code>IS = 30 000 × 25 % = 7 500 €</code> → Résultat net = <code>50 000 − 7 500 = 42 500 €</code>.</li>' +
          '</ul>'
      },
      {
        q: "3. TD Coopérative agricole 2026 — Résultat, IS et affectation ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Résultat :</strong> <code>700 000 − (100 000 + 500 000) = 100 000 €</code>.</li>' +
            '<li><strong>Fiscalité :</strong> exonérée d\'IS car 100 % des opérations sont réalisées avec ses coopérateurs.</li>' +
            '<li><strong>Affectation :</strong> <code>40 000 €</code> (40 %) en réserves impartageables et <code>60 000 €</code> en <strong>ristournes</strong> au prorata des litres livrés (≠ <em>complément de prix</em> versé en cours d\'exercice).</li>' +
          '</ul>'
      }
    ]
  },
  {
    id: "marche-va",
    badge: "CC2 • Annales Partie 3",
    badgeClass: "badge-emerald",
    title: "Annales CC2 : Marché au cadran (CPP) & Cas Valeur Ajoutée Renault / Secours Populaire",
    context:
      '<div class="enonce-grid">' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">🐂 Annale Marché (Vente au cadran)</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Partie 1 uniquement au programme :</strong> mécanismes de prix sur marché concurrentiel.</li>' +
            '<li><em>(Rappel : la Partie 2 Politiques économiques est EXCLUE le 18/12.)</em></li>' +
          '</ul>' +
        '</div>' +
        '<div class="enonce-col">' +
          '<div class="enonce-col-title">🚗 Cas Renault 2010 &amp; Secours Populaire</div>' +
          '<ul class="enonce-list">' +
            '<li><strong>Renault CA :</strong> <span class="val-chip">32 008 M€</span> | Achats matières : <span class="val-chip">23 051 M€</span></li>' +
            '<li><strong>Autres achats/serv. ext. :</strong> <span class="val-chip">6 771 M€</span> | Salaires : <span class="val-chip">2 470 M€</span> | Impôts : <span class="val-chip">201 M€</span></li>' +
          '</ul>' +
        '</div>' +
      '</div>',
    questions: [
      {
        q: "1. Annale Marché — Vente au cadran : les éleveurs sont-ils preneurs ou faiseurs de prix ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Preneurs de prix (price takers) :</strong> multitude d\'offreurs (éleveurs) et d\'acheteurs, produit standardisé (homogène), transparence totale des enchères en temps réel.</li>' +
            '<li>Le prix résulte de la confrontation Offre/Demande (proche de la <strong>Concurrence Pure et Parfaite</strong>) : aucun éleveur isolé ne peut imposer son prix.</li>' +
          '</ul>'
      },
      {
        q: "2. Annale Marché — Sur un marché concurrentiel, quel effet d'une hausse des coûts vs baisse de la demande ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>Hausse des coûts de production :</strong> l\'offre baisse (déplacement gauche) → Prix d\'équilibre ↑ et Quantité ↓.</li>' +
            '<li><strong>Baisse de la demande :</strong> déplacement gauche de D → Prix d\'équilibre ↓ et Quantité ↓.</li>' +
            '<li><strong>Arrivée de nouveaux offreurs :</strong> l\'offre augmente (déplacement droite) → Prix d\'équilibre ↓ et Quantité ↑.</li>' +
          '</ul>'
      },
      {
        q: "3. Cas Renault 2010 — Calcul exact de la Valeur Ajoutée & pièges ?",
        a:
          '<ul class="sol-list">' +
            '<li><strong>CI :</strong> <code>23 051 + 6 771 = 29 822 M€</code> <em>(les salaires 2 470 M€ et impôts 201 M€ ne sont JAMAIS des CI !)</em>.</li>' +
            '<li><strong>Délocalisation à Tanger (Maroc) :</strong> la VA créée au Maroc ne s\'ajoute plus au PIB français et la part salariale chute (240 € vs 1 800 €/mois).</li>' +
          '</ul>' +
          '<div class="sol-final">✅ VA Renault 2010 = 32 008 − 29 822 = 2 186 M€.</div>'
      },
      {
        q: "4. Cas Secours Populaire — Comment calculer la VA d'une association non marchande ?",
        a:
          '<ul class="sol-list">' +
            '<li>Une association rend des services gratuits (non marchands) : le CA est remplacé par la somme de ses ressources (dons, legs, subventions = 77 517 658 €), dont on soustrait les CI.</li>' +
            '<li><strong>Réflexe Catalo :</strong> comme les CI n\'étaient pas isolées dans le tableau en annexe, il fallait conclure que le calcul chiffré exact était impossible sans cette donnée.</li>' +
          '</ul>'
      }
    ]
  }
];
