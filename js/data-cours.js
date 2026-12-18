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

      <div class="cours-block">
        <h3>1. L'entreprise comme système (Modèle systémique)</h3>
        <ul>
          <li><strong>Modèle :</strong> représentation simplifiée d'une réalité complexe construite dans un but précis (comprendre, prévoir, agir).</li>
          <li><strong>Système :</strong> ensemble d'éléments en interaction dynamique, organisé en fonction d'un but :
            <ul>
              <li><strong>Ouvert :</strong> échange des flux (biens, travail, capitaux, informations) avec son environnement (clients, fournisseurs, banques, État, concurrents).</li>
              <li><strong>Finalisé :</strong> poursuit des objectifs (profit/pérennité au sens strict ; satisfaction des membres ou mission sociale pour l'ESS = Économie Sociale et Solidaire / coopératives).</li>
              <li><strong>Organisé &amp; régulé :</strong> fonctions spécialisées (production, achats, marketing, finance, RH) avec rétroaction (<em>feedback</em>) pour corriger les écarts.</li>
            </ul>
          </li>
        </ul>
      </div>

      <div class="cours-block">
        <h3>2. Les 4 critères de typologie des entreprises</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Critère</th><th>Catégories exactes (INSEE / Cours)</th><th>Repères &amp; définitions clés</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Taille</strong><br><span class="badge">Effectif + CA + Bilan</span></td>
                <td>
                  <ul class="enonce-list">
                    <li><strong>Micro-entreprise / TPE :</strong> &lt; 10 salariés</li>
                    <li><strong>PME :</strong> 10 à 249 salariés (CA ≤ 50 M€ ou bilan ≤ 43 M€)</li>
                    <li><strong>ETI :</strong> 250 à 4 999 salariés</li>
                    <li><strong>GE (Grande Entreprise) :</strong> ≥ 5 000 salariés</li>
                  </ul>
                </td>
                <td>Ne pas confondre « micro-entreprise » (taille INSEE &lt; 10 sal.) et « régime du micro-entrepreneur » (régime fiscal/social de l'EI).</td>
              </tr>
              <tr>
                <td><strong>2. Secteur d'activité</strong><br><span class="badge">Colin Clark / INSEE</span></td>
                <td>
                  <ul class="enonce-list">
                    <li><strong>Primaire :</strong> agriculture, sylviculture, pêche, extraction</li>
                    <li><strong>Secondaire :</strong> industrie, artisanat de fabrication, BTP</li>
                    <li><strong>Tertiaire :</strong> services, commerce / négoce (achat-revente), transport, banque, IT</li>
                  </ul>
                </td>
                <td>Une activité de négoce (acheter pour revendre sans transformation) relève du <strong>secteur tertiaire</strong>.</td>
              </tr>
              <tr>
                <td><strong>3. Finalité &amp; Prix économiquement significatif</strong></td>
                <td>
                  <ul class="enonce-list">
                    <li><strong>Entreprise au sens strict (lucrative) :</strong> profit / enrichissement des propriétaires.</li>
                    <li><strong>ESS (Économie Sociale et Solidaire) / non lucrative :</strong> coopératives, mutuelles, associations (service aux membres / intérêt général).</li>
                    <li><strong>Production marchande vs non marchande</strong></li>
                  </ul>
                </td>
                <td><strong>Règle comptable :</strong> une production est <strong>marchande</strong> si son prix couvre <strong>&gt; 50 % des coûts de production</strong>. Elle est <strong>non marchande</strong> si gratuite ou à un prix <strong>&lt; 50 % des coûts</strong> (financée par impôts, dons, subventions).</td>
              </tr>
              <tr>
                <td><strong>4. Champ géographique</strong></td>
                <td>Locale, régionale, nationale, internationale / multinationale (FMN)</td>
                <td>Dépend de la localisation de la clientèle, de la production ou des filiales.</td>
              </tr>
            </tbody>
          </table>
        </div>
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
      <div class="cours-block">
        <h3>1. Monnaie, Valeur et Richesse (distinctions fondamentales)</h3>
        <ul>
          <li><strong>3 fonctions de la monnaie :</strong> 1) <strong>Moyen de paiement</strong> (échange), 2) <strong>Unité de compte</strong> (mesure de valeur), 3) <strong>Réserve de valeur</strong> (épargne). <em>Piège : ne pas confondre flux d'argent (paiement) et mesure comptable de la valeur !</em></li>
          <li><strong>La valeur est subjective et contextuelle :</strong>
            <ul>
              <li><strong>Valeur perçue par le client</strong> (usage + estime) : le client achète si <code>Prix ≤ Valeur perçue</code>.</li>
              <li><strong>Prix :</strong> valeur d'échange constatée sur un marché entre offre et demande.</li>
            </ul>
          </li>
        </ul>
      </div>

      <div class="cours-block">
        <h3>2. Les 4 formules vitales à connaître par cœur</h3>
        <div class="formula-box">
