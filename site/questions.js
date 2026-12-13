// ===========================================================
//  Contenu du jeu — c'est LE fichier à modifier pour changer
//  un texte, une image ou le "score" d'une réponse.
//
//  Chaque réponse a une lettre (invisible pour le joueur) :
//    A = Pierre casquette CGT
//    B = Pierre quiche
//    C = Pierre déconstruite
//    D = Pierre des astres
//    E = Pierre qui pirate
// ===========================================================

// Après cette date, le jeu affiche "c'est fini" à la place de l'accueil.
// Format ISO, heure locale du joueur. Mettre null pour désactiver.
const EXPIRES_AT = "2027-01-31T23:59:59";

const RESULTS = {
  A: {
    title: "Pierre casquette CGT",
    text: "qui casse le pavé en fête et en paillette",
    image: "img/casquette.webp",
  },
  B: {
    title: "Pierre quiche seule au centre de l’assiette",
    text: "un peu morose en ce moment",
    image: "img/quiche.webp",
  },
  C: {
    title: "Pierre déconstruite",
    text: "une pierre qui veut être de toutes les batailles … et qui va te convaincre de le rejoindre",
    image: "img/deconstruite.webp",
  },
  D: {
    title: "Pierre des astres euh",
    text: "tu as visiblement un QI si élevé qu’il t’a propulsé au pays des astres.",
    image: "img/astres.webp",
  },
  E: {
    title: "Pierre qui pirate",
    text: "envie de tout casser. Skoulking fever ! Du sang !",
    image: "img/pirate.webp",
  },
};

const QUESTIONS = [
  {
    text: "Le 17 octobre pour toi c’était :",
    answers: [
      { label: "énorme teuf", letter: "A" },
      { label: "triste, le pays va mal et ouin et ouin", letter: "B" },
      { label: "Y’a de la meuf ou pas ?", letter: "C" },
      { label: "galère, les astres ne m’avaient pas dit qu’il y avait manif", letter: "D" },
      { label: "aaaaaaaaah", letter: "E" },
    ],
  },
  {
    text: "De quelle génération es-tu :",
    answers: [
      { label: "tasty crousty", letter: "A" },
      { label: "génération Z", letter: "B" },
      { label: "génération alpha", letter: "C" },
      { label: "génération Y", letter: "D" },
      { label: "génération X", letter: "E" },
    ],
  },
  {
    text: "Si je te dis aura, tu me dis :",
    answers: [
      { label: "Scuuuuuba", letter: "A" },
      { label: "-1000, pas dans mon assiette, mal au bidou", letter: "B" },
      { label: "ah galère en ce moment", letter: "B" },
      { label: "Je sais ce que veut dire “Satyriasis”, +100 d’aura", letter: "C" },
      { label: "Je sais pas, faut que je consulte les astres", letter: "D" },
      { label: "M’en fou, rembourse ta cagnotte !", letter: "E" },
    ],
  },
  {
    text: "En terrasse avec tes collègues, tu :",
    answers: [
      { label: "proposes une partie de chaises musicales, banger !", letter: "A" },
      { label: "peux pas, j’ai mal au bidou", letter: "B" },
      { label: "si Shana vient, je veux être en face d’elle pour la charmer avec mon rire", letter: "C" },
      { label: "fais le thème astral de tes collègues", letter: "D" },
      { label: "j’ai des comptes à régler, j’arrive en pétard", letter: "E" },
    ],
  },
  {
    text: "Selon toi, avec qui tu as le plus de chance de survivre sur une île déserte :",
    answers: [
      { label: "Pierre David, aucune justification nécessaire", letter: "A" },
      { label: "Tu décides d’y aller solo, faut pas déconner", letter: "B" },
      { label: "Sacha, il te roulera le pète parfait pour oublier ton sort", letter: "C" },
      { label: "Danny, pas sûr que tu tiennes plus d’une demi-journée, mais ça sera drôle", letter: "D" },
      { label: "Khalil, parce qu’il a fait un peu de camping cette année, il paraît", letter: "E" },
    ],
  },
];
