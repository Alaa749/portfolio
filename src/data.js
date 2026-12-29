export const NAV = [
  ['about', 'Over mij'],
  ['skills', 'Skills'],
  ['experience', 'Ervaring'],
  ['projects', 'Projecten'],
  ['contact', 'Contact'],
]

export const PHRASES = [
  'Ik bouw webapplicaties.',
  'Ik maak 3D-games in Unity.',
  'Ik modelleer werelden in Blender.',
  'Ik zoek altijd de volgende uitdaging.',
]

export const SKILLS = [
  { title: 'WEB', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'React'] },
  { title: 'DATABASE & SYSTEMEN', items: ['SQL / MySQL', 'Linux (Ubuntu)', 'Virtualisatie'] },
  { title: 'GAME & 3D', items: ['Unity', 'C#', 'Blender'] },
  { title: 'TOOLS', items: ['Visual Studio Code', 'MediaPipe', 'Git & GitHub'] },
  { title: 'TALEN', items: ['Nederlands', 'Engels', 'Arabisch'] },
]

export const EXPERIENCE = [
  {
    date: 'sept. 2026 – juni 2027',
    title: 'Stagiair Creative Software Developer',
    org: 'IT Campus Rotterdam',
    points: [
      'Werk in een team aan frontend, design en 3D-modellen.',
      'Meegewerkt aan een app met routebeschrijvingen voor brommobielen; online data over laadpalen gevonden en toegevoegd aan de kaart.',
      '3D-model gemaakt in Blender voor de previewfunctie van een website waarop klanten zelf een bank samenstellen.',
    ],
  },
  {
    date: '2024 – 2027',
    title: 'MBO Creative Software Developer',
    org: 'Grafisch Lyceum Rotterdam · derdejaars',
    points: [
      'Webapplicaties ontwikkelen met front-end en back-end.',
      'Samenwerken in projectgroepen.',
    ],
  },
  {
    date: 'Diploma behaald',
    title: 'Middelbare school',
    org: 'Gemini College',
    points: [],
  },
]

export const PROJECTS = [
  {
    id: 'glr-fit',
    title: 'GLR Fit',
    sub: 'Fitness-webapplicatie',
    text: 'Een fitness-webapp met gebruikerslogin, calorietracking en een kalender voor sportactiviteiten. Alles is gekoppeld aan één centrale database, met focus op een overzichtelijke interface.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    cat: ['web'],
  },
  {
    id: 'quiz',
    title: 'Quizwebsite',
    sub: 'Tegen de klok',
    text: 'Spelers spelen een quiz tegen de klok. Een MySQL-database houdt scores bij op een leaderboard, registreert de tijd per ronde en deelt badges uit bij bepaalde prestaties.',
    tags: ['JavaScript', 'PHP', 'MySQL'],
    cat: ['web'],
  },
  {
    id: 'robo-town',
    title: 'Robo Town',
    sub: 'Sci-fi western stad',
    text: 'Een complete town in Blender met een eigen thema: een woestijnstad met futuristische elementen, robots en westernarchitectuur. Veel geleerd over scènecompositie en lighting.',
    tags: ['Blender', '3D Modelling', 'Lighting'],
    cat: ['3d'],
  },
  {
    id: 'vybe',
    title: 'VYBE',
    sub: 'Muziekapp',
    text: 'Een volledige muziekwebapplicatie met Spotify als inspiratie. Gebruikers bekijken nummers en bladeren door artiesten. Met front-end, PHP back-end en database.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    cat: ['web'],
  },
  {
    id: 'submarine',
    title: 'Submarine Speedrun',
    sub: 'Unity speedrun game',
    text: 'Een 3D-speedrungame waarin je een submarine zo snel mogelijk door obstakels stuurt. Eigen gameplay, mechanics en levels, en veel groei in Unity en C#.',
    tags: ['Unity', 'C#', 'Game Dev', 'Blender'],
    cat: ['game', '3d'],
  },
  {
    id: 'horror',
    title: 'Horror Game',
    sub: 'Unity-minor',
    text: 'Een kort horror-gedeelte gericht op sfeer en spanning. Geëxperimenteerd met level design en interactie om de speler op het verkeerde been te zetten.',
    tags: ['Unity', 'C#', 'Level Design'],
    cat: ['game'],
  },
  {
    id: 'flight',
    title: 'Flight Simulator',
    sub: 'Unity-minor',
    text: 'Een vluchtsimulator met eigen vlieg-mechanica en besturing. De focus lag op physics en controls, zodat vliegen zo realistisch mogelijk aanvoelt.',
    tags: ['Unity', 'C#', 'Physics'],
    cat: ['game'],
  },
  {
    id: 'pokemon-ar',
    title: 'Pokémon AR Collection',
    sub: 'Lokaal prototype',
    text: 'Je "koopt" virtueel Pokémon die via real-time gezichtsherkenning (MediaPipe FaceMesh) op je hoofd verschijnen en je gezicht volgen, met een canvas-overlay voor het AR-effect. Een experiment met camera-input en tracking.',
    tags: ['HTML', 'CSS', 'JavaScript', 'MediaPipe'],
    cat: ['web'],
  },
  {
    id: 'portfolio',
    title: 'Deze portfolio',
    sub: 'React, Three.js & Framer Motion',
    text: 'Mijn eigen website: pixel-art als identiteit, gecombineerd met een 3D-sterrenhemel, een zwevende 3D-ridder, soepele animaties en een responsive layout.',
    tags: ['React', 'Three.js', 'Framer Motion', 'Vite'],
    cat: ['web'],
  },
]

export const FILTERS = [
  ['all', 'Alles'],
  ['web', 'Web'],
  ['game', 'Game'],
  ['3d', '3D'],
]