import { LocaleBundle } from '../types';

export const frBundle: LocaleBundle = {
  seo: {
    title: 'SpeechCue — Générateur de Discours, Toast et Discussion par Ton',
    description:
      'Rédigez des discours de mariage, hommages funéraires, mots de repas et discussions importantes selon le ton (émouvant, humoristique, sarcastique, serein, conversationnel). 100 % local dans le navigateur.',
    keywords:
      'générateur de discours mariage funérailles repas ton, discours humoristique émouvant sarcastique, minuteur lecture à voix haute, structure discours 3 actes',
    howToName: 'Comment rédiger et minuter un discours selon l’occasion et le ton',
    howToSteps: [
      {
        name: 'Choisir l’occasion et le ton',
        text: 'Sélectionnez Mariage, Funérailles, Repas, Discussion délicate, Anniversaire ou Départ professionnel, puis calibrez le ton.',
      },
      {
        name: 'Personnaliser les prénoms et une anecdote réelle',
        text: 'Ajoutez le prénom du destinataire, votre lien, un souvenir précis et la durée souhaitée (45s à 3m).',
      },
      {
        name: 'Vérifier l’arc en 3 actes, répéter et imprimer',
        text: 'Consultez le schéma SVG, ajustez le texte, répétez avec le chronomètre et imprimez sans menus.',
      },
    ],
    faqItems: [
      {
        question: 'SpeechCue envoie-t-il mes textes à une IA externe ?',
        answer:
          'Non. Tout fonctionne de manière 100 % déterministe dans votre navigateur, sans clé API ni transfert serveur.',
      },
      {
        question: 'Comment garder un ton sarcastique ou drôle respectueux ?',
        answer:
          'Chaque paire occasion × ton affiche une note contextuelle et privilégie une ironie affectueuse qui reste bienveillante.',
      },
      {
        question: 'Comment est calculée la durée de lecture à voix haute ?',
        answer:
          'L’outil estime environ 130 mots par minute en français, en intégrant les pauses respiratoires.',
      },
    ],
  },
  nav: {
    generator: 'Générateur',
    savedDrafts: 'Brouillons',
    guide: 'Guide Oratoire',
    faq: 'FAQ',
    readingMode: 'Mode Lecture',
  },
  hero: {
    kicker: 'Atelier de Discours par Occasion et Ton',
    h1: 'Écrivez des discours, toasts et discussions justes pour l’instant présent.',
    subtitle:
      'Choisissez la situation, réglez la tonalité, ajoutez un détail réel et répétez avec un arc en 3 actes—100 % en local dans votre navigateur.',
    privacyBadge: '100 % côté client · Aucun appel IA · Stockage local privé',
  },
  controls: {
    sectionTitle: '1. Configurer l’occasion, le ton et les détails',
    occasionLabel: 'Situation / Occasion',
    toneLabel: 'Tonalité',
    contextNoteLabel: 'Conseil de contexte',
    recipientLabel: 'Destinataire / Personne célébrée',
    speakerLabel: 'Votre prénom',
    relationshipLabel: 'Votre rôle / lien',
    anecdoteLabel: 'Anecdote précise ou point clé',
    durationLabel: 'Durée cible',
    pauseToggleLabel: 'Inclure les repères de [pause]',
    regenerateBtn: 'Varier le texte',
    resetDraftBtn: 'Restaurer l’original',
    saveDraftBtn: 'Enregistrer',
    favoriteBtn: 'Favori',
    favoritedBtn: 'Dans les favoris',
    durations: {
      45: '45s · Toast court',
      90: '90s · Prise de parole',
      120: '2m · Discours moyen',
      180: '3m · Hommage complet',
    },
  },
  occasions: {
    wedding: {
      label: 'Mariage & Toast',
      shortLabel: 'Mariage',
      description: 'Discours de réception, vœux proches et toasts chaleureux.',
      defaultRecipientPlaceholder: 'ex., Claire et Mathieu',
      defaultRelationshipPlaceholder: 'ex., sœur aînée / meilleur ami',
      defaultAnecdotePlaceholder: 'ex., ce road-trip sous la pluie où vous avez ri trois heures d’affilée',
    },
    funeral: {
      label: 'Funérailles & Hommage',
      shortLabel: 'Hommage',
      description: 'Éloges sobres, souvenirs dignes et derniers adieux.',
      defaultRecipientPlaceholder: 'ex., Oncle Henri',
      defaultRelationshipPlaceholder: 'ex., neveu / ami de longue date',
      defaultAnecdotePlaceholder: 'ex., sa patience infinie pour réparer n’importe quel objet le dimanche',
    },
    meal: {
      label: 'Repas & Réunion',
      shortLabel: 'Repas',
      description: 'Mots de bienvenue à table, dîners de famille et retrouvailles.',
      defaultRecipientPlaceholder: 'ex., vous tous autour de cette table',
      defaultRelationshipPlaceholder: 'ex., hôte / ami reconnaissant',
      defaultAnecdotePlaceholder: 'ex., réussir enfin une soirée entière sans regarder sa montre',
    },
    conversation: {
      label: 'Discussion Importante',
      shortLabel: 'Discussion',
      description: 'Limites claires, excuses sincères, recadrage ou mise au point.',
      defaultRecipientPlaceholder: 'ex., Camille',
      defaultRelationshipPlaceholder: 'ex., partenaire / collègue',
      defaultAnecdotePlaceholder: 'ex., ce non-dit qui traîne depuis le projet du mois dernier',
    },
    milestone: {
      label: 'Anniversaire & Étape',
      shortLabel: 'Anniversaire',
      description: 'Anniversaires marquants, retraites et grandes étapes.',
      defaultRecipientPlaceholder: 'ex., Hélène',
      defaultRelationshipPlaceholder: 'ex., amie d’enfance',
      defaultAnecdotePlaceholder: 'ex., transformer une petite idée de cuisine en lieu apprécié de tout le quartier',
    },
    farewell: {
      label: 'Départ Pro & Merci',
      shortLabel: 'Départ Pro',
      description: 'Pot de départ, remerciements d’équipe et transition.',
      defaultRecipientPlaceholder: 'ex., toute l’équipe produit',
      defaultRelationshipPlaceholder: 'ex., collègue / responsable partant',
      defaultAnecdotePlaceholder: 'ex., garder votre sang-froid lors des trois lancements nocturnes',
    },
  },
  tones: {
    emotional: { label: 'Émouvant', nuanceSummary: 'Chaleureux, sincère et touchant' },
    humorous: { label: 'Humoristique', nuanceSummary: 'Esprit léger et complicité' },
    sarcastic: { label: 'Sarcastique', nuanceSummary: 'Ironie fine et affectueuse' },
    serene: { label: 'Serein', nuanceSummary: 'Posé, calme et apaisant' },
    conversational: { label: 'Conversationnel', nuanceSummary: 'Naturel, fluide et direct' },
  },
  contextNotes: {
    wedding: {
      emotional: 'Parfait pour les proches : ancrez l’émotion dans un souvenir précis plutôt que dans des formules générales.',
      humorous: 'Très efficace au dîner. Taquinez gentiment puis revenez toujours vers une admiration sincère.',
      sarcastic: 'Gardez l’ironie affectueuse sur vos péripéties communes, sans jamais fragiliser l’engagement du couple.',
      serene: 'Élégant et intemporel pour un mariage intime. Respirez après la première phrase.',
      conversational: 'Naturel et spontané, comme une parole partagée entre amis proches.',
    },
    funeral: {
      emotional: 'La simplicité vraie touche davantage que l’emphase. Laissez les silences porter l’émotion.',
      humorous: 'Un sourire tendre allège la salle lorsqu’il célèbre fidèlement le tempérament du défunt.',
      sarcastic: 'Prudence maximale : n’utilisez l’ironie sèche que si la personne en était célèbre, toujours avec tendresse.',
      serene: 'Le registre le plus sûr et réconfortant. Un débit lent soutient la voix.',
      conversational: 'Chaleureux et humain, adapté aux célébrations de vie centrées sur le quotidien.',
    },
    meal: {
      emotional: 'Transforme un simple dîner en moment marquant avant le premier plat.',
      humorous: 'Excellent brise-glace. Restez bref : les convives devant un plat chaud apprécient la concision.',
      sarcastic: 'Un clin d’œil sec sur les agendas impossibles fonctionne bien avec un toast final chaleureux.',
      serene: 'Pose une ambiance apaisée propice aux vrais échanges.',
      conversational: 'Simple et accueillant, sans solennité excessive.',
    },
    conversation: {
      emotional: 'Utile pour apaiser ou s’excuser : associez vulnérabilité et clarté sur la suite.',
      humorous: 'Un trait léger détend l’ouverture, mais passez vite au fond avec respect.',
      sarcastic: 'Attention : l’ironie peut sembler défensive. Ici elle reste tournée en autodérision douce.',
      serene: 'Le meilleur choix pour un échange délicat : un ton calme favorise l’écoute réelle.',
      conversational: 'Direct, clair et constructif pour ajuster des attentes entre pairs.',
    },
    milestone: {
      emotional: 'Met en valeur le chemin parcouru et la constance de la personne célébrée.',
      humorous: 'Fête l’âge ou la réussite avec une taquinerie complice.',
      sarcastic: 'Piquant maîtrisé entre vieux amis, toujours équilibré par une vraie estime.',
      serene: 'Réfléchi et digne, idéal pour un départ en retraite ou un grand anniversaire.',
      conversational: 'Détendu et authentique pour une fête chaleureuse.',
    },
    farewell: {
      emotional: 'Marquant après plusieurs années ensemble ; citez des gestes précis d’entraide.',
      humorous: 'Des clins d’œil sur les réunions et le café gardent le pot de départ joyeux.',
      sarcastic: 'L’ironie de bureau fonctionne si elle vise les routines absurdes, jamais les collègues.',
      serene: 'Professionnel, reconnaissant et posé pour une passation officielle.',
      conversational: 'Chaleureux et collégial pour un au revoir sincère.',
    },
  },
  diagram: {
    title: 'Schéma en 3 Actes & Courbe de Rythme',
    subtitle: 'Équilibre proportionnel entre Accroche, Récit Central et Conclusion',
    openingLabel: 'Acte 1 · Accroche',
    coreLabel: 'Acte 2 · Récit / Point Clé',
    closingLabel: 'Acte 3 · Conclusion',
    wordsUnit: 'mots',
    secondsUnit: 's',
    pauseMarkerLabel: 'Repères de respiration',
  },
  editor: {
    title: '2. Éditeur Direct & Calculateur de Durée',
    draftTitlePlaceholder: 'Titre du brouillon (ex., Toast mariage Claire & Mathieu)',
    customBadge: 'Modifié manuellement',
    generatedBadge: 'Structure générée',
    wordsLabel: 'Mots',
    readingTimeLabel: 'Temps oral estimé',
    targetLabel: 'Cible',
    paceOnTarget: 'Rythme conforme à la cible',
    paceSlightlyLong: 'Un peu long — retirez 1 à 2 phrases',
    paceSlightlyShort: 'Un peu court — laisse de l’air pour les pauses',
    copyTextBtn: 'Copier le texte',
    copiedBtn: 'Copié',
    copyLinkBtn: 'Copier le lien',
    linkCopiedBtn: 'Lien copié',
    printBtn: 'Imprimer / PDF',
    readingViewBtn: 'Répéter à voix haute',
    speakerNotesLabel: 'Notes privées d’orateur',
    speakerNotesPlaceholder: 'ex., Regarder les parents avant l’Acte 3 ; attendre que les verres se lèvent.',
  },
  readingModal: {
    title: 'Vue Lecture & Répétition',
    closeBtn: 'Fermer',
    fontSizeLabel: 'Taille',
    timerLabel: 'Écoulé',
    targetLabel: 'Cible',
    startTimer: 'Démarrer',
    pauseTimer: 'Pause',
    resetTimer: 'Réinitialiser',
    printFromModal: 'Imprimer la fiche',
    rehearsalTip: 'Lisez sans précipitation. Chaque [pause] vaut deux respirations calmes.',
  },
  draftsPanel: {
    title: 'Brouillons Enregistrés & Sauvegarde JSON',
    emptyState: 'Aucun brouillon enregistré. Sauvegardez votre texte pour garder des variantes.',
    loadBtn: 'Ouvrir',
    deleteBtn: 'Supprimer',
    favoriteFilterAll: 'Tous',
    favoriteFilterOnly: 'Favoris',
    exportJsonBtn: 'Exporter JSON',
    importJsonBtn: 'Importer JSON',
    importSuccess: 'Sauvegarde JSON importée localement.',
    importError: 'Fichier JSON invalide.',
    savedToast: 'Brouillon enregistré localement dans votre navigateur.',
  },
  ads: {
    sponsoredLabel: 'Publicité',
    midSlotNote: 'Emplacement réservé Media.net 728×90 / responsive',
    bottomSlotNote: 'Emplacement réservé Media.net pied de guide',
  },
  toolkit: {
    title: 'Boîte à Outils de l’Orateur',
    subtitle: 'Accessoires pratiques pour préparer et lire sur papier sans regarder son téléphone.',
    disclosure: 'Liens contextuels partenaires (rel="sponsored nofollow noopener").',
    items: [
      {
        title: 'Fiches Bristols Épaisses (Format Poche)',
        category: 'Fiches de discours',
        description: 'Cartes mates épaisses faciles à tenir en main sans reflets ni pliures.',
        ctaLabel: 'Voir les fiches',
        href: 'https://www.amazon.fr/s?k=fiches+bristol+blanches+epaisses',
      },
      {
        title: 'Carnet Relié Ouverture à Plat (A5)',
        category: 'Écriture',
        description: 'Carnet rigide pour noter anecdotes, variantes et repères de débit.',
        ctaLabel: 'Voir les carnets',
        href: 'https://www.amazon.fr/s?k=carnet+couverture+rigide+a5',
      },
      {
        title: 'Guides d’Éloquence et d’Art du Toast',
        category: 'Ouvrages',
        description: 'Manuels concis sur la prise de parole, l’humour juste et les silences.',
        ctaLabel: 'Parcourir',
        href: 'https://www.amazon.fr/s?k=livres+art+oratoire+discours',
      },
      {
        title: 'Minuteur Visuel & Enregistreur de Répétition',
        category: 'Répétition',
        description: 'Testez votre débit réel à voix haute loin des notifications.',
        ctaLabel: 'Voir les minuteurs',
        href: 'https://www.amazon.fr/s?k=enregistreur+vocal+minuteur',
      },
    ],
  },
  guide: {
    mainTitle: 'Guide Pratique : Adapter le Ton, Structurer en 3 Actes et Répéter',
    mainLead:
      'Un discours mémorable dépend moins des grands mots que de la justesse du ton et du respect du temps accordé.',
    sections: [
      {
        title: '1. Calibrer le Ton : Émotion, Sérénité, Humour ou Ironie Mesurée',
        lead: 'Alignez toujours votre registre sur l’atmosphère réelle de l’événement.',
        cards: [
          {
            heading: 'Privilégier l’Émotion Sobre ou la Sérénité',
            body: 'Dans un mariage, un hommage ou une discussion sensible, un détail concret vaut dix adjectifs grandiloquents. Laissez une courte pause après les phrases importantes.',
          },
          {
            heading: 'Manier l’Humour et le Sarcasme Bienveillant',
            body: 'L’autodérision et les travers affectueux rassemblent la salle. Concluez toujours une pointe d’ironie par une marque claire d’estime.',
          },
        ],
      },
      {
        title: '2. La Structure en 3 Actes pour Toute Intervention',
        lead: 'Trois temps clairs rendent n’importe quelle prise de parole fluide à suivre.',
        cards: [
          {
            heading: 'Acte 1 (20 %) · Accroche Humaine',
            body: 'Posez le contexte dès la première phrase sans vous excuser d’être là.',
          },
          {
            heading: 'Acte 2 (55 %) · Anecdote ou Point Central',
            body: 'Appuyez-vous sur une scène vécue ou une demande claire plutôt que sur des généralités.',
          },
          {
            heading: 'Acte 3 (25 %) · Chute Mémorable',
            body: 'Terminez nettement sur le toast, le vœu ou la question ouverte.',
          },
        ],
      },
      {
        title: '3. Répéter à Voix Haute & Imprimer sur Papier',
        lead: 'La lecture silencieuse sous-estime presque toujours la durée orale réelle.',
        cards: [
          {
            heading: 'Viser ~130 Mots par Minute',
            body: 'Répétez deux fois avec le chronomètre intégré pour stabiliser votre respiration.',
          },
          {
            heading: 'Préférer la Feuille Imprimée au Téléphone',
            body: 'Le bouton Imprimer génère une fiche épurée sans publicité ni menu, idéale au pupitre.',
          },
        ],
      },
    ],
    faqTitle: 'Questions Fréquentes',
    privacyBanner:
      'Générateur de discours, toasts et discussions 100 % côté client. Vos brouillons, noms et notes restent exclusivement dans votre navigateur sans appel IA ni envoi serveur.',
  },
  footer: {
    tagline: 'SpeechCue — Atelier Déterministe de Discours par Occasion et Ton',
    canonicalLabel: 'Adresse canonique',
    localNotice: 'Toutes vos données restent en localStorage.',
  },
  templates: {
    pauseCue: '[pause 2s]',
    breatheCue: '[respirez]',
    actHeaders: { opening: 'Accroche', core: 'Récit Central', closing: 'Conclusion' },
    defaultNames: {
      recipient: 'Claire',
      speaker: 'Thomas',
      relationship: 'ami proche',
      anecdote: 'cet après-midi où un imprévu s’est transformé en notre meilleur souvenir',
    },
    openings: {
      wedding: {
        emotional: [
          'En regardant cette salle ce soir, on sent à quel point chacun attendait ce moment pour célébrer {recipient}.',
          'Je suis {speaker}, {relationship}, et prendre la parole pour {recipient} aujourd’hui compte plus que je ne saurais le dire.',
        ],
        humorous: [
          'Bonsoir à tous : je suis {speaker}, {relationship}, ce qui m’oblige officiellement à parler moins longtemps que la file d’attente du buffet.',
          'Quand {recipient} m’a demandé quelques mots, je me suis juré deux choses : rester bref et ne pas pleurer avant le fromage.',
        ],
        sarcastic: [
          'Je suis {speaker}, {relationship} : contre toute prévision statistique, {recipient} a effectivement réussi à tenir le planning jusqu’à ce soir.',
          'On m’a demandé un discours digne et solennel, ce qui est audacieux venant de {recipient} après nos péripéties passées.',
        ],
        serene: [
          'Il y a une beauté paisible à voir deux personnes trouver leur équilibre ensemble, et cette soirée appartient à {recipient}.',
          'Merci d’être présents avec autant de chaleur pour honorer {recipient} dans un moment de calme et de joie.',
        ],
        conversational: [
          'Bonjour à tous, je suis {speaker}, {relationship}, et j’avais juste envie de partager quelques mots simples sur {recipient}.',
          'Quiconque connaît {recipient} sait pourquoi on se sent ici comme à la maison plutôt que dans une cérémonie figée.',
        ],
      },
      funeral: {
        emotional: [
          'Les mots paraissent fragiles aujourd’hui, mais être réunis pour {recipient} rappelle combien une seule vie peut éclairer les autres.',
          'Je suis {speaker}, {relationship}, et ce qui pèse le plus aujourd’hui est l’absence de la chaleur discrète que {recipient} apportait partout.',
        ],
        humorous: [
          'Quiconque a vraiment connu {recipient} sait qu’un sourire complice nous aurait accueillis si nous étions restés trop graves.',
          'Même dans la peine, évoquer {recipient} fait naître un sourire involontaire tant sa présence allégeait l’atmosphère.',
        ],
        sarcastic: [
          'Si {recipient} nous voyait tous aussi impeccablement polis aujourd’hui, un sourcil se serait déjà levé avec une remarque piquante.',
          'Comme {relationship}, je sais que {recipient} détestait les éloges artificiels ; je parlerai donc vrai.',
        ],
        serene: [
          'Nous sommes réunis dans le calme et la gratitude pour saluer la vie et la droiture de {recipient}.',
          'Ce qui demeure auprès de moi aujourd’hui, c’est la paix tranquille que {recipient} offrait aux jours ordinaires.',
        ],
        conversational: [
          'Merci d’être venus aujourd’hui. Je suis {speaker}, {relationship}, et je souhaite simplement partager un instant vrai de {recipient}.',
          'Quand je pense à {recipient}, ce sont mille gestes simples du quotidien qui reviennent en mémoire.',
        ],
      },
      meal: {
        emotional: [
          'Avant de commencer le repas, j’avais besoin de marquer une pause pour dire combien cette tablée réunie est précieuse.',
          'Les agendas nous dispersent toute l’année ; voir {recipient} autour de cette table réchauffe sincèrement le cœur.',
        ],
        humorous: [
          'Je promets d’être bref : rien ne teste plus l’amitié qu’un discours entre des invités et un plat chaud.',
          'Bienvenue à tous : en tant que {relationship}, ma mission ce soir est simple—personne ne repart affamé.',
        ],
        sarcastic: [
          'Après seulement quatre sondages de dates et trois miracles logistiques, nous avons enfin réuni {recipient}.',
          'Gardez vos applaudissements jusqu’à la preuve que rien n’a brûlé en cuisine ; en attendant, bienvenue à table.',
        ],
        serene: [
          'Quel bonheur rare de ralentir ensemble, de partager un bon repas et de laisser la hâte dehors.',
          'Que cette soirée avance tranquillement, portée par le plaisir simple d’être ensemble.',
        ],
        conversational: [
          'Bonsoir tout le monde : avant de trinquer, je suis vraiment heureux que nous ayons monté ce dîner.',
          'Merci à {recipient} d’avoir pris le temps d’être là ce soir malgré des semaines chargées.',
        ],
      },
      conversation: {
        emotional: [
          'Écoute {recipient}, merci de prendre ce temps : si je tenais à te parler, c’est parce que notre lien compte trop pour rester dans le flou.',
          'Je voulais te parler à cœur ouvert, {recipient}, parce que je préfère la sincérité à une distance polie.',
        ],
        humorous: [
          'Merci pour ce café, {recipient} : rassure-toi, ce n’est pas un procès, juste une vraie discussion sans messages interposés.',
          'Sautons les banalités sur la météo, {recipient}, et parlons franchement comme deux personnes qui veulent avancer.',
        ],
        sarcastic: [
          'Disons, {recipient}, que notre stratégie consistant à faire comme si de rien n’était montre ses limites ; essayons la franchise.',
          'Avant que l’un de nous envoie un autre message trop poli, {recipient}, posons le vrai sujet sur la table.',
        ],
        serene: [
          'Merci de t’asseoir avec moi, {recipient}. Je veux partager calmement mon ressenti et écouter le tien sans hâte.',
          'Aucune précipitation ici, {recipient} : cherchons simplement un terrain clair et respectueux.',
        ],
        conversational: [
          'Salut {recipient}, merci pour ces quelques minutes : j’avais envie qu’on parle directement d’un point important.',
          'Parler simplement de vive voix nous permettra de régler cela proprement ensemble, {recipient}.',
        ],
      },
      milestone: {
        emotional: [
          'Les grandes étapes révèlent non seulement les années passées, mais la fidélité avec laquelle {recipient} les a vécues.',
          'En tant que {relationship}, voir {recipient} franchir ce cap m’emplit d’une fierté sincère.',
        ],
        humorous: [
          'Bel anniversaire à {recipient}, preuve vivante que la sagesse arrive lentement, juste après quelques détours mémorables.',
          'Interdiction formelle de citer des chiffres ce soir : disons simplement que {recipient} bonifie avec élégance.',
        ],
        sarcastic: [
          'Félicitations à {recipient} pour avoir survécu à une décennie de plus sans perdre ni son humour sec ni sa patience.',
          'Levons notre verre à {recipient}, qui semble encore surpris quand ses propres efforts réussissent.',
        ],
        serene: [
          'C’est une joie apaisée de fêter une telle étape entourés de ceux qui connaissent votre parcours.',
          'Ce soir nous saluons {recipient} avec respect pour sa constance et son calme.',
        ],
        conversational: [
          'Bonsoir à tous : je suis {speaker}, {relationship}, et impossible de laisser passer cette soirée sans célébrer {recipient}.',
          'Voir toute cette salle réunie pour {recipient} résume parfaitement l’affection qu’il suscite.',
        ],
      },
      farewell: {
        emotional: [
          'Quitter une équipe comme {recipient} ne se résume jamais à une simple formalité, tant j’emporte de gratitude.',
          'En tant que {relationship}, je voulais prendre un instant pour remercier {recipient} de tout ce que nous avons bâti.',
        ],
        humorous: [
          'Avant qu’on ne m’envoie une dernière réunion de cinq minutes, je veux simplement dire merci à {recipient}.',
          'Partir est doux-amer : doux face à la boîte mail, sincèrement amer en quittant {recipient}.',
        ],
        sarcastic: [
          'Promis, pas de lettre fleuve de cinq pages : juste un grand merci à {recipient} avant de quitter le canal d’équipe.',
          'Oui je pars vraiment, et non, vous ne pouvez pas m’assigner un dernier dossier pendant ce toast.',
        ],
        serene: [
          'Chaque belle étape mérite une clôture soignée, et j’adresse aujourd’hui ma reconnaissance à {recipient}.',
          'Je pars avec une fierté calme pour le travail accompli aux côtés de {recipient}.',
        ],
        conversational: [
          'Salut l’équipe : un mot simple avant de fermer l’ordinateur pour remercier {recipient}.',
          'Travailler avec {recipient} comme {relationship} restera l’un des meilleurs souvenirs de cette période.',
        ],
      },
    },
    cores: {
      wedding: {
        emotional: ['Je repense souvent à {anecdote}. Dans ce moment tout simple, on voyait déjà comment {recipient} prennent soin l’un de l’autre sans chercher de public.'],
        humorous: ['Si quelqu’un doutait de la complémentarité de {recipient}, souvenez-vous de {anecdote} : transformer le chaos en fou rire relève du talent.'],
        sarcastic: ['Personne n’écrit de poème sur {anecdote}, mais voir {recipient} gérer cela avec un flegme impérial m’a convaincu pour la vie.'],
        serene: ['Un souvenir reste net : {anecdote}. Aucun bruit inutile, seulement du respect et de la douceur.'],
        conversational: ['Pour moi, {anecdote} résume tout : {recipient} sont simplement vrais et heureux ensemble.'],
      },
      funeral: {
        emotional: ['Mon souvenir le plus clair de {recipient} demeure {anecdote}. Ce geste humble résumait toute sa générosité.'],
        humorous: ['Je souris encore en repensant à {anecdote}. {recipient} savait détendre n’importe quelle pièce en deux secondes.'],
        sarcastic: ['Vous souvenez-vous de {anecdote} ? Ce trait d’esprit sec, sans chichi mais profondément juste, c’était tout {recipient}.'],
        serene: ['Je garde {anecdote} avec reconnaissance : {recipient} montrait le chemin par son calme plutôt que par de longs discours.'],
        conversational: ['Ce qui manquera le plus, ce sont ces instants simples comme {anecdote} partagés avec {recipient}.'],
      },
      meal: {
        emotional: ['En voyant {recipient} réunis ici, je repense à {anecdote}. C’est cette chaleur qui rend une soirée inoubliable.'],
        humorous: ['Franchement, après {anecdote}, nous voir tous assis ensemble mérite déjà une médaille.'],
        sarcastic: ['Au vu de {anecdote}, sourire autour du même plat prouve une excellente mémoire sélective.'],
        serene: ['Pensez à {anecdote} : la vie paraît tout de suite plus légère lorsqu’on s’écoute sans regarder l’heure.'],
        conversational: ['Surtout après {anecdote}, ça fait un bien fou de passer les plats et de discuter tranquillement.'],
      },
      conversation: {
        emotional: ['Concrètement, {anecdote} m’a laissé un sentiment de distance alors que je souhaite avant tout de la clarté entre nous, {recipient}.'],
        humorous: ['Clairement, {anecdote} n’était pas notre chef-d’œuvre, {recipient}, et il est temps d’en parler sans marcher sur des œufs.'],
        sarcastic: ['Puisque {anecdote} a confirmé que la télépathie reste peu fiable, {recipient}, tentons de vrais mots aujourd’hui.'],
        serene: ['Mon but en évoquant {anecdote} est de comprendre, jamais d’accuser. Dis-moi comment tu l’as vécu, {recipient}.'],
        conversational: ['Ce qui me préoccupe surtout, c’est {anecdote}. Je veux te dire clairement ce dont j’ai besoin pour la suite, {recipient}.'],
      },
      milestone: {
        emotional: ['En retraçant le parcours de {recipient}, je revois toujours {anecdote} : une constance discrète pleine de cœur.'],
        humorous: ['Impossible de célébrer {recipient} sans citer {anecdote}, preuve qu’un peu d’entêtement souriant mène loin.'],
        sarcastic: ['Regardez {anecdote} : la plupart auraient abandonné à midi, mais {recipient} a insisté et a eu raison.'],
        serene: ['À travers {anecdote}, on lit la droiture tranquille de tout ce que {recipient} a construit.'],
        conversational: ['Une scène dit tout de {recipient} : {anecdote}—toujours fiable et rassembleur.'],
      },
      farewell: {
        emotional: ['Je garderai longtemps en mémoire {anecdote}. C’est cela qui a transformé le quotidien en vraie camaraderie avec {recipient}.'],
        humorous: ['En repensant à {anecdote}, je me demande encore comment nous avons gardé notre sérieux avec {recipient}.'],
        sarcastic: ['Évidemment, {recipient} me manquera bien plus que les points hebdomadaires—surtout après {anecdote}.'],
        serene: ['En revoyant {anecdote}, je remercie {recipient} pour sa justesse et son sang-froid chaque semaine.'],
        conversational: ['De {anecdote} aux pauses café improvisées, travailler avec {recipient} a été un vrai plaisir.'],
      },
    },
    expansions: {
      wedding: {
        emotional: ['Un couple dure grâce aux gestes simples d’un mardi ordinaire bien plus que par les grands serments.'],
        humorous: ['Mon seul conseil de {relationship} : gardez toujours de quoi grignoter en voyage et continuez de rire ensemble.'],
        sarcastic: ['Aucun des deux n’a pris la fuite pendant l’organisation du plan de table : c’est bien de l’amour.'],
        serene: ['Protégez vos matins calmes et votre écoute patiente lorsque les saisons s’accélèrent.'],
        conversational: ['On voit au premier regard que vous aimez simplement passer du temps ensemble.'],
      },
      funeral: {
        emotional: ['La peine est à la mesure de l’affection reçue ; raconter ses souvenirs garde sa lumière vivante.'],
        humorous: ['Il nous a montré que la tendresse et l’humour vont toujours de pair.'],
        sarcastic: ['Il fuyait la flatterie creuse : le raconter tel qu’il était reste le plus bel hommage.'],
        serene: ['Puissions-nous garder sa patience et sa manière attentive d’accueillir chacun.'],
        conversational: ['Continuons de partager ses petites phrases et ses habitudes autour de nous.'],
      },
      meal: {
        emotional: ['Un bon repas nourrit le corps, mais une table bienveillante apaise l’esprit.'],
        humorous: ['Si quelqu’un a encore faim ce soir, accusez mon discours, pas la cuisine.'],
        sarcastic: ['Téléphones retournés et seconde tournée vivement encouragée avant qu’on parle d’actualité.'],
        serene: ['Que chacun se sente libre de prendre son temps autour de cette table.'],
        conversational: ['Servez-vous largement et profitons simplement de ce bon moment.'],
      },
      conversation: {
        emotional: ['Je ne cherche pas une réponse parfaite ce soir, seulement un espace juste pour nous deux.'],
        humorous: ['Voyons cela comme une révision amicale avant que le voyant ne s’allume.'],
        sarcastic: ['Se le dire franchement aujourd’hui nous épargne six semaines de soupirs polis.'],
        serene: ['Prends quelques secondes pour réfléchir si besoin ; ton point de vue compte autant que le mien.'],
        conversational: ['Trouvons un ajustement concret et facile à tenir dès cette semaine.'],
      },
      milestone: {
        emotional: ['Les années comptent moins que la qualité des personnes présentes ce soir pour vous entourer.'],
        humorous: ['À ce stade, la sagesse consiste surtout à savoir rentrer tôt sans regret.'],
        sarcastic: ['Vous avez survécu à plusieurs modes douteuses tout en gardant votre sang-froid.'],
        serene: ['Avancez vers ce nouveau chapitre avec confiance et sérénité.'],
        conversational: ['Nous sommes tous ravis de voir ce que vous allez entreprendre ensuite.'],
      },
      farewell: {
        emotional: ['Les belles équipes laissent une empreinte durable sur notre manière d’exercer notre métier.'],
        humorous: ['Je promets de n’écrire que lorsque nos blagues me manqueront—ou pour un mot de passe oublié.'],
        sarcastic: ['Essayez de ne pas trop regretter mes remarques dans les réunions interminables.'],
        serene: ['Je vous souhaite à tous des projets porteurs et un bel équilibre.'],
        conversational: ['Gardons le contact : je continuerai à suivre vos réussites avec enthousiasme.'],
      },
    },
    closings: {
      wedding: {
        emotional: ['Levez vos verres avec moi : à {recipient}, à la tendresse quotidienne et aux belles années devant vous. Santé !'],
        humorous: ['Haut les verres pour {recipient} : que votre amour dépasse toujours la pile de linge. Santé !'],
        sarcastic: ['Trinquons à {recipient} : la preuve que l’humour et la patience triomphent de tout. Santé !'],
        serene: ['Avec toute notre affection, trinquons à {recipient} et à la paix de votre foyer.'],
        conversational: ['À {recipient} et à de merveilleuses années simples ensemble !'],
      },
      funeral: {
        emotional: ['Repose en paix, {recipient}. Tu restes profondément aimé et présent dans nos vies.'],
        humorous: ['À {recipient} : merci pour la sagesse et tous les sourires que nous continuerons à partager.'],
        sarcastic: ['Bon voyage, {recipient} : promis, nous raconterons tes histoires sans rien enjoliver.'],
        serene: ['Que {recipient} repose en paix, et que sa douceur demeure avec nous.'],
        conversational: ['Merci pour tout, {recipient}. Tes souvenirs restent avec nous pour toujours.'],
      },
      meal: {
        emotional: ['À la bonne table, à la chaleur partagée et à {recipient}. Santé !'],
        humorous: ['À {recipient}, et maintenant mangeons avant que cela ne refroidisse !'],
        sarcastic: ['Trinquons à {recipient} pour avoir réussi à venir : bon appétit !'],
        serene: ['À une soirée paisible et au bonheur d’avoir {recipient} autour de cette table.'],
        conversational: ['Santé à {recipient} et très belle soirée à tous !'],
      },
      conversation: {
        emotional: ['Merci de m’avoir écouté, {recipient}. Quel premier pas te semble juste de ton côté ?'],
        humorous: ['Merci d’avoir survécu à la partie franche, {recipient} : comment organise-t-on la suite ?'],
        sarcastic: ['Cartes sur table, {recipient} : à toi de jouer calmement.'],
        serene: ['Prends ton temps, {recipient} ; j’aimerais vraiment entendre ta perspective.'],
        conversational: ['Merci pour ton écoute, {recipient}. Quelle solution te convient le mieux ?'],
      },
      milestone: {
        emotional: ['Levez votre verre à {recipient}—pour tout le chemin accompli et celui qui s’ouvre. Santé !'],
        humorous: ['Joyeux cap, {recipient}—ne change rien, sauf peut-être l’heure du coucher. Santé !'],
        sarcastic: ['À {recipient} : toujours brillant, toujours lucide et toujours digne d’un toast. Santé !'],
        serene: ['À {recipient} : que les années à venir vous apportent joie calme et santé.'],
        conversational: ['Trinquons tous à {recipient}—quel bonheur de vous célébrer ce soir !'],
      },
      farewell: {
        emotional: ['Merci du fond du cœur, {recipient}. Tous mes vœux jusqu’à nos prochaines retrouvailles.'],
        humorous: ['À {recipient}—gardez le rythme et réservez-moi une place à la prochaine fête !'],
        sarcastic: ['Déconnexion officielle : merci {recipient}, et bon courage avec mes anciens tableaux !'],
        serene: ['Avec toute ma gratitude envers {recipient}, je vous souhaite réussite et sérénité.'],
        conversational: ['Encore merci pour tout, {recipient}—à très bientôt !'],
      },
    },
  },
};

export const deBundle: LocaleBundle = {
  seo: {
    title: 'SpeechCue — Redenschreiber nach Anlass & Tonfall',
    description:
      'Erstellen Sie Hochzeitsreden, Trauerreden, Tischreden und klärende Gespräche nach Tonfall (emotional, humorvoll, sarkastisch, ruhig, gesprächig). 100 % privat im Browser.',
    keywords:
      'Redengenerator Anlass Tonfall, Hochzeitsrede Trauerrede Tischrede schreiben, 3-Akt-Struktur Rede, Vorlesezeit berechnen',
    howToName: 'So schreiben und üben Sie eine Rede passend zu Anlass und Ton',
    howToSteps: [
      {
        name: 'Anlass und Tonfall wählen',
        text: 'Wählen Sie Hochzeit, Trauerfeier, Essen, wichtiges Gespräch, Jubiläum oder Abschied und bestimmen Sie den Ton.',
      },
      {
        name: 'Namen, Rolle und konkrete Erinnerung ergänzen',
        text: 'Tragen Sie Namen, Beziehung, ein echtes Detail und die gewünschte Dauer (45s bis 3m) ein.',
      },
      {
        name: '3-Akt-Bogen prüfen, laut üben und drucken',
        text: 'Nutzen Sie die SVG-Struktur, feilen Sie am Text, proben Sie mit Timer und drucken Sie sauber aus.',
      },
    ],
    faqItems: [
      {
        question: 'Werden meine persönlichen Texte an einen KI-Server gesendet?',
        answer:
          'Nein. SpeechCue arbeitet 100 % lokal und deterministisch im Browser ohne API-Schlüssel oder Server-Upload.',
      },
      {
        question: 'Wie bleibt ein sarkastischer oder humorvoller Ton respektvoll?',
        answer:
          'Jede Kombination aus Anlass und Ton bietet einen Kontexthinweis und nutzt liebevolle Ironie statt verletzender Spitzen.',
      },
      {
        question: 'Wie wird die Vorlesezeit berechnet?',
        answer:
          'Mit rund 122 Wörtern pro Minute im Deutschen inklusive eingeplanter Atempausen.',
      },
    ],
  },
  nav: {
    generator: 'Generator',
    savedDrafts: 'Entwürfe',
    guide: 'Redner-Guide',
    faq: 'FAQ',
    readingMode: 'Leseansicht',
  },
  hero: {
    kicker: 'Reden- & Gesprächsstudio nach Anlass & Ton',
    h1: 'Reden, Toasts und klärende Worte genau passend zum Moment.',
    subtitle:
      'Wählen Sie den Anlass, justieren Sie den Tonfall, fügen Sie ein echtes Detail hinzu und üben Sie mit klarem 3-Akt-Bogen—100 % lokal im Browser.',
    privacyBadge: '100 % clientseitig · Keine KI-APIs · Lokal im Browser gespeichert',
  },
  controls: {
    sectionTitle: '1. Anlass, Tonfall & Details festlegen',
    occasionLabel: 'Anlass / Situation',
    toneLabel: 'Tonfall',
    contextNoteLabel: 'Kontexthinweis',
    recipientLabel: 'Empfänger / Hauptperson',
    speakerLabel: 'Ihr Name',
    relationshipLabel: 'Ihre Rolle / Beziehung',
    anecdoteLabel: 'Konkrete Anekdote oder Kernpunkt',
    durationLabel: 'Zieldauer',
    pauseToggleLabel: '[Pause]-Atemzeichen einfügen',
    regenerateBtn: 'Entwurf variieren',
    resetDraftBtn: 'Original wiederherstellen',
    saveDraftBtn: 'Entwurf speichern',
    favoriteBtn: 'Merken',
    favoritedBtn: 'Gemerkt',
    durations: {
      45: '45s · Kurzer Toast',
      90: '90s · Klassische Ansprache',
      120: '2m · Ausführlicher Beitrag',
      180: '3m · Lange Festrede',
    },
  },
  occasions: {
    wedding: {
      label: 'Hochzeit & Toast',
      shortLabel: 'Hochzeit',
      description: 'Festreden, Trinksprüche und persönliche Glückwünsche.',
      defaultRecipientPlaceholder: 'z. B. Clara & Matteo',
      defaultRelationshipPlaceholder: 'z. B. ältere Schwester / Trauzeuge',
      defaultAnecdotePlaceholder: 'z. B. der verregnete Roadtrip, bei dem ihr drei Stunden gelacht habt',
    },
    funeral: {
      label: 'Trauerfeier & Nachruf',
      shortLabel: 'Trauerfeier',
      description: 'Würdevolle Abschiedsworte, stille Erinnerung und Trost.',
      defaultRecipientPlaceholder: 'z. B. Onkel Arthur',
      defaultRelationshipPlaceholder: 'z. B. Neffe / langjähriger Kollege',
      defaultAnecdotePlaceholder: 'z. B. wie er sonntags mit Geduld jedes kaputte Fahrrad repariert hat',
    },
    meal: {
      label: 'Essen & Runde',
      shortLabel: 'Tischrede',
      description: 'Tischbegrüßung, Familienessen und Gastgeberworte.',
      defaultRecipientPlaceholder: 'z. B. alle an diesem Tisch',
      defaultRelationshipPlaceholder: 'z. B. Gastgeber / dankbarer Freund',
      defaultAnecdotePlaceholder: 'z. B. endlich ein Abend ohne Blick auf die Uhr',
    },
    conversation: {
      label: 'Wichtiges Gespräch',
      shortLabel: 'Gespräch',
      description: 'Klare Grenzen, ehrliche Entschuldigung oder Aussprache.',
      defaultRecipientPlaceholder: 'z. B. Jonas',
      defaultRelationshipPlaceholder: 'z. B. Partner / Kollege',
      defaultAnecdotePlaceholder: 'z. B. dass wir seit letztem Monat aneinander vorbeireden',
    },
    milestone: {
      label: 'Geburtstag & Jubiläum',
      shortLabel: 'Jubiläum',
      description: 'Runde Geburtstage, Dienstjubiläen und Meilensteine.',
      defaultRecipientPlaceholder: 'z. B. Elena',
      defaultRelationshipPlaceholder: 'z. B. Jugendfreundin',
      defaultAnecdotePlaceholder: 'z. B. wie aus einer kleinen Küchenidee ein ganzer Treffpunkt wurde',
    },
    farewell: {
      label: 'Abschied im Job',
      shortLabel: 'Job-Abschied',
      description: 'Team-Abschied, Dank an Mentoren und Jobwechsel.',
      defaultRecipientPlaceholder: 'z. B. das gesamte Produktteam',
      defaultRelationshipPlaceholder: 'z. B. scheidender Kollege / Lead',
      defaultAnecdotePlaceholder: 'z. B. die Ruhe während drei nächtlicher Releases',
    },
  },
  tones: {
    emotional: { label: 'Emotional', nuanceSummary: 'Warmherzig, ehrlich und berührend' },
    humorous: { label: 'Humorvoll', nuanceSummary: 'Leicht, pointiert und herzlich' },
    sarcastic: { label: 'Sarkastisch', nuanceSummary: 'Trockene, liebevolle Ironie' },
    serene: { label: 'Ruhig', nuanceSummary: 'Gelassen, klar und tragend' },
    conversational: { label: 'Gesprächig', nuanceSummary: 'Natürlich, nahbar und locker' },
  },
  contextNotes: {
    wedding: {
      emotional: 'Ideal für enge Familie. Verankern Sie Gefühle in einer konkreten Szene.',
      humorous: 'Perfekt für den Empfang: liebevolle Seitenhiebe, gefolgt von echter Wertschätzung.',
      sarcastic: 'Halten Sie trockenen Witz strikt liebevoll über gemeinsame Pannen—nie gegen die Ehe selbst.',
      serene: 'Stilvoll für intime Feiern. Sprechen Sie nach dem ersten Satz bewusst langsam.',
      conversational: 'Wirkt wie ein echtes Gespräch statt einer abgelesenen Proklamation.',
    },
    funeral: {
      emotional: 'Ehrliche Schlichtheit berührt tiefer als große Adjektive. Pausen wirken lassen.',
      humorous: 'Sanfter Humor löst Spannung, wenn er Eigenheiten liebevoll würdigt.',
      sarcastic: 'Höchste Zurückhaltung: trockener Witz nur als liebevolle Erinnerung an den Humor der Person.',
      serene: 'Der sicherste, tröstlichste Tonfall. Ruhiges Atmen trägt die Stimme.',
      conversational: 'Warm und menschlich für persönliche Lebensrückblicke.',
    },
    meal: {
      emotional: 'Macht aus einem Essen einen bleibenden Moment.',
      humorous: 'Guter Eisbrecher vor dem ersten Gang—kurz halten, solange das Essen warm ist.',
      sarcastic: 'Kleine Spitzen über Terminfindung funktionieren gut mit einem herzlichen Schluss.',
      serene: 'Schafft Ruhe für gute Gespräche am Tisch.',
      conversational: 'Locker und einladend ohne steifes Protokoll.',
    },
    conversation: {
      emotional: 'Hilfreich bei Entschuldigungen: Ehrlichkeit mit klarem nächsten Schritt verbinden.',
      humorous: 'Nur kurz zum Auflockern, dann zügig ruhig und respektvoll zur Sache.',
      sarcastic: 'Vorsicht: Sarkasmus wirkt im Konflikt schnell defensiv—hier rein selbstironisch genutzt.',
      serene: 'Ideal für heikle Themen: ruhiges Tempo senkt Abwehrhaltungen.',
      conversational: 'Direkt, sachlich und partnerschaftlich.',
    },
    milestone: {
      emotional: 'Würdigt Weg und Charakter mit echter Dankbarkeit.',
      humorous: 'Feiert Alter oder Erfolg mit augenzwinkernder Wärme.',
      sarcastic: 'Unter engen Freunden wirkungsvoll, solange der Respekt klar spürbar bleibt.',
      serene: 'Reflektiert und würdig für Ruhestand oder große Jubiläen.',
      conversational: 'Ungezwungen und herzlich.',
    },
    farewell: {
      emotional: 'Stark bei langen gemeinsamen Jahren—nennen Sie konkrete Lernmomente.',
      humorous: 'Leichte Witze über Meetings oder Kaffee halten die Stimmung positiv.',
      sarcastic: 'Büro-Ironie trifft nur gemeinsame Abläufe, niemals einzelne Personen.',
      serene: 'Professionell und wertschätzend für geordnete Übergaben.',
      conversational: 'Authentisch und kollegial.',
    },
  },
  diagram: {
    title: '3-Akt-Struktur & Sprechbogen',
    subtitle: 'Proportionale Verteilung von Einstieg, Kerngeschichte und Schluss',
    openingLabel: 'Akt 1 · Einstieg',
    coreLabel: 'Akt 2 · Kerngeschichte / Punkt',
    closingLabel: 'Akt 3 · Schlusswort',
    wordsUnit: 'Wörter',
    secondsUnit: 's',
    pauseMarkerLabel: 'Atempausen',
  },
  editor: {
    title: '2. Texteditor & Vorlese-Metriken',
    draftTitlePlaceholder: 'Titel des Entwurfs (z. B. Hochzeitsrede Clara & Matteo)',
    customBadge: 'Manuell bearbeitet',
    generatedBadge: 'Generierte Struktur',
    wordsLabel: 'Wörter',
    readingTimeLabel: 'Geschätzte Sprechzeit',
    targetLabel: 'Ziel',
    paceOnTarget: 'Genau im Zieltempo',
    paceSlightlyLong: 'Etwas lang — 1–2 Sätze kürzen',
    paceSlightlyShort: 'Etwas kurz — lässt Raum für Pausen',
    copyTextBtn: 'Text kopieren',
    copiedBtn: 'Kopiert',
    copyLinkBtn: 'Link kopieren',
    linkCopiedBtn: 'Link kopiert',
    printBtn: 'Drucken / PDF',
    readingViewBtn: 'Laut proben',
    speakerNotesLabel: 'Private Redner-Notizen',
    speakerNotesPlaceholder: 'z. B. Vor Akt 3 Eltern ansehen; beim Anstoßen kurz warten.',
  },
  readingModal: {
    title: 'Ruhige Lese- & Probe-Ansicht',
    closeBtn: 'Schließen',
    fontSizeLabel: 'Schriftgröße',
    timerLabel: 'Vergangen',
    targetLabel: 'Ziel',
    startTimer: 'Start',
    pauseTimer: 'Pause',
    resetTimer: 'Reset',
    printFromModal: 'Blatt drucken',
    rehearsalTip: 'Sprechen Sie ruhig und deutlich. Jede [Pause] entspricht zwei ruhigen Atemzügen.',
  },
  draftsPanel: {
    title: 'Gespeicherte Entwürfe & JSON-Backup',
    emptyState: 'Noch keine gespeicherten Entwürfe.',
    loadBtn: 'Öffnen',
    deleteBtn: 'Löschen',
    favoriteFilterAll: 'Alle',
    favoriteFilterOnly: 'Favoriten',
    exportJsonBtn: 'JSON exportieren',
    importJsonBtn: 'JSON importieren',
    importSuccess: 'JSON-Backup erfolgreich importiert.',
    importError: 'Ungültige JSON-Datei.',
    savedToast: 'Entwurf lokal im Browser gespeichert.',
  },
  ads: {
    sponsoredLabel: 'Anzeige',
    midSlotNote: 'Reservierter Media.net-Bereich 728×90 / responsiv',
    bottomSlotNote: 'Reservierter Media.net-Bereich unten',
  },
  toolkit: {
    title: 'Redner- & Proben-Ausstattung',
    subtitle: 'Praktische Helfer für sichere Vorträge ganz ohne Smartphone-Blick.',
    disclosure: 'Kontextbezogene Empfehlungslinks (rel="sponsored nofollow noopener").',
    items: [
      {
        title: 'Stabile Moderations- & Redekarten',
        category: 'Redekarten',
        description: 'Matte, griffige Karten ohne störendes Rascheln oder Blenden.',
        ctaLabel: 'Karten ansehen',
        href: 'https://www.amazon.de/s?k=moderationskarten+blanko+dick',
      },
      {
        title: 'Hardcover-Notizbuch flach aufschlagbar (A5)',
        category: 'Schreiben',
        description: 'Für Anekdoten, Entwürfe und Tempo-Markierungen am Rand.',
        ctaLabel: 'Notizbücher ansehen',
        href: 'https://www.amazon.de/s?k=notizbuch+hardcover+a5',
      },
      {
        title: 'Rhetorik- & Reden-Ratgeber',
        category: 'Fachbücher',
        description: 'Kompakte Leitfäden zu Einstiegen, Pausen und treffenden Pointen.',
        ctaLabel: 'Bücher entdecken',
        href: 'https://www.amazon.de/s?k=rhetorik+reden+schreiben+buch',
      },
      {
        title: 'Visueller Timer & Diktiergerät',
        category: 'Sprechprobe',
        description: 'Tempo und Betonung beim lauten Üben ohne Handy-Ablenkung prüfen.',
        ctaLabel: 'Timer prüfen',
        href: 'https://www.amazon.de/s?k=diktiergeraet+timer',
      },
    ],
  },
  guide: {
    mainTitle: 'Praxis-Guide: Ton treffen, in 3 Akten gliedern & sicher vortragen',
    mainLead:
      'Gute Reden scheitern selten am Wortschatz—meist passt der Tonfall nicht zum Raum oder die Rede dauert doppelt so lang wie gedacht.',
    sections: [
      {
        title: '1. Tonfall klug abstimmen',
        lead: 'Prüfen Sie die Stimmung im Raum vor dem ersten Satz.',
        cards: [
          {
            heading: 'Wann Gefühl und Ruhe tragen',
            body: 'Bei Hochzeiten, Trauerfeiern und klärenden Gesprächen wirkt ein konkretes Beispiel stärker als zehn allgemeine Floskeln.',
          },
          {
            heading: 'Humor & feiner Sarkasmus ohne Verletzung',
            body: 'Lachen verbindet über gemeinsame Erlebnisse. Richten Sie Ironie auf sich selbst oder Alltags-Pannen und schließen Sie herzlich.',
          },
        ],
      },
      {
        title: '2. Die 3-Akt-Struktur für jede Länge',
        lead: 'Drei klare Teile geben Orientierung für Sprecher und Zuhörer.',
        cards: [
          {
            heading: 'Akt 1 (20 %) · Klarer Einstieg',
            body: 'Nennen Sie den Anlass menschlich und ohne Entschuldigungen wie „Ich kann nicht gut reden“.',
          },
          {
            heading: 'Akt 2 (55 %) · Konkrete Geschichte',
            body: 'Ein sichtbarer Moment macht Gefühle glaubwürdig.',
          },
          {
            heading: 'Akt 3 (25 %) · Starker Schluss',
            body: 'Schließen Sie präzise mit Wunsch, Toast oder Frage.',
          },
        ],
      },
      {
        title: '3. Laut üben & sauber drucken',
        lead: 'Geschriebenes liest sich leise schneller als es laut wirkt.',
        cards: [
          {
            heading: 'Rund 120–125 Wörter pro Minute',
            body: 'Testen Sie Ihren Text zweimal mit dem Lese-Timer, um ruhiges Tempo zu verinnerlichen.',
          },
          {
            heading: 'Papier statt Handy-Display',
            body: 'Die Druckansicht blendet Menüs und Werbung aus und liefert ein sauberes Redeblatt.',
          },
        ],
      },
    ],
    faqTitle: 'Häufige Fragen',
    privacyBanner:
      '100 % clientseitiger Generator für Reden, Toasts und Gespräche. Alle Entwürfe, Namen und Notizen bleiben lokal im Browser ohne KI-API-Aufrufe.',
  },
  footer: {
    tagline: 'SpeechCue — Deterministisches Reden-Studio nach Anlass & Ton',
    canonicalLabel: 'Kanonische Adresse',
    localNotice: 'Alle Entwürfe bleiben lokal im Browser.',
  },
  templates: {
    pauseCue: '[Pause 2s]',
    breatheCue: '[atmen]',
    actHeaders: { opening: 'Einstieg', core: 'Kerngeschichte', closing: 'Schlusswort' },
    defaultNames: {
      recipient: 'Clara',
      speaker: 'Lukas',
      relationship: 'enger Freund',
      anecdote: 'der Nachmittag, an dem aus einer Panne unsere liebste Erinnerung wurde',
    },
    openings: {
      wedding: {
        emotional: [
          'Wenn ich heute in diesen Raum schaue, spürt man sofort, wie sehr sich alle auf diesen Abend für {recipient} gefreut haben.',
          'Ich bin {speaker}, {relationship}, und heute für {recipient} hier zu stehen bedeutet mir mehr, als ein Mikrofon fassen kann.',
        ],
        humorous: [
          'Guten Abend zusammen: Ich bin {speaker}, {relationship}, und damit offiziell dafür zuständig, kürzer zu sprechen als die Schlange an der Bar.',
          'Als {recipient} mich um ein paar Worte bat, versprach ich mir zwei Dinge: unter drei Minuten bleiben und nicht vor dem Nachtisch weinen.',
        ],
        sarcastic: [
          'Ich bin {speaker}, {relationship}—und ja, gegen alle Wahrscheinlichkeit hat {recipient} es pünktlich und bestens gelaunt bis hierher geschafft.',
          'Mir wurde eine würdevolle Rede aufgetragen, was angesichts früherer Abenteuer mit {recipient} durchaus mutig ist.',
        ],
        serene: [
          'Es liegt eine besondere Ruhe darin, zwei Menschen gemeinsam ankommen zu sehen—heute gehört dieser Abend {recipient}.',
          'Danke für Ihr warmes Kommen. Als {relationship} ist es mir eine Freude, einen ruhigen Moment für {recipient} zu teilen.',
        ],
        conversational: [
          'Hallo zusammen, ich bin {speaker}, {relationship}, und möchte einfach ein paar persönliche Worte über {recipient} sagen.',
          'Wer zehn Minuten mit {recipient} verbringt, merkt sofort, warum sich dieser Abend wie Zuhause anfühlt.',
        ],
      },
      funeral: {
        emotional: [
          'Worte wirken heute klein, doch gemeinsam an {recipient} zu denken zeigt, wie tief ein Leben andere geprägt hat.',
          'Ich bin {speaker}, {relationship}, und am schwersten fällt heute der Gedanke an die stille Wärme, die {recipient} überallhin mitbrachte.',
        ],
        humorous: [
          'Wer {recipient} wirklich kannte, weiß, dass ein mildes Schmunzeln käme, wenn wir heute nur versteinert schauten.',
          'Selbst in der Trauer zaubert die Erinnerung an {recipient} ein Lächeln, weil Freude immer in der Nähe war.',
        ],
        sarcastic: [
          'Sähe {recipient} uns alle so brav und feierlich hier stehen, käme sofort eine hochgezogene Augenbraue samt trockenem Spruch.',
          'Als {relationship} weiß ich: {recipient} mochte keine leeren Phrasen—also bleibe ich ehrlich.',
        ],
        serene: [
          'Wir stehen hier in Stille und Dankbarkeit, um das Leben und die Beständigkeit von {recipient} zu ehren.',
          'Was mir bleibt, ist der ruhige Frieden, den {recipient} in ganz gewöhnliche Tage brachte.',
        ],
        conversational: [
          'Danke, dass Sie heute hier sind. Ich bin {speaker}, {relationship}, und möchte ein kleines Alltagsbild von {recipient} teilen.',
          'Wenn ich an {recipient} denke, sehe ich keine großen Reden, sondern verlässliche Gesten im Alltag.',
        ],
      },
      meal: {
        emotional: [
          'Bevor wir zugreifen, möchte ich kurz innehalten und sagen, wie kostbar diese gemeinsame Runde heute ist.',
          'Das Jahr zieht uns in zehn Richtungen—umso schöner ist es, {recipient} hier an einem Tisch zu sehen.',
        ],
        humorous: [
          'Ich fasse mich kurz, denn nichts prüft Freundschaft härter als eine Rede vor warmem Essen.',
          'Willkommen zusammen: Als {relationship} sorge ich heute vor allem dafür, dass niemand hungrig heimgeht.',
        ],
        sarcastic: [
          'Nach nur vier Terminumfragen und drei kleinen Wundern sitzen {recipient} tatsächlich im selben Raum.',
          'Applaus erst, wenn feststeht, dass nichts angebrannt ist—bis dahin herzlich willkommen.',
        ],
        serene: [
          'Es ist ein Geschenk, heute Tempo herauszunehmen und die Eile vor der Tür zu lassen.',
          'Möge dieser Abend entspannt und voller guter Gespräche verlaufen.',
        ],
        conversational: [
          'Hallo zusammen—bevor wir starten, freue ich mich einfach riesig, dass dieser Abend geklappt hat.',
          'Danke an {recipient}, dass ihr euch trotz voller Woche die Zeit genommen habt.',
        ],
      },
      conversation: {
        emotional: [
          'Hallo {recipient}, danke fürs Zeitnehmen—mir liegt zu viel an uns, um wichtige Dinge unausgesprochen zu lassen.',
          'Ich möchte offen mit dir sprechen, {recipient}, weil mir echte Ehrlichkeit wichtiger ist als höfliche Distanz.',
        ],
        humorous: [
          'Danke fürs Treffen, {recipient}—kein Verhör, sondern einfach ein ehrliches Gespräch ohne Textnachrichten.',
          'Überspringen wir den Smalltalk übers Wetter, {recipient}, und reden offen miteinander.',
        ],
        sarcastic: [
          'Tja, {recipient}, unsere Strategie des höflichen Ignorierens funktioniert nur mäßig—versuchen wir es mal mit Klartext.',
          'Bevor wir noch eine überhöfliche Nachricht tippen, {recipient}, legen wir das Thema einfach auf den Tisch.',
        ],
        serene: [
          'Danke für dieses ruhige Gespräch, {recipient}. Ich möchte meine Sicht geordnet teilen und deine in Ruhe hören.',
          'Hier gibt es keine Eile, {recipient}—mir geht es um Klarheit und gegenseitigen Respekt.',
        ],
        conversational: [
          'Hey {recipient}, danke für ein paar Minuten—ich wollte direkt ansprechen, was mir auf dem Herzen liegt.',
          'Im persönlichen Gespräch lässt sich das viel sauberer klären, {recipient}.',
        ],
      },
      milestone: {
        emotional: [
          'Solche Meilensteine zeigen nicht nur gezählte Jahre, sondern wie bewusst {recipient} sie gelebt hat.',
          'Als {relationship} erfüllt es mich mit echtem Stolz, {recipient} heute zu feiern.',
        ],
        humorous: [
          'Herzlichen Glückwunsch an {recipient}—der Beweis, dass Weisheit langsam eintrifft, meist nach ein paar Umwegen.',
          'Genaue Zahlen sind heute tabu; sagen wir einfach, {recipient} reift äußerst souverän.',
        ],
        sarcastic: [
          'Glückwunsch an {recipient} zum Überstehen eines weiteren Kapitels bei bester trockener Schlagfertigkeit.',
          'Stoßen wir auf {recipient} an, der noch immer leicht überrascht wirkt, wenn harte Arbeit sich auszahlt.',
        ],
        serene: [
          'Es tut gut, einen Meilenstein im Kreis derer zu begehen, die den eigenen Weg kennen.',
          'Heute würdigen wir {recipient} für Ruhe, Verlässlichkeit und Haltung.',
        ],
        conversational: [
          'Hallo zusammen—ich bin {speaker}, {relationship}, und konnte diesen Abend nicht ohne Worte für {recipient} lassen.',
          'Dieser volle Raum zeigt am besten, wie sehr {recipient} geschätzt wird.',
        ],
      },
      farewell: {
        emotional: [
          'Abschiede fühlen sich selten klein an, wenn aus Kollegen echte Vertraute wurden—danke an {recipient}.',
          'Als {relationship} möchte ich vor meinem Abschied herzlich Danke zu {recipient} sagen.',
        ],
        humorous: [
          'Bevor noch jemand einen letzten kurzen Termin einstellt, sage ich einfach Danke an {recipient}.',
          'Gehen ist bittersüß: süß wegen des leeren Postfachs, bitter wegen Menschen wie {recipient}.',
        ],
        sarcastic: [
          'Keine Sorge, kein fünfseitiges Abschiedsmanifest—nur ein klares Danke an {recipient}, bevor ich den Chat verlasse.',
          'Ja, ich gehe wirklich, und nein, neue Aufgaben nehme ich während dieses Toasts nicht mehr an.',
        ],
        serene: [
          'Jedes gute Kapitel verdient einen ruhigen Abschluss—heute gilt mein Dank {recipient}.',
          'Ich gehe mit stillem Stolz auf das, was wir mit {recipient} erreicht haben.',
        ],
        conversational: [
          'Hallo zusammen—ein kurzes persönliches Danke an {recipient} vor meinem letzten Log-out.',
          'Mit {recipient} als {relationship} zu arbeiten war ein echtes Highlight.',
        ],
      },
    },
    cores: {
      wedding: {
        emotional: ['Immer wenn ich an {recipient} denke, sehe ich {anecdote} vor mir—dort zeigte sich ohne große Worte, wie achtsam sie miteinander umgehen.'],
        humorous: ['Wer je an der Teamarbeit von {recipient} gezweifelt hat, denke an {anecdote}: Chaos in Lachen verwandelt.'],
        sarcastic: ['Niemand dichtet über {anecdote}, doch genau da bewiesen {recipient} beeindruckende Nervenstärke.'],
        serene: ['Eine Erinnerung bleibt besonders klar: {anecdote}—leise Fürsorge und gegenseitiger Respekt.'],
        conversational: ['Für mich sagt {anecdote} alles: {recipient} sind zusammen schlicht echt und herzlich.'],
      },
      funeral: {
        emotional: ['Meine klarste Erinnerung an {recipient} ist {anecdote}. Diese stille Geste zeigt die ganze Größe dieses Herzens.'],
        humorous: ['Noch heute muss ich bei {anecdote} schmunzeln—{recipient} nahm jedem Raum sofort die Steifheit.'],
        sarcastic: ['Erinnert ihr euch an {anecdote}? Trocken, direkt und im Kern zutiefst herzlich—typisch {recipient}.'],
        serene: ['Ich bewahre {anecdote} dankbar auf: {recipient} wirkte durch ruhiges Vorbild statt langer Vorträge.'],
        conversational: ['Fehlen werden vor allem alltägliche Momente wie {anecdote} mit {recipient}.'],
      },
      meal: {
        emotional: ['Wenn ich {recipient} heute sehe, denke ich an {anecdote}—solche Abende tragen lange.'],
        humorous: ['Ehrlich gesagt ist schon unser gemeinsames Sitzen nach {anecdote} ein kleiner Festgrund.'],
        sarcastic: ['Nach {anecdote} wieder friedlich am selben Tisch zu lächeln spricht für unseren Humor.'],
        serene: ['{anecdote} zeigt, wie leicht vieles wird, wenn man sich ohne Zeitdruck zuhört.'],
        conversational: ['Gerade nach {anecdote} tut es gut, entspannt anzustoßen und zu plaudern.'],
      },
      conversation: {
        emotional: ['Konkret beschäftigt mich {anecdote}—ich fühlte Abstand, obwohl ich mir Offenheit zwischen uns wünsche, {recipient}.'],
        humorous: ['Offen gesagt war {anecdote} nicht unser Glanzstück, {recipient}, reden wir lieber direkt darüber.'],
        sarcastic: ['Da {anecdote} gezeigt hat, dass Gedankenlesen nicht klappt, {recipient}, probiere ich es mit klaren Sätzen.'],
        serene: ['Mir geht es bei {anecdote} um Verständigung ohne Vorwurf—wie hast du es erlebt, {recipient}?'],
        conversational: ['Mein Kernpunkt ist {anecdote}. Ich möchte offen sagen, was ich mir für die nächsten Schritte wünsche, {recipient}.'],
      },
      milestone: {
        emotional: ['Wenn man versteht, wie {recipient} hierherkam, sieht man sofort {anecdote}: Verlässlichkeit mit Herz.'],
        humorous: ['Kein Rückblick auf {recipient} ohne {anecdote}—der Beweis für charmante Hartnäckigkeit.'],
        sarcastic: ['Bei {anecdote} hätten andere längst aufgegeben; {recipient} machte weiter und behielt recht.'],
        serene: ['In {anecdote} spiegelt sich die ruhige Integrität von {recipient}.'],
        conversational: ['Eine Szene erklärt {recipient} sofort: {anecdote}.'],
      },
      farewell: {
        emotional: ['Am längsten bleibt mir {anecdote} in Erinnerung—daraus wurde echtes Vertrauen mit {recipient}.'],
        humorous: ['Bei {anecdote} staune ich noch heute, dass wir mit {recipient} ernst bleiben konnten.'],
        sarcastic: ['Natürlich werde ich {recipient} weit mehr vermissen als Statusmeetings—besonders nach {anecdote}.'],
        serene: ['Rückblickend auf {anecdote} danke ich {recipient} für Fairness und Ruhe.'],
        conversational: ['Von {anecdote} bis zum kurzen Austausch zwischendurch war die Zusammenarbeit mit {recipient} großartig.'],
      },
    },
    expansions: {
      wedding: {
        emotional: ['Eine Ehe hält nicht durch große Reden, sondern durch Freundlichkeit an einem ganz normalen Dienstag.'],
        humorous: ['Ein Rat als {relationship}: immer Snacks im Auto und nie den Humor verlieren.'],
        sarcastic: ['Niemand ist während der Sitzordnung geflohen—ein untrügliches Zeichen echter Zuneigung.'],
        serene: ['Bewahrt euch ruhige Morgenstunden und geduldige Gespräche.'],
        conversational: ['Man sieht euch sofort an, wie gern ihr einfach Zeit miteinander verbringt.'],
      },
      funeral: {
        emotional: ['Trauer bleibt, weil Liebe tief ging; unsere Erinnerungen halten dieses Licht wach.'],
        humorous: ['Mit Wärme und Witz zugleich durchs Leben zu gehen bleibt eine schöne Lehre.'],
        sarcastic: ['Leere Schmeichelei war ihm fremd—ehrlich zu erinnern passt am besten.'],
        serene: ['Tragen wir diese Geduld und ruhige Zuwendung im Alltag weiter.'],
        conversational: ['Erzählen wir diese kleinen Geschichten weiter, dann bleibt er mitten unter uns.'],
      },
      meal: {
        emotional: ['Gutes Essen stärkt, doch echte Gemeinschaft am Tisch wärmt noch lange nach.'],
        humorous: ['Falls jemand hungrig bleibt, liegt es an meiner Rede, nicht an der Küche.'],
        sarcastic: ['Handys weg, Nachschlag erlaubt—bevor jemand über Politik spricht.'],
        serene: ['Genießen wir die seltene Ruhe dieses Abends.'],
        conversational: ['Greift zu und lasst uns den Abend entspannt auskosten.'],
      },
      conversation: {
        emotional: ['Ich suche keine perfekte Antwort heute, sondern einen fairen Raum für uns beide.'],
        humorous: ['Sieh es als rechtzeitige Wartung für ein gutes Miteinander.'],
        sarcastic: ['Klartext heute spart uns beiden sechs Wochen schweigendes Stirnrunzeln.'],
        serene: ['Nimm dir gern einen Moment zum Überlegen, bevor du antwortest.'],
        conversational: ['Lass uns einen konkreten Punkt vereinbaren, der für beide passt.'],
      },
      milestone: {
        emotional: ['Wichtig sind nicht die Zahlen, sondern die Menschen, die heute für dich da sind.'],
        humorous: ['Reife heißt heute vor allem zu wissen, welche Einladung man freundlich ablehnt.'],
        sarcastic: ['Auf das nächste Jahrzehnt mit weniger Dramen und besserem Schlaf.'],
        serene: ['Geh ruhig und zuversichtlich in dieses nächste Kapitel.'],
        conversational: ['Wir alle freuen uns auf alles, was du als Nächstes anpackst.'],
      },
      farewell: {
        emotional: ['Gute Teams prägen dauerhaft, wie man arbeitet und zusammenhält.'],
        humorous: ['Ich melde mich nur, wenn mir unsere Witze fehlen—oder ein Passwort.'],
        sarcastic: ['Versucht, meine Kommentare in langen Runden nicht zu sehr zu vermissen.'],
        serene: ['Ich wünsche euch allen spannende Aufgaben und gute Balance.'],
        conversational: ['Bleiben wir in Kontakt—ich verfolge eure Erfolge weiter.'],
      },
    },
    closings: {
      wedding: {
        emotional: ['Erhebt eure Gläser mit mir: auf {recipient} und viele glückliche, gütige Jahre. Prost!'],
        humorous: ['Auf {recipient}—möge eure Liebe stets länger halten als der Wäscheberg. Prost!'],
        sarcastic: ['Auf {recipient}: der Beweis, dass Humor und Sturheit alles schaffen. Prost!'],
        serene: ['Mit herzlicher Wärme auf {recipient}—Frieden und Lachen für euer gemeinsames Zuhause.'],
        conversational: ['Stoßen wir an auf {recipient} und wunderbare gemeinsame Jahre!'],
      },
      funeral: {
        emotional: ['Ruhe in Frieden, {recipient}. Unvergessen und getragen von allen, die dich liebten.'],
        humorous: ['Auf {recipient}—danke für Weisheit und jedes Lachen, das wir weitertragen.'],
        sarcastic: ['Gute Reise, {recipient}—wir versprechen, deine besten Geschichten ehrlich weiterzuerzählen.'],
        serene: ['Ruhe in Frieden, {recipient}, und bleibe in stiller Dankbarkeit bei uns.'],
        conversational: ['Danke für alles, {recipient}. Wir tragen deine Erinnerungen weiter.'],
      },
      meal: {
        emotional: ['Auf gute Gesellschaft, Wärme und {recipient}. Zum Wohl!'],
        humorous: ['Auf {recipient}—und jetzt guten Appetit, bevor es kalt wird!'],
        sarcastic: ['Auf {recipient}, weil es tatsächlich alle hergeschafft haben—guten Appetit!'],
        serene: ['Auf einen ruhigen Abend und {recipient} an diesem Tisch.'],
        conversational: ['Prost auf {recipient} und einen wunderbaren Abend!'],
      },
      conversation: {
        emotional: ['Danke fürs Zuhören, {recipient}. Welcher nächste Schritt fühlt sich für dich stimmig an?'],
        humorous: ['Danke fürs Durchhalten beim ehrlichen Teil, {recipient}—wie gehen wir es an?'],
        sarcastic: ['Karten auf dem Tisch, {recipient}—jetzt bist du ruhig dran.'],
        serene: ['Lass es gern kurz sacken, {recipient}; deine Sicht ist mir wichtig.'],
        conversational: ['Danke für dein Ohr, {recipient}. Was passt für uns beide gut?'],
      },
      milestone: {
        emotional: ['Auf {recipient}—auf alles Erreichte und helle Jahre vor dir. Prost!'],
        humorous: ['Alles Gute, {recipient}—bleib genau so, höchstens die Schlafenszeit darf früher liegen!'],
        sarcastic: ['Auf {recipient}: weiter souverän, leicht skeptisch und absolut feiernswert. Prost!'],
        serene: ['Auf {recipient}—viel Gesundheit, Ruhe und Freude im neuen Abschnitt.'],
        conversational: ['Ein Glas auf {recipient}—schön, dich heute zu feiern!'],
      },
      farewell: {
        emotional: ['Danke von Herzen, {recipient}. Alles Gute, bis sich unsere Wege wieder kreuzen.'],
        humorous: ['Macht weiter so, {recipient}—und haltet mir beim nächsten Fest einen Platz frei!'],
        sarcastic: ['Offiziell abgemeldet—danke {recipient}, und viel Glück mit meinen Tabellen!'],
        serene: ['Mit aufrichtigem Dank an {recipient} wünsche ich Erfolg und Gelassenheit.'],
        conversational: ['Nochmals danke für alles, {recipient}—bleiben wir in Kontakt!'],
      },
    },
  },
};
