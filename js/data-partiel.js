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
          enonce: "Le 01/01/N, une entrepreneuse crée l'EURL <strong>Atelier Vélo-Élec</strong> (achat-revente et entretien de vélos électriques, 1 salarié). Elle apporte <strong>15 000 €</strong> en capital et contracte un emprunt de <strong>12 000 €</strong> remboursable par amortissement constant sur <strong>4 ans</strong> (intérêts <strong>5 %</strong>/an prélevés le 31/12/N). Le 01/01/N, elle achète comptant un atelier équipé pour <strong>20 000 €</strong>, amorti linéairement sur <strong>5 ans</strong>. Durant l'année N (pays sans TVA, aucun dividende prélevé) : achats de vélos/pièces à vendre <strong>24 000 €</strong> (tout est revendu, crédit fournisseur <strong>1 mois</strong>) ; ventes de l'année <strong>48 000 €</strong> (crédit client <strong>1 mois</strong>) ; loyers/électricité/assurances payés comptant <strong>6 000 €</strong>.",
          items: [
            {
              id: "cc1_q1",
              pts: 1.5,
              q: "1. Caractérisez le TYPE d'entreprise présentée (sans confondre avec le statut juridique EURL).",
              a: "• <strong>Taille</strong> : TPE (&lt; 10 salariés).<br>• <strong>Secteur d'activité</strong> : secteur tertiaire (négoce et services de réparation/entretien).<br>• <strong>Finalité</strong> : entreprise au sens strict (lucrative, production marchande vendue à un prix &gt; 50 % des coûts).<br>• <strong>Champ géographique</strong> : local / régional."
            },
            {
              id: "cc1_q2",
              pts: 2.5,
              q: "2. Calculez la Trésorerie et la Valeur du Patrimoine (VP) au 01/01/N et présentez le Bilan d'ouverture.",
              a: "• <strong>Trésorerie 01/01</strong> = 15 000 (apport) + 12 000 (emprunt) − 20 000 (atelier) = <strong>7 000 €</strong>.<br>• <strong>VP 01/01</strong> = 20 000 (immo) + 7 000 (tréso) − 12 000 (dette) = <strong>15 000 €</strong> (= capital social).<br>• <strong>Bilan d'ouverture (01/01/N)</strong> : Actif = Immo corp. 20 000 + Dispo 7 000 = <strong>27 000 €</strong> | Passif = Capital 15 000 + Emprunt 12 000 = <strong>27 000 €</strong>."
            },
            {
              id: "cc1_q3",
              pts: 2,
              q: "3. Établissez le tableau de Trésorerie et calculez la Trésorerie au 31/12/N.",
              a: "• Encaissements ventes (11/12 de 48 000 €) = <strong>44 000 €</strong> (reste 4 000 € de créances clients).<br>• Décaissements achats (11/12 de 24 000 €) = <strong>22 000 €</strong> (reste 2 000 € de dettes fournisseurs).<br>• Remboursement capital emprunt = 12 000 / 4 = <strong>3 000 €</strong> ; Intérêts = 12 000 × 5 % = <strong>600 €</strong>.<br>• <strong>Trésorerie 31/12</strong> = 7 000 + 44 000 − 22 000 − 6 000 − 3 000 − 600 = <strong>19 400 €</strong>."
            },
            {
              id: "cc1_q4",
              pts: 2,
              q: "4. Établissez le Compte de Résultat de l'exercice N (avant impôt) et calculez l'amortissement annuel.",
              a: "• <strong>Amortissement atelier</strong> = 20 000 / 5 = <strong>4 000 €</strong> (VNC fin = 16 000 €).<br>• <strong>Produits</strong> : Ventes = <strong>48 000 €</strong>.<br>• <strong>Charges</strong> : Achats 24 000 + Autres charges 6 000 + Dotation amortissements 4 000 + Charges financières (intérêts) 600 = <strong>34 600 €</strong>.<br>• <strong>Résultat comptable (bénéfice)</strong> = 48 000 − 34 600 = <strong>+13 400 €</strong>."
            },
            {
              id: "cc1_q5",
              pts: 1.5,
              q: "5. Calculez la Valeur du Patrimoine au 31/12/N, vérifiez le Résultat et l'équilibre du Bilan de clôture.",
              a: "• <strong>Actif fin</strong> : Immo VNC 16 000 + Créances clients 4 000 + Disponibilités 19 400 = <strong>39 400 €</strong>.<br>• <strong>Dettes fin</strong> : Emprunt restant (12 000 − 3 000 = 9 000) + Dettes fournisseurs 2 000 = <strong>11 000 €</strong>.<br>• <strong>VP 31/12</strong> = 39 400 − 11 000 = <strong>28 400 €</strong>.<br>• <strong>Vérification</strong> : VP fin (28 400) − VP début (15 000) = <strong>+13 400 € = Résultat</strong> ! Total Passif = 15 000 + 13 400 + 9 000 + 2 000 = <strong>39 400 € = Total Actif</strong>."
            },
            {
              id: "cc1_q6",
              pts: 1.5,
              q: "6. Expliquez l'écart entre le Résultat (+13 400 €) et la variation de Trésorerie (+12 400 €), puis rappelez le rôle des amortissements pour « l'image juste et fidèle ».",
              a: "• <strong>Écart de −1 000 €</strong> = +4 000 € (amortissement non décaissé) − 3 000 € (remboursement du capital de l'emprunt décaissé mais hors CR) − 4 000 € (créances clients non encore encaissées) + 2 000 € (dettes fournisseurs non encore payées).<br>• <strong>Image juste et fidèle</strong> : obligatoire d'enregistrer toutes les opérations d'inventaire (stocks et amortissements) pour ne pas surestimer la valeur du patrimoine et du résultat."
            }
          ]
        },
        {
          id: "ex2",
          title: "Exercice 2 (9 pts) — Fiscalité, Choix du statut & Risque de défaillance",
          enonce: "On continue sur <strong>Atelier Vélo-Élec</strong> (résultat avant impôt = <strong>13 400 €</strong>, CA = 48 000 €).",
          items: [
            {
              id: "cc1_q7",
              pts: 3,
              q: "7. Comparez l'impôt dû à l'IR (associée unique célibataire, 1 part, sans autre revenu) vs à l'IS. Quel serait l'IS si l'EURL disposait de 10 000 € de pertes antérieures reportables ?",
              a: "• <strong>IR 2026 (1 part sur 13 400 €)</strong> : 0 à 11 600 € = 0 € ; (13 400 − 11 600) × 11 % = <strong>198 €</strong> (197,89 € avec borne 11 601).<br>• <strong>IS (sans pertes)</strong> : CA ≤ 10 M€ et 100 % PP → taux réduit <strong>15 %</strong> : 13 400 × 15 % = <strong>2 010 €</strong>. L'<strong>IR est nettement plus avantageux</strong> ici.<br>• <strong>IS avec 10 000 € de pertes antérieures</strong> : Assiette = 13 400 − 10 000 = 3 400 € → IS = 3 400 × 15 % = <strong>510 €</strong> (Résultat net = 12 890 €)."
            },
            {
              id: "cc1_q8",
              pts: 3,
              q: "8. L'associée souhaite accueillir 2 salariés pour gérer l'entreprise démocratiquement à égalité. Quel statut juridique recommander et pourquoi ? Comparez aussi brièvement EURL (TNS) vs SASU.",
              a: "• <strong>Statut recommandé pour le projet collectif</strong> : <strong>SCOP</strong> (SARL/SAS coopérative) : propriété collective, les 3 salariés sont associés majoritaires, gouvernance <strong>1 homme = 1 voix</strong>, réserves impartageables, protection sociale salariée complète.<br>• <strong>EURL vs SASU</strong> : en EURL, le gérant associé unique est <strong>TNS</strong> (cotisations plus faibles, pas d'AT de base/chômage) ; en SASU, le président est <strong>assimilé salarié</strong> (meilleure couverture mais cotisations plus élevées et pas de chômage sur mandat)."
            },
            {
              id: "cc1_q9",
              pts: 3,
              q: "9. Si les clients imposaient un délai de paiement de 6 mois (encaissement 24 000 € au lieu de 44 000 €), la trésorerie passerait à −600 €. Quelle menace juridique apparaît ? Distinguez cessation de paiement, redressement et liquidation judiciaire.",
              a: "• <strong>Menace</strong> : risque de <strong>cessation de paiement</strong> (impossibilité de régler le passif exigible avec l'actif disponible) malgré un bénéfice comptable de 13 400 €.<br>• <strong>Dépôt de bilan</strong> obligatoire au <strong>Tribunal de commerce</strong> :<br>  – <strong>Redressement judiciaire</strong> : poursuite d'activité sous contrôle si le redressement reste possible.<br>  – <strong>Liquidation judiciaire</strong> : arrêt définitif et vente des actifs si le redressement est manifestement impossible. Responsabilité limitée aux apports sauf faute de gestion, caution personnelle ou abus de biens sociaux."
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
          enonce: "On reprend les données de l'année N d'<strong>Atelier Vélo-Élec</strong> : CA = 48 000 €, Achats de vélos/pièces = 24 000 €, Loyers/électricité/assurances = 6 000 €, Dotations aux amortissements = 4 000 €, Intérêts d'emprunt = 600 €, Résultat avant impôt = 13 400 € (et supposons 198 € d'impôt ou 2 010 € d'IS).",
          items: [
            {
              id: "cc2_q1",
              pts: 2.5,
              q: "1. Calculez les Consommations Intermédiaires (CI) et la Valeur Ajoutée (VA) de l'entreprise. Pourquoi les amortissements et les intérêts ne sont-ils pas déduits ?",
              a: "• <strong>CI</strong> = 24 000 (marchandises/pièces) + 6 000 (loyers/électricité/assurances) = <strong>30 000 €</strong>.<br>• Les amortissements (dotation interne pour renouvellement de l'atelier) et les intérêts (rémunération du banquier prêteur) ne sont <strong>pas</strong> des achats de biens/services détruits auprès d'entreprises non financières tierces : ce ne sont donc <strong>pas des CI</strong>.<br>• <strong>VA</strong> = 48 000 − 30 000 = <strong>18 000 €</strong>."
            },
            {
              id: "cc2_q2",
              pts: 3,
              q: "2. Citez les 5 bénéficiaires théoriques du partage de la VA en justifiant leur part, puis expliquez la différence entre la VA (18 000 €) et le Résultat (13 400 €).",
              a: "• <strong>5 bénéficiaires</strong> : 1) <strong>Salariés</strong> (salaires pour leur travail/compétences), 2) <strong>État</strong> (impôts pour infrastructures/services publics), 3) <strong>Prêteurs/Banques</strong> (intérêts pour financement : 600 € ici), 4) <strong>Associés/Actionnaires</strong> (dividendes pour risque/capital), 5) <strong>Entreprise</strong> (autofinancement : amortissements 4 000 € + réserves pour investissement/pérennité).<br>• <strong>VA vs Résultat</strong> : la VA (18 000 €) est la richesse brute créée à partager ; le résultat (13 400 €) est ce qu'il reste une fois déduits les salaires, impôts hors IS, intérêts (600 €) et amortissements (4 000 €)."
            },
            {
              id: "cc2_q3",
              pts: 2.5,
              q: "3. L'atelier propose un label « Réparation locale & pièces reconditionnées garanties ». Expliquez l'impact sur la valeur perçue et la décision d'achat du client.",
              a: "Le client arbitre entre le prix et la <strong>valeur perçue</strong> (achète si <code>Prix ≤ Valeur perçue</code>). Ce label ajoute des attributs de <strong>valeur d'usage</strong> (fiabilité, garantie, sécurité) et de <strong>valeur d'estime</strong> (écologie, circuit court local), justifiant un consentement à payer plus élevé."
            }
          ]
        },
        {
          id: "ex4",
          title: "Exercice 4 (12 pts) — Marché, Concurrence, Circuit économique & Carré magique",
          enonce: "Questions de synthèse économique appliquées au secteur de la mobilité urbaine (vélos/trottinettes électriques).",
          items: [
            {
              id: "cc2_q4",
              pts: 5,
              q: "4. Rappelez les 5 conditions de la Concurrence Pure et Parfaite (CPP). Que se passe-t-il sur le marché des vélos si le prix du lithium/batteries flambe (schéma mental/raisonnement O/D) ? Enfin, distinguez oligopole et cartel illégal.",
              a: "• <strong>5 conditions CPP</strong> : Atomicité (agents preneurs de prix), Homogénéité du produit, Fluidité (libre entrée/sortie), Transparence de l'information, Mobilité des facteurs.<br>• <strong>Hausse du prix des batteries</strong> : choc d'offre négatif (hausse des coûts de production) → la courbe d'offre se déplace vers la gauche → le <strong>prix d'équilibre augmente</strong> et les <strong>quantités échangées diminuent</strong>.<br>• <strong>Oligopole vs Cartel</strong> : un oligopole (quelques grands offreurs) est légal ; mais s'ils s'entendent secrètement sur les prix ou les parts de marché, ils forment un <strong>cartel interdit</strong> (droit antitrust), sanctionné par l'<strong>Autorité de la concurrence</strong>."
            },
            {
              id: "cc2_q5",
              pts: 3,
              q: "5. En comptabilité nationale, classez dans les 6 secteurs institutionnels : Atelier Vélo-Élec, sa banque, ses clients particuliers, la mairie qui subventionne l'achat de vélos, et l'association vélo du quartier.",
              a: "• <strong>Atelier Vélo-Élec</strong> : Société Non Financière (SNF) — ou Ménage si EI.<br>• <strong>Banque</strong> : Société Financière (SF) — intermédiation et création monétaire via crédit.<br>• <strong>Clients particuliers</strong> : Ménages.<br>• <strong>Mairie / État</strong> : Administration Publique (APU) — services non marchands & redistribution.<br>• <strong>Association vélo</strong> : ISBLSM (si financée principalement par dons/cotisations pour services aux ménages).<br>• (6e secteur : Reste du monde, import/export.)"
            },
            {
              id: "cc2_q6",
              pts: 4,
              q: "6. Citez les 4 sommets du Carré magique de Kaldor et expliquez pourquoi il est dit « magique ». Puis distinguez désinflation et déflation (avec son danger) et donnez 2 limites du PIB.",
              a: "• <strong>Carré magique de Kaldor</strong> : 1) Croissance (PIB réel ↑), 2) Stabilité des prix (inflation maîtrisée), 3) Plein emploi (chômage faible), 4) Équilibre ou excédent extérieur (X − M ≥ 0). « Magique » car <strong>impossible à atteindre simultanément</strong> en pratique.<br>• <strong>Désinflation vs Déflation</strong> : désinflation = ralentissement de l'inflation (les prix montent moins vite) ; <strong>déflation</strong> = baisse générale et durable des prix. Danger : les ménages reportent leurs achats → chute de la demande → baisse des profits/salaires → hausse du chômage.<br>• <strong>2 limites du PIB</strong> : ne mesure pas le travail bénévole/domestique, ni le bien-être/inégalités, ni les dégâts écologiques (compte même les dépenses de réparation d'accidents/pollutions)."
            }
          ]
        }
      ]
    }
  ]
};
