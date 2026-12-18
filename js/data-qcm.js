window.CE_QCM = [
  // ======================== INTRO (5 Q - CC1) ========================
  {
    id: "q1", cat: "intro", note: "CC1",
    q: "En comptabilité nationale, à partir de quel critère une production est-elle qualifiée de « marchande » ?",
    opts: [
      "Elle est réalisée par une société commerciale (SARL, SAS ou SA)",
      "Son prix de vente couvre plus de 50 % de ses coûts de production (prix économiquement significatif)",
      "L'entité réalise un bénéfice positif en fin d'exercice",
      "Elle est destinée uniquement à des particuliers"
    ],
    ans: 1,
    expl: "Une production est marchande si elle est vendue à un prix économiquement significatif, c'est-à-dire couvrant > 50 % des coûts de production. En dessous (< 50 % ou gratuité), elle est non marchande."
  },
  {
    id: "q2", cat: "intro", note: "CC1",
    q: "Une entreprise de négoce (achat de marchandises pour les revendre sans transformation) avec 4 salariés relève de :",
    opts: [
      "La taille PME et du secteur secondaire",
      "La taille TPE et du secteur primaire",
      "La taille TPE (micro-entreprise INSEE < 10 sal.) et du secteur tertiaire",
      "La taille ETI et du secteur tertiaire"
    ],
    ans: 2,
    expl: "Annale CC1 2022-2023 : < 10 salariés = TPE (micro-entreprise au sens INSEE) ; le négoce / commerce appartient au secteur tertiaire."
  },
  {
    id: "q3", cat: "intro", note: "CC1",
    q: "Lorsqu'un sujet demande de « caractériser le type d'entreprise », quels critères devez-vous mobiliser ?",
    opts: [
      "Uniquement le choix entre SARL, SAS et Entreprise Individuelle",
      "Taille, secteur d'activité, finalité (lucrative/non lucrative) et champ géographique",
      "Uniquement le montant du capital social et le régime fiscal",
      "Les 5 forces de Porter et la stratégie générique"
    ],
    ans: 1,
    expl: "Piège classique d'annale : le TYPE d'entreprise renvoie à la typologie (taille, secteur, finalité, champ géographique) et NON au statut juridique."
  },
  {
    id: "q4", cat: "intro", note: "CC1",
    q: "Quelle affirmation décrit correctement la notion d'entreprise dans le modèle systémique ?",
    opts: [
      "Un système fermé qui ne dépend pas de son environnement",
      "Un système ouvert, finalisé et organisé qui interagit par des flux avec ses parties prenantes",
      "Un organisme public exclusivement tourné vers la production non marchande",
      "Une entité dont le seul but théorique possible est la baisse des salaires"
    ],
    ans: 1,
    expl: "Dans l'approche systémique, l'entreprise est un système ouvert (échanges de flux), organisé en sous-systèmes et finalisé."
  },
  {
    id: "q5", cat: "intro", note: "CC1",
    q: "Selon la classification INSEE des tailles d'entreprises, une ETI emploie :",
    opts: [
      "De 10 à 249 salariés",
      "De 250 à 4 999 salariés",
      "Plus de 5 000 salariés",
      "Moins de 10 salariés"
    ],
    ans: 1,
    expl: "TPE/Micro < 10 ; PME = 10 à 249 ; ETI = 250 à 4 999 ; Grande Entreprise (GE) ≥ 5 000 salariés."
  },

  // ======================== COMPTA & FINANCES (10 Q - CC1) ========================
  {
    id: "q6", cat: "compta", note: "CC1",
    q: "Quelle est la formule exacte de la Valeur du Patrimoine (VP) d'une entreprise ?",
    opts: [
      "Produits − Charges",
      "Valeur des biens + Créances + Disponibilités − Dettes",
      "Chiffre d'affaires − Consommations intermédiaires",
      "Encaissements − Décaissements"
    ],
    ans: 1,
    expl: "VP = Biens (en Valeur Nette Comptable = VNC) + Créances + Disponibilités − Dettes = Capitaux propres au bilan."
  },
  {
    id: "q7", cat: "compta", note: "CC1",
    q: "Au 01/01/N, vous déposez 12 000 € en capital, empruntez 10 000 € et achetez comptant un véhicule 20 000 €. Quelle est votre trésorerie et votre VP au 01/01 ?",
    opts: [
      "Trésorerie = 22 000 € ; VP = 12 000 €",
      "Trésorerie = 2 000 € ; VP = 22 000 €",
      "Trésorerie = 2 000 € ; VP = 12 000 €",
      "Trésorerie = 12 000 € ; VP = 20 000 €"
    ],
    ans: 2,
    expl: "Annale CC1 2022-2023 : Tréso = 12 000 + 10 000 − 20 000 = 2 000 €. VP = 20 000 (véhicule) + 2 000 (tréso) − 10 000 (dette) = 12 000 €."
  },
  {
    id: "q8", cat: "compta", note: "CC1",
    q: "Une machine achetée 25 000 € le 01/01/N est amortie linéairement sur 5 ans. Quel est l'impact de cet amortissement sur l'exercice N ?",
    opts: [
      "Une charge de 5 000 € au Compte de résultat ET un décaissement de 5 000 € en trésorerie",
      "Une charge de 5 000 € au Compte de résultat et AUCUN impact sur la trésorerie",
      "Aucun impact sur le Compte de résultat mais −5 000 € en trésorerie",
      "Une augmentation de la Valeur Nette Comptable (VNC) du bien à 30 000 €"
    ],
    ans: 1,
    expl: "L'amortissement constate la perte de valeur (usure) : c'est une charge calculée non décaissée (aucune sortie d'argent)."
  },
  {
    id: "q9", cat: "compta", note: "CC1",
    q: "Lorsqu'une entreprise rembourse une échéance d'emprunt de 2 500 € dont 2 000 € de capital et 500 € d'intérêts :",
    opts: [
      "Les 2 500 € figurent en charges au Compte de résultat",
      "Seuls les 2 000 € de capital figurent au Compte de résultat",
      "Seuls les 500 € d'intérêts figurent en charges financières au Compte de Résultat ; les 2 500 € sortent de la trésorerie",
      "Rien ne sort de la trésorerie"
    ],
    ans: 2,
    expl: "Le remboursement du capital réduit la dette au bilan (pas une charge !). Seuls les intérêts (500 €) sont une charge financière au Compte de Résultat. La trésorerie diminue de 2 500 €."
  },
  {
    id: "q10", cat: "compta", note: "CC1",
    q: "Des achats annuels de 24 000 € sont réglés avec un délai fournisseur d'1 mois (régulier sur l'année). Quel montant reste en dettes fournisseurs au 31/12 ?",
    opts: [
      "0 €",
      "2 000 € (1/12 de 24 000 €)",
      "22 000 € (11/12 de 24 000 €)",
      "4 000 €"
    ],
    ans: 1,
    expl: "Avec 1 mois de crédit fournisseur, 11/12 sont décaissés dans l'année (22 000 €) et le dernier mois (1/12 = 2 000 €) reste dû au 31/12."
  },
  {
    id: "q11", cat: "compta", note: "CC1",
    q: "Annale CC1 2024-2025 : Pourquoi un bilan qui intègre les stocks mais oublie les amortissements ne donne-t-il PAS une « image juste et fidèle » ?",
    opts: [
      "Parce que les amortissements doivent figurer dans les ventes",
      "Parce qu'il manque les opérations d'inventaire sur les immobilisations (la valeur des biens et le résultat sont surestimés)",
      "Parce que le bilan ne contient jamais de stocks",
      "Parce que le capital social doit être amorti"
    ],
    ans: 1,
    expl: "L'image juste et fidèle exige toutes les opérations d'inventaire : stocks ET dotations aux amortissements."
  },
  {
    id: "q12", cat: "compta", note: "CC1",
    q: "Si une entreprise a une trésorerie négative (découvert bancaire), où figure ce solde au bilan ?",
    opts: [
      "En négatif dans les immobilisations",
      "En disponibilités à l'Actif circulant",
      "En dettes financières / découvert au Passif",
      "En produits exceptionnels au Compte de résultat"
    ],
    ans: 2,
    expl: "Cas Scop-Ti Q4 : si la trésorerie est négative, c'est une avance de la banque qui figure en dettes au passif du bilan."
  },
  {
    id: "q13", cat: "compta", note: "CC1",
    q: "Entre le 01/01 et le 31/12, sans aucun nouvel apport ni prélèvement, la VP passe de 20 000 € à 23 500 €. Quel est le résultat comptable ?",
    opts: [
      "Perte de −3 500 €",
      "Bénéfice de +3 500 €",
      "Bénéfice de +23 500 €",
      "Impossible à savoir sans le tableau de trésorerie"
    ],
    ans: 1,
    expl: "Hors apports/prélèvements, Résultat = VP fin − VP début = 23 500 − 20 000 = +3 500 €."
  },
  {
    id: "q14", cat: "compta", note: "CC1",
    q: "Dans le partage / affectation du résultat d'une SARL ou SAS qui réalise un bénéfice, la réserve légale obligatoire est de :",
    opts: [
      "50 % du bénéfice chaque année sans plafond",
      "5 % du bénéfice net jusqu'à ce que la réserve légale atteigne 10 % du capital social",
      "10 % du chiffre d'affaires",
      "100 % versé en dividendes obligatoirement"
    ],
    ans: 1,
    expl: "Règle légale (cas DECO) : dotation minimale de 5 % du bénéfice net à la réserve légale jusqu'au plafond de 10 % du capital social."
  },
  {
    id: "q15", cat: "compta", note: "CC1",
    q: "Les ventes figurant au Compte de résultat (Chiffre d'affaires) sont comptabilisées :",
    opts: [
      "Toutes Taxes Comprises (TTC) et uniquement lorsqu'elles sont encaissées",
      "Hors Taxes (HT) dès la facturation (comptabilité d'engagement), qu'elles soient encaissées ou à crédit",
      "Hors Taxes (HT) et uniquement lorsqu'elles sont encaissées",
      "Uniquement pour les ventes aux particuliers"
    ],
    ans: 1,
    expl: "Sauf exception, les entreprises tiennent une comptabilité d'engagement et enregistrent le CA HT dès la facturation."
  },

  // ======================== JURIDIQUE & FISCALITE (10 Q - CC1) ========================
  {
    id: "q16", cat: "juridique", note: "CC1",
    q: "Quelle affirmation est EXACTE concernant le statut du « micro-entrepreneur » (auto-entrepreneur) ?",
    opts: [
      "C'est une société à responsabilité limitée avec un capital social de 1 000 €",
      "Ce n'est pas une forme juridique en soi mais un régime fiscal, social et comptable simplifié de l'Entreprise Individuelle",
      "Ses cotisations sociales sont calculées sur son bénéfice réel après déduction de toutes ses charges",
      "Il bénéficie automatiquement de l'assurance chômage salariée"
    ],
    ans: 1,
    expl: "Point clé du cours : le micro-entrepreneur reste une EI ; il paie impôts et cotisations sur son CA encaissé sans déduire ses charges réelles."
  },
  {
    id: "q17", cat: "juridique", note: "CC1",
    q: "Dans quelle société un entrepreneur seul bénéficie-t-il du statut social d'« assimilé salarié » ?",
    opts: [
      "EURL (gérant associé unique)",
      "Entreprise Individuelle (EI)",
      "SASU (président)",
      "Micro-entrepreneur"
    ],
    ans: 2,
    expl: "En SASU (comme le président de SAS ou le gérant minoritaire de SARL), le dirigeant est assimilé salarié. En EI et EURL (associé unique), il est TNS (Travailleur Non Salarié)."
  },
  {
    id: "q18", cat: "juridique", note: "CC1",
    q: "Quelle forme juridique exige un capital social minimum de 37 000 € et autorise l'appel public à l'épargne (cotation en bourse) ?",
    opts: [
      "La SARL",
      "La SAS",
      "La SA (Société Anonyme)",
      "La SCOP"
    ],
    ans: 2,
    expl: "La SA exige 37 000 € minimum de capital et permet seule d'être cotée en bourse."
  },
  {
    id: "q19", cat: "juridique", note: "CC1",
    q: "Quel est le critère juridique décisif permettant de requalifier un auto-entrepreneur (livreur/VTC) en « salarié déguisé » ?",
    opts: [
      "Le fait qu'il utilise un smartphone",
      "L'existence d'un lien de subordination (directives, contrôle, sanction par le donneur d'ordre)",
      "Le fait qu'il dépasse 10 000 € de chiffre d'affaires",
      "Le fait qu'il ait un compte bancaire professionnel"
    ],
    ans: 1,
    expl: "Le lien de subordination (pouvoir de direction, contrôle et sanction) caractérise le contrat de travail et fonde la requalification."
  },
  {
    id: "q20", cat: "juridique", note: "CC1",
    q: "Dans une SCOP (Société Coopérative et Participative), comment fonctionnent le droit de vote en AG et la propriété ?",
    opts: [
      "1 action = 1 voix ; les investisseurs extérieurs sont obligatoirement majoritaires",
      "1 personne = 1 voix ; les salariés sont associés coopérateurs majoritaires",
      "Le vote est réservé uniquement au banquier prêteur",
      "Les réserves peuvent être partagées librement entre les associés à tout moment"
    ],
    ans: 1,
    expl: "Règle coopérative : gestion démocratique 1 homme = 1 voix, réserves impartageables, et en SCOP les salariés sont majoritaires."
  },
  {
    id: "q21", cat: "fiscalite", note: "CC1",
    q: "À quel moment une entreprise est-elle juridiquement en « cessation de paiement » ?",
    opts: [
      "Dès que son résultat comptable annuel est négatif",
      "Lorsque son actif disponible ne permet plus de faire face à son passif exigible (dettes échues)",
      "Dès qu'elle contracte un emprunt bancaire",
      "Dès que son chiffre d'affaires baisse de 5 %"
    ],
    ans: 1,
    expl: "Cessation de paiement = actif disponible (trésorerie) < passif exigible (dettes échues). Impose le dépôt de bilan au tribunal (redressement ou liquidation)."
  },
  {
    id: "q22", cat: "fiscalite", note: "CC1",
    q: "Parmi ces procédures, laquelle entraîne la « mort » de l'entreprise (arrêt d'activité et vente des actifs pour payer les créanciers) ?",
    opts: [
      "Le redressement judiciaire",
      "La liquidation judiciaire",
      "L'affectation en réserve légale",
      "Le versement d'une ristourne"
    ],
    ans: 1,
    expl: "La liquidation judiciaire est prononcée quand le redressement est manifestement impossible."
  },
  {
    id: "q23", cat: "fiscalite", note: "CC1",
    q: "Une PME (CA = 3 M€, capital détenu à 100 % par 2 personnes physiques) réalise un bénéfice avant impôt de 50 000 € et n'a pas de pertes antérieures. Quel est le montant de son IS ?",
    opts: [
      "12 500 € (tout à 25 %)",
      "7 500 € (tout à 15 %)",
      "8 250 € (42 500 × 15 % + 7 500 × 25 %)",
      "0 € grâce au quotient familial"
    ],
    ans: 2,
    expl: "Les 2 conditions du taux réduit sont remplies (CA ≤ 10 M€ et ≥ 75 % détenus par des personnes physiques). IS = 42 500 × 15 % (6 375 €) + 7 500 × 25 % (1 875 €) = 8 250 €."
  },
  {
    id: "q24", cat: "fiscalite", note: "CC1",
    q: "Une société a un bénéfice avant impôt de 50 000 €, un CA de 50 M€ (> 10 M€) et un report à nouveau négatif (pertes reportables) de 20 000 €. Quel est son IS ?",
    opts: [
      "7 500 €",
      "12 500 €",
      "4 500 €",
      "8 250 €"
    ],
    ans: 0,
    expl: "TD Fiscalité 2026 Sujet B : Assiette = 50 000 − 20 000 = 30 000 €. CA > 10 M€ donc taux 25 % : IS = 30 000 × 25 % = 7 500 €."
  },
  {
    id: "q25", cat: "fiscalite", note: "CC1",
    q: "En quoi un gérant de société à responsabilité limitée (SARL/SAS) peut-il tout de même engager son patrimoine personnel ?",
    opts: [
      "Jamais, en aucune circonstance",
      "En cas de faute de gestion, de caution personnelle auprès de la banque ou d'abus de biens sociaux",
      "Dès que la société verse un dividende",
      "Uniquement si la TVA passe à 20 %"
    ],
    ans: 1,
    expl: "La responsabilité limitée tombe en cas de faute de gestion avérée, d'engagement de caution personnelle ou d'abus de biens sociaux."
  },

  // ======================== ECO : VALEUR AJOUTEE (6 Q - CC2) ========================
  {
    id: "q26", cat: "eco-va", note: "CC2",
    q: "Une entreprise réalise 100 000 € de CA, achète 35 000 € de matières premières, paie 5 000 € d'électricité/loyers, 30 000 € de salaires, 4 000 € d'impôts et 6 000 € d'amortissements. Quelle est sa Valeur Ajoutée ?",
    opts: [
      "20 000 €",
      "60 000 €",
      "65 000 €",
      "30 000 €"
    ],
    ans: 1,
    expl: "CI = 35 000 (matières) + 5 000 (électricité/loyers) = 40 000 €. Salaires, impôts et amortissements ne sont JAMAIS des CI ! VA = 100 000 − 40 000 = 60 000 €."
  },
  {
    id: "q27", cat: "eco-va", note: "CC2",
    q: "Parmi ces éléments, lequel EST une consommation intermédiaire (CI) ?",
    opts: [
      "Les salaires et cotisations sociales des employés",
      "L'achat d'une machine amortie sur 5 ans",
      "Les achats de matières premières et services externes (énergie, sous-traitance) détruits/utilisés dans la production",
      "Les intérêts d'emprunt versés à la banque"
    ],
    ans: 2,
    expl: "Les CI sont les biens et services achetés à des entreprises tierces (hors banques) et consommés/transformés dans le cycle de production."
  },
  {
    id: "q28", cat: "eco-va", note: "CC2",
    q: "Quels sont les 5 bénéficiaires du partage de la Valeur Ajoutée ?",
    opts: [
      "Fournisseurs, Clients, Concurrents, Banques, État",
      "Salariés, État (impôts), Prêteurs/Banques (intérêts), Actionnaires (dividendes), Entreprise (autofinancement)",
      "Salariés, Ménages, Exportateurs, Importateurs, Banque centrale",
      "Clients, Sous-traitants, Syndicats, Tribunal de commerce, État"
    ],
    ans: 1,
    expl: "Les fournisseurs sont payés AVANT la VA (dans les CI). La VA rémunère les 5 acteurs ayant contribué à sa création."
  },
  {
    id: "q29", cat: "eco-va", note: "CC2",
    q: "Dans le cas Renault 2010 (CA 32 008 M€, Achats matières 23 051 M€, Autres achats/services ext. 6 771 M€, Salaires 2 470 M€), quelle est la VA ?",
    opts: [
      "2 186 M€",
      "−284 M€",
      "8 957 M€",
      "29 822 M€"
    ],
    ans: 0,
    expl: "TD VA corrigé : CI = 23 051 + 6 771 = 29 822 M€. VA = 32 008 − 29 822 = 2 186 M€."
  },
  {
    id: "q30", cat: "eco-va", note: "CC2",
    q: "Quelle est la différence fondamentale entre la Valeur Ajoutée et le Bénéfice ?",
    opts: [
      "Il n'y en a aucune, ce sont deux synonymes",
      "La VA est la richesse brute créée avant rémunération des salariés/État/banques ; le bénéfice est ce qui reste après ces rémunérations et les amortissements",
      "Le bénéfice est toujours supérieur à la Valeur Ajoutée",
      "La VA est réservée aux associations"
    ],
    ans: 1,
    expl: "La VA (« le gâteau ») est partagée entre les 5 acteurs ; le bénéfice ne correspond qu'à une fraction restante (dividendes + réserves)."
  },
  {
    id: "q31", cat: "eco-va", note: "CC2",
    q: "En matière de Valeur Ajoutée Client, quand un consommateur décide-t-il d'acheter un produit ?",
    opts: [
      "Uniquement quand le prix est nul",
      "Lorsque le prix payé lui apparaît inférieur ou égal à la valeur perçue (usage + estime)",
      "Uniquement quand le produit est fabriqué en monopole",
      "Dès que les consommations intermédiaires augmentent"
    ],
    ans: 1,
    expl: "Cas Scop-Ti Q6 : le client arbitre entre le prix et la valeur perçue (attributs d'usage et d'estime) et achète si Prix ≤ Valeur perçue."
  },

  // ======================== ECO : MARCHE & CONCURRENCE (7 Q - CC2) ========================
  {
    id: "q32", cat: "eco-marche", note: "CC2",
    q: "Sur un marché en Concurrence Pure et Parfaite (CPP), les offreurs et demandeurs sont :",
    opts: [
      "Faiseurs de prix (price makers)",
      "Preneurs de prix (price takers)",
      "En situation de monopole légal",
      "Regroupés en cartel légal"
    ],
    ans: 1,
    expl: "Grâce à l'atomicité et à l'homogénéité du produit, aucun acteur ne peut influencer seul le prix d'équilibre : tous sont preneurs de prix."
  },
  {
    id: "q33", cat: "eco-marche", note: "CC2",
    q: "Parmi les 5 conditions de la Concurrence Pure et Parfaite (Walras), laquelle signifie que les biens vendus sont identiques ?",
    opts: [
      "L'atomicité",
      "La fluidité",
      "L'homogénéité du produit",
      "La transparence de l'information"
    ],
    ans: 2,
    expl: "Homogénéité = produits parfaitement substituables/identiques, de sorte que la concurrence ne porte que sur le prix."
  },
  {
    id: "q34", cat: "eco-marche", note: "CC2",
    q: "Sur un marché concurrentiel, une hausse brutale du prix des matières premières (choc d'offre négatif) entraîne :",
    opts: [
      "Une baisse du prix d'équilibre et une hausse des quantités",
      "Un déplacement de la courbe d'offre vers la gauche → hausse du prix d'équilibre et baisse des quantités",
      "Un déplacement de la courbe de demande vers la droite",
      "Aucun effet sur le prix d'équilibre"
    ],
    ans: 1,
    expl: "La hausse des coûts réduit l'offre à chaque niveau de prix (courbe O vers la gauche) : le prix augmente et la quantité échangée diminue."
  },
  {
    id: "q35", cat: "eco-marche", note: "CC2",
    q: "Attention piège : sur le « marché du travail », qui constitue l'OFFRE de travail et qui constitue la DEMANDE de travail ?",
    opts: [
      "L'offre vient des entreprises et la demande des travailleurs",
      "L'offre de travail vient des travailleurs (ménages) et la demande vient des entreprises (employeurs)",
      "L'offre vient uniquement de l'État",
      "Les deux viennent uniquement des banques"
    ],
    ans: 1,
    expl: "TD Environnement concurrentiel : les travailleurs offrent leur force de travail ; les entreprises demandent du travail."
  },
  {
    id: "q36", cat: "eco-marche", note: "CC2",
    q: "Dans le tableau de Stackelberg, quel marché réunit « quelques offreurs » face à « de nombreux demandeurs » ?",
    opts: [
      "Un monopole",
      "Un oligopole",
      "Un oligopsone",
      "Une concurrence pure"
    ],
    ans: 1,
    expl: "Quelques offreurs / nombreux demandeurs = oligopole (cas particulier : duopole = 2 offreurs). Quelques demandeurs / nombreux offreurs = oligopsone."
  },
  {
    id: "q37", cat: "eco-marche", note: "CC2",
    q: "Pourquoi les cartels (ententes secrètes sur les prix entre concurrents d'un oligopole) sont-ils interdits et sanctionnés ?",
    opts: [
      "Parce qu'ils font baisser les prix sous les coûts de production",
      "Parce qu'ils faussent la concurrence, maintiennent des prix artificiellement élevés au détriment des consommateurs et créent une mauvaise allocation des ressources",
      "Parce qu'ils augmentent les salaires",
      "Uniquement pour les entreprises de moins de 10 salariés"
    ],
    ans: 1,
    expl: "Voir cartel des compotes / droit antitrust : l'Autorité de la concurrence sanctionne les ententes illicites pour protéger le pouvoir d'achat et la concurrence."
  },
  {
    id: "q38", cat: "eco-marche", note: "CC2",
    q: "L'émission de gaz à effet de serre par une usine (qui dégrade l'air sans que ce coût soit payé dans le prix du bien) est une défaillance de marché appelée :",
    opts: [
      "Asymétrie d'information",
      "Externalité négative",
      "Bien collectif pur",
      "Monopole naturel"
    ],
    ans: 1,
    expl: "Externalité négative : effet néfaste sur un tiers sans compensation monétaire par le marché (d'où la création d'un marché de quotas de CO₂)."
  },

  // ======================== ECO : CIRCUIT & INDICATEURS (7 Q - CC2) ========================
  {
    id: "q39", cat: "eco-circuit", note: "CC2",
    q: "En comptabilité nationale, quel secteur institutionnel regroupe les banques et assurances (et crée la monnaie scripturale via le crédit) ?",
    opts: [
      "Les Sociétés Non Financières (SNF)",
      "Les Sociétés Financières (SF)",
      "Les Administrations Publiques (APU)",
      "Les ISBLSM"
    ],
    ans: 1,
    expl: "Les Sociétés Financières (SF) assurent l'intermédiation financière et la création de monnaie par l'octroi de crédits."
  },
  {
    id: "q40", cat: "eco-circuit", note: "CC2",
    q: "Dans les 6 secteurs institutionnels de l'INSEE, les associations, syndicats et ONG qui rendent des services non marchands aux ménages forment :",
    opts: [
      "Les APU",
      "Les ISBLSM (Institutions Sans But Lucratif au Service des Ménages)",
      "Les SNF",
      "Le Reste du Monde"
    ],
    ans: 1,
    expl: "Les ISBLSM produisent des services non marchands destinés aux ménages grâce aux dons, cotisations volontaires et subventions."
  },
  {
    id: "q41", cat: "eco-circuit", note: "CC2",
    q: "Quel indicateur faut-il utiliser pour mesurer la véritable croissance économique (en quantité produite) d'un pays d'une année sur l'autre ?",
    opts: [
      "La variation du PIB nominal (en valeur courante) sans tenir compte des prix",
      "La variation du PIB réel (en volume, corrigé de l'inflation)",
      "Le montant total du budget de l'État",
      "Le cours du Bitcoin"
    ],
    ans: 1,
    expl: "Pour ne pas confondre hausse des prix et hausse réelle de la production, on utilise le PIB réel (en volume, déflaté de l'inflation)."
  },
  {
    id: "q42", cat: "eco-circuit", note: "CC2",
    q: "Parmi ces éléments, lequel illustre une LIMITE reconnue du PIB comme indicateur de bien-être ?",
    opts: [
      "Le PIB ne compte jamais les ventes des entreprises industrielles",
      "Le PIB ignore le travail domestique/bénévolat, les inégalités et peut augmenter lors de catastrophes (dépenses de réparation/dépollution)",
      "Le PIB est toujours égal à la balance commerciale",
      "Le PIB inclut uniquement les administrations publiques"
    ],
    ans: 1,
    expl: "Le PIB est un indicateur de production monétaire : il exclut les activités non rémunérées et comptabilise positivement les activités réparant des nuisances."
  },
  {
    id: "q43", cat: "eco-circuit", note: "CC2",
    q: "Si votre salaire augmente de +2 % sur l'année et que l'inflation (IPC — Indice des Prix à la Consommation) est de +4,5 %, qu'advient-il de votre pouvoir d'achat ?",
    opts: [
      "Il augmente de +2 %",
      "Il baisse (les prix ont augmenté plus vite que le revenu nominal)",
      "Il reste strictement identique",
      "On est en déflation"
    ],
    ans: 1,
    expl: "Le pouvoir d'achat évolue comme l'écart entre le revenu et les prix (inflation) : +2 % < +4,5 % → perte de pouvoir d'achat."
  },
  {
    id: "q44", cat: "eco-circuit", note: "CC2",
    q: "Quels sont les 4 objectifs du Carré magique de Nicholas Kaldor ?",
    opts: [
      "Croissance du PIB, Stabilité des prix (faible inflation), Plein emploi, Équilibre/excédent extérieur",
      "Baisse des impôts, Hausse des salaires, Zéro dette, Zéro exportation",
      "Monopole, Oligopole, CPP, Cartel",
      "IR, IS, TVA, CET"
    ],
    ans: 0,
    expl: "Les 4 sommets du Carré magique de Kaldor : Croissance, Stabilité des prix, Plein emploi, Équilibre extérieur (impossibles à atteindre ensemble)."
  },
  {
    id: "q45", cat: "eco-circuit", note: "CC2",
    q: "Pourquoi les économistes considèrent-ils la « déflation » (baisse générale et durable des prix) comme dangereuse ?",
    opts: [
      "Parce qu'elle fait automatiquement exploser les salaires",
      "Parce que les ménages reportent leurs achats en attendant des prix encore plus bas → baisse de la demande, chute des profits, baisse des salaires et hausse du chômage",
      "Parce qu'elle augmente la valeur du PIB nominal",
      "Parce qu'elle supprime toutes les importations"
    ],
    ans: 1,
    expl: "Spirale déflationniste : attentisme des consommateurs et alourdissement réel des dettes → contraction de l'activité et chômage."
  }
];
