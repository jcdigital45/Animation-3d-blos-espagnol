# Catalogue

1. Personnages · 2. Visages · 3. Gestes · 4. Effets et objets · 5. Sons

## 1. Personnages (`personnages.json`)
```json
{ "lucia": { "peau": "#e4bd98", "taille": 0.9, "coiffure": ["couettes", "#8a4a24", "#f4c838"],
           "haut": { "motif": "salopette", "couleur": "#f6d04a", "couleur2": "#3a6ab8" },
           "bas": { "couleur": "#3a6ab8" }, "chaussures": "#d8402e",
           "accessoires": ["lunettes", ["sac", "#c8402a"]] } }
```
Noms en minuscules, sans accent ni ñ (`munoz`). Couleurs de cheveux : blond `#d8a850`, `#e0c070` · châtain `#8a5a34` · roux `#c8622a` · brun `#4a2e20` · noir `#17120f` · gris `#d8d8dc`. Couleurs `#rrggbb`.

| Champ | Choix |
|---|---|
| `peau` | clair `#f0d0b0`, `#e4bd98` · mat `#d7a07c`, `#c98f66` · brun `#a56c42`, `#8f5c3a` · foncé `#7a4c2e`. Pas plus foncé : le visage se lirait mal la nuit |
| `taille` | enfant 0.85 à 0.92 · adulte 1 · grand 1.1 |
| `coiffure` | `courte`, `raie`, `carre`, `longue`, `queue`, `couettes`, `chignon`, `afro`, `boucles`, `pics`, `crete`, `tresses`, `chauve` · `foulard`, `voile`, `bonnet`, `casquette`, `chapeau` (3e couleur = ruban ; noir et ruban rouge : chapeau andalou), `casque_chantier`, `couronne` |
| `haut.motif` | `uni`, `rayures` (+ `bandes`), `carreaux`, `pois`, `flamenca` (robe de feria à pois ; `couleur2` = pois, `couleur3` = châle et volants ; ajoute `"manches": {"longueur": 0.5}` et `"jupe": {"longueur": 0.95}` **sans couleur**, pour garder les pois et les volants), `chaleco` (gilet sur chemise blanche, ceinture de tissu ; `couleur2` = ceinture, ajoute `"manches": {"longueur": 1, "couleur": "#fbf8f0"}`), `chemise`, `veste`, `costume`, `manteau`, `salopette`, `combinaison`, `robe_royale`. `couleur2` = motif, broderie, boutons ou T-shirt |
| `manches` | `longueur` 0 à 1 · `couleur` · `gants` (couleur) |
| `bas` | `couleur`, `longueur` (moins de 1 = short), `motif` |
| `jupe` | `longueur` 0.4 à 1, `couleur` : jupe, robe |
| `accessoires` | `lunettes`, `barbe`, `sac`, `collier`, `cape`, `echarpe`, `fleur_cheveux` (avec `chignon`), avec une couleur au choix |

Le héros porte une couleur vive que personne d'autre n'a. On doit reconnaître chacun à sa silhouette.

## 2. Visages
`parle` raconter · `joie` · `rire` · `content` · `doux` · `fier` · `malin` · `regle` énoncer l'interdit · `fache` · `rage` · `inquiet` · `nerveux` · `panique` · `choc` · `sidere` · `vide` yeux noirs, inquiétant · `triste` · `pleure` · `degout` · `blase` · `pense` · `emerveille` · `amoureux` · `dort`

Clignements, respiration et bouche qui parle sont automatiques. Planche : `node scripts/rendre.mjs projets/<nom> visages`.

## 3. Gestes
`ecarte` · `main_levee` · `montre_haut` · `montre` (devant soi) · `bras_leves` · `salue` · `tend` · `presente` · `lance` · `pense` · `facepalme` · `hanches` · `applaudit` · `fete` · `danse` · `tremble` · `abattu` · `saute` · `assis` · `a_terre`. Gestes de refs : `napatu` (main en l'air, coup de hanche) · `bote` (dribble) · `chulo` (bras croisés, hoche la tête) · `ailes` · `trompete` · `robot`. Pour marcher ou courir : `vers=`.

Objets en main (`tient="cle"` ou `["cle", "#c0c0c0"]`) : `cle`, `livre`, `telephone`, `fleur`, `torche`, `baton`, `epee`, `lance`.

## 4. Effets : `effet("nom", réglage=…)`
| Nom | Réglages utiles |
|---|---|
| `lucioles`, `petales`, `confettis`, `bulles`, `braises`, `flocons` | `nombre`, `taille`, `couleur`, `boite`, `centre`, `vitesse` |
| `etincelles` | `pos`, `debut` (mot ou image), `rayon`, `couleurs` : apparition, magie |
| `flamme` | `pos`, `taille`, `lumiere` |
| `fumee`, `poussiere` | `pos`, `couleur`, `haut`, `large`, `force` |
| `nuage` | petit nuage de pluie : `pos` (0, 7.6, 0), `debut`, `pluie=False` ; `suit=0` suit le 1er personnage |
| `pluie` · `eclair` (`debut`) | avec l'ambiance `PLUIE` ou `NUIT_BLEUE` |
| `rayon` | faisceau de lumière : `pos`, `couleur`, `rayon`, `debut` |
| `meteores` | `nombre`, `de`, `vitesse`, `taille` |
| `ballon` | rebondit avec le geste `bote` : `pos` (-1.5, 0, 1.3), `debut`, `couleur` |
| `eau` | `pos`, `surface` (largeur, longueur), `fond`, `clair` |

Place les étincelles à côté ou derrière un visage (z plus petit), jamais devant.

`objets=[objet("boite", (x, y, z), (l, h, p), "#8a5a34"), objet("boule", (0, 6, 0), (1,), "#ffe14a", lueur=2, flotte=True)]`. Formes : `boite`, `tube` (rayon, hauteur), `boule` (rayon), `cone` (rayon, hauteur), `anneau` (rayon, épaisseur). `tourne=(x, y, z)` en degrés, `flotte=True` pour un objet magique.

## 5. Sons
Ponctuation : `pop_doux`, `pop`, `pop_grave`, `pop_cloche`, `clic`, `souffle_court`, `souffle`, `souffle_long`, `fouet`, `transition`, `montee` (1,8 s), `montee_peur` (5 s), `choc`, `pas`, `horloge`, `argent`, `revelation`, `magie`, `boing`, `rate`, `porte`.
Monde : `feu`, `pluie`, `pluie_forte`, `tonnerre`, `goutte`, `plouf`, `vapeur`, `foule_joie`, `foule_panique`.

- Début du plan : `"transition"`. Sur un mot : `("llave", "pop")`. Réglé : `("puerta", "porte", {"db": -6})`.
- Fond pendant tout le plan : `{"son": "pluie", "fond": True, "db": -4}`.
- Une montée **finit** sur la révélation : `{"son": "montee", "avant": 1.8}` sur le plan de la révélation.
- Environ un son par plan, jamais deux fois de suite le même. L'utilisateur peut ajouter ses `.wav` dans `sons/`.
