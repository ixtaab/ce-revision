window.CE_COURS = [
  {
    id: "fiche-1",
    badge: "CC1 • 10 min",
    badgeClass: "badge-accent",
    title: "Fiche 1 — Introduction : Modèle systémique & Typologies d'entreprise",
    subtitle: "Objectif : Savoir qualifier le TYPE d'une entreprise selon les 4 critères officiels sans le confondre avec le statut juridique.",
    html: `
      <div class="callout callout-amber">
        <div class="callout-title">⚠️ Piège classique d'annale (CC1 2022-2023)</div>
        Quand la question demande le <strong>« type d'entreprise »</strong> (et non la forme/statut juridique), il faut la qualifier selon les <strong>4 critères de typologie</strong> : <strong>1) Taille</strong>, <strong>2) Secteur d'activité</strong>, <strong>3) Finalité (lucrative ou non / marchande ou non)</strong>, <strong>4) Champ géographique</strong>.
      </div>

      <h3>1. L'entreprise comme système (Modèle systémique)</h3>
      <ul>
        <li>Un <strong>modèle</strong> est une représentation simplifiée d'une réalité complexe construite dans un but précis (comprendre, prévoir, agir).</li>
        <li>L'entreprise est un <strong>système</strong> : un ensemble d'éléments en interaction dynamique, organisé en fonction d'un but. Elle est :
          <ul>
            <li><strong>Ouverte</strong> : échange des flux (biens, travail, capitaux, informations) avec son environnement (clients, fournisseurs, banques, État, concurrents).</li>
            <li><strong>Finalisée</strong> : poursuit des objectifs (profit/pérennité pour l'entreprise au sens strict ; satisfaction des membres ou mission sociale pour l'ESS/coopératives).</li>
            <li><strong>Organisée &amp; régulée</strong> : fonctions/services spécialisés (production, achats, marketing, finance, RH) avec rétroaction (<em>feedback</em>) pour corriger les écarts.</li>
          </ul>
        </li>
      </ul>

      <h3>2. Les 4 critères de typologie des entreprises</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Critère</th><th>Catégories exactes (INSEE / Cours)</th><th>Repères &amp; définitions clés</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Taille</strong><br><span class="badge">Critères : Effectif + CA + Bilan</span></td>
              <td>
                • <strong>Micro-entreprise / TPE</strong> : &lt; 10 salariés<br>
                • <strong>PME</strong> : 10 à 249 salariés (CA ≤ 50 M€ ou bilan ≤ 43 M€)<br>
                • <strong>ETI</strong> : 250 à 4 999 salariés<br>
                • <strong>GE (Grande Entreprise)</strong> : ≥ 5 000 salariés
              </td>
              <td>Ne pas confondre « micro-entreprise » (catégorie statistique INSEE &lt; 10 sal.) et « régime du micro-entrepreneur » (régime fiscal/social).</td>
            </tr>
            <tr>
              <td><strong>2. Secteur d'activité</strong><br><span class="badge">Colin Clark / INSEE</span></td>
              <td>
                • <strong>Primaire</strong> : agriculture, sylviculture, pêche, extraction<br>
                • <strong>Secondaire</strong> : industrie, artisanat de fabrication, BTP<br>
                • <strong>Tertiaire</strong> : services, commerce / négoce (achat-revente), transport, banque, informatique
              </td>
              <td>Une activité de négoce (acheter des marchandises pour les revendre sans transformation) relève du <strong>secteur tertiaire</strong>.</td>
            </tr>
            <tr>
              <td><strong>3. Finalité &amp; Prix économiquement significatif</strong></td>
              <td>
                • <strong>Entreprise au sens strict (lucrative)</strong> : objectif de profit / enrichissement des propriétaires.<br>
                • <strong>ESS / non lucrative</strong> : coopératives, mutuelles, associations (service aux membres / intérêt général, pas d'enrichissement individuel prioritaire).<br>
                • <strong>Production marchande vs non marchande</strong>
              </td>
              <td><strong>Règle comptable (prix économiquement significatif)</strong> : une production est <strong>marchande</strong> si elle est vendue à un prix couvrant <strong>&gt; 50 % des coûts de production</strong>. Elle est <strong>non marchande</strong> si gratuite ou à un prix <strong>&lt; 50 % des coûts</strong> (financée par impôts, dons, subventions).</td>
            </tr>
            <tr>
              <td><strong>4. Champ géographique</strong></td>
              <td>Locale, régionale, nationale, internationale / multinationale (FMN)</td>
              <td>Dépend de la localisation de la clientèle, de la production ou des filiales.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: "fiche-2",
    badge: "CC1 • 🔥 PRIORITÉ #1 • 35 min",
    badgeClass: "badge-red",
    title: "Fiche 2 — Approche comptable et financière (Bilan, CR, Trésorerie, Patrimoine)",
    subtitle: "Objectif : Maîtriser 100 % du cas chiffré qui tombe quasi systématiquement sur ~10 à 12 points en CC1.",
    html: `
      <h3>1. Monnaie, Valeur et Richesse (distinctions fondamentales)</h3>
      <ul>
        <li><strong>3 fonctions de la monnaie</strong> : 1) <strong>Moyen de paiement</strong> (instrument d'échange), 2) <strong>Unité de compte</strong> (instrument de mesure de la valeur), 3) <strong>Réserve de valeur</strong> (épargne dans le temps). <em>Piège : ne pas confondre flux d'argent (paiement) et mesure comptable de la valeur !</em></li>
        <li><strong>La valeur est subjective et contextuelle</strong> :
          <ul>
            <li><strong>Valeur perçue par le client</strong> (usage + estime) : le client achète si <code>Prix ≤ Valeur perçue</code>.</li>
            <li><strong>Prix</strong> = valeur d'échange constatée sur un marché entre offre et demande.</li>
          </ul>
        </li>
      </ul>

      <h3>2. Les 4 formules vitales à connaître par cœur</h3>
      <div class="formula-box">
1) Valeur du Patrimoine (VP) = Biens (VNC) + Créances + Disponibilités (argent) − Dettes = Capitaux propres
2) Trésorerie fin = Trésorerie début + Encaissements (recettes) − Décaissements (dépenses)
3) Résultat comptable (Profit/Perte) = Produits − Charges = VP fin − VP début  (hors nouveaux apports/prélèvements)
4) Amortissement linéaire annuel = Valeur brute / Durée de vie N  |  VNC = Valeur brute − Cumul amortissements
      </div>

      <h3>3. Bilan (photographie à une date) vs Compte de résultat (film d'une période)</h3>
      <div class="grid-2">
        <div class="card" style="margin-bottom:0">
          <div class="card-title">Bilan (à une date t) — <code>Total Actif = Total Passif</code></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>ACTIF (ce que l'entreprise possède)</th><th>PASSIF (comment c'est financé)</th></tr></thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Actif immobilisé</strong> (biens durables &gt; 1 an, en VNC)<br>
                    • Immobilisations corporelles (voiture, machine, terrain...)<br>
                    • Immobilisations incorporelles / financières<br><br>
                    <strong>Actif circulant</strong><br>
                    • Stocks (marchandises, matières, produits finis)<br>
                    • Créances clients<br>
                    • Disponibilités (banque + caisse si &gt; 0)
                  </td>
                  <td>
                    <strong>Capitaux propres (= VP)</strong><br>
                    • Capital social / individuel<br>
                    • Réserves (+ Report à nouveau)<br>
                    • Résultat de l'exercice (+ bénéfice / − perte)<br><br>
                    <strong>Dettes</strong><br>
                    • Emprunts bancaires (capital restant dû)<br>
                    • Dettes fournisseurs<br>
                    • Dettes fiscales &amp; sociales / Découvert bancaire
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card" style="margin-bottom:0">
          <div class="card-title">Compte de Résultat (exercice N) — <code>Total Charges = Total Produits</code></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>CHARGES (appauvrissement)</th><th>PRODUITS (enrichissement)</th></tr></thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Charges d'exploitation</strong><br>
                    • Achats de marchandises / matières (consommés ± Δ stock)<br>
                    • Autres achats &amp; charges externes (loyer, essence, péage...)<br>
                    • Impôts et taxes (hors IS)<br>
                    • Charges de personnel (salaires + cotisations)<br>
                    • Dotations aux amortissements<br>
                    <strong>Charges financières</strong> : <em>intérêts</em> d'emprunt (PAS le capital !)<br>
                    <strong>Charges exceptionnelles</strong> + Impôt sur les sociétés (IS)<br>
                    <em>+ Solde créditeur : Bénéfice (si Produits &gt; Charges)</em>
                  </td>
                  <td>
                    <strong>Produits d'exploitation</strong><br>
                    • Chiffre d'affaires = Ventes HT (encaissées ou à crédit)<br>
                    • Autres produits d'exploitation<br><br>
                    <strong>Produits financiers</strong><br>
                    <strong>Produits exceptionnels</strong><br><br><br>
                    <em>+ Solde débiteur : Perte (si Charges &gt; Produits)</em>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <h3>4. Pourquoi Résultat comptable ≠ Trésorerie ? (Les 5 mécanismes à citer absolument)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Opération</th><th>Impact Compte de Résultat</th><th>Impact Trésorerie</th><th>Impact Bilan</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>1. Comptabilité d'engagement (crédit client / fournisseur)</strong></td>
              <td>Vente ou achat enregistré en totalité dès la facturation.</td>
              <td>Uniquement ce qui est <strong>encaissé / décaissé</strong> (ex. délai 1 mois : <code>11/12</code> payés dans l'année, <code>1/12</code> reste dû).</td>
              <td>Créance client (Actif) ou Dette fournisseur (Passif) pour le <code>1/12</code> non réglé.</td>
            </tr>
            <tr>
              <td><strong>2. Achat d'une immobilisation</strong> (ex. voiture 20 000 €)</td>
              <td><strong>AUCUN</strong> impact immédiat au CR (ce n'est pas une charge, c'est un échange argent → bien).</td>
              <td><strong>− 20 000 €</strong> (décaissement total si payé comptant).</td>
              <td>Actif immobilisé +20 000 €, Disponibilités −20 000 €.</td>
            </tr>
            <tr>
              <td><strong>3. Amortissement</strong> (constatation d'usure annuelle)</td>
              <td><strong>Charge</strong> (dotation aux amortissements) → diminue le résultat.</td>
              <td><strong>AUCUN</strong> (charge non décaissée !).</td>
              <td>Diminue la VNC à l'actif et diminue le résultat au passif.</td>
            </tr>
            <tr>
              <td><strong>4. Emprunt bancaire (obtention &amp; remboursement)</strong></td>
              <td>Obtention &amp; remboursement du <strong>capital = AUCUN impact CR</strong>. Seuls les <strong>intérêts</strong> sont une charge financière.</td>
              <td>Obtention = <strong>+ capital</strong> ; Échéance = <strong>− (capital remboursé + intérêts)</strong>.</td>
              <td>Dette financière augmente puis diminue du capital remboursé.</td>
            </tr>
            <tr>
              <td><strong>5. Stocks &amp; Opérations d'inventaire</strong></td>
              <td>On déduit uniquement les achats <em>consommés/vendus</em> (variation de stock), pas le stock invendu.</td>
              <td>Décaissement porte sur tous les achats réglés (même stockés).</td>
              <td>Le stock final figure à l'Actif circulant.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-emerald">
        <div class="callout-title">✅ Question piège de l'annale 2024-2025 : « Image juste et fidèle »</div>
        Un bilan et un compte de résultat ne donnent une <strong>image juste et fidèle</strong> que s'ils intègrent <strong>toutes les opérations d'inventaire</strong> en fin d'exercice : inventaire des <strong>stocks</strong> ET constatation des <strong>amortissements</strong> (sinon le résultat et la valeur des immobilisations sont surestimés !).
      </div>

      <h3>5. Affectation du résultat (Cas DECO &amp; Coopératives)</h3>
      <ul>
        <li><strong>Société de capitaux (SARL/SAS/SA)</strong> en AG annuelle : si bénéfice → 1) <strong>Réserve légale</strong> (<strong>5 %</strong> du bénéfice jusqu'à atteindre <strong>10 % du capital social</strong>), 2) Autres réserves / Report à nouveau (autofinancement), 3) <strong>Dividendes</strong> versés aux associés. En cas de perte → Report à nouveau débiteur (imputé sur bénéfices futurs).</li>
        <li><strong>Entreprise individuelle</strong> : le propriétaire prélève librement sans dividende ; le résultat est directement le sien.</li>
        <li><strong>Coopérative (SCOP / agricole)</strong> : priorité aux <strong>réserves impartageables</strong> + éventuelles <strong>ristournes</strong> aux coopérateurs au prorata des opérations (ou participation/dividendes plafonnés en SCOP).</li>
      </ul>

      <div class="callout callout-red">
        <div class="callout-title">🚫 Exclu Partie 1</div>
        Les cryptomonnaies, monnaies numériques et monnaies locales sont explicitement hors programme.
      </div>
    `
  },
  {
    id: "fiche-3",
    badge: "CC1 • 20 min",
    badgeClass: "badge-amber",
    title: "Fiche 3 — Approche juridique : Formes juridiques & Coopératives",
    subtitle: "Objectif : Comparer les statuts au programme, traiter le cas du « salarié déguisé » et maîtriser SCOP / Coopératives.",
    html: `
      <h3>1. Personne physique vs Personne morale</h3>
      <ul>
        <li><strong>Personne physique (Entreprise Individuelle - EI)</strong> : pas de société distincte juridiquement de l'entrepreneur (exercice « en nom propre »). Depuis 2022, le patrimoine professionnel est séparé du patrimoine personnel, mais il n'y a pas de capital social ni d'associés.</li>
        <li><strong>Personne morale (Société : EURL, SASU, SARL, SA, SAS)</strong> : entité juridique autonome créée par contrat/statuts, dotée d'un nom, d'un siège social et d'un patrimoine propre. Le <strong>capital social</strong> au passif sert à <strong>rassurer les banques et créanciers</strong> (gage minimal).</li>
      </ul>

      <h3>2. Panorama comparatif des statuts AU PROGRAMME uniquement</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Statut</th><th>Associés</th><th>Capital min.</th><th>Responsabilité</th><th>Régime social dirigeant</th><th>Fiscalité bénéfices</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Micro-entrepreneur</strong><br><span class="badge badge-amber">Régime de l'EI</span></td>
              <td>1 personne physique</td>
              <td>Aucun</td>
              <td>Patrimoine pro (EI)</td>
              <td>Micro-social (% du CA encaissé)</td>
              <td>IR (micro-BIC/BNC ou versement libératoire)</td>
            </tr>
            <tr>
              <td><strong>EI (classique)</strong></td>
              <td>1 personne physique</td>
              <td>Aucun</td>
              <td>Patrimoine pro séparé (sauf fraude/caution)</td>
              <td>TNS (Travailleur Non Salarié)</td>
              <td>IR (option IS possible)</td>
            </tr>
            <tr>
              <td><strong>EURL</strong> (SARL unipersonnelle)</td>
              <td>1 associé</td>
              <td>Libre (1 €)</td>
              <td>Limitée aux apports</td>
              <td>Gérant associé unique = <strong>TNS</strong></td>
              <td>IR de base si PP (option IS possible)</td>
            </tr>
            <tr>
              <td><strong>SASU</strong> (SAS unipersonnelle)</td>
              <td>1 associé</td>
              <td>Libre (1 €)</td>
              <td>Limitée aux apports</td>
              <td>Président = <strong>Assimilé salarié</strong></td>
              <td>IS de base (option IR temp. 5 ans possible)</td>
            </tr>
            <tr>
              <td><strong>SARL</strong></td>
              <td>2 à 100 associés</td>
              <td>Libre (1 €)</td>
              <td>Limitée aux apports</td>
              <td>Gérant majoritaire = <strong>TNS</strong> ; minoritaire/égalitaire = <strong>Assimilé salarié</strong></td>
              <td>IS (cadre très encadré par la loi ; cession parts soumise à agrément)</td>
            </tr>
            <tr>
              <td><strong>SAS</strong></td>
              <td>≥ 2 associés</td>
              <td>Libre (1 €)</td>
              <td>Limitée aux apports</td>
              <td>Président = <strong>Assimilé salarié</strong></td>
              <td>IS ; <strong>grande liberté statutaire</strong> d'organisation ; titres négociables (actions)</td>
            </tr>
            <tr>
              <td><strong>SA</strong></td>
              <td>≥ 2 (≥ 7 si cotée)</td>
              <td><strong>37 000 €</strong></td>
              <td>Limitée aux apports</td>
              <td>PDG / DG = <strong>Assimilé salarié</strong></td>
              <td>IS ; seule société permettant <strong>l'appel public à l'épargne (bourse)</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-amber">
        <div class="callout-title">⚠️ 2 Pièges récurrents sur le Micro-entrepreneur (Annale CC1 2022-2023 P2 sur 8 pts !)</div>
        <ol style="margin:6px 0 0 18px">
          <li><strong>Ce n'est PAS une forme juridique en soi</strong> : c'est un régime fiscal, social et comptable simplifié appliqué à l'entreprise individuelle.</li>
          <li><strong>Cotisations et impôt sont calculés sur le CA encaissé</strong> (même si les charges réelles sont énormes ou si l'activité est déficitaire !).</li>
          <li><strong>« Indépendance fictive » / Salarié déguisé (plateformes type Uber / Deliveroo)</strong> : il y a requalification en contrat de travail dès qu'existe un <strong>lien de subordination</strong> (le donneur d'ordre donne des <strong>directives</strong>, <strong>contrôle</strong> l'exécution via l'appli/GPS et dispose d'un pouvoir de <strong>sanction</strong>/déconnexion ; dépendance économique à un donneur d'ordre unique qui fixe les tarifs). Conséquences : le livreur perd la protection du salarié (chômage, accidents du travail, congés payés) et l'entreprise évite les cotisations sociales patronales.</li>
        </ol>
      </div>

      <h3>3. Les Coopératives (SCOP &amp; Coopératives agricoles — Cas Scop-Ti)</h3>
      <ul>
        <li><strong>Principes universels</strong> : propriété collective, <strong>gestion démocratique <code>1 homme = 1 voix</code></strong> en Assemblée Générale (quel que soit le capital détenu), capital variable, réserves impartageables, finalité = <strong>service aux membres</strong> (et non maximisation du profit pour des actionnaires extérieurs).</li>
        <li><strong>SCOP</strong> (Société Coopérative et Participative) : les <strong>salariés sont associés coopérateurs majoritaires</strong> (détiennent la majorité du capital et des droits de vote). Idéale pour reprendre une entreprise en difficulté ou au départ du dirigeant (ex : <em>Scop-Ti</em>, <em>Duralex</em>) afin de préserver les emplois.</li>
        <li><strong>Coopérative agricole</strong> : les agriculteurs adhérents sont à la fois apporteurs/clients et propriétaires. Rémunération par <strong>acompte + complément de prix</strong> et affectation du surplus en <strong>ristournes</strong> au prorata des apports (exonérée d'IS si opérations exclusivement avec les coopérateurs).</li>
      </ul>

      <div class="callout callout-red">
        <div class="callout-title">🚫 Exclu Livre 4 (marqué « pas au programme »)</div>
        SNC, 2.3 Société à mission, B/ Associations, C/ EPIC, D/ GIE.
      </div>
    `
  },
  {
    id: "fiche-4",
    badge: "CC1 • 25 min",
    badgeClass: "badge-amber",
    title: "Fiche 4 — Compléments juridiques : Défaillances, Fiscalité (IR/IS/TVA) & Protection sociale",
    subtitle: "Objectif : Maîtriser les procédures après cessation de paiement, les calculs d'IR et d'IS et les statuts sociaux.",
    html: `
      <h3>1. Défaillances d'entreprise (après cessation de paiement uniquement)</h3>
      <ul>
        <li><strong>Cessation de paiement</strong> : impossibilité pour l'entreprise de faire face à son <strong>passif exigible avec son actif disponible</strong> (dettes arrivées à échéance &gt; trésorerie disponible). Impose le signalement au tribunal (<strong>dépôt de bilan</strong>).</li>
        <li><strong>Tribunal compétent</strong> : <strong>Tribunal de commerce</strong> (commerçants, artisans, sociétés commerciales) ou Tribunal judiciaire (professions libérales, associations, agriculture).</li>
        <li><strong>2 issues après cessation de paiement</strong> :
          <ul>
            <li><strong>Redressement judiciaire</strong> : le redressement semble possible → l'activité continue sous surveillance pour apurer les dettes et sauvegarder l'emploi.</li>
            <li><strong>Liquidation judiciaire</strong> : le redressement est <em>manifestement impossible</em> → « mort » de l'entreprise, vente de tous les actifs (immobilisations, stocks, recouvrement créances) pour payer les créanciers selon leur rang.</li>
          </ul>
        </li>
        <li><strong>Responsabilité financière</strong> : limitée aux apports en société, SAUF en cas de <strong>faute de gestion</strong>, de <strong>caution personnelle</strong> donnée au banquier, ou d'<strong>abus de biens sociaux (ABS)</strong> (utiliser les biens/fonds de la société à des fins personnelles = délit pénal).</li>
      </ul>

      <h3>2. Fiscalité des bénéfices : Impôt sur le Revenu (IR) vs Impôt sur les Sociétés (IS)</h3>
      <div class="grid-2">
        <div class="card" style="margin-bottom:0">
          <div class="card-title">Impôt sur le Revenu (IR — barème 2026 sur revenus 2025)</div>
          <p style="font-size:0.86rem;margin-top:0">Concerne : EI classique, EURL (PP), micro-entrepreneur. Calcul en 3 étapes :</p>
          <ol style="font-size:0.86rem;padding-left:18px">
            <li>Diviser le revenu net imposable par le <strong>nombre de parts</strong> du foyer fiscal (<code>R / parts</code>).</li>
            <li>Appliquer le barème progressif par tranches à 1 part :<br>
              • ≤ 11 600 € : <strong>0 %</strong><br>
              • 11 601 € → 29 579 € : <strong>11 %</strong><br>
              • 29 580 € → 84 577 € : <strong>30 %</strong><br>
              • 84 578 € → 181 917 € : <strong>41 %</strong><br>
              • &gt; 181 917 € : <strong>45 %</strong>
            </li>
            <li>Multiplier par le nombre de parts.</li>
          </ol>
          <p style="font-size:0.84rem;margin-bottom:0"><strong>Micro-entrepreneur</strong> : abattement forfaitaire sur CA de <strong>71 %</strong> (achat-revente BIC → bénéfice = 29 % CA), <strong>50 %</strong> (services BIC), <strong>34 %</strong> (BNC). Versement libératoire optionnel : <strong>1 %</strong> / <strong>1,7 %</strong> / <strong>2,2 %</strong> du CA.<br><em>Attention EI à l'IR</em> : la rémunération de l'entrepreneur n'est PAS une charge déductible.</p>
        </div>
        <div class="card" style="margin-bottom:0">
          <div class="card-title">Impôt sur les Sociétés (IS — SARL, SAS, SA, option EI)</div>
          <div class="formula-box" style="margin-top:0">
Assiette IS = Bénéfice avant impôt − Pertes antérieures reportables (RAN négatif)
Taux normal = 25 %
Taux réduit PME = 15 % sur les premiers 42 500 € de bénéfice
          </div>
          <p style="font-size:0.86rem"><strong>2 conditions CUMULATIVES pour le taux réduit de 15 %</strong> :</p>
          <ul style="font-size:0.86rem;padding-left:18px">
            <li>Chiffre d'affaires annuel <strong>≤ 10 000 000 €</strong> (10 M€),</li>
            <li>Capital entièrement libéré et détenu à <strong>≥ 75 % par des personnes physiques</strong>.</li>
          </ul>
          <p style="font-size:0.86rem;margin-bottom:0"><strong>Arbitrage IR vs IS (Annale 2022-2023)</strong> : pour un faible bénéfice (ex. 7 000 € ou 10 000 €), l'<strong>IR est plus avantageux</strong> grâce à la tranche à <strong>0 %</strong> (jusqu'à 11 600 €/part), alors que l'IS frappe dès le 1er euro à 15 % (ou 25 %).</p>
        </div>
      </div>

      <h3>3. TVA &amp; Protection sociale</h3>
      <ul>
        <li><strong>TVA (Taxe sur la Valeur Ajoutée)</strong> : impôt indirect sur la consommation. Elle est <strong>neutre pour l'entreprise</strong> (<code>TVA à reverser = TVA collectée sur ventes − TVA déductible sur achats</code>) et supportée par le <strong>consommateur final</strong> (<code>Prix TTC = Prix HT × (1 + taux)</code>). Les comptes du CR et bilan (sauf exception) sont donc <strong>Hors Taxes (HT)</strong>. Une hausse du taux de TVA augmente le prix TTC et freine la demande.</li>
        <li><strong>Protection sociale</strong> :
          <ul>
            <li><strong>Salarié</strong> : couverture complète (maladie, retraite, famille, <strong>accidents du travail</strong>, <strong>assurance chômage</strong>), cotisations salariales + patronales sur fiche de paie.</li>
            <li><strong>Assimilé salarié</strong> (Président SAS/SASU, gérant minoritaire SARL) : régime général comme salarié (coût cotisations ~65-80 % du net), mais <strong>PAS d'assurance chômage</strong> sur son mandat social.</li>
            <li><strong>TNS (Travailleur Non Salarié)</strong> (EI, gérant majoritaire SARL/EURL) : cotisations plus faibles (~45 %), mais protection plus réduite (pas d'accident du travail de base, pas de chômage).</li>
          </ul>
        </li>
      </ul>

      <div class="callout callout-red">
        <div class="callout-title">🚫 Exclu Livre 5 (marqué « pas au programme » / « hors programme »)</div>
        Procédures de prévention (mandat ad hoc, conciliation, sauvegarde) ; franchise en base &amp; régime réel simplifié/normal de TVA ; Contribution Économique Territoriale (CET) ; corrections fiscales complexes de l'IS ; optimisation fiscale des multinationales ; section 4 formalités de création et de fermeture.
      </div>
    `
  },
  {
    id: "fiche-5",
    badge: "CC2 • 🔥 CLÉ CC2 • 30 min",
    badgeClass: "badge-emerald",
    title: "Fiche 5 — Partie 3 (CC2) : Valeur Ajoutée & Marché / Concurrence",
    subtitle: "Objectif : Maîtriser 100 % du calcul et du partage de la VA ainsi que les mécanismes de marché et de concurrence imparfaite.",
    html: `
      <h3>1. La Valeur Ajoutée (VA) : calcul, pièges et partage</h3>
      <div class="formula-box">
VA = Chiffre d'affaires (ou Production) − Consommations Intermédiaires (CI)
PIB d'un pays ≈ Somme des Valeurs Ajoutées de toutes les unités résidentes (+ impôts sur produits − subventions)
      </div>
      <ul>
        <li><strong>Piège absolu sur les Consommations Intermédiaires (CI)</strong> : les CI sont uniquement les <strong>biens et services achetés à d'autres entreprises (tiers hors banques) et détruits/transformés dans le processus de production</strong> (matières premières, marchandises, énergie, loyers, sous-traitance, services extérieurs).</li>
        <li><strong>Ne sont JAMAIS des CI</strong> : les <strong>salaires et cotisations</strong>, les <strong>impôts et taxes</strong>, les <strong>intérêts bancaires</strong>, les <strong>achats d'immobilisations</strong> et les <strong>amortissements</strong> !</li>
        <li><strong>VA ≠ Bénéfice (Résultat)</strong> : la VA est la <em>richesse brute créée</em> (« le gâteau »). Le bénéfice est ce qui reste après avoir rémunéré les salariés, l'État et les banques (et déduit les amortissements).</li>
        <li><strong>Cas des organisations non marchandes (ex. Secours Populaire)</strong> : le CA est remplacé par la somme des ressources (dons, legs, subventions), dont on soustrait les CI.</li>
      </ul>

      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Bénéficiaire (acteur)</th><th>Part perçue</th><th>Justification (contribution à la création de VA)</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Salariés</strong></td><td>Salaires + cotisations + participation</td><td>Apport de leur force de travail, compétences et savoir-faire.</td></tr>
            <tr><td><strong>2. État / APU</strong></td><td>Impôts &amp; taxes (hors TVA)</td><td>Fourniture des infrastructures publiques (routes, écoles, justice, sécurité).</td></tr>
            <tr><td><strong>3. Prêteurs / Banques</strong></td><td>Intérêts des emprunts</td><td>Financement de l'activité et avance de capitaux.</td></tr>
            <tr><td><strong>4. Actionnaires / Associés</strong></td><td>Dividendes</td><td>Apport de capitaux propres et prise de risque financier.</td></tr>
            <tr><td><strong>5. L'entreprise elle-même</strong></td><td>Autofinancement (Réserves + Amortissements)</td><td>Renouvellement des équipements, investissement et pérennité.</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:0.88rem"><strong>Valeur ajoutée client</strong> : composée des <em>attributs de valeur</em> (valeur d'usage + valeur d'estime, ex. bio/local/équitable sur <em>Paysan d'ici</em>). Le client achète si <code>Prix ≤ Valeur perçue</code>.</p>

      <h3>2. Le Marché et la Concurrence (1.1 et 1.2 a/b du Livre 7)</h3>
      <ul>
        <li><strong>Définition</strong> : lieu réel ou virtuel de rencontre entre <strong>Offre</strong> (fonction croissante du prix) et <strong>Demande</strong> (fonction décroissante du prix), encadré par des <strong>institutions marchandes</strong> (règles, lois, confiance, droit de propriété — un marché « sans règles » n'existe pas).</li>
        <li><strong>Piège Marché du travail</strong> : l'<strong>offre de travail</strong> émane des <strong>travailleurs/ménages</strong> et la <strong>demande de travail</strong> émane des <strong>entreprises</strong> !</li>
        <li><strong>Équilibre &amp; Chocs</strong> :
          <ul>
            <li>Hausse de demande (ex. hausse revenus) → courbe D vers la droite → <strong>Prix ↑ et Quantité ↑</strong>.</li>
            <li>Baisse d'offre (ex. sécheresse, hausse coûts matières) → courbe O vers la gauche → <strong>Prix ↑ et Quantité ↓</strong>.</li>
            <li>Progrès technique / baisse coûts → courbe O vers la droite → <strong>Prix ↓ et Quantité ↑</strong>.</li>
          </ul>
        </li>
        <li><strong>5 conditions de la Concurrence Pure et Parfaite (CPP — Walras)</strong> : 1) <strong>Atomicité</strong> (multiples offreurs &amp; demandeurs tous <em>preneurs de prix / price takers</em>, ex. marché au cadran), 2) <strong>Homogénéité</strong> du produit, 3) <strong>Fluidité</strong> (libre entrée/sortie sans barrières), 4) <strong>Transparence</strong> de l'information, 5) <strong>Mobilité parfaite</strong> des facteurs de production.</li>
        <li><strong>Défaillances de marché</strong> (justifiant l'intervention de l'État) : <strong>Asymétries d'information</strong> (ex. sélection adverse / aléa moral), <strong>Externalités</strong> (positives comme l'éducation ou négatives comme la pollution → création d'un marché de quotas de CO₂), <strong>Biens collectifs</strong> (non-rivalité + non-excluabilité, ex. éclairage public).</li>
      </ul>

      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Structure (Stackelberg)</th><th>Nombre d'offreurs / demandeurs</th><th>Pouvoir de marché &amp; risques</th></tr></thead>
          <tbody>
            <tr><td><strong>CPP</strong></td><td>Nombreux offreurs / Nombreux demandeurs</td><td>Tous <strong>preneurs de prix</strong>. Prix d'équilibre optimal (Walras).</td></tr>
            <tr><td><strong>Monopole</strong></td><td>1 offreur / Nombreux demandeurs</td><td><strong>Faiseur de prix</strong> (<em>price maker</em>). Origine : <em>naturel</em> (réseau ferroviaire/électrique), <em>légal</em> (service public, brevet), <em>technique</em> (ressource rare). Risque : prix plus élevé, quantité réduite (mauvaise allocation).</td></tr>
            <tr><td><strong>Oligopole</strong> (dont duopole, oligopole à franges)</td><td>Quelques offreurs / Nombreux demandeurs</td><td>Forte interdépendance (télécoms, automobile, GAFAM). Risque d'<strong>entente / cartel</strong> (accord illégal sur les prix ou les parts de marché) sanctionné par l'<strong>Autorité de la concurrence</strong> (droit antitrust).</td></tr>
            <tr><td><strong>Monopsone / Oligopsone</strong></td><td>Nombreux offreurs / 1 ou quelques demandeurs</td><td>Le pouvoir de négociation est côté acheteur (ex. centrales d'achat de la grande distribution face aux producteurs agricoles).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-red">
        <div class="callout-title">🚫 Exclu Livre 6 &amp; Livre 7 pour le CC du 18/12</div>
        Valeur ajoutée d'une filière (<em>pas au programme 2025-2026</em>) ; <strong>1.2.C Concurrence monopolistique, Stratégies et 5 forces de Porter</strong> (<em>pas au programme du 18/12</em>).
      </div>
    `
  },
  {
    id: "fiche-6",
    badge: "CC2 • 🔥 CLÉ CC2 • 30 min",
    badgeClass: "badge-emerald",
    title: "Fiche 6 — Partie 3 (CC2) : Circuit économique, Comptabilité nationale & Indicateurs",
    subtitle: "Objectif : Connaître les 6 secteurs institutionnels, les flux du circuit et les 4 indicateurs du Carré magique de Kaldor.",
    html: `
      <h3>1. Les 6 secteurs institutionnels (Comptabilité nationale)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Secteur institutionnel</th><th>Fonction économique principale</th><th>Ressources principales</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Ménages</strong> (y compris entrepreneurs individuels)</td><td>Consommer (C), fournir le travail, épargner (S).</td><td>Salaires, revenus mixtes, revenus de la propriété, prestations sociales.</td></tr>
            <tr><td><strong>2. Sociétés Non Financières (SNF)</strong></td><td>Produire des biens et services marchands non financiers.</td><td>Ventes de biens et services (Chiffre d'affaires).</td></tr>
            <tr><td><strong>3. Sociétés Financières (SF)</strong></td><td>Intermédiation financière (banques, assurances) et <strong>création monétaire par le crédit</strong>.</td><td>Intérêts reçus, commissions, primes d'assurance.</td></tr>
            <tr><td><strong>4. Administrations Publiques (APU)</strong></td><td>Produire des services <strong>non marchands</strong> et redistribuer les richesses (État, collectivités, Sécu).</td><td>Prélèvements obligatoires (impôts, taxes, cotisations sociales).</td></tr>
            <tr><td><strong>5. ISBLSM</strong> (Institutions Sans But Lucratif au Service des Ménages)</td><td>Services non marchands fournis aux ménages (associations, syndicats, ONG).</td><td>Dons, cotisations volontaires, subventions publiques.</td></tr>
            <tr><td><strong>6. Reste du monde (RDM)</strong></td><td>Échanges internationaux avec l'économie nationale (Importations M, Exportations X).</td><td>Recettes d'importations / flux de capitaux.</td></tr>
          </tbody>
        </table>
      </div>

      <h3>2. Le Circuit économique : flux réels, flux monétaires &amp; équilibre</h3>
      <ul>
        <li>Tout échange associe en général un <strong>flux réel</strong> (travail, bien ou service) et un <strong>flux monétaire</strong> en sens inverse (salaire, prix).</li>
        <li>L'épargne des ménages placée auprès des <strong>banques (SF)</strong> finance l'<strong>investissement des entreprises</strong>.</li>
        <li><strong>Équilibre emplois-ressources de l'économie ouverte</strong> : <code>PIB + M = C + I + G + ΔStocks + X</code> (où M = importations, X = exportations, G = dépenses publiques).</li>
      </ul>

      <h3>3. Les agrégats et le Carré magique de Nicholas Kaldor</h3>
      <div class="callout callout-accent">
        <div class="callout-title">📐 Pourquoi le « Carré magique » de Kaldor est-il dit « magique » ?</div>
        Il représente les <strong>4 grands objectifs conjoncturels</strong> d'une économie : <strong>1) Croissance du PIB</strong>, <strong>2) Stabilité des prix (maîtrise de l'inflation)</strong>, <strong>3) Plein emploi (faible chômage)</strong>, <strong>4) Équilibre ou excédent extérieur (balance commerciale)</strong>. Il est qualifié de « magique » car il est <strong>théoriquement impossible d'atteindre simultanément ces 4 objectifs</strong> (ex. relancer la croissance et l'emploi tend à stimuler l'inflation et les importations).
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Indicateur</th><th>Définition &amp; mesure exactes</th><th>Limites / Pièges importants</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>1. PIB &amp; Croissance</strong></td>
              <td><strong>PIB</strong> = richesse créée sur le territoire national pendant 1 an (marchande + non marchande).<br><strong>Croissance économique</strong> = hausse soutenue et durable du <strong>PIB réel (en volume, corrigé de l'inflation)</strong>.<br><strong>Récession</strong> = baisse du PIB (classiquement ≥ 2 trimestres consécutifs).</td>
              <td><strong>Limites du PIB</strong> : ne mesure ni le <em>travail domestique / bénévolat</em>, ni le <em>bien-être</em> ou la santé/éducation qualitative, ni les <em>inégalités</em> de répartition, ni les <em>dégâts environnementaux</em> (comptabilise positivement la réparation d'une marée noire ou d'accidents !).</td>
            </tr>
            <tr>
              <td><strong>2. Inflation, Déflation &amp; Pouvoir d'achat</strong></td>
              <td><strong>Inflation</strong> = hausse <em>générale, durable et cumulative</em> du niveau des prix (mesurée par l'<strong>IPC</strong> INSEE).<br><strong>Désinflation</strong> = ralentissement de la hausse des prix (inflation positive mais plus faible).<br><strong>Déflation</strong> = baisse générale et durable des prix.</td>
              <td><strong>Danger de la déflation</strong> : les ménages reportent leurs achats en attendant des prix plus bas → chute de la demande → baisse des profits et salaires → hausse du chômage (spirale déflationniste).<br><strong>Pouvoir d'achat</strong> = quantité de biens/services qu'un revenu permet d'acheter (si revenu nominal +2 % et inflation +4 %, le pouvoir d'achat <strong>baisse</strong> !).</td>
            </tr>
            <tr>
              <td><strong>3. Chômage</strong></td>
              <td><strong>Taux de chômage</strong> = <code>(Nombre de chômeurs / Population active) × 100</code>.<br><strong>Population active</strong> = actifs occupés (en emploi) + chômeurs (au sens BIT : sans emploi, disponible, en recherche active). Les étudiants non actifs, retraités et personnes au foyer sont <strong>inactifs</strong>.</td>
              <td>Distinguer <strong>chômage conjoncturel</strong> (lié à un ralentissement de l'activité/demande) et <strong>chômage structurel</strong> (inadéquation des qualifications, rigidités du marché du travail).</td>
            </tr>
            <tr>
              <td><strong>4. Solde extérieur (Balance commerciale)</strong></td>
              <td><code>Solde commercial = Exportations (X) − Importations (M)</code>.<br>Si <code>X &gt; M</code> : <strong>excédent commercial</strong>. Si <code>X &lt; M</code> : <strong>déficit commercial</strong>.</td>
              <td>Une forte demande intérieure peut creuser le déficit commercial si elle attire davantage d'importations.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-red">
        <div class="callout-title">🚫 Exclu Livre 7 pour le CC du 18/12</div>
        Section <strong>2.4 Politiques économiques</strong> (politique budgétaire, relance/rigueur keynésienne vs libérale, politique monétaire / taux d'intérêt / création monétaire, protectionnisme vs libre-échange) — explicitement <strong>hors programme du 18/12</strong> (pour l'examen de janvier).
      </div>
    `
  }
];
