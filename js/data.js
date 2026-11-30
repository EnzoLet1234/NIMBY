const SITE_DATA = {
  // 1A. Polygones recalés sur la carte SIG de référence & vue satellite (INCHANGÉ)
  mapPolygons: [
    {
      layer: "emta",
      name: "Site EMTA (SARPI-Veolia) — Projet +50 000 t/an",
      tag: "Cœur de la controverse • Seveso seuil haut",
      label: "EMTA (+50k t/an • Seveso)",
      labelCoords: [49.0084, 1.7892],
      style: { color: "#7c3aed", weight: 2.5, fillColor: "#8b5cf6", fillOpacity: 0.28 },
      description: "Emprise inchangée de 76 ha (dont 69 ha de stockage) exploitée jusqu'en 2040. Le projet vise : (1) une unité provisoire de stabilisation de 50 000 t/an entraînant le classement Seveso seuil haut, et (2) une hausse de l'ISDD de +50 000 t/an (200k → 250k t/an en moyenne, plafond 250k → 300k t/an).",
      coords: [
        [49.0126, 1.7915],
        [49.0112, 1.7939],
        [49.0102, 1.7928],
        [49.0085, 1.7942],
        [49.0066, 1.7924],
        [49.0056, 1.7894],
        [49.0046, 1.7866],
        [49.0050, 1.7848],
        [49.0076, 1.7846],
        [49.0102, 1.7878],
        [49.0114, 1.7896]
      ]
    },
    {
      layer: "icpe",
      name: "Emprise ICPE — Carrière Heidelberg Materials (Zones 1 & 2)",
      tag: "Contexte de cumul • 112,6 ha",
      label: "Carrière / ICPE (112,6 ha)",
      labelCoords: [49.0156, 1.7910],
      style: { color: "#dc2626", weight: 2.5, dashArray: "6, 5", fillColor: "#dc2626", fillOpacity: 0.08 },
      description: "Ancienne carrière calcaire (103,1 ha exploités jusqu'en 2021 + 9,5 ha d'extension). Zone 1 (nord) : remblayage de 900 000 m³. Ce dossier parallèle alimente le sentiment d'accumulation chez les riverains.",
      coords: [
        [49.0182, 1.7924],
        [49.0172, 1.7946],
        [49.0144, 1.7942],
        [49.0126, 1.7966],
        [49.0122, 1.7982],
        [49.0102, 1.8012],
        [49.0094, 1.8032],
        [49.0074, 1.8022],
        [49.0059, 1.7988],
        [49.0054, 1.7952],
        [49.0056, 1.7928],
        [49.0020, 1.7880],
        [49.0007, 1.7858],
        [49.0018, 1.7834],
        [49.0046, 1.7866],
        [49.0056, 1.7894],
        [49.0066, 1.7924],
        [49.0085, 1.7942],
        [49.0112, 1.7939],
        [49.0126, 1.7915],
        [49.0116, 1.7888],
        [49.0118, 1.7866],
        [49.0148, 1.7878]
      ]
    },
    {
      layer: "isdi",
      name: "Projet ISDI — Zone 2 (Heidelberg Materials)",
      tag: "Déchets inertes • 28,8 ha",
      label: "ISDI Zone 2 (28,8 ha)",
      labelCoords: [49.0089, 1.7985],
      style: { color: "#2563eb", weight: 2.5, fillColor: "#3b82f6", fillOpacity: 0.22 },
      description: "Projet parallèle de stockage de déchets inertes sur 28,8 ha (3 000 000 m³ issus notamment des chantiers du Grand Paris).",
      coords: [
        [49.0114, 1.7972],
        [49.0108, 1.8002],
        [49.0092, 1.8014],
        [49.0072, 1.8006],
        [49.0058, 1.7984],
        [49.0075, 1.7966],
        [49.0088, 1.7956],
        [49.0102, 1.7964]
      ]
    },
    {
      layer: "extension",
      name: "Extension ISDI (Sud-Est Zone 2)",
      tag: "Extension 9,5 ha",
      label: "Extension (9,5 ha)",
      labelCoords: [49.0064, 1.7998],
      style: { color: "#e11d48", weight: 1.8, fillColor: "#f43f5e", fillOpacity: 0.40 },
      description: "Extension de 9,5 ha sur d'anciennes parcelles réhabilitées pour permettre la création de l'ISDI en Zone 2.",
      coords: [
        [49.0075, 1.7966],
        [49.0058, 1.7984],
        [49.0072, 1.8006],
        [49.0086, 1.8026],
        [49.0074, 1.8022],
        [49.0059, 1.7988],
        [49.0054, 1.7952],
        [49.0066, 1.7948]
      ]
    }
  ],

  // 1B. Points géographiques (INCHANGÉ)
  mapPoints: [
    {
      layer: "bourg",
      name: "Bourg de Guitrancourt",
      tag: "646 habitants",
      coords: [49.0094, 1.7778],
      color: "#1b4332",
      description: "Village rural situé à ~450–600 m à l'ouest de l'ISDD EMTA, dont les habitants contestent le cumul des risques et des nuisances."
    },
    {
      layer: "context",
      name: "Captage d'eau potable (AEP) de Gargenville",
      tag: "Vulnérabilité eau (CVO2)",
      coords: [48.9965, 1.8050],
      color: "#d97706",
      description: "Captage alimenté par la nappe de la Craie à ~1,5 km au sud-est (aval hydraulique). Un second captage AEP se trouve dans un rayon de 2 km."
    },
    {
      layer: "context",
      name: "Ancienne carrière des Blancs Soleils",
      tag: "Cumul territorial",
      coords: [48.9989, 1.7642],
      color: "#d97706",
      description: "Ancienne carrière au sud-ouest du village, rappelant l'historique extractif et de remblaiement du secteur."
    },
    {
      layer: "context",
      name: "Site SARPI-Veolia de Limay",
      tag: "Unité saturée",
      coords: [48.9830, 1.7350],
      color: "#d97706",
      description: "La saturation de l'usine de stabilisation de Limay motive l'implantation de la nouvelle unité de 50 000 t/an directement à Guitrancourt."
    },
    {
      layer: "context",
      name: "Ancien site SITA (Brueil-en-Vexin)",
      tag: "Mémoire des déchets",
      coords: [49.0260, 1.8120],
      color: "#d97706",
      description: "Ancienne ISDND fermée en 2014 au nord-est, illustrant la concentration historique d'installations sur ce territoire."
    },
    {
      layer: "context",
      name: "Commune d'Issou",
      tag: "Commune limitrophe",
      coords: [48.9890, 1.7920],
      color: "#52606d",
      description: "Commune voisine traversée par les axes d'accès (RD 190) vers les sites industriels."
    }
  ],

  // 2. Cartographie des acteurs (Dossier 3.2 & 3.3)
  actors: [
    {
      id: "emta",
      name: "EMTA (Sarp Industries / Veolia)",
      category: "industriel",
      categoryLabel: "Industriel • Position (+)",
      role: "Exploitant du site depuis 1984 (40 salariés • 720 000 t/an autorisées)",
      stance: "Porteur du projet (+ • Très actif)",
      details: "Veut poursuivre l'activité et désengorger Limay (saturé) ainsi que Villeparisis (plafonné à 100 000 t/an). Obtient le passage de 200 000 à 250 000 t/an de déchets dangereux et une unité provisoire de stabilisation (50 000 t/an, 5 ans max).",
      interests: "Poursuivre l'activité, désengorger Limay",
      resources: "Expertise technique, dossier ICPE, poids de Veolia, 40 emplois, recours contre l'avis ABF",
      allies: "Services de l'État (terrain technique)"
    },
    {
      id: "heidelberg",
      name: "Heidelberg Materials",
      category: "industriel",
      categoryLabel: "Industriel • Position (+)",
      role: "Exploitant de la carrière voisine (projet d'ISDI parallèle)",
      stance: "Actif sur son propre projet (+)",
      details: "Souhaite remblayer sa carrière avec des millions de tonnes de terres excavées du Grand Paris Express et met en vente 90 ha de terres agricoles. Son dossier parallèle renforce le sentiment d'encerclement des habitants.",
      interests: "Remblayer la carrière, vendre 90 ha de foncier",
      resources: "Foncier, dossier d'autorisation ISDI",
      allies: "Aucun allié déclaré, mais alimente l'effet de cumul"
    },
    {
      id: "producteurs",
      name: "Producteurs de déchets franciliens",
      category: "industriel",
      categoryLabel: "Acteur quasi invisible • Position (+)",
      role: "Incinérateurs, industriels et chantiers d'Île-de-France",
      stance: "Bénéficiaires absents du débat public",
      details: "Ils produisent les REFIOM, l'amiante, les résidus industriels et les terres du Grand Paris Express. Ils dépendent directement des capacités de Guitrancourt sans jamais apparaître dans l'arène locale.",
      interests: "Disposer d'exutoires disponibles et proches en Île-de-France",
      resources: "Volume critique de flux régionaux",
      allies: "Filière de traitement (EMTA, PRPGD)"
    },
    {
      id: "prefet",
      name: "Préfet des Yvelines & DRIEAT",
      category: "etat",
      categoryLabel: "État & Régulation • Position (+ sous conditions)",
      role: "Décideur et service instructeur ICPE",
      stance: "Autorisation du 7 août 2026 (publiée le 10 août)",
      details: "Autorise la hausse de 200k à 250k t/an et limite l'unité de stabilisation à 5 ans max (projet définitif exigé sous 2 ans). Impose 4 survols de drone/an, capteurs d'odeurs, numéro d'astreinte et « jury de nez » de riverains.",
      interests: "Traiter les déchets dangereux d'Île-de-France tout en encadrant les risques",
      resources: "Arrêté préfectoral, prescriptions techniques, inspections ICPE",
      allies: "Ministère de la Transition écologique, EMTA (terrain technique)"
    },
    {
      id: "ministere-region",
      name: "Ministère & Région Île-de-France (PRPGD)",
      category: "etat",
      categoryLabel: "Planification • Position (+)",
      role: "Cadre national et planification régionale des déchets",
      stance: "Engagement faible mais structurant (+)",
      details: "Évite une crise régionale de traitement après les plafonnements ailleurs en Île-de-France. Le PRPGD envisage même de prolonger l'enfouissement de 150 000 t/an de déchets non dangereux à Guitrancourt après 2030.",
      interests: "Faire tourner la filière nationale et éviter une rupture de traitement",
      resources: "Lois, arrêtés nationaux, PRPGD et plafonds de stockage",
      allies: "Préfecture des Yvelines"
    },
    {
      id: "ars-ae",
      name: "ARS & Autorité environnementale (MRAe)",
      category: "etat",
      categoryLabel: "Experts publics • Réservés",
      role: "Évaluation sanitaire et qualité des études d'impact",
      stance: "Avis réservés et insuffisances relevées",
      details: "Sans s'opposer frontalement au projet, l'ARS exprime des réserves sanitaires (proximité des captages d'eau) et l'Autorité environnementale pointe des insuffisances dans l'étude d'impact, reprises par les opposants.",
      interests: "Santé publique, qualité de l'étude d'impact et protection de la ressource en eau",
      resources: "Avis officiels versés à la consultation",
      allies: "Indépendants, mais arguments repris par ANGE et élus"
    },
    {
      id: "ange",
      name: "Association ANGE",
      category: "civil",
      categoryLabel: "Société civile • Position (−)",
      role: "Riverains (président A. Le Clère, secr. gén. P. Pottiez)",
      stance: "Opposition ferme (− • Très actif)",
      details: "Créée fin 2025 pendant la consultation publique, ANGE refuse l'étiquette NIMBY : elle dénonce un cumul historique depuis 1984 (« On est la poubelle du Grand Paris ») et s'appuie sur le savoir local, les médias et les avis réservés des experts.",
      interests: "Santé, protection de l'eau, cadre de vie, équité territoriale",
      resources: "Nombre d'adhérents, savoir local, réunions publiques, relais médiatique",
      allies: "Mairie, député, FNE, médias"
    },
    {
      id: "mairie",
      name: "Mairie de Guitrancourt",
      category: "elu",
      categoryLabel: "Élu local • Position (−)",
      role: "Maire Nicolas Regnault (élu en mars 2026)",
      stance: "Opposition institutionnelle (− • Engagé)",
      details: "Après la délibération du conseil municipal (5 fév. 2026), le nouveau maire refuse à plusieurs reprises le permis de construire de l'unité de stabilisation (y compris après l'annulation préfectorale de l'avis ABF en oct. 2026) et défend le foncier rural.",
      interests: "Protéger la commune de 646 habitants et maîtriser l'urbanisme/le foncier",
      resources: "Refus de permis de construire, légitimité démocratique, mobilisation SAFER",
      allies: "ANGE, PNR du Vexin, député"
    },
    {
      id: "depute",
      name: "Benjamin Lucas-Lundy, député",
      category: "elu",
      categoryLabel: "Relais national • Position (−)",
      role: "Député de la circonscription",
      stance: "Critique au Parlement (− • Ponctuel)",
      details: "Dépose une question écrite (n° 12494) le 27 janvier 2026 au gouvernement (réponse le 17 mars) pour alerter sur le passage Seveso seuil haut, l'eau potable et l'incompatibilité avec le PNR du Vexin.",
      interests: "Porter la voix des riverains à l'échelle nationale",
      resources: "Question écrite au gouvernement, tribune politique",
      allies: "ANGE, Mairie de Guitrancourt"
    },
    {
      id: "pnr-abf",
      name: "PNR du Vexin & ABF",
      category: "elu",
      categoryLabel: "Paysage & Patrimoine • Position (−)",
      role: "Parc naturel régional & Architecte des bâtiments de France",
      stance: "Opposition paysagère et patrimoniale (−)",
      details: "La charte du PNR stipule que l'agrandissement du site n'est pas recherché. L'ABF émet un avis défavorable en raison de la covisibilité avec le menhir classé de la Pierre-Drette, avis annulé par le préfet en octobre 2026.",
      interests: "Préservation des paysages du Vexin et des monuments historiques",
      resources: "Charte du parc, avis patrimonial (ABF)",
      allies: "Mairie de Guitrancourt"
    },
    {
      id: "medias",
      name: "Médias nationaux & locaux",
      category: "media",
      categoryLabel: "Médias • Plutôt (−)",
      role: "Reporterre, Le Parisien, Sud Radio, Le Courrier de Mantes, tv78",
      stance: "Médiatisation de l'asymétrie territoriale",
      details: "De juillet à octobre 2026, ces rédactions popularisent la formule « poubelle du Grand Paris » et mettent en scène le face-à-face entre un village de 646 habitants et les flux métropolitains.",
      interests: "Informer et documenter le conflit local",
      resources: "Audience régionale et nationale, cadrage médiatique",
      allies: "Relais fréquent des mobilisations d'ANGE"
    },
    {
      id: "nh-eau-argile",
      name: "Nappe phréatique & Argile du Sparnacien",
      category: "non-humain",
      categoryLabel: "Acteur non humain • Géologie & Eau",
      role: "Sous-sol et ressource en eau potable",
      stance: "Médiateurs techniques au cœur des expertises",
      details: "Deux entités physiques s'opposent dans les discours : la fragilité de la nappe et des captages AEP voisins (argument fort des opposants) face à la couche d'argile naturelle peu perméable du Sparnacien mise en avant par EMTA comme barrière protectrice.",
      interests: "Contraintes hydrogéologiques qui déterminent la faisabilité et la sécurité du site",
      resources: "Études hydrogéologiques, périmètres de captage",
      allies: "Mobilisés par les deux camps"
    },
    {
      id: "nh-seveso-provisoire",
      name: "Directive Seveso & Unité « provisoire » (5 ans)",
      category: "non-humain",
      categoryLabel: "Acteur non humain • Règles & Seuils",
      role: "Catégorie juridique européenne et clause temporelle",
      stance: "Ce qui fait basculer le statut du site",
      details: "Stocker davantage de réactifs fait franchir le seuil Seveso haut. L'État lit le « provisoire » (5 ans max) et le statut Seveso comme un compromis et plus de contrôles ; les riverains y voient une escalade et craignent que le provisoire dure jusqu'en 2040.",
      interests: "Redéfinit les obligations légales (études de dangers, PPI, inspections)",
      resources: "Droit européen, arrêté du 7 août 2026",
      allies: "Cadre structurant de la controverse"
    },
    {
      id: "nh-odeurs-dechets",
      name: "Odeurs (H₂S) & Déchets eux-mêmes",
      category: "non-humain",
      categoryLabel: "Acteur non humain • Matérialité",
      role: "Nuisances olfactives (« œuf pourri ») et flux physiques",
      stance: "Ce qui rend le conflit concret au quotidien",
      details: "Les épisodes d'odeurs fin 2024–début 2025 (reconnus par EMTA en CSS) rendent le site palpable dans chaque maison. En miroir, l'existence matérielle de centaines de milliers de tonnes de déchets déjà produits constitue l'argument central de l'État.",
      interests: "Matérialisent à la fois l'urgence régionale et la gêne riveraine",
      resources: "Plaintes olfactives, « jury de nez », capteurs, tonnages réels",
      allies: "Au centre des réunions publiques"
    },
    {
      id: "nh-menhir-carriere",
      name: "Menhir de la Pierre-Drette & Carrière Heidelberg",
      category: "non-humain",
      categoryLabel: "Acteur non humain • Lieux & Patrimoine",
      role: "Monument classé (1957) et excavation voisine",
      stance: "Leviers spatiaux, patrimoniaux et fonciers",
      details: "Le menhir néolithique offre aux opposants un levier patrimonial via l'ABF. À côté, la carrière Heidelberg constitue un « trou béant » qui attire les terres excavées et déclenche en oct. 2026 une bataille foncière sur 90 ha devant la SAFER.",
      interests: "Inscrivent la controverse dans le paysage et le droit d'urbanisme",
      resources: "Classement 1957, 90 ha mis en vente, emprise de 112,6 ha",
      allies: "Arènes SAFER, ABF et permis de construire"
    }
  ],

  // 3. Axes de l'Arène des arguments (Dossier section 4 : 7 enjeux)
  arenaAxes: [
    {
      id: "territorial",
      title: "1. Territorial",
      proTitle: "Pour le projet : besoin régional & site existant",
      proPoints: [
        "Les déchets dangereux franciliens doivent être traités quelque part sur le territoire régional.",
        "Le site existe depuis 1984 et grandit en tonnage sans consommer un seul nouvel hectare (emprise de 76 ha inchangée)."
      ],
      conTitle: "Contre le projet : saturation & injustice",
      conPoints: [
        "Un village de 646 habitants porte déjà 720 000 t/an autorisées tous déchets confondus depuis 40 ans.",
        "Avec le projet voisin d'ISDI par Heidelberg, les riverains dénoncent un encerclement : « Nous avons déjà donné. »"
      ]
    },
    {
      id: "sanitaire",
      title: "2. Sanitaire & Eau",
      proTitle: "Pour le projet : surveillance renforcée",
      proPoints: [
        "Contrôles renforcés par l'arrêté : au moins 4 survols de drone/an, capteurs d'odeurs, numéro d'astreinte et « jury de nez » de riverains.",
        "Le classement Seveso seuil haut augmente la fréquence des inspections et impose un plan d'urgence."
      ],
      conTitle: "Contre le projet : vulnérabilité & réserves",
      conPoints: [
        "Zone fragile pour l'eau potable (nappe phréatique et captages AEP proches) et épisodes d'odeurs d'œuf pourri fin 2024–début 2025.",
        "L'ARS a émis un avis réservé et l'Autorité environnementale a relevé des insuffisances ; la charte du PNR du Vexin refuse l'agrandissement."
      ]
    },
    {
      id: "technique",
      title: "3. Technique",
      proTitle: "Pour le projet : confinement & performance",
      proPoints: [
        "Couche naturelle d'argile du Sparnacien et casiers étanches ; valorisation de 79 % du biogaz (3,7 GWh en 2024) et traitement de 8 151 m³ de lixiviats.",
        "Aucun accident du travail enregistré sur le site en 2024."
      ],
      conTitle: "Contre le projet : bascule Seveso",
      conPoints: [
        "Le passage en Seveso seuil haut traduit une hausse réelle des quantités de substances et réactifs dangereux manipulés.",
        "Inquiétudes persistantes sur les fuites diffuses et la maîtrise des nuisances à proximité immédiate des habitations."
      ]
    },
    {
      id: "democratique",
      title: "4. Démocratique",
      proTitle: "Pour le projet : procédure légale respectée",
      proPoints: [
        "Procédure complète menée : trois mois de consultation publique (20 nov. 2025 – 19 fév. 2026) et examen par les services instructeurs.",
        "Application du régime réglementaire Seveso, le plus protecteur du droit européen."
      ],
      conTitle: "Contre le projet : écoute sans effet",
      conPoints: [
        "La population est consultée mais le préfet tranche seul ; les avis défavorables locaux pèsent peu face à l'intérêt régional.",
        "Deux dossiers techniques menés en parallèle (EMTA et Heidelberg) sont très difficiles à suivre pour des habitants bénévoles."
      ]
    },
    {
      id: "juridique",
      title: "5. Juridique & Patrimoine",
      proTitle: "Pour le projet : primauté préfectorale",
      proPoints: [
        "Le préfet des Yvelines est légalement fondé à passer outre l'avis défavorable de l'Architecte des bâtiments de France (octobre 2026).",
        "L'arrêté préfectoral d'août 2026 sécurise juridiquement la hausse de capacité."
      ],
      conTitle: "Contre le projet : contre-pouvoirs locaux",
      conPoints: [
        "Covisibilité avec le menhir classé de la Pierre-Drette (monument historique depuis 1957) et charte du PNR du Vexin hostile à l'agrandissement.",
        "Refus répétés du permis de construire par le maire Nicolas Regnault et bataille foncière devant la SAFER sur 90 ha."
      ]
    },
    {
      id: "economique",
      title: "6. Économique",
      proTitle: "Pour le projet : filière & emploi",
      proPoints: [
        "L'usine de Limay est saturée et Villeparisis est limité à 100 000 t/an : stabiliser sur place évite des transferts routiers de camions.",
        "Maintien et consolidation des 40 emplois permanents sur le site."
      ],
      conTitle: "Contre le projet : coûts et gains asymétriques",
      conPoints: [
        "Les bénéfices économiques vont à l'exploitant (Veolia) et aux producteurs franciliens.",
        "Les externalités négatives (odeurs, trafic, image, risque) restent concentrées sur le village."
      ]
    },
    {
      id: "temporel",
      title: "7. Temporel",
      proTitle: "Pour le projet : « provisoire » encadré",
      proPoints: [
        "L'unité de stabilisation est strictement limitée à 5 ans maximum par l'arrêté d'août 2026.",
        "EMTA est obligé de proposer une installation définitive ailleurs ou autrement sous 2 ans ; fin du stockage dangereux maintenue à 2040."
      ],
      conTitle: "Contre le projet : le syndrome du « provisoire qui dure »",
      conPoints: [
        "Rien ne garantit l'après-2029 ; le PRPGD envisage déjà de poursuivre l'enfouissement non dangereux après 2030.",
        "Le site devait fermer vers 2008 et a déjà été prolongé à plusieurs reprises."
      ]
    }
  ],

  // 4. Chronologie (Dossier 5.1)
  timeline: [
    {
      date: "1984",
      title: "Début de l'exploitation par EMTA",
      desc: "Autorisé dès 1981, le site est exploité par EMTA (Sarp Industries / Veolia) à quelques centaines de mètres du bourg de Guitrancourt."
    },
    {
      date: "2008 & 2014",
      title: "Prolongations et montée en puissance",
      desc: "Prévu pour fermer vers 2008, le site est prolongé face aux fermetures d'autres décharges franciliennes. En 2014, les déchets dangereux passent de 150 000 à 200 000 t/an (fin autorisée en 2040)."
    },
    {
      date: "Fin 2024 – Début 2025",
      title: "Épisodes d'odeurs et saturation régionale",
      desc: "Des travaux sur le casier 3 provoquent des odeurs d'œuf pourri (reconnues par EMTA en CSS). Le 27 déc. 2024, Villeparisis est limité à 100 000 t/an tandis que Limay sature : la pression régionale monte."
    },
    {
      date: "21 mai 2025",
      title: "Avis MRAe sur le projet parallèle d'Heidelberg",
      desc: "L'Autorité environnementale rend un avis sur le projet de carrière et d'ISDI voisin (terres du Grand Paris Express), accentuant le sentiment d'encerclement."
    },
    {
      date: "20 nov. 2025 – 19 fév. 2026",
      title: "Consultation publique EMTA & naissance d'ANGE",
      desc: "Enquête sur la hausse de +50 000 t/an et l'unité de stabilisation (Seveso seuil haut). Les habitants créent l'association ANGE ; le conseil municipal délibère le 5 fév. 2026."
    },
    {
      date: "27 janv. – Mars 2026",
      title: "Relais parlementaire et élection municipale",
      desc: "Le député B. Lucas-Lundy dépose la question écrite n° 12494 (réponse ministérielle le 17 mars). En mars, Nicolas Regnault, opposé au projet, est élu maire."
    },
    {
      date: "22 juil. – Fin août 2026",
      title: "Arrêté préfectoral et médiatisation nationale",
      desc: "Enquête de Reporterre (22 juil.), puis arrêté préfectoral du 7 août (communiqué le 10 août) autorisant les 250 000 t/an et l'unité provisoire pour 5 ans. Le Parisien et Sud Radio relaient la colère locale."
    },
    {
      date: "Sept. – Oct. 2026",
      title: "Bataille foncière (SAFER), ABF et permis de construire",
      desc: "Concurrence devant la SAFER sur 90 ha cédés par Heidelberg. Le préfet annule l'avis défavorable de l'ABF (menhir de la Pierre-Drette), mais le maire oppose un nouveau refus de permis de construire."
    },
    {
      date: "2029 / 2040",
      title: "Échéances annoncées",
      desc: "Fin maximale de l'unité « provisoire » après 5 ans (solution définitive attendue sous 2 ans), puis fin prévue du stockage des déchets dangereux en 2040."
    }
  ],

  // 4B. Trois fronts ouverts après l'arrêté (Dossier 5.2)
  openFronts: [
    {
      tag: "Front 1 • Surveillance",
      title: "La confiance dans les contrôles",
      desc: "L'État encadre l'unité à 5 ans et multiplie les mesures (4 survols de drone/an, capteurs, jury de nez, astreinte). Mais les riverains craignent que le « provisoire » s'installe jusqu'en 2040."
    },
    {
      tag: "Front 2 • Urbanisme",
      title: "Le patrimoine et le permis de construire",
      desc: "L'ABF s'était opposé en raison de la covisibilité avec le menhir classé de la Pierre-Drette. Après un recours d'EMTA, le préfet a annulé cet avis en octobre 2026 ; le maire a répliqué par un nouveau refus de permis."
    },
    {
      tag: "Front 3 • Foncier",
      title: "La bataille des 90 ha devant la SAFER",
      desc: "Heidelberg Materials met en vente 90 hectares de terres. EMTA se porte candidat tandis que la commune veut préserver son espace rural : la SAFER devient une nouvelle arène du conflit."
    }
  ],

  // 5. Lexique technique (Dossier 1.4 + sigles du dossier)
  glossary: [
    { term: "NIMBY", def: "« Not In My BackYard » (pas dans mon jardin). Désigne le refus d'un équipement utile à tous près de chez soi ; souvent utilisé pour disqualifier les opposants." },
    { term: "NIABY", def: "« Not In Anyone's BackYard » (nulle part). Refus qui vise la filière elle-même et son modèle de gestion, pas seulement son emplacement." },
    { term: "ISDND / ISDD / ISDI", def: "Installations de stockage de déchets non dangereux, dangereux et inertes. EMTA cumule les deux premières ; Heidelberg porte un projet d'ISDI juste à côté." },
    { term: "Seveso seuil haut", def: "Classement européen (directive Seveso III) des sites manipulant d'importantes quantités de substances dangereuses. Il impose les contrôles et plans d'urgence les plus stricts." },
    { term: "Stabilisation", def: "Mélange des déchets dangereux avec des liants (ciment, réactifs) pour bloquer la migration des polluants avant l'enfouissement (unité de 50 000 t/an autorisée 5 ans max)." },
    { term: "REFIOM", def: "Résidus d'épuration des fumées d'incinération des ordures ménagères : cendres chargées en métaux lourds, à stabiliser avant stockage." },
    { term: "Lixiviats", def: "Eau de pluie ayant traversé les déchets et chargée en polluants (8 151 m³ traités en 2024). Une fois traitée, on parle de perméat." },
    { term: "Argile du Sparnacien", def: "Couche d'argile naturelle peu perméable sous le site, présentée par l'exploitant comme une barrière géologique de protection." },
    { term: "SAFER", def: "Société d'Aménagement Foncier et d'Établissement Rural : organisme qui arbitre les ventes de terres agricoles, saisi à l'automne 2026 pour 90 ha mis en vente par Heidelberg." },
    { term: "PRPGD", def: "Plan régional de prévention et de gestion des déchets d'Île-de-France (2019), qui prévoit la continuité des capacités de stockage franciliennes." }
  ],

  // 6. Annexe : Citations sourcées
  citations: [
    {
      source: "Préfecture des Yvelines, 10 août 2026",
      quote: "« Il ne traduit pas un danger nouveau pour la population lié à l'exploitation du site. »",
      meaning: "La lecture de l'État : le classement Seveso équivaut à plus de contrôles."
    },
    {
      source: "Préfecture des Yvelines, 10 août 2026",
      quote: "« Le préfet des Yvelines a décidé de limiter son autorisation à une durée maximale de cinq ans. »",
      meaning: "Le compromis temporel pour débloquer la crise régionale."
    },
    {
      source: "EMTA, CSS du 26 mai 2025",
      quote: "« La mise en service d'une usine de stabilisation imposera le passage du site en établissement classé SEVESO Seuil Haut. »",
      meaning: "Le lien direct entre la nouvelle unité et le changement de statut."
    },
    {
      source: "EMTA, CSS du 26 mai 2025",
      quote: "« Des problèmes d'odeurs liés à l'ISDND en fin d'année 2024 début 2025. »",
      meaning: "Les nuisances olfactives reconnues par l'exploitant lui-même."
    },
    {
      source: "Charte du PNR du Vexin (citée par MRAe, 2025)",
      quote: "« L'agrandissement du site déjà existant à Guitrancourt n'est pas recherché. »",
      meaning: "La position de principe du parc naturel régional."
    },
    {
      source: "Pascal Pottiez (ANGE), Sud Radio, août 2026",
      quote: "« On est la poubelle du Grand Paris. »",
      meaning: "L'expression du sentiment d'injustice territoriale."
    },
    {
      source: "HAL, 2010",
      quote: "« Ce site existe depuis 1984 et devait arriver à la fin d'exploitation en 2008. »",
      meaning: "La mémoire des prolongations successives depuis plus de 40 ans."
    }
  ]
};