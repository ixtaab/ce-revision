window.CE_STRATEGIE = {
  examBanner: {
    title: "Épreuve d'aujourd'hui — Vendredi 18 décembre 2026 à 14h00 (2h00)",
    subtitle: "Délocalisée au Campus Santé centre-ville (grand amphi — vérifier le nom exact sur CELCAT avant de partir). Ce devoir unique donne DEUX notes : CC1 et CC2 !",
    checklist: [
      "Carte étudiante obligatoire (+ pièce d'identité / certificat de scolarité par sécurité), arriver 30 min avant.",
      "Calculatrice AUTONOME collège ou comptable UNIQUEMENT (+, -, :, ×, M+, M-). Interdit : mémoire alphanumérique ou programmable.",
      "AUCUNE montre, même à cadran analogique (l'enseignante annoncera l'heure). Téléphone éteint, écouteurs et objets connectés dans le sac.",
      "Trousse rangée : déposer uniquement stylos, crayon, gomme, règle, correcteur nus sur la table. Aucun document.",
      "Amphi exact à vérifier sur CELCAT (groupe 386M) avant le départ pour le Campus Santé centre-ville."
    ]
  },
  scopeMatrix: [
    {
      part: "Intro + Partie 1 : Approche comptable & financière",
      note: "CC1",
      weight: "Très fort (cas chiffré ~10-12 pts)",
      includedItems: [
        "Modèle systémique et typologies (taille, secteur, finalité / prix économiquement significatif > 50 %, champ géographique).",
        "Monnaie vs valeur vs richesse, flux-stock, Trésorerie vs Résultat, Valeur du patrimoine (VP).",
        "Bilan, Compte de résultat, crédit client/fournisseur, immobilisation, emprunt, amortissement linéaire.",
        "Opérations d'inventaire (image juste et fidèle), affectation du résultat (DECO), coopératives/SCOP."
      ],
      excludedItems: [
        "Cryptomonnaies, monnaies numériques et monnaies locales (explicitement hors programme)."
      ]
    },
    {
      part: "Partie 2 : Approche juridique, Fiscalité & Protection sociale",
      note: "CC1",
      weight: "Fort (~8-10 pts)",
      includedItems: [
        "Personne physique vs morale, EI, Micro-entrepreneur (régime simplifié + salarié déguisé / lien de subordination).",
        "EURL, SASU, SARL, SA (37 000 €), SAS, SCOP & coopératives agricoles (1 homme = 1 voix, ristourne).",
        "Défaillances : cessation de paiement, redressement judiciaire, liquidation judiciaire, abus de biens sociaux.",
        "Fiscalité : IR (quotient familial + tranches), micro (71%/50%/34% + versement libératoire), IS (15 % jusqu'à 42 500 € sous conditions / 25 %, pertes reportables), mécanisme général TVA, Travailleur Non Salarié (TNS) vs assimilé salarié."
      ],
      excludedItems: [
        "SNC, Société à mission, Associations, EPIC, GIE.",
        "Procédures de prévention (mandat ad hoc, conciliation, sauvegarde).",
        "Franchise en base & régime réel TVA, CET, corrections fiscales complexes IS, optimisation fiscale des multinationales, formalités création/fermeture."
      ]
    },
    {
      part: "Partie 3 : L'entreprise dans l'économie",
      note: "CC2 (2e note !)",
      weight: "100 % de la note CC2",
      includedItems: [
        "Valeur ajoutée (VA = CA − CI, partage entre 5 acteurs, différence VA vs Résultat, VA client / valeur perçue).",
        "Marché & concurrence : prix/quantité d'équilibre, preneur vs faiseur de prix, chocs Offre/Demande, 5 conditions Concurrence Pure et Parfaite (CPP — Walras).",
        "Défaillances de marché (asymétrie, externalités, biens collectifs), monopole, oligopole, cartel/entente, Stackelberg.",
        "Circuit économique : 6 secteurs institutionnels, PIB réel & limites, inflation/désinflation/déflation, pouvoir d'achat, chômage BIT (Bureau International du Travail), balance commerciale, Carré magique de Kaldor."
      ],
      excludedItems: [
        "Valeur ajoutée d'une filière (pas au programme 2025-2026).",
        "Politiques économiques (2.4 : budgétaire, monétaire, protectionnisme/libre-échange) — reportées à janvier.",
        "Stratégies & diagnostic stratégique (1.2.C & Section 4 : concurrence monopolistique, 5 forces de Porter, stratégies génériques, Nokia/BIC/Renault-Nissan) — reportés à janvier."
      ]
    }
  ],
  blocks: [
    {
      id: "h1",
      title: "Heure 1 (0h00 → 1h00) — 🔥 Priorité #1 : Comptabilité & Finance (CC1)",
      badge: "Max points CC1",
      badgeClass: "badge-red",
      goal: "Sécuriser l'exercice chiffré complet (VP, Bilan, Tableau de trésorerie, Compte de résultat, Amortissement, Image fidèle).",
      tasks: [
        { id: "t1", title: "Lire Fiche 1 : Introduction & Typologies (10 min)", meta: "Piège classique : type d'entreprise ≠ statut juridique.", view: "cours", param: "fiche-1" },
        { id: "t2", title: "Maîtriser Fiche 2 : Compta, VP, Bilan, Compte de Résultat, Trésorerie (25 min)", meta: "Formules + les 5 écarts Résultat vs Trésorerie.", view: "cours", param: "fiche-2" },
        { id: "t3", title: "Manipuler Labo 1 : Simulateur Annale 2022-2023 (10 min)", meta: "Tester l'effet d'un crédit client/fournisseur et d'un emprunt.", view: "simulateurs", param: "sim-1" },
        { id: "t4", title: "Refaire Annales CC1 2022-2023 (P1) et 2024-2025 (15 min)", meta: "Vérifier calcul VP fin, amortissement et question 'image juste et fidèle'.", view: "annales", param: "cc1-2022-p1" }
      ]
    },
    {
      id: "h2",
      title: "Heure 2 (1h00 → 2h00) — ⚖️ Juridique, Fiscalité & Coopératives (CC1)",
      badge: "Points rédaction CC1",
      badgeClass: "badge-amber",
      goal: "Savoir argumenter un choix de statut (SARL/SAS/EI/SCOP), calculer IR/IS sans piège et traiter le cas auto-entrepreneur / Scop-Ti.",
      tasks: [
        { id: "t5", title: "Lire Fiche 3 : Formes juridiques, Salarié déguisé & SCOP (15 min)", meta: "Ne retenir que les statuts au programme.", view: "cours", param: "fiche-3" },
        { id: "t6", title: "Lire Fiche 4 : Défaillances, Fiscalité IR/IS/TVA & Protection sociale (15 min)", meta: "Retenir les seuils IS (15% ≤ 42 500 € si CA ≤ 10 M€ & ≥ 75 % personnes physiques) et cessation de paiement.", view: "cours", param: "fiche-4" },
        { id: "t7", title: "Tester Labo 2 (Onglet Fiscalité) sur 50 000 € & 7 000 € (10 min)", meta: "Comprendre pourquoi l'IR bat l'IS sur les petits bénéfices.", view: "simulateurs", param: "sim-2" },
        { id: "t8", title: "Étudier Annales CC1 2022-2023 (P2) & Cas Scop-Ti / Coop agricole (20 min)", meta: "Modèles de réponses argumentées type Marie Catalo.", view: "annales", param: "scop-ti" }
      ]
    },
    {
      id: "h3",
      title: "Heure 3 (2h00 → 3h00) — 📈 Économie : VA, Marché & Circuit (100 % du CC2)",
      badge: "2e note entière !",
      badgeClass: "badge-emerald",
      goal: "Le devoir du 18/12 donne une note de CC2 séparée uniquement sur la Partie 3 (hors Politiques éco & Stratégies). En 1h, tu sécurises la moitié de ta note du jour !",
      tasks: [
        { id: "t9", title: "Lire Fiche 5 : Valeur ajoutée & Marché / Concurrence (20 min)", meta: "VA = CA - CI (attention aux pièges sur CI), 5 bénéficiaires, CPP, monopole/oligopole.", view: "cours", param: "fiche-5" },
        { id: "t10", title: "Lire Fiche 6 : Circuit économique & Carré magique de Kaldor (20 min)", meta: "6 secteurs institutionnels, PIB réel vs limites, inflation/déflation, chômage BIT.", view: "cours", param: "fiche-6" },
        { id: "t11", title: "Manipuler Labo 2 (VA) & Labo 3 (Chocs O/D + Carré de Kaldor) (10 min)", meta: "Visualiser les déplacements de courbes et le partage de la VA.", view: "simulateurs", param: "sim-3" },
        { id: "t12", title: "Parcourir Annales Marché (Cadran) & Cas VA Renault (10 min)", meta: "Preneur vs faiseur de prix, justification du partage de la VA.", view: "annales", param: "marche-va" }
      ]
    },
    {
      id: "h4",
      title: "Heure 4 (3h00 → 4h00) — 🏆 Ancrage QCM, Pièges & CC Blanc",
      badge: "Validation finale",
      badgeClass: "badge-violet",
      goal: "Traquer les erreurs bêtes sur 45 QCM, ancrer les 42 flashcards et vérifier les réflexes sur le CC Blanc double-note.",
      tasks: [
        { id: "t13", title: "Faire les 25 QCM CC1 (Intro + Compta + Juridique) (12 min)", meta: "Viser ≥ 80 % puis refaire 'Mes erreurs uniquement'.", view: "qcm", param: "cc1" },
        { id: "t14", title: "Faire les 20 QCM CC2 (VA + Marché + Circuit/Indicateurs) (10 min)", meta: "Consolider tous les mécanismes de la Partie 3.", view: "qcm", param: "cc2" },
        { id: "t15", title: "Passer les 42 Flashcards (focus tag 'Piège') (13 min)", meta: "Raccourcis clavier : Espace (retourner), 1 (Maîtrisée), 2 (À revoir).", view: "flashcards", param: "piege" },
        { id: "t16", title: "Parcourir le CC Blanc 2h00 : vérifier tes méthodes de calcul (15 min)", meta: "Faire le cas comptable + l'exercice VA au brouillon et comparer au corrigé.", view: "partiel", param: "" },
        { id: "t17", title: "Relecture express des formules & du tableau Résultat vs Tréso (5 min)", meta: "Dernier ancrage mémoire avant le départ.", view: "cours", param: "fiche-2" },
        { id: "t18", title: "Check-list sac + calculatrice + vérification amphi CELCAT (5 min)", meta: "Pas de montre même à cadran, calculatrice collège/comptable, carte étudiante.", view: "strategie", param: "" }
      ]
    }
  ],
  methodology: [
    {
      title: "1. Lever les ambiguïtés explicitement",
      detail: "Sur tous ses sujets, Marie Catalo écrit : « S'il existe des ambiguïtés, ces dernières font partie du sujet et il appartient à l'étudiant de les lever en précisant les hypothèses retenues. » Si une date ou une règle semble floue, pose ton hypothèse clairement par écrit et déroule le calcul."
    },
    {
      title: "2. Structure : Identifier → Raisonner → Argumenter",
      detail: "Ne fais jamais une simple liste de définitions ni un oui/non mécanique. Définis d'abord le concept du cours (ex: trésorerie, VA, cessation de paiement), relie-le aux données chiffrées ou aux faits de l'annexe, puis nuance (« il apparaît que... », limites/enjeux)."
    },
    {
      title: "3. Écrire pour un lecteur ignorant la question",
      detail: "Ton paragraphe doit se suffire à lui-même : reformule le problème posé dans ta première phrase et intègre les exemples du texte comme preuve de ta démonstration."
    },
    {
      title: "4. Mettre les chapitres en relation",
      detail: "Les cas transversaux (comme Scop-Ti ou CC1 2022-2023) croisent exprès typologie + compta + juridique + fiscalité + valeur client. Fais apparaître les liens de cause à effet (ex : délai client de 6 mois → déficit de trésorerie → risque de cessation de paiement → redressement/liquidation)."
    }
  ]
};
