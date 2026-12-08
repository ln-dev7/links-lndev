// Tout le contenu de la page vit ici : liens, apps, quiz et textes FR/EN.
// Les ancres de index.html portent les mêmes URL pour fonctionner sans JavaScript ;
// si tu changes une URL ici, change-la aussi dans index.html.

window.LN = {
  timeZone: 'Africa/Douala',

  // Organiser l'écran (appui long, icônes et widgets qui tremblent, glisser-déposer).
  // Désactivé : passe à true pour le réactiver, le code est toujours en place.
  organize: false,

  chess: {
    username: 'ln_dev',
    profile: 'https://www.chess.com/member/ln_dev',
  },

  qea: 'https://www.youtube.com/@QuizEtAnecdotes',

  // Le bouton Contact ouvre une fenêtre avec la fiche contact (contact.vcf, la même que sur hi.lndev.me) et l'email.
  contact: {
    icon: 'assets/img/apps/contact.svg',
    vcard: 'contact.vcf',
    email: 'leonelngoya@gmail.com',
  },

  // Mes collaborations (marques partenaires). Une seule : son icône s'affiche telle quelle sur l'écran d'accueil.
  // Deux ou plus : elles se rangent dans un dossier « Collabs », comme sur iPhone. Pour en ajouter une, ajoute un objet
  // ici (et son icône carrée dans assets/img/apps/) ; rien d'autre à toucher. Le premier lien est le bouton principal.
  // index.html garde en dur la tuile de la première, pour les visiteurs sans JavaScript.
  // « home: true » : la collab a sa propre icône sur l'écran d'accueil (tuile écrite dans index.html) et n'entre pas
  // dans le dossier ; sa fiche reste une fiche de collab (« Collaboration commerciale »).
  collabs: [
    {
      id: 'lysties',
      name: 'Lysties',
      icon: 'assets/img/apps/lysties.svg',
      home: true,
      subtitle: { fr: 'Collaboration commerciale', en: 'Paid partnership' },
      description: {
        fr: 'L’appli pour savoir où sortir au Cameroun : restos, cafés, lounges et balades à Douala et Yaoundé, avec les photos et les avis des gens qui y sont allés.',
        en: 'The app to find where to go out in Cameroon: restaurants, cafés, lounges and outings in Douala and Yaoundé, with photos and reviews from people who have been there.',
      },
      // Liens marqués « lndev » pour que Lysties voie les visiteurs venus de mes comptes : paramètres UTM sur le site,
      // « referrer » sur Google Play (remonte dans la Play Console). L'App Store ne garde une source qu'avec le jeton
      // fournisseur (pt) de Lysties : on ne l'a pas, d'où le « ct » seul (sans effet tant que pt manque).
      links: [
        { kind: 'site', url: 'https://lysties.com/?utm_source=lndev&utm_medium=link_in_bio&utm_campaign=lndev_collab&ref=lndev', label: { fr: 'Découvrir Lysties', en: 'Discover Lysties' } },
        { kind: 'appStore', url: 'https://apps.apple.com/app/lysties/id6824955261?ct=lndev' },
        { kind: 'googlePlay', url: 'https://play.google.com/store/apps/details?id=com.lysties.mobile&referrer=utm_source%3Dlndev%26utm_medium%3Dlink_in_bio%26utm_campaign%3Dlndev_collab' },
      ],
    },
    {
      id: 'saily',
      name: 'Saily',
      icon: 'assets/img/apps/saily.svg',
      subtitle: { fr: 'Collaboration commerciale', en: 'Paid partnership' },
      description: {
        fr: 'L’appli que j’utilise en voyage : une eSIM à installer avant de partir, pour avoir internet dès l’atterrissage, sans chercher de puce sur place. Avec mon code, 5 $ de réduction sur ton premier forfait.',
        en: 'The app I use when I travel: an eSIM you install before you leave, so you’re online as soon as you land, without hunting for a local SIM. With my code, $5 off your first plan.',
      },
      code: 'LNDEV',
      links: [{ kind: 'site', url: 'https://saily.com/creator/?coupon=lndev', label: { fr: 'Installer Saily', en: 'Get Saily' } }],
    },
  ],

  apps: {
    travora: {
      name: 'Travora',
      icon: 'assets/img/apps/travora.svg',
      platforms: { fr: 'Web, iOS et Android', en: 'Web, iOS and Android' },
      description: {
        fr: 'Un guide pour les voyageurs : pour chaque destination, statut visa, budget réel, meilleures saisons et que faire. Gratuit et sans compte.',
        en: 'A guide for travellers: for every destination, visa status, real budget, best seasons and what to do. Free and account-free.',
      },
      links: [
        { kind: 'site', url: 'https://travora.lndev.me' },
        { kind: 'appStore', url: 'https://apps.apple.com/app/id6788385328' },
        { kind: 'googlePlay', url: 'https://play.google.com/store/apps/details?id=com.lndev.travora' },
      ],
    },
    'travora-books': {
      name: 'Travora Books',
      icon: 'assets/img/apps/travora-books.svg',
      platforms: { fr: 'Web', en: 'Web' },
      description: {
        fr: 'Transforme tes photos de voyage en livre photo A5 à couverture rigide, illustrée aux couleurs d’un pays ou d’une ville.',
        en: 'Turn your travel photos into an A5 hardcover photo book with an illustrated cover inspired by a country or city.',
      },
      links: [{ kind: 'site', url: 'https://travorabooks.com' }],
    },
    voxylio: {
      name: 'Voxylio',
      icon: 'assets/img/apps/voxylio.svg',
      platforms: { fr: 'Chrome, Edge et Firefox', en: 'Chrome, Edge and Firefox' },
      description: {
        fr: 'Une extension qui double n’importe quelle vidéo sous-titrée dans ta langue, en direct, pendant que tu la regardes. Traduction en local, voix synthétique calée sur la lecture.',
        en: 'A browser extension that dubs any subtitled video into your language, live, while you watch. On-device translation, a synthetic voice in sync with playback.',
      },
      links: [
        { kind: 'site', url: 'https://voxylio.lndev.me' },
        { kind: 'chrome', url: 'https://chromewebstore.google.com/detail/hahcpbcjfdanjncobfcdeidodfggggkp' },
        { kind: 'edge', url: 'https://microsoftedge.microsoft.com/addons/detail/voxylio-%E2%80%94-doublage-multil/nonohjcbhelhdjgejbadibgkjjfbkepj' },
        { kind: 'firefox', url: 'https://addons.mozilla.org/firefox/addon/voxylio-multilingual-dubbing/' },
      ],
    },
    tchope: {
      name: 'Tchopé',
      icon: 'assets/img/apps/tchope.webp',
      platforms: { fr: 'Web, iOS et Android', en: 'Web, iOS and Android' },
      description: {
        fr: 'Plus de 116 recettes camerounaises authentiques, classées par région et disponibles hors ligne.',
        en: 'More than 116 authentic Cameroonian recipes, organised by region and available offline.',
      },
      links: [
        { kind: 'site', url: 'https://tchope.lndev.me' },
        { kind: 'appStore', url: 'https://apps.apple.com/app/tchope/id6791111069' },
        { kind: 'googlePlay', url: 'https://play.google.com/store/apps/details?id=com.lndev.tchope' },
        { kind: 'github', url: 'https://github.com/ln-dev7/tchope' },
      ],
    },
    oddwink: {
      name: 'Oddwink',
      icon: 'assets/img/apps/oddwink.png',
      platforms: { fr: 'Web, iOS et Android', en: 'Web, iOS and Android' },
      description: {
        fr: 'Des jeux entre amis sur un téléphone partagé, en français et en anglais : L’Intrus, Mot Complice et d’autres jeux pour jouer ensemble.',
        en: 'Party games on one shared phone, in French and English: Odd One Out, Secret Helper and more games to play together.',
      },
      links: [
        { kind: 'site', url: 'https://oddwink.lndev.me' },
        { kind: 'appStore', url: 'https://apps.apple.com/app/oddwink/id6830394695' },
        { kind: 'googlePlay', url: 'https://play.google.com/store/apps/details?id=com.lndev.oddwink' },
      ],
    },
  },

  // Questions reprises des épisodes publiés de Quiz et Anecdotes (sources vérifiées dans release-reel).
  quiz: [
    {
      fr: { q: 'Combien de cœurs a une pieuvre ?', options: ['1', '2', '3', '8'], fact: 'Deux cœurs envoient le sang vers les branchies, le troisième vers le reste du corps. Et son sang est bleu, grâce à une protéine riche en cuivre !' },
      en: { q: 'How many hearts does an octopus have?', options: ['1', '2', '3', '8'], fact: 'Two pump blood to the gills, the third to the rest of the body. And its blood is blue, thanks to a copper-rich protein!' },
      answer: 2,
    },
    {
      fr: { q: 'Quelle est la capitale de l’Australie ?', options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'], fact: 'Canberra est née d’un compromis entre Sydney et Melbourne, qui voulaient toutes les deux le titre. On a construit une ville neuve à partir de 1913 !' },
      en: { q: 'What is the capital of Australia?', options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'], fact: 'Canberra was born from a compromise between Sydney and Melbourne, which both wanted the title. A brand-new city was built from 1913!' },
      answer: 2,
    },
    {
      fr: { q: 'Quel est le plus grand désert du monde ?', options: ['Le Sahara', 'Le Gobi', 'L’Antarctique', 'Le Kalahari'], fact: 'Un désert, c’est un endroit où il ne pleut presque pas, même s’il fait froid. L’Antarctique fait 14 millions de km², le Sahara environ 9 millions.' },
      en: { q: 'What is the largest desert in the world?', options: ['The Sahara', 'The Gobi', 'Antarctica', 'The Kalahari'], fact: 'A desert is a place where it barely rains, even if it is cold. Antarctica covers 14 million km², the Sahara about 9 million.' },
      answer: 2,
    },
    {
      fr: { q: 'Combien de langues parle-t-on au Cameroun ?', options: ['2', 'Environ 40', 'Environ 120', 'Plus de 250'], fact: 'Plus de 250 langues… et seulement deux officielles : le français et l’anglais. En Afrique, seul le Nigeria en compte plus !' },
      en: { q: 'How many languages are spoken in Cameroon?', options: ['2', 'About 40', 'About 120', 'More than 250'], fact: 'More than 250 languages… and only two official ones: French and English. In Africa, only Nigeria has more!' },
      answer: 3,
    },
    {
      fr: { q: 'En 1960, combien de pays africains deviennent indépendants ?', options: ['5', '11', '17', '25'], fact: 'On l’appelle l’année de l’Afrique ! Le 1er janvier, c’est le Cameroun qui ouvre le bal.' },
      en: { q: 'In 1960, how many African countries became independent?', options: ['5', '11', '17', '25'], fact: 'It is called the Year of Africa! On January 1, Cameroon was the first.' },
      answer: 2,
    },
    {
      fr: { q: 'En 1324, quel empereur africain a fait chuter le prix de l’or au Caire ?', options: ['Soundiata Keïta', 'Mansa Moussa', 'Sonni Ali Ber', 'Askia Mohammed'], fact: 'L’empereur du Mali allait à La Mecque avec des chameaux chargés d’or. Il en a tant dépensé au Caire que l’or y a perdu de sa valeur pendant une douzaine d’années !' },
      en: { q: 'In 1324, which African emperor made the price of gold drop in Cairo?', options: ['Sundiata Keita', 'Mansa Musa', 'Sonni Ali Ber', 'Askia Mohammad'], fact: 'The emperor of Mali was travelling to Mecca with camels loaded with gold. He spent so much in Cairo that gold lost value there for about a dozen years!' },
      answer: 1,
    },
    {
      fr: { q: 'Combien de temps met la lumière du Soleil pour arriver sur Terre ?', options: ['8 secondes', '8 heures', '8 jours', '8 minutes'], fact: 'Le Soleil que tu vois, c’est donc celui d’il y a 8 minutes ! La lumière de la Lune, elle, arrive en à peine plus d’une seconde.' },
      en: { q: 'How long does sunlight take to reach Earth?', options: ['8 seconds', '8 hours', '8 days', '8 minutes'], fact: 'So the Sun you see is the Sun from 8 minutes ago! Moonlight takes just over a second.' },
      answer: 3,
    },
    {
      fr: { q: 'Quel est le seul os du corps qui n’est relié à aucun autre os ?', options: ['La rotule', 'Le coccyx', 'L’os hyoïde', 'L’étrier'], fact: 'Il est dans le cou, sous la langue, tenu seulement par des muscles et des ligaments. Il t’aide à avaler et à parler.' },
      en: { q: 'Which is the only bone in the body not connected to any other bone?', options: ['The kneecap', 'The tailbone', 'The hyoid bone', 'The stirrup'], fact: 'It sits in the neck, under the tongue, held only by muscles and ligaments. It helps you swallow and speak.' },
      answer: 2,
    },
    {
      fr: { q: 'Que veut dire le nom Wi-Fi ?', options: ['Wireless Fidelity', 'Wide Field', 'Wireless Finder', 'Rien du tout'], fact: 'C’est un nom de marque, inventé en 1999 par une agence de pub pour rappeler la hi-fi. « Wireless Fidelity » ? Un slogan ajouté après coup, et vite abandonné !' },
      en: { q: 'What does the name Wi-Fi stand for?', options: ['Wireless Fidelity', 'Wide Field', 'Wireless Finder', 'Nothing at all'], fact: 'It is a brand name, invented in 1999 by an ad agency to echo hi-fi. “Wireless Fidelity”? A tagline added afterwards, and quickly dropped!' },
      answer: 3,
    },
    {
      fr: { q: 'De quel pays vient le premier grand maître d’échecs d’Afrique subsaharienne ?', options: ['Zambie', 'Nigeria', 'Afrique du Sud', 'Kenya'], fact: 'Il s’appelle Amon Simutowe : il a obtenu sa dernière norme de grand maître en 2007.' },
      en: { q: 'Which country is sub-Saharan Africa’s first chess grandmaster from?', options: ['Zambia', 'Nigeria', 'South Africa', 'Kenya'], fact: 'His name is Amon Simutowe: he earned his final grandmaster norm in 2007.' },
      answer: 0,
    },
    {
      fr: { q: 'À l’origine, le ketchup était une sauce à base de… ?', options: ['Tomate', 'Mangue', 'Poisson', 'Piment'], fact: 'Une sauce de poisson fermenté venue d’Asie, et son nom vient du chinois. La première recette à la tomate n’arrive qu’en 1812, aux États-Unis !' },
      en: { q: 'Originally, ketchup was a sauce made from…?', options: ['Tomato', 'Mango', 'Fish', 'Chili'], fact: 'A fermented fish sauce from Asia, and its name comes from Chinese. The first tomato recipe only appeared in 1812, in the United States!' },
      answer: 2,
    },
    {
      fr: { q: 'Quel a été le premier pays africain en demi-finale de Coupe du monde ?', options: ['Cameroun', 'Sénégal', 'Ghana', 'Maroc'], fact: 'C’était en 2022, après avoir sorti l’Espagne puis le Portugal. Avant, le Cameroun, le Sénégal et le Ghana s’étaient arrêtés en quarts.' },
      en: { q: 'Which was the first African country to reach a World Cup semi-final?', options: ['Cameroon', 'Senegal', 'Ghana', 'Morocco'], fact: 'It was in 2022, after knocking out Spain and then Portugal. Before that, Cameroon, Senegal and Ghana had stopped in the quarter-finals.' },
      answer: 3,
    },
    {
      fr: { q: 'Quel pays a un drapeau carré ?', options: ['Le Danemark', 'L’Italie', 'La Suisse', 'Le Japon'], fact: 'Avec le Vatican, ce sont les deux seuls drapeaux nationaux carrés. Et le drapeau de la Croix-Rouge ? C’est le drapeau suisse aux couleurs inversées !' },
      en: { q: 'Which country has a square flag?', options: ['Denmark', 'Italy', 'Switzerland', 'Japan'], fact: 'Along with Vatican City’s, it is one of only two square national flags. And the Red Cross flag? It is the Swiss flag with the colours reversed!' },
      answer: 2,
    },
    {
      fr: { q: 'Quelle planète met plus de temps à tourner sur elle-même qu’à faire le tour du Soleil ?', options: ['Mars', 'Jupiter', 'Vénus', 'Neptune'], fact: 'Un tour sur elle-même : 243 jours. Le tour du Soleil : 225 seulement ! Et elle tourne à l’envers : là-bas, le Soleil se lève à l’ouest.' },
      en: { q: 'Which planet takes longer to spin once than to orbit the Sun?', options: ['Mars', 'Jupiter', 'Venus', 'Neptune'], fact: 'One spin takes 243 days, one orbit only 225! And it spins backwards: there, the Sun rises in the west.' },
      answer: 2,
    },
  ],

  i18n: {
    fr: {
      title: 'LN, les liens de Leonel Ngoya',
      description: 'Mes apps, mes vidéos et mes réseaux au même endroit.',
      dateLine: '{date}, à Douala',
      clockLabel: 'Heure à Douala : {time}',
      name: 'Leonel Ngoya',
      bio: 'Tu peux m’appeler LN. Développeur logiciel, je crée des apps et je raconte des histoires en vidéo.',
      langLabel: 'Langue',
      appsLabel: 'Mes apps',
      moreLabel: 'Travail et contact',
      dockLabel: 'Mes réseaux',
      portfolio: 'Portfolio',
      github: 'GitHub',
      contact: 'Contact',
      contactLabel: 'Contacter Leonel Ngoya',
      contactSub: 'Leonel Ngoya · Douala',
      contactDesc: 'Pour un projet, une collab ou juste dire bonjour : enregistre ma fiche ou écris-moi.',
      contactSave: 'Enregistrer mon contact',
      contactSaveDetail: 'Tél. et email',
      contactSaved: 'Ajouté',
      contactEmail: 'M’écrire',
      collabs: 'Collabs',
      collabsLabel: 'Mes collaborations',
      code: 'Mon code',
      copy: 'Copier',
      copied: 'Copié',
      followOn: 'LN sur {name}',
      close: 'Fermer',
      link_site: 'Ouvrir le site',
      link_appStore: 'App Store',
      link_googlePlay: 'Google Play',
      link_chrome: 'Chrome Web Store',
      link_edge: 'Microsoft Edge',
      link_firefox: 'Firefox',
      link_github: 'Code source sur GitHub',
      qeaTitle: 'Quiz et Anecdotes',
      qeaSub: 'Une question de ma chaîne YouTube',
      qeaRight: 'Bonne réponse !',
      qeaWrong: 'Raté. La bonne réponse : {answer}',
      qeaNext: 'Une autre',
      qeaWatch: 'Voir la chaîne',
      chessTitle: 'Chess.com',
      chessInvite: 'On fait une partie ?',
      chessLabel: 'Me défier sur Chess.com (@ln_dev)',
      chess_rapid: 'Rapide',
      chess_blitz: 'Blitz',
      chess_bullet: 'Bullet',
      chess_daily: 'Quotidien',
      editDone: 'OK',
      editReset: 'Réinitialiser',
      editOn: 'Mode organisation : fais glisser les icônes pour les ranger, puis touche OK.',
      editOff: 'Disposition enregistrée.',
      editMoved: '{name}, position {pos} sur {total}',
    },
    en: {
      title: 'LN, Leonel Ngoya’s links',
      description: 'My apps, my videos and my socials in one place.',
      dateLine: '{date} in Douala',
      clockLabel: 'Time in Douala: {time}',
      name: 'Leonel Ngoya',
      bio: 'You can call me LN. I’m a software developer: I build apps and tell stories in short videos.',
      langLabel: 'Language',
      appsLabel: 'My apps',
      moreLabel: 'Work and contact',
      dockLabel: 'My socials',
      portfolio: 'Portfolio',
      github: 'GitHub',
      contact: 'Contact',
      contactLabel: 'Contact Leonel Ngoya',
      contactSub: 'Leonel Ngoya · Douala',
      contactDesc: 'For a project, a collab or just to say hi: save my card or drop me an email.',
      contactSave: 'Save my contact',
      contactSaveDetail: 'Phone & email',
      contactSaved: 'Added',
      contactEmail: 'Email me',
      collabs: 'Collabs',
      collabsLabel: 'My collaborations',
      code: 'My code',
      copy: 'Copy',
      copied: 'Copied',
      followOn: 'LN on {name}',
      close: 'Close',
      link_site: 'Open the website',
      link_appStore: 'App Store',
      link_googlePlay: 'Google Play',
      link_chrome: 'Chrome Web Store',
      link_edge: 'Microsoft Edge',
      link_firefox: 'Firefox',
      link_github: 'Source code on GitHub',
      qeaTitle: 'Quiz et Anecdotes',
      qeaSub: 'A question from my YouTube channel (in French)',
      qeaRight: 'Correct!',
      qeaWrong: 'Not quite. The answer: {answer}',
      qeaNext: 'Another one',
      qeaWatch: 'Watch the channel',
      chessTitle: 'Chess.com',
      chessInvite: 'Fancy a game?',
      chessLabel: 'Challenge me on Chess.com (@ln_dev)',
      chess_rapid: 'Rapid',
      chess_blitz: 'Blitz',
      chess_bullet: 'Bullet',
      chess_daily: 'Daily',
      editDone: 'Done',
      editReset: 'Reset',
      editOn: 'Edit mode: drag the icons to arrange them, then press Done.',
      editOff: 'Layout saved.',
      editMoved: '{name}, position {pos} of {total}',
    },
  },
}
