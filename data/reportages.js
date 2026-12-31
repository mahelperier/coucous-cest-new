/* ===================================================================
   REPORTAGES (ÉVÉNEMENTS PASSÉS)
   -------------------------------------------------------------------
   Les événements s'affichent du plus récent au plus ancien, trié
   automatiquement grâce au champ "date".

   POUR AJOUTER UN REPORTAGE : copie un bloc { ... }, colle-le dans la
   liste et change les infos. Virgule entre chaque bloc.

   - titre  : le nom de l'événement.
   - date   : au format "AAAA-MM-JJ" (sert au tri). Si tu ne connais
              que le mois, mets le 1er, ex. juin 2026 -> "2026-06-01".
   - dateTexte : la date telle qu'elle s'affiche, ex. "juin 2026".
   - dossier : le nom du sous-dossier des photos dans
               assets/images/reportages/ , ex. "livre-a-vous".
   - photos  : la liste des noms de fichiers photos (dans ce dossier).
               Peut être vide [] : le reportage s'affiche quand même.
   - videos  : la liste des vidéos (voir exemples plus bas).
               Peut être vide []. Une vidéo peut être :
                 * un fichier local  :
                     { fichier: "nom.mp4", apercu: "apercu.jpg" }
                 * un lien YouTube    :
                     { youtube: "https://youtu.be/XXXX" }
               Tu peux ajouter une petite phrase sous la vidéo avec
               "legende" (optionnel), ex :
                     { fichier: "nom.mp4", apercu: "apercu.jpg",
                       legende: "Super ambiance ce jour-là !" }

               ORIENTATION : par défaut une vidéo s'affiche en PAYSAGE
               (horizontal). Pour une vidéo filmée en PORTRAIT (téléphone
               tenu à la verticale), ajoute  orientation: "portrait"  pour
               éviter les bandes noires sur les côtés, ex :
                     { fichier: "nom.mp4", apercu: "apercu.jpg",
                       orientation: "portrait" }

   ⚠️ Vidéos : GitHub refuse les fichiers de plus de 100 Mo. Pense à
   compresser les vidéos de téléphone avant de les mettre, ou mets-les
   sur YouTube et utilise le lien (voir le README).
   =================================================================== */