1) Valeur du Patrimoine (VP) = Biens (en Valeur Nette Comptable = VNC) + Créances + Disponibilités − Dettes = Capitaux propres
2) Trésorerie fin = Trésorerie début + Encaissements (recettes) − Décaissements (dépenses)
3) Résultat comptable = Produits − Charges = VP fin − VP début   (hors apports / prélèvements)
4) Amortissement linéaire annuel = Valeur brute / Durée N
   Valeur Nette Comptable (VNC) = Valeur brute d'achat − Cumul des amortissements
        </div>
      </div>

      <div class="cours-block">
        <h3>3. Les 3 tableaux de synthèse : Bilan, Compte de Résultat &amp; Tableau de Trésorerie</h3>
        <div class="grid-2" style="margin-bottom:14px;">
          <div class="card" style="margin-bottom:0">
            <div class="card-title">Bilan (photographie à une date t) — <code>Actif = Passif</code></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>ACTIF (ce qu'on possède)</th><th>PASSIF (financement)</th></tr></thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Actif immobilisé</strong> (en <em>Valeur Nette Comptable</em> = valeur brute − amortissements)<br>
                      • Immo corporelles (voiture, atelier...)<br>
                      • Immo incorporelles / financières<br><br>
                      <strong>Actif circulant</strong><br>
                      • Stocks<br>
                      • Créances clients<br>
                      • Disponibilités (si tréso &gt; 0)
                    </td>
                    <td>
                      <strong>Capitaux propres (= VP)</strong><br>
                      • Capital social / individuel<br>
                      • Réserves (+ Report à nouveau)<br>
                      • Résultat de l'exercice (+ / −)<br><br>
                      <strong>Dettes</strong><br>
                      • Emprunts (capital restant dû)<br>
                      • Dettes fournisseurs<br>
                      • Découvert bancaire (si tréso &lt; 0)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="card" style="margin-bottom:0">
            <div class="card-title">Compte de Résultat (film de N) — <code>Charges = Produits</code></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>CHARGES (appauvrissement)</th><th>PRODUITS (enrichissement)</th></tr></thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Charges d'exploitation</strong><br>
                      • Achats consommés (± Δ stock)<br>
                      • Autres charges (loyer, essence...)<br>
                      • Impôts &amp; taxes (hors IS)<br>
                      • Personnel (salaires + cotisations)<br>
                      • <strong>Dotations aux amortissements</strong><br>
                      <strong>Charges financières :</strong> <em>intérêts</em> (PAS le capital !)<br>
                      <strong>Charges exceptionnelles</strong> + IS<br>
                      <em>+ <strong>Bénéfice</strong> à gauche si Produits &gt; Charges</em>
                    </td>
                    <td>
                      <strong>Produits d'exploitation</strong><br>
                      • Chiffre d'affaires = Ventes HT (encaissées ou à crédit)<br>
                      • Autres produits d'exploitation<br><br>
                      <strong>Produits financiers</strong><br>
                      <strong>Produits exceptionnels</strong><br><br><br>
                      <em>+ <strong>Perte</strong> à droite si Charges &gt; Produits</em>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style="font-size:0.82rem;color:var(--text-secondary);margin:6px 0 0;"><em>Pourquoi les totaux sont égaux ?</em> Par convention, on inscrit le solde du côté le plus petit (<strong>Bénéfice à gauche</strong> côté Charges ; <strong>Perte à droite</strong> côté Produits).</p>
          </div>
        </div>

        <div class="card" style="margin-bottom:0">
          <div class="card-title"><span>💵 Modèle du Tableau de Trésorerie (exercice N)</span><span class="badge badge-red">❌ JAMAIS d'amortissement ici !</span></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Flux d'argent réels (uniquement ce qui bouge sur le compte bancaire / caisse)</th><th>Sens</th></tr></thead>
              <tbody>
                <tr><td><strong>Niveau début janvier (01/01/N)</strong></td><td>Solde initial</td></tr>
                <tr><td><strong>(+) Encaissements</strong> : ventes réellement encaissées (ex. 11/12 si crédit client 1 mois), apport, emprunt reçu</td><td style="color:var(--emerald);font-weight:700">+ Entrées</td></tr>
                <tr><td><strong>(−) Décaissements</strong> : achats payés (11/12 si crédit 1 mois), autres charges payées, achat d'immobilisation comptant, <strong>remboursement capital emprunt + intérêts</strong></td><td style="color:var(--red);font-weight:700">− Sorties</td></tr>
                <tr class="row-total"><td><strong>= Niveau fin décembre (31/12/N)</strong></td><td>Solde final</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="cours-block">
        <h3>4. Pourquoi Résultat comptable ≠ Trésorerie ? (Les 5 mécanismes à citer)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Opération</th><th>Impact Compte de Résultat</th><th>Impact Trésorerie</th><th>Impact Bilan</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>1. Comptabilité d'engagement</strong> (crédit client / fournisseur)</td>
                <td>Enregistré à 100 % dès la facturation.</td>
                <td>Uniquement ce qui est <strong>encaissé / décaissé</strong> (ex. 1 mois de délai = <code>11/12</code> payés, <code>1/12</code> dû).</td>
                <td>Créance client (Actif) ou Dette fournisseur (Passif) pour le <code>1/12</code>.</td>
              </tr>
              <tr>
                <td><strong>2. Achat d'une immobilisation</strong> (ex. voiture 20 000 €)</td>
                <td><strong>AUCUN</strong> impact immédiat au Compte de Résultat.</td>
                <td><strong>− 20 000 €</strong> (décaissement comptant).</td>
                <td>Actif immobilisé +20 000 €, Disponibilités −20 000 €.</td>
              </tr>
              <tr>
                <td><strong>3. Amortissement</strong> (usure annuelle)</td>
                <td><strong>Charge</strong> (dotation) → diminue le résultat.</td>
                <td><strong>AUCUN</strong> (charge non décaissée).</td>
                <td>Diminue la Valeur Nette Comptable (VNC) à l'actif et le résultat au passif.</td>
              </tr>
              <tr>
                <td><strong>4. Emprunt bancaire</strong> (obtention &amp; remboursement)</td>
                <td>Capital = <strong>AUCUN impact au Compte de Résultat</strong>. Seuls les <strong>intérêts</strong> sont une charge financière.</td>
                <td>Obtention = <strong>+ capital</strong> ; Échéance = <strong>− (capital + intérêts)</strong>.</td>
                <td>Dette emprunt augmente puis baisse du capital remboursé.</td>
              </tr>
              <tr>
                <td><strong>5. Stocks &amp; Inventaire</strong></td>
                <td>Seuls les achats <em>vendus/consommés</em> pèsent (variation de stock).</td>
                <td>Décaissement porte sur tous les achats payés.</td>
                <td>Stock final à l'Actif circulant.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout callout-emerald" style="margin-bottom:0;margin-top:10px;">
          <div class="callout-title">✅ Question piège de l'annale 2024-2025 : « Image juste et fidèle »</div>
          Un bilan et un compte de résultat ne donnent une <strong>image juste et fidèle</strong> que s'ils intègrent <strong>toutes les opérations d'inventaire</strong> : inventaire des <strong>stocks</strong> ET constatation des <strong>amortissements</strong> (sinon le résultat et les immobilisations sont surestimés).
        </div>
      </div>

      <div class="cours-block">
        <h3>5. Affectation du résultat (Cas DECO &amp; Coopératives)</h3>
        <ul>
          <li><strong>Société de capitaux (SARL/SAS/SA)</strong> en AG annuelle : si bénéfice → 1) <strong>Réserve légale</strong> (<strong>5 %</strong> jusqu'à <strong>10 % du capital social</strong>), 2) Autres réserves / Report à nouveau (autofinancement), 3) <strong>Dividendes</strong>. Si perte → Report à nouveau débiteur.</li>
          <li><strong>Entreprise individuelle :</strong> prélèvement libre par le propriétaire (pas de dividendes).</li>
          <li><strong>Coopérative (SCOP / agricole) :</strong> priorité aux <strong>réserves impartageables</strong> + éventuelles <strong>ristournes</strong> au prorata des opérations.</li>
        </ul>
      </div>

      <div class="callout callout-red" style="margin-bottom:0;">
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
      <div class="cours-block">
        <h3>1. Personne physique vs Personne morale</h3>
        <ul>
          <li><strong>Personne physique (EI) :</strong> pas de société distincte juridiquement de l'entrepreneur (« en nom propre »). Patrimoine professionnel séparé du patrimoine personnel depuis 2022, sans capital social ni associés.</li>
          <li><strong>Personne morale (Société : EURL, SASU, SARL, SA, SAS) :</strong> entité juridique autonome avec patrimoine propre. Le <strong>capital social</strong> au passif sert à <strong>rassurer les banques et créanciers</strong>.</li>
        </ul>
      </div>

      <div class="cours-block">
        <h3>2. Panorama comparatif des statuts AU PROGRAMME uniquement</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Statut</th><th>Associés</th><th>Capital min.</th><th>Responsabilité</th><th>Régime social dirigeant</th><th>Fiscalité bénéfices</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Micro-entrepreneur</strong><br><span class="badge badge-amber">Régime de l'EI</span></td>
                <td>1 pers. physique</td>
                <td>Aucun</td>
                <td>Patrimoine pro (EI)</td>
                <td>Micro-social (% du CA encaissé)</td>
                <td>IR (micro-BIC / BNC ou versement libératoire)</td>
              </tr>
              <tr>
                <td><strong>EI (classique)</strong></td>
                <td>1 pers. physique</td>
                <td>Aucun</td>
                <td>Patrimoine pro séparé</td>
                <td>TNS (Travailleur Non Salarié)</td>
                <td>IR (option IS possible)</td>
              </tr>
              <tr>
                <td><strong>EURL</strong> (SARL à 1)</td>
                <td>1 associé</td>
                <td>Libre (1 €)</td>
                <td>Limitée aux apports</td>
                <td>Gérant unique = <strong>TNS (Travailleur Non Salarié)</strong></td>
                <td>IR de base si personne physique (option IS)</td>
              </tr>
              <tr>
                <td><strong>SASU</strong> (SAS à 1)</td>
                <td>1 associé</td>
                <td>Libre (1 €)</td>
                <td>Limitée aux apports</td>
                <td>Président = <strong>Assimilé salarié</strong></td>
                <td>IS de base (option IR 5 ans)</td>
              </tr>
              <tr>
                <td><strong>SARL</strong></td>
                <td>2 à 100</td>
                <td>Libre (1 €)</td>
                <td>Limitée aux apports</td>
                <td>Gérant maj. = <strong>TNS</strong> ; min./égal. = <strong>Assimilé salarié</strong></td>
                <td>IS (cadre très encadré ; agrément cession parts)</td>
              </tr>
              <tr>
                <td><strong>SAS</strong></td>
                <td>≥ 2 associés</td>
                <td>Libre (1 €)</td>
                <td>Limitée aux apports</td>
                <td>Président = <strong>Assimilé salarié</strong></td>
                <td>IS ; <strong>grande liberté statutaire</strong> ; actions négociables</td>
              </tr>
              <tr>
                <td><strong>SA</strong></td>
                <td>≥ 2 (≥ 7 cotée)</td>
                <td><strong>37 000 €</strong></td>
                <td>Limitée aux apports</td>
                <td>PDG / DG = <strong>Assimilé salarié</strong></td>
                <td>IS ; seule forme pour <strong>l'appel public à l'épargne (bourse)</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout callout-amber" style="margin-bottom:0;margin-top:10px;">
          <div class="callout-title">⚠️ 3 Pièges récurrents sur le Micro-entrepreneur (Annale CC1 2022-2023 P2)</div>
          <ol style="margin:6px 0 0 18px">
            <li><strong>Ce n'est PAS une forme juridique en soi :</strong> c'est un régime simplifié appliqué à l'EI.</li>
            <li><strong>Impôt &amp; cotisations sur le CA encaissé :</strong> piège si les charges réelles sont élevées ou l'activité déficitaire !</li>
            <li><strong>« Indépendance fictive » / Salarié déguisé (Uber / Deliveroo) :</strong> requalification en contrat de travail dès qu'existe un <strong>lien de subordination</strong> (<strong>directives</strong>, <strong>contrôle</strong> GPS/appli, <strong>sanction</strong>/déconnexion ; donneur d'ordre unique fixant les tarifs).</li>
          </ol>
        </div>
      </div>

      <div class="cours-block">
        <h3>3. Les Coopératives (SCOP &amp; Coopératives agricoles — Cas Scop-Ti)</h3>
        <ul>
          <li><strong>Principes universels :</strong> propriété collective, <strong><code>1 homme = 1 voix</code></strong> en AG, capital variable, réserves impartageables, finalité = <strong>service aux membres</strong>.</li>
          <li><strong>SCOP :</strong> les <strong>salariés sont associés coopérateurs majoritaires</strong> (reprise d'entreprise en difficulté ou départ dirigeant, ex : <em>Scop-Ti</em>, <em>Duralex</em>) pour préserver les emplois.</li>
          <li><strong>Coopérative agricole :</strong> rémunération par <strong>acompte + complément de prix</strong> et <strong>ristournes</strong> au prorata des apports (exonérée d'IS si 100 % avec coopérateurs).</li>
        </ul>
      </div>

      <div class="callout callout-red" style="margin-bottom:0;">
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
      <div class="cours-block">
        <h3>1. Défaillances d'entreprise (après cessation de paiement uniquement)</h3>
        <ul>
          <li><strong>Cessation de paiement :</strong> impossibilité de faire face au <strong>passif exigible avec son actif disponible</strong> (dettes échues &gt; trésorerie). Impose le <strong>dépôt de bilan</strong>.</li>
          <li><strong>Tribunal compétent :</strong> <strong>Tribunal de commerce</strong> (commerçants, artisans, sociétés commerciales) ou Tribunal judiciaire.</li>
          <li><strong>2 issues possibles :</strong>
            <ul>
              <li><strong>Redressement judiciaire :</strong> l'activité continue sous surveillance pour apurer les dettes et sauver les emplois.</li>
              <li><strong>Liquidation judiciaire :</strong> redressement <em>manifestement impossible</em> → « mort » de l'entreprise, vente de tous les actifs pour payer les créanciers.</li>
            </ul>
          </li>
          <li><strong>Responsabilité financière :</strong> limitée aux apports, <em>SAUF</em> en cas de <strong>faute de gestion</strong>, <strong>caution personnelle</strong> ou <strong>abus de biens sociaux (ABS)</strong>.</li>
        </ul>
      </div>

      <div class="cours-block">
        <h3>2. Fiscalité des bénéfices : IR vs IS</h3>
        <div class="grid-2">
          <div class="card" style="margin-bottom:0">
            <div class="card-title">Impôt sur le Revenu (IR — barème 2026 sur 2025)</div>
            <p style="font-size:0.86rem;">EI, EURL (associé personne physique), micro-entrepreneur. Calcul en 3 étapes :</p>
            <ol style="font-size:0.86rem;padding-left:18px">
              <li>Diviser le revenu imposable par le <strong>nombre de parts</strong> (<code>R / parts</code>).</li>
              <li>Appliquer le barème à 1 part :<br>
                • ≤ 11 600 € : <strong>0 %</strong> | 11 601–29 579 € : <strong>11 %</strong><br>
                • 29 580–84 577 € : <strong>30 %</strong> | 84 578–181 917 € : <strong>41 %</strong><br>
                • &gt; 181 917 € : <strong>45 %</strong>
              </li>
              <li>Multiplier par le nombre de parts.</li>
            </ol>
            <p style="font-size:0.84rem;margin-bottom:0"><strong>Micro :</strong> abattement <strong>71 %</strong> (vente BIC = Bénéfices Industriels et Commerciaux → 29 % CA), <strong>50 %</strong> (services BIC), <strong>34 %</strong> (BNC = Bénéfices Non Commerciaux). Versement libératoire : <strong>1 %</strong> / <strong>1,7 %</strong> / <strong>2,2 %</strong>.<br><em>Attention EI à l'IR :</em> rémunération dirigeant non déductible.</p>
          </div>

          <div class="card" style="margin-bottom:0">
            <div class="card-title">Impôt sur les Sociétés (IS — SARL, SAS, SA)</div>
            <div class="formula-box" style="margin-top:0">
Assiette IS = Bénéfice avant impôt − Pertes reportables
Taux normal = 25 %
Taux réduit PME = 15 % (jusqu'à 42 500 € de bénéfice)
            </div>
            <p style="font-size:0.86rem;"><strong>2 conditions CUMULATIVES du taux réduit 15 % :</strong></p>
            <ul style="font-size:0.86rem;">
              <li>Chiffre d'affaires <strong>≤ 10 000 000 €</strong>,</li>
              <li>Capital libéré détenu à <strong>≥ 75 % par des personnes physiques</strong>.</li>
            </ul>
            <p style="font-size:0.86rem;margin-bottom:0"><strong>Arbitrage IR vs IS :</strong> sur un faible bénéfice (ex. 7 000 €), l'<strong>IR est plus avantageux</strong> (tranche à <strong>0 %</strong> jusqu'à 11 600 €/part vs IS dès le 1er euro à 15 %).</p>
          </div>
        </div>
      </div>

      <div class="cours-block">
        <h3>3. TVA &amp; Protection sociale</h3>
        <ul>
          <li><strong>TVA :</strong> impôt indirect <strong>neutre pour l'entreprise</strong> (<code>TVA reversée = collectée − déductible</code>), payé par le <strong>consommateur final</strong> (<code>TTC = HT × (1 + t)</code>). Les ventes et achats au Compte de Résultat sont donc <strong>Hors Taxes (HT)</strong>.</li>
          <li><strong>Protection sociale :</strong>
            <ul>
              <li><strong>Salarié :</strong> protection complète (accidents du travail + chômage inclus).</li>
              <li><strong>Assimilé salarié</strong> (Président SAS/SASU, gérant minoritaire SARL) : régime général, mais <strong>PAS d'assurance chômage</strong> sur mandat.</li>
              <li><strong>TNS (Travailleur Non Salarié)</strong> (EI, gérant majoritaire SARL/EURL) : cotisations moindres, mais couverture réduite (pas d'accident du travail de base ni chômage).</li>
            </ul>
          </li>
        </ul>
      </div>

      <div class="callout callout-red" style="margin-bottom:0;">
        <div class="callout-title">🚫 Exclu Livre 5 (marqué « pas au programme » / « hors programme »)</div>
        Procédures de prévention (mandat ad hoc, conciliation, sauvegarde) ; franchise en base &amp; régime réel de TVA ; CET ; corrections fiscales complexes de l'IS ; optimisation fiscale des multinationales ; section 4 formalités de création et fermeture.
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
      <div class="cours-block">
        <h3>1. La Valeur Ajoutée (VA) : calcul, pièges et partage</h3>
        <div class="formula-box">
VA = Chiffre d'affaires (ou Production) − Consommations Intermédiaires (CI)
PIB ≈ Somme des Valeurs Ajoutées résidentes (+ impôts sur produits − subventions)
        </div>
        <ul>
          <li><strong>Piège absolu sur les CI :</strong> uniquement les biens/services achetés à d'autres entreprises (tiers hors banques) et consommés/transformés (matières premières, marchandises, énergie, loyers, sous-traitance).</li>
          <li><strong>Ne sont JAMAIS des CI :</strong> salaires, cotisations, impôts/taxes, intérêts bancaires, achats d'immobilisations, amortissements !</li>
          <li><strong>VA ≠ Bénéfice :</strong> la VA est la <em>richesse brute créée</em> (« le gâteau ») avant rémunération des salariés, de l'État et des banques.</li>
          <li><strong>Association non marchande (ex. Secours Populaire) :</strong> <code>VA = Ressources (dons, legs, subventions) − CI</code>.</li>
        </ul>

        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Bénéficiaire</th><th>Part perçue</th><th>Justification (contribution à la création de VA)</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Salariés</strong></td><td>Salaires + cotisations + participation</td><td>Apport de leur travail, compétences et savoir-faire.</td></tr>
              <tr><td><strong>2. État / APU</strong></td><td>Impôts &amp; taxes (hors TVA)</td><td>Fourniture des infrastructures publiques (routes, écoles, justice).</td></tr>
              <tr><td><strong>3. Prêteurs / Banques</strong></td><td>Intérêts des emprunts</td><td>Financement de l'activité et avance de capitaux.</td></tr>
              <tr><td><strong>4. Actionnaires / Associés</strong></td><td>Dividendes</td><td>Apport de capitaux propres et prise de risque financier.</td></tr>
              <tr><td><strong>5. Entreprise</strong></td><td>Autofinancement (Réserves + Amortissements)</td><td>Renouvellement des équipements, investissement et pérennité.</td></tr>
            </tbody>
          </table>
        </div>
        <p style="font-size:0.88rem;margin-bottom:0;"><strong>Valeur ajoutée client :</strong> attributs de valeur (valeur d'usage + valeur d'estime, ex. <em>Paysan d'ici</em>) → achat si <code>Prix ≤ Valeur perçue</code>.</p>
      </div>

      <div class="cours-block">
        <h3>2. Le Marché et la Concurrence (1.1 et 1.2 a/b du Livre 7)</h3>
        <ul>
          <li><strong>Marché :</strong> lieu réel ou virtuel de rencontre Offre/Demande aboutissant au prix et à la quantité d'équilibre, encadré par des <strong>institutions marchandes</strong> (règles, lois, confiance).</li>
          <li><strong>Piège Marché du travail :</strong> l'<strong>offre de travail</strong> vient des <strong>travailleurs/ménages</strong> et la <strong>demande de travail</strong> vient des <strong>entreprises</strong> !</li>
          <li><strong>Effet des chocs :</strong>
            <ul>
              <li>Hausse de demande (revenus ↑) → D vers la droite → <strong>Prix ↑ et Quantité ↑</strong>.</li>
              <li>Baisse d'offre (coûts ↑) → O vers la gauche → <strong>Prix ↑ et Quantité ↓</strong>.</li>
              <li>Progrès technique (coûts ↓) → O vers la droite → <strong>Prix ↓ et Quantité ↑</strong>.</li>
            </ul>
          </li>
          <li><strong>5 conditions de la Concurrence Pure et Parfaite (CPP — Walras) :</strong> 1) <strong>Atomicité</strong> (preneurs de prix / <em>price takers</em>, ex. vente au cadran), 2) <strong>Homogénéité</strong>, 3) <strong>Fluidité</strong> (libre entrée/sortie), 4) <strong>Transparence</strong>, 5) <strong>Mobilité parfaite</strong> des facteurs.</li>
          <li><strong>3 défaillances de marché :</strong> <strong>Asymétries d'information</strong>, <strong>Externalités</strong> (positives ou négatives comme la pollution → quotas CO₂), <strong>Biens collectifs</strong> (non-rivalité + non-excluabilité).</li>
        </ul>

        <div class="table-wrap" style="margin-bottom:0;">
          <table class="data-table">
            <thead><tr><th>Structure (Stackelberg)</th><th>Acteurs</th><th>Pouvoir de marché &amp; risques</th></tr></thead>
            <tbody>
              <tr><td><strong>CPP</strong> (Concurrence Pure et Parfaite)</td><td>Nombreux offreurs / Nombreux demandeurs</td><td>Tous <strong>preneurs de prix</strong>. Prix d'équilibre optimal.</td></tr>
              <tr><td><strong>Monopole</strong></td><td>1 offreur / Nombreux demandeurs</td><td><strong>Faiseur de prix</strong> (<em>price maker</em> : naturel, légal ou technique). Prix plus élevé, quantité moindre.</td></tr>
              <tr><td><strong>Oligopole</strong> (duopole, à franges)</td><td>Quelques offreurs / Nombreux demandeurs</td><td>Interdépendance forte. Risque d'<strong>entente / cartel interdit</strong> sanctionné par l'<strong>Autorité de la concurrence</strong>.</td></tr>
              <tr><td><strong>Monopsone / Oligopsone</strong></td><td>Nombreux offreurs / 1 ou quelques demandeurs</td><td>Pouvoir de négociation côté acheteurs (ex. centrales d'achat).</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="callout callout-red" style="margin-bottom:0;">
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
      <div class="cours-block">
        <h3>1. Les 6 secteurs institutionnels (Comptabilité nationale)</h3>
        <div class="table-wrap" style="margin-bottom:0;">
          <table class="data-table">
            <thead><tr><th>Secteur institutionnel</th><th>Fonction principale</th><th>Ressources principales</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Ménages</strong> (+ Entreprises Individuelles)</td><td>Consommer (C), fournir le travail, épargner (S).</td><td>Salaires, revenus mixtes, propriété, prestations sociales.</td></tr>
              <tr><td><strong>2. SNF</strong> (Sociétés Non Financières)</td><td>Produire des biens et services marchands non financiers.</td><td>Chiffre d'affaires (ventes).</td></tr>
              <tr><td><strong>3. SF</strong> (Sociétés Financières)</td><td>Intermédiation financière et <strong>création monétaire par le crédit</strong>.</td><td>Intérêts reçus, commissions, primes d'assurance.</td></tr>
              <tr><td><strong>4. APU</strong> (Administrations Publiques)</td><td>Services <strong>non marchands</strong> et redistribution.</td><td>Prélèvements obligatoires (impôts, cotisations).</td></tr>
              <tr><td><strong>5. ISBLSM</strong> (Institutions Sans But Lucratif au Service des Ménages)</td><td>Services non marchands aux ménages (associations, ONG).</td><td>Dons, cotisations volontaires, subventions.</td></tr>
              <tr><td><strong>6. Reste du monde (RDM)</strong></td><td>Échanges internationaux (Exportations X / Importations M).</td><td>Recettes d'importations / flux de capitaux.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="cours-block">
        <h3>2. Le Circuit économique : flux &amp; équilibre</h3>
        <ul>
          <li>Tout échange lie généralement un <strong>flux réel</strong> (travail, bien/service) et un <strong>flux monétaire</strong> en sens inverse (salaire, prix).</li>
          <li>L'épargne des ménages placée dans les banques (SF) finance l'investissement des entreprises.</li>
          <li><strong>Équilibre emplois-ressources :</strong> <code>PIB + M = C + I + G + ΔStocks + X</code>.</li>
        </ul>
      </div>

      <div class="cours-block">
        <h3>3. Agrégats et Carré magique de Nicholas Kaldor</h3>
        <div class="callout callout-accent">
          <div class="callout-title">📐 Pourquoi le « Carré magique » de Kaldor est-il dit « magique » ?</div>
          Il représente les <strong>4 objectifs conjoncturels</strong> : <strong>1) Croissance du PIB</strong>, <strong>2) Stabilité des prix</strong>, <strong>3) Plein emploi</strong>, <strong>4) Équilibre extérieur</strong>. Il est « magique » car il est <strong>théoriquement impossible d'atteindre simultanément ces 4 objectifs</strong>.
        </div>

        <div class="table-wrap" style="margin-bottom:0;">
          <table class="data-table">
            <thead><tr><th>Indicateur</th><th>Définition &amp; mesure</th><th>Limites / Pièges</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>1. PIB &amp; Croissance</strong></td>
                <td>Croissance = hausse durable du <strong>PIB réel (en volume, corrigé de l'inflation)</strong>.<br>Récession = baisse du PIB.</td>
                <td><strong>Limites du PIB :</strong> ignore travail domestique/bénévolat, inégalités, bien-être, et compte positivement la réparation des dégâts écologiques/accidents.</td>
              </tr>
              <tr>
                <td><strong>2. Inflation, Déflation &amp; Pouvoir d'achat</strong></td>
                <td><strong>Inflation :</strong> hausse <em>générale, durable et cumulative</em> des prix (IPC = Indice des Prix à la Consommation).<br><strong>Désinflation :</strong> ralentissement de l'inflation.<br><strong>Déflation :</strong> baisse générale des prix.</td>
                <td><strong>Danger déflation :</strong> report d'achats → chute demande → baisse profits/salaires → chômage.<br><strong>Pouvoir d'achat :</strong> si revenu +2 % et inflation +4 %, le pouvoir d'achat <strong>baisse</strong>.</td>
              </tr>
              <tr>
                <td><strong>3. Chômage (BIT : Bureau International du Travail)</strong></td>
                <td><code>Taux = (Chômeurs BIT / Population active) × 100</code>.<br>Population active = actifs occupés + chômeurs.</td>
                <td>Chômage <strong>conjoncturel</strong> (ralentissement demande) vs <strong>structurel</strong> (qualifications, rigidités).</td>
              </tr>
              <tr>
                <td><strong>4. Solde extérieur</strong></td>
                <td><code>Balance commerciale = X − M</code> (excédent si X &gt; M ; déficit si X &lt; M).</td>
                <td>Une forte demande interne peut creuser le déficit en attirant des importations.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="callout callout-red" style="margin-bottom:0;">
        <div class="callout-title">🚫 Exclu Livre 7 pour le CC du 18/12</div>
        Section <strong>2.4 Politiques économiques</strong> (politique budgétaire, politique monétaire, protectionnisme/libre-échange) — explicitement <strong>hors programme du 18/12</strong> (pour janvier).
      </div>
    `
  }
];
