/* ===== Thème clair / sombre ===== */
(function () {
  var CLE = 'et-theme';
  var racine = document.documentElement;
  var bouton = document.getElementById('theme-toggle');

  // Applique le thème et met à jour le bouton
  function appliquer(theme) {
    racine.setAttribute('data-theme', theme);
    if (bouton) {
      bouton.textContent = theme === 'dark' ? '☀' : '☾'; // icône de l'action possible
      bouton.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }

  // Thème initial : déjà posé par le script du <head> (localStorage ou prefers-color-scheme)
  appliquer(racine.getAttribute('data-theme') || 'dark');

  if (bouton) {
    bouton.addEventListener('click', function () {
      var nouveau = racine.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      appliquer(nouveau);
      localStorage.setItem(CLE, nouveau); // sauvegarde du choix
    });
  }
})();

/* ===== Rendu de la grille (uniquement sur index.html) ===== */
(function () {
  var grille = document.getElementById('grid');
  if (!grille || typeof CATEGORIES === 'undefined') return;

  // Crée l'icône d'un lien : image (favicon) ou lettre de secours
  function creerIcone(lien) {
    var pastille = document.createElement('span');
    pastille.className = 'icon';
    var icone = (lien.icon || '').trim();
    var lettre = (icone && !/^https?:\/\//i.test(icone) ? icone : lien.name).charAt(0).toUpperCase();
    var src = '';

    if (/^https?:\/\//i.test(icone)) {
      src = icone;                                   // URL d'icône fournie
    } else if (!icone) {
      try {                                          // favicon déduit de l'URL du lien
        src = 'https://www.google.com/s2/favicons?domain=' + new URL(lien.url).hostname + '&sz=32';
      } catch (e) { /* URL invalide → lettre */ }
    }

    if (src) {
      var img = document.createElement('img');
      img.src = src;
      img.alt = 'Logo ' + lien.name;                 // accessibilité
      img.loading = 'lazy';
      img.onerror = function () {                    // échec de chargement → lettre
        img.remove();
        pastille.textContent = lettre;
      };
      pastille.appendChild(img);
    } else {
      pastille.textContent = lettre;
      pastille.setAttribute('aria-hidden', 'true');
    }
    return pastille;
  }

  // Construit une carte de catégorie
  function creerCarte(cat) {
    var carte = document.createElement('section');
    carte.className = 'card' + (cat.span === 2 ? ' span-2' : '');

    var titre = document.createElement('h2');
    titre.textContent = cat.name;
    carte.appendChild(titre);

    var liste = document.createElement('ul');
    liste.className = 'links';

    (cat.links || []).forEach(function (lien) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = lien.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', lien.name);
      a.appendChild(creerIcone(lien));

      var texte = document.createElement('span');
      texte.className = 'label';
      texte.textContent = lien.name;
      a.appendChild(texte);

      li.appendChild(a);
      liste.appendChild(li);
    });

    carte.appendChild(liste);
    return carte;
  }

  CATEGORIES.forEach(function (cat) { grille.appendChild(creerCarte(cat)); });
})();