const REPORTAGES = [
  {
    titre: "Livres à vous : Sur les quais de la gare de Voiron",
    date: "2026-11-17",
    dateTexte: "17 novembre 2026",
    dossier: "livres-a-vous",
    photos: [],      // ex. ["01.jpg", "02.jpg"]
    videos: [
      {
        fichier: "Livres à vous 1.mp4",
        apercu: "Livres à vous A.jpg",
        legende: "Dans le froid pour présenter le festival Livres à vous à Voiron sur le quai de la gare",
        orientation: "portrait"
      },
      {
        fichier: "Livres à vous 2.mp4",
        apercu: "Livres à vous B.jpg",
        legende: "Le café était offert",
        orientation: "portrait"
      },
      {
        fichier: "Livres à vous 3.mp4",
        apercu: "Livres à vous C.jpg",
        legende: "Un plaisir de propager de la bonne humeur",
        orientation: "portrait"
      }
    ]
  },
  {
    titre: "Fête de la musique",
    date: "2026-06-21",
    dateTexte: "21 juin 2026",
    dossier: "fete-de-la-musique",
 photos: ["Fete 1.JPEG","Fete 10.JPG", "Fete 11.JPEG", "Fete 12.JPG","Fete 13.JPEG","Fete 2.JPG","Fete 3.JPEG","Fete 4.JPEG","Fete 5.JPEG","Fete 6.JPEG","Fete 7.JPEG","Fete 8.JPEG","Fete 9.JPEG" ],
    videos: [
      {
        fichier: "Fete A.MP4",
        apercu: "Photo A.jpg",
        legende: "Sous le soleil de juin, on a mis l'ambiance sur la place!"
      },
       {
        fichier: "Fete B.MP4",
        apercu: "Photo B.jpg",
        legende: "merci à tous ceux qui ont dansé avec nous !",
          orientation: "portrait"
      }
    ]
  },
  {
    titre: "Cross de Montaud",
    date: "2026-04-04",
    dateTexte: "4 Avril 2026",
    dossier: "cross-montaud",
    photos: ["Montaud 1.jpeg"],
    videos: [
      {
        fichier: "Montaud A.mp4",
        apercu: "Montaud Aap.jpg",
        legende: "Jouer devant des traileurs"
      }, {
        fichier: "Montaud B.mp4",
        apercu: "Montaud Bap.jpg",
        legende: "Heureusement que nous avions notre public"
      }, {
        fichier: "Montaud C.mp4",
        apercu: "Montaud Cap.jpg",
        legende: "Toujours un plaisir de jouer ensemble"
      },
    ]
  },
  {
    titre: "Devant l'absinthe",
    date: "2026-06-26",
    dateTexte: "26 Juin 2026",
    dossier: "devant-l-absynthe",
    photos: ["Dev Absynthe 1.JPG","Dev Absynthe 2.JPG"],      // ex. ["01.jpg", "02.jpg", "03.jpg"]
    videos: [
      {
        fichier: "Dev Absynthe.MP4",
        apercu: "Dev Absynthe 1.JPG",
        legende: "Jouer devant alors que l'Absinthe était fermé"
      },
    ]       // ex. [{ fichier: "concert.mp4", apercu: "apercu.jpg" }]
  },
  {
    titre: "Café Martel pour le festival de Jazz de Voiron",
    date: "2026-03-19",
    dateTexte: "19 Mars 2026",
    dossier: "cafe-martel-voiron",
    photos: ["Martell A.JPG","Martell B.JPG"],
videos: [
      {
        fichier: "Martell 1.MP4",
        apercu: "PhotoM 1.jpg",
        legende: "Solo de soubassophone!",
         orientation: "portrait"
      }, 
   {
        fichier: "Martell 2.MP4",
        apercu: "PhotoM 2.jpg",
        legende: "Une belle soirée au café Martel, ravis de vous avoir fait découvrir nos sonorités New Orleans !"
      }, 
   {
        fichier: "Martell 4.MP4",
        apercu: "PhotoM 4.jpg",
        legende: "Michel à la trompette et Pierre à la clarinette"
      }, 
   {
        fichier: "Martell 5.MP4",
        apercu: "PhotoM 5.jpg",
        legende: "Les souffleurs",
        orientation: "portrait"
      }, 
   {
        fichier: "Martell 6.MP4",
        apercu: "PhotoM 6.jpg",
        legende: "Pierre à la clarinette et quelques basses"
      }, 
   {
        fichier: "Martell 7.MP4",
        apercu: "PhotoM 7.jpg",
        legende: "Bernard au saxo",
        orientation: "portrait"
      }, 
   {
        fichier: "Martell 8.MP4",
        apercu: "PhotoM 8.jpg",
        legende: "Michel au porte voix",
        orientation: "portrait"
      }, 
   {
        fichier: "Martell 9.MP4",
        apercu: "PhotoM 9.jpg",
        legende: "Les feuilles mortes"
      }, 
   {
        fichier: "Martell 10.MP4",
        apercu: "PhotoM 10.jpg",
        legende: "Mike the knife",
        orientation: "portrait"
      }, 
   {
        fichier: "Martell 11.MP4",
        apercu: "PhotoM 11.jpg",
        legende: "Solo de clarinette et de saxo",
        orientation: "portrait"
      }, 
   {
        fichier: "Martell 12.MP4",
        apercu: "PhotoM 12.jpg",
        legende: "Bernard au saxo et Gilles au banjo",
        orientation: "portrait"
      }, 
   {
        fichier: "Martell 13.MP4",
        apercu: "PhotoM 13.jpg",
        legende: "Bruno au soubassophone",
        orientation: "portrait"
      }, 
   {
        fichier: "Martell 14.MP4",
        apercu: "PhotoM 14.jpg",
        legende: "Jean en Solo à la Wash Board",
        orientation: "portrait"
      }, 
   {
        fichier: "Martell 17.MP4",
        apercu: "PhotoM 17.jpg",
        legende: "Orchestre au complet",
        orientation: "portrait"
      },  
   {
        fichier: "Martell 19.MP4",
        apercu: "PhotoM 19.jpg",
        legende: "Les meilleurs"
      },  
   {
        fichier: "Martell 20.MP4",
        apercu: "PhotoM 20.jpg",
        legende: "Hello Dolly"
      }, 
   {
        fichier: "Martell 18.MP4",
        apercu: "PhotoM 18.jpg",
        legende: "Et le dernier morceau"
      },
    ]
  },
{
    titre: "Répétitions",
    date: "2026-05-29",
    dateTexte: "2025-2026",
    dossier: "Répétitions",
    photos: [],
videos: [
      {
        fichier: "Repet 1.mp4",
        apercu: "Repet 1ap.jpg",
        legende: "Répétition au conservatoire"
      },
      {
        fichier: "Repet 2.mp4",
        apercu: "Repet 2ap.jpg",
        legende: "Banjo et guitare à la maison"
      },
    ]
  }
];
