# Notes de projet

Au fil du projet, pour chaque section : tes choix, ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes, sur **ton** projet ; aucune section vide.

## La maquette

- J’ai fait la maquette mobile (360 px) dans Figma, en français et en anglais : accueil, 5 articles, frise et ses 8 repères, glossaire, galerie de films, autres projets, contact et à propos.
- Pour la direction artistique, je suis parti d’un univers de jeu vidéo : fond sombre, violet, rose et jaune, Space Grotesk pour les titres et IBM Plex Mono pour les petits textes « écran d’ordinateur ».
- J’ai rangé les couleurs, les tailles de texte et les espacements dans des variables Figma (Primitives, Couleurs, Typographie, Espacement).
- Ce qui n’a pas marché : plusieurs pages anglaises avaient des copier-coller oubliés (même légende sous toutes les images, un paragraphe en double dans l’article 5, des mots-clés restés en français). Je les ai repérés au moment de coder et corrigés dans la maquette.
- Ce que j’ai retenu : je fais évoluer la maquette en même temps que le code, pour qu’elle reste fidèle au site. J’ai par exemple ajouté dans Figma les pas d’espacement apparus dans le CSS (12, 20, 32, 40, 80, 96, 128 px).

## Le HTML

- Chaque page a la même base : lien d’évitement, `header` avec le logo et le menu, `main`, puis `footer`.
- J’ai choisi les balises selon le sens : `article` pour chaque article, `ol` pour la frise (l’ordre compte), `dl` pour le glossaire (un terme, une définition), `blockquote` et `figcaption` pour les citations, `cite` pour les titres d’œuvres.
- Pour la frise, j’ai utilisé `details` / `summary` : on lit le résumé de chaque repère et on ouvre le détail si on veut, sans JavaScript.
- Le menu est un `popover` (TP 3). Au départ, il s’ouvrait avec l’ancre `#menu` et `:target`, mais l’adresse de la page changeait et on ne pouvait pas le fermer avec Échap. Avec `popovertarget`, les deux problèmes disparaissent.
- Ce que j’ai retenu : un seul `h1` par page, puis des `h2` et des `h3` qui suivent le plan, sans sauter de niveau.

## Le bilingue

- La version anglaise est dans un dossier `en/`, avec les mêmes noms de fichiers que la version française (`article1.html` → `en/article1.html`).
- Chaque page a le bon `lang` (`fr` ou `en`), une balise `<link rel="alternate" hreflang="…">` vers sa traduction, et un bouton FR / EN qui mène à la même page dans l’autre langue, pas à l’accueil.
- Dans `en/`, les chemins remontent d’un dossier (`../css/style.css`, `../img/…`). Je l’ai vérifié sur chaque page : aucune image ni aucun lien cassé.
- J’ai traduit tous les textes cachés (`alt`, `aria-label`, titre de l’onglet, description) et pas seulement le texte visible.
- Ce qui n’a pas marché : l’article 3 anglais de la maquette est beaucoup plus court que la version française. Je l’ai gardé tel quel pour l’instant.

## Le CSS

- Une seule feuille, `css/style.css`
- Les variables de couleur reprennent les noms de Figma (`--color-ink`, `--color-pink`…), et les blocs utilisent des variables de rôle (`--texte`, `--fond`, `--accent`), comme au CM 7.
- Les polices sont chargées en local avec `@font-face` (6 fichiers `woff2` dans `assets/`), au lieu de Google Fonts.
- Les espacements utilisent une échelle en `rem` (`--space-4` à `--space-128`), les tailles de texte sont en `rem` et les `line-height` sans unité.
- Ce qui n’a pas marché : ma première version du CSS mélangeait tout (px partout, couleurs appelées `--rose` ou `--jaune`, polices Google, hauteurs fixes). Je l’ai reprise étape par étape, un commit par étape, en vérifiant à chaque fois que l’affichage ne changeait pas.
- Ce que je n’ai pas fait : mettre la gouttière sur `main > *` comme au TP 4. Sur mes articles, cela aurait coupé les fonds en pleine largeur ; ma gouttière est gérée par une seule variable, `--marge`.

## L’accessibilité

- Un lien « Aller au contenu » apparaît au premier appui sur Tab.
- Le focus clavier est bien visible (contour jaune de 3 px avec `:focus-visible`).
- Le défilement doux (`scroll-behavior: smooth`) est désactivé si l’utilisateur a demandé moins d’animations dans son système (`prefers-reduced-motion`).
- Les boutons qui n’ont qu’une icône (menu, fermeture, flèche) ont un `aria-label`, et les liens « Lire l’article » ont un texte caché qui précise de quel article il s’agit.
- Les images ont un `alt` qui dit ce qu’elles montrent ; le logo dit où il mène (« retour à l’accueil »).
- J’ai remplacé les hauteurs fixes des petites cases de texte par des `min-height`, pour que le texte ne déborde pas quand on zoome.
- Aucune page ne défile horizontalement à 360 px.

## Le poids des pages

- J’ai converti toutes les images PNG en WebP : c’est le changement qui a le plus allégé le site.
- Les images sous la ligne de flottaison ont `loading="lazy"`, ainsi que les 17 images cachées dans les repères de la frise : elles ne se chargent que si on ouvre le repère.
- Les polices en local pèsent 85 Ko pour les 6 fichiers. Je suis passé de 8 graisses à 6 (CM 9).
- Poids mesurés (HTML + CSS + polices + images de la page) : glossaire et contact environ 120 Ko, un article environ 165 Ko, accueil environ 330 Ko, galerie environ 540 Ko, frise environ 690 Ko si on ouvre tous les repères.
- À améliorer : la galerie et la frise restent les pages les plus lourdes à cause des affiches de films et des photos.

## Le JavaScript

- Un seul fichier, `js/script.js`, sur l’article 2 et la galerie. Sans JavaScript, le site marche quand même.
- **Carrousel de la frise** : les boutons ← → font défiler d’un repère avec `scrollBy` et `clientWidth` (logique du devoir Carrousel). Ils sont cachés (`hidden`) tant que le script ne tourne pas.
- **Visionneuse de la galerie** : un clic sur une affiche l’ouvre en entier dans un `<dialog>` (`showModal()`), avec « précédent », « suivant » et « fermer » ; le modulo `%` fait boucler les films. Sans JavaScript, le lien ouvre l’image seule.
- Boutons avec `aria-label`, fermeture avec Échap, défilement immédiat si l’utilisateur a demandé moins d’animations.
- Inspiré du projet d’un camarade, adapté à mon site.
