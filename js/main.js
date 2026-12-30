/* ====================================================================
   LES COUCOUS C'EST NEW — LOGIQUE DU SITE
   --------------------------------------------------------------------
   Ce fichier lit les données (data/*.js) et construit les sections.
   En temps normal, tu n'as PAS besoin de toucher ce fichier :
   tout le contenu se modifie dans le dossier data/.
   ==================================================================== */

(function () {
  "use strict";

  /* Chemins des dossiers d'images */
  const DOSSIER_MUSICIENS  = "assets/images/musiciens/";
  const DOSSIER_REPORTAGES = "assets/images/reportages/";
  const DOSSIER_VIDEOS     = "assets/videos/";

  const MOIS = ["janv.", "févr.", "mars", "avril", "mai", "juin",
                "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  /* Petit raccourci */
  const $ = (sel) => document.querySelector(sel);

  /* ------------------------------------------------------------------
     IMAGE AVEC FALLBACK
     Crée une <img> qui, si le fichier n'existe pas, est remplacée par
     une vignette colorée (initiale ou libellé). Le site ne casse jamais.
  ------------------------------------------------------------------ */
  function imageAvecFallback(src, alt, libelle, classeImg, classeFallback) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    if (classeImg) img.className = classeImg;
    img.addEventListener("error", function () {
      const remp = document.createElement("div");
      remp.className = "photo-remplacement " + (classeFallback || "");
      remp.textContent = libelle;
      remp.setAttribute("role", "img");
      remp.setAttribute("aria-label", alt);
      if (img.parentNode) img.parentNode.replaceChild(remp, img);
    });
    return img;
  }

  /* ==================================================================
     1. TEXTE DE PRÉSENTATION DU GROUPE
  ================================================================== */
  function rendrePresentation() {
    const zone = $("#presentation-texte");
    if (!zone || typeof PRESENTATION === "undefined") return;
    PRESENTATION.forEach(function (paragraphe) {
      const p = document.createElement("p");
      p.textContent = paragraphe;
      zone.appendChild(p);
    });
  }

  /* Photo de groupe : fallback si manquante */
  function preparerPhotoGroupe() {
    const img = document.querySelector('[data-fallback="groupe"]');
    if (!img) return;
    img.addEventListener("error", function () {
      const remp = document.createElement("div");
      remp.className = "photo-remplacement photo-remplacement--large";
      remp.textContent = img.getAttribute("data-label") || "Photo de groupe";
      remp.setAttribute("role", "img");
      remp.setAttribute("aria-label", img.alt);
      if (img.parentNode) img.parentNode.replaceChild(remp, img);
    });
  }

  /* ==================================================================
     2. LES MUSICIENS
  ================================================================== */
  function rendreMusiciens() {
    const grille = $("#grille-musiciens");
    if (!grille || typeof MUSICIENS === "undefined") return;

    MUSICIENS.forEach(function (m) {
      const carte = document.createElement("article");
      carte.className = "carte-musicien";

      const initiale = (m.prenom || "?").trim().charAt(0).toUpperCase();
      const img = imageAvecFallback(
        DOSSIER_MUSICIENS + m.photo,
        "Portrait de " + m.prenom,
        initiale,
        "carte-musicien__photo",
        ""
      );
      /* Cadrage optionnel du visage (voir data/musiciens.js) */
      if (m.cadrage) img.style.objectPosition = m.cadrage;
      carte.appendChild(img);

      const corps = document.createElement("div");
      corps.className = "carte-musicien__corps";

      const h3 = document.createElement("h3");
      h3.className = "carte-musicien__prenom";
      h3.textContent = m.prenom;
      corps.appendChild(h3);

      const inst = document.createElement("p");
      inst.className = "carte-musicien__instrument";
      inst.textContent = m.instrument;
      corps.appendChild(inst);

      if (m.phrase && m.phrase.trim() !== "") {
        const phrase = document.createElement("p");
        phrase.className = "carte-musicien__phrase";
        phrase.textContent = "« " + m.phrase + " »";
        corps.appendChild(phrase);
      }

      carte.appendChild(corps);
      grille.appendChild(carte);
    });
  }

  /* ==================================================================
     3. PROCHAINES DATES
  ================================================================== */
  function rendreConcerts() {
    const liste = $("#liste-dates");
    if (!liste || typeof CONCERTS === "undefined") return;

    /* On garde seulement les concerts d'aujourd'hui ou à venir */
    const aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);

    const aVenir = CONCERTS
      .filter(function (c) { return new Date(c.date) >= aujourdhui; })
      .sort(function (a, b) { return new Date(a.date) - new Date(b.date); });

    if (aVenir.length === 0) {
      const vide = document.createElement("p");
      vide.className = "aucune-date";
      vide.textContent = "Pas de date prévue pour l'instant, revenez bientôt !";
      liste.appendChild(vide);
      return;
    }

    aVenir.forEach(function (c) {
      const d = new Date(c.date);
      const carte = document.createElement("article");
      carte.className = "carte-date";

      /* Pastille jour / mois */
      const jour = document.createElement("div");
      jour.className = "carte-date__jour";
      jour.innerHTML =
        '<span class="carte-date__num">' + d.getDate() + '</span>' +
        '<span class="carte-date__mois">' + MOIS[d.getMonth()] + '</span>';
      carte.appendChild(jour);

      /* Infos */
      const infos = document.createElement("div");
      infos.className = "carte-date__infos";

      const lieu = document.createElement("h3");
      lieu.className = "carte-date__lieu";
      lieu.textContent = c.lieu + (c.ville ? " · " + c.ville : "");
      infos.appendChild(lieu);

      const meta = document.createElement("p");
      meta.className = "carte-date__meta";
      let txt = "À " + c.heure;
      meta.textContent = txt;

      if (c.adresse && c.adresse.trim() !== "") {
        const lien = document.createElement("a");
        lien.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.adresse);
        lien.target = "_blank";
        lien.rel = "noopener";
        lien.textContent = "Voir sur la carte";
        meta.appendChild(document.createTextNode(" · "));
        meta.appendChild(lien);
      }
      infos.appendChild(meta);

      if (c.note && c.note.trim() !== "") {
        const note = document.createElement("span");
        note.className = "badge badge--note";
        note.textContent = "(" + c.note + ")";
        infos.appendChild(note);
      }
      carte.appendChild(infos);

      /* Badge prix */
      const prix = document.createElement("span");
      prix.className = "badge";
      prix.textContent = c.prix;
      carte.appendChild(prix);

      liste.appendChild(carte);
    });
  }

  /* ==================================================================
     4. REPORTAGES (avec galerie + lightbox + vidéos)
  ================================================================== */
  function rendreReportages() {
    const liste = $("#liste-reportages");
    if (!liste || typeof REPORTAGES === "undefined") return;

    const tries = REPORTAGES.slice().sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    });

    tries.forEach(function (ev) {
      const bloc = document.createElement("article");
      bloc.className = "reportage";

      /* En-tête */
      const entete = document.createElement("div");
      entete.className = "reportage__entete";
      entete.innerHTML =
        '<h3 class="reportage__titre"></h3><span class="reportage__date"></span>';
      entete.querySelector(".reportage__titre").textContent = ev.titre;
      entete.querySelector(".reportage__date").textContent = ev.dateTexte;
      bloc.appendChild(entete);

      const photos = ev.photos || [];
      const videos = ev.videos || [];

      /* Galerie photos */
      if (photos.length > 0) {
        const galerie = document.createElement("div");
        galerie.className = "galerie";
        const sources = photos.map(function (p) {
          return DOSSIER_REPORTAGES + ev.dossier + "/" + p;
        });

        photos.forEach(function (p, i) {
          const btn = document.createElement("button");
          btn.className = "galerie__item";
          btn.type = "button";
          btn.setAttribute("aria-label", "Agrandir la photo " + (i + 1) + " – " + ev.titre);
          const img = imageAvecFallback(
            sources[i],
            ev.titre + " – photo " + (i + 1),
            "Photo", "", ""
          );
          btn.appendChild(img);
          btn.addEventListener("click", function () {
            ouvrirLightbox(sources, i, ev.titre);
          });
          galerie.appendChild(btn);
        });
        bloc.appendChild(galerie);
      }

      /* Vidéos (fichier local OU lien YouTube) */
      if (videos.length > 0) {
        const galV = document.createElement("div");
        galV.className = "galerie-videos";
        videos.forEach(function (v) {
          galV.appendChild(construireVideo(v, ev));
        });
        bloc.appendChild(galV);
      }

      /* Aucun média */
      if (photos.length === 0 && videos.length === 0) {
        const vide = document.createElement("p");
        vide.className = "reportage__vide";
        vide.textContent = "Photos et vidéos à venir.";
        bloc.appendChild(vide);
      }

      liste.appendChild(bloc);
    });
  }

  /* Construit un lecteur vidéo : YouTube (iframe) ou fichier local (<video>),
     emballé dans une <figure> pour pouvoir afficher une légende dessous. */
  function construireVideo(v, ev) {
    const figure = document.createElement("figure");
    figure.className = "video-item";
    // Vidéo filmée en portrait : cadre vertical pour éviter les bandes noires.
    if (v.orientation === "portrait") figure.classList.add("video-item--portrait");

    let media;
    if (v.youtube) {
      const id = extraireIdYoutube(v.youtube);
      media = document.createElement("iframe");
      media.src = "https://www.youtube-nocookie.com/embed/" + id;
      media.title = "Vidéo YouTube – " + ev.titre;
      media.loading = "lazy";
      media.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      media.setAttribute("allowfullscreen", "");
    } else {
      media = document.createElement("video");
      media.controls = true;
      media.preload = "none";
      if (v.apercu) media.poster = DOSSIER_REPORTAGES + ev.dossier + "/" + v.apercu;
      const source = document.createElement("source");
      source.src = DOSSIER_VIDEOS + v.fichier;
      media.appendChild(source);
    }
    figure.appendChild(media);

    if (v.legende) {
      const cap = document.createElement("figcaption");
      cap.className = "video-legende";
      cap.textContent = v.legende;
      figure.appendChild(cap);
    }
    return figure;
  }

  function extraireIdYoutube(url) {
    const m = url.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }

  /* ==================================================================
     5. LIGHTBOX (visionneuse photo maison)
  ================================================================== */
  const lightbox = $("#lightbox");
  const lbImage  = $("#lb-image");
  const lbLegende = $("#lb-legende");
  let galerieActuelle = [];
  let indexActuel = 0;
  let declencheur = null;   // pour rendre le focus en fermant

  function ouvrirLightbox(sources, index, titre) {
    galerieActuelle = sources;
    indexActuel = index;
    declencheur = document.activeElement;
    majImageLightbox(titre);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lb-fermer").focus();
    /* Masque les flèches s'il n'y a qu'une photo */
    const seule = sources.length <= 1;
    $("#lb-prec").style.display = seule ? "none" : "";
    $("#lb-suiv").style.display = seule ? "none" : "";
  }
  function majImageLightbox(titre) {
    lbImage.src = galerieActuelle[indexActuel];
    lbImage.alt = (titre || "Photo") + " – " + (indexActuel + 1);
    lbLegende.textContent = (titre || "") + " (" + (indexActuel + 1) + "/" + galerieActuelle.length + ")";
  }
  function fermerLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (declencheur && declencheur.focus) declencheur.focus();
  }
  function photoSuivante() {
    indexActuel = (indexActuel + 1) % galerieActuelle.length;
    majImageLightbox(lbLegende.textContent.split(" (")[0]);
  }
  function photoPrecedente() {
    indexActuel = (indexActuel - 1 + galerieActuelle.length) % galerieActuelle.length;
    majImageLightbox(lbLegende.textContent.split(" (")[0]);
  }

  function brancherLightbox() {
    if (!lightbox) return;
    $("#lb-fermer").addEventListener("click", fermerLightbox);
    $("#lb-suiv").addEventListener("click", photoSuivante);
    $("#lb-prec").addEventListener("click", photoPrecedente);
    /* Clic en dehors de l'image = fermeture */
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) fermerLightbox();
    });
    /* Clavier : Échap ferme, flèches naviguent */
    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") fermerLightbox();
      else if (e.key === "ArrowRight") photoSuivante();
      else if (e.key === "ArrowLeft") photoPrecedente();
    });
  }

  /* ==================================================================
     6. CONTACT + PIED DE PAGE + MENU
  ================================================================== */
  function rendreContact() {
    const mailOk = typeof EMAIL !== "undefined" && EMAIL && EMAIL.trim() !== "";

    /* Bloc contact */
    const zone = $("#contact-mail");
    if (zone) {
      if (mailOk) {
        zone.innerHTML = 'Écrivez-nous à <a href="mailto:' + EMAIL +
          '?subject=' + encodeURIComponent(OBJET_MAIL) + '"></a>';
        zone.querySelector("a").textContent = EMAIL;
      } else {
        zone.innerHTML = 'Adresse mail : <span class="contact__placeholder">[Adresse mail à compléter]</span>';
      }
    }

    /* Pied de page */
    const piedMail = $("#pied-mail");
    if (piedMail) {
      if (mailOk) {
        piedMail.innerHTML = '<a href="mailto:' + EMAIL + '"></a>';
        piedMail.querySelector("a").textContent = EMAIL;
      } else {
        piedMail.textContent = "[Adresse mail à compléter]";
      }
    }

    /* Formulaire : construit un mailto au clic */
    const form = $("#formulaire");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!mailOk) {
          alert("L'adresse mail n'est pas encore renseignée.\n(À compléter dans data/infos.js)");
          return;
        }
        const nom     = $("#f-nom").value.trim();
        const type    = $("#f-type").value;
        const date    = $("#f-date").value;
        const message = $("#f-message").value.trim();

        let corps = "Bonjour,\n\n";
        if (type) corps += "Type d'événement : " + type + "\n";
        if (date) corps += "Date envisagée : " + date + "\n";
        if (message) corps += "\n" + message + "\n";
        corps += "\n";
        if (nom) corps += nom + "\n";

        const lien = "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent(OBJET_MAIL) +
          "&body=" + encodeURIComponent(corps);
        window.location.href = lien;
      });
    }

    /* Réseaux sociaux (affichés seulement si un lien existe) */
    const ul = $("#pied-reseaux");
    if (ul && typeof RESEAUX !== "undefined") {
      const icones = {
        facebook:  '<svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V14h2.6v8h3.6z"/></svg>',
        instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.1.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.1-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.1-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.1 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 10 2.6 10.3 2.6 12s0 2 .1 3.2c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-3.2s0-2-.1-3.2c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 8.1a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4zm6.2-8.3a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0z"/></svg>'
      };
      Object.keys(RESEAUX).forEach(function (nom) {
        const url = RESEAUX[nom];
        if (!url || url.trim() === "") return;
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = url; a.target = "_blank"; a.rel = "noopener";
        a.setAttribute("aria-label", nom.charAt(0).toUpperCase() + nom.slice(1));
        a.innerHTML = icones[nom] || "";
        li.appendChild(a);
        ul.appendChild(li);
      });
    }
  }

  /* Menu hamburger (mobile) */
  function brancherMenu() {
    const burger = $("#burger");
    const menu = $("#menu");
    if (!burger || !menu) return;

    function ouvrir(ouvert) {
      menu.classList.toggle("est-ouvert", ouvert);
      burger.setAttribute("aria-expanded", ouvert ? "true" : "false");
      burger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    }
    burger.addEventListener("click", function () {
      ouvrir(!menu.classList.contains("est-ouvert"));
    });
    /* Un clic sur un lien referme le menu */
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { ouvrir(false); });
    });
  }

  /* Année dans le pied de page */
  function majAnnee() {
    const span = $("#annee");
    if (span) span.textContent = new Date().getFullYear();
  }

  /* ==================================================================
     DÉMARRAGE
  ================================================================== */
  function demarrer() {
    rendrePresentation();
    preparerPhotoGroupe();
    rendreMusiciens();
    rendreConcerts();
    rendreReportages();
    rendreContact();
    brancherLightbox();
    brancherMenu();
    majAnnee();
  }

  /* Lance l'init, que la page soit encore en cours de chargement ou déjà
     prête (robuste si le script s'exécute après DOMContentLoaded). */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", demarrer);
  } else {
    demarrer();
  }

})();
