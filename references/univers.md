# L'univers : l'Espagne

**Tout se passe en Espagne.** Aucun autre pays, aucun décor neutre : chaque plan doit montrer un lieu que le public espagnol reconnaît. Si l'utilisateur demande un autre pays, rappelle-lui que cette édition est faite pour une chaîne en espagnol avec des décors d'Espagne, et propose `animation-3d-blocs` pour le reste.

Dans tous les décors, le sujet se place près de (0, 0), la caméra est devant (+z), le lieu s'étend vers le fond (−z). Le couloir entre x = −8 et 8 est libre. Un personnage mesure 5,3. Les caméras de base regardent un peu vers la gauche : les monuments y sont placés.

| Lieu (nom à dire à l'utilisateur) | Décor | Foule | Ambiances conseillées |
|---|---|---|---|
| **Madrid** : Puerta de Alcalá, immeuble à coupole, platanes | `madrid` | `calle` | `GRAND_JOUR`, `NUIT_BLEUE` |
| **Métro** : quai carrelé, train bleu et blanc | `metro` | `calle` | `INTERIEUR`, `INTERIEUR_NUIT` |
| **Barcelone** : Sagrada Família, immeubles colorés à balcons | `barcelona` | `calle` | `GRAND_JOUR`, `SOIR_DORE`, `PLUIE` |
| **Séville** : Giralda, orangers, maisons blanches et ocre | `sevilla` | `calle`, `feria` | `GRAND_JOUR`, `SOIR_DORE`, `NUIT_BLEUE` |
| **Valence** : Torres de Serranos, palmiers, orangers | `valencia` | `calle` | `GRAND_JOUR`, `MATIN_ROSE` |
| **Grenade** : Alhambra sur sa colline, Sierra Nevada, ruelle blanche | `granada` | `pueblo` | `GRAND_JOUR`, `NUIT_BLEUE` |
| **Ségovie** : aqueduc romain, terrasses de café | `segovia` | `calle` | `GRAND_JOUR`, `NUIT_BLEUE` |
| **Plaza Mayor** : arcades, horloge, parasols | `plaza` | `calle`, `pueblo` | `GRAND_JOUR`, `NUIT_BLEUE` |
| **Vieille ville** : ruelle à balcons fleuris, porte à horloge | `casco` | `pueblo` | `GRAND_JOUR`, `SOIR_DORE` |
| **Village blanc d'Andalousie** : maisons à la chaux, clocher, oliviers | `pueblo` | `pueblo` | `GRAND_JOUR`, `SOIR_DORE` |
| **Marché de Noël** : stands, grand arbre de lumières | `navidad` | `invierno` | `NUIT_BLEUE` |
| **Feria** : grande roue, manège, casetas à rayures, lampions | `feria` | `feria` | `GRAND_JOUR`, `NUIT_BLEUE` |
| **Pyrénées** : village de pierre, clocher roman, vaches, sommets | `montana` | `pueblo`, `invierno` | `GRAND_JOUR`, `MATIN_ROSE` |
| **Alcázar** : château aux toits pointus sur son rocher | `alcazar` | aucune | `GRAND_JOUR`, `NUIT_BLEUE`, `MAGIE` |
| **Château fort** : cour, herse, torches | `castillo` | `castillo` | `SOIR_DORE`, `NUIT_BLEUE` |
| **Forêt de Galice** : grands hêtres, fougères, hórreo (grenier sur pilotis) | `bosque` | aucune | `GRAND_JOUR`, `NUIT_BLEUE` ; `MAGIE` + `"magique": true` |
| **Plage** : parasols, transats, chiringuito, phare | `playa` | `calle`, zone jusqu'à z = −28 (la mer commence après) | `GRAND_JOUR`, `SOIR_DORE` |
| **La Manche** : moulins blancs, vignes, coquelicots | `mancha` | `pueblo` | `GRAND_JOUR`, `SOIR_DORE` |
| **Quartier** : immeubles de brique, stores verts, voitures | `barrio` | `calle` | `MATIN_ROSE`, `SOIR_DORE` |
| **Grande ville moderne** : tours de verre, autobus | `ciudad` | `calle` | `SOIR_DORE`, `NUIT_BLEUE` |
| **Salon** | `salon` | aucune | `INTERIEUR` ; `INTERIEUR_NUIT` + `"nuit": true` |
| **École** : cour, classe | `patio`, `aula` | `colegio` | `GRAND_JOUR` ; `INTERIEUR` |

Une histoire de 2 minutes a besoin d'au moins 4 lieux ou ambiances ; le même décor de jour, au soir et de nuit compte pour trois. Deux façons de construire : **une seule ville** (sa place, son métro, son école, un salon), ou **un voyage** d'une ville à l'autre.

Pour montrer un monument en entier : `large(0, -4, 8, dist=24, vise=5.6)`. En plan `haute`, son sommet sort de l'image. `SOIR_DORE` voile les monuments lointains (Alhambra) : garde le jour ou la nuit pour les présenter.

## Réglages
| Décor | Réglages |
|---|---|
| tous | `graine` (autre disposition) |
| villes, villages, `alcazar`, `castillo`, `bosque`, `feria` | `nuit: true` · villes : `allume` (0 à 1, fenêtres éclairées), `eteint: true` (panne : boutiques éteintes) |
| `madrid` | `puertaX`, `puertaZ`, `cupulaX` |
| `barcelona` · `sevilla` · `valencia` | `templeX` · `giraldaX`, `fuenteX` · `torresX` |
| `granada` · `segovia` | `alhambraX` · `acueductoX`, `acueductoZ` |
| `plaza` | `mur` (couleur des façades), `relojX`, `banderines: true` (fanions de fête) |
| `casco` | `murs: [couleurs]`, `fuenteX`, `puertaX`, `puertaZ`, `banderines: true` |
| `pueblo` | `iglesiaX`, `fuenteX`, `banderines: true` |
| `navidad` | déjà de nuit · `nieve: true` (sol et toits enneigés) · `chute: true` (neige qui tombe) · `arbolX` |
| `feria` | `noriaX` |
| `metro` | `station: "Sol"`, `direccion: "Norte"`, `carreaux` et `train` (couleurs), `trainZ`, `arrive: true` (le train entre en gare), `train: false` (quai vide) |
| `montana` | `hiver: true` (tout sous la neige), `chute: true`, `iglesiaX` |
| `alcazar` | `castilloX`, `rioX` |
| `castillo` | `pierre`, `banniere`, `embleme`, `toit` (couleurs) · `tapis: false` · `torches: false` |
| `bosque` | `magique: true` · `horreo: false` · `horreoX` |
| `playa` | `faroX`, `chiringuitoX`, `chiringuito: false` |
| `mancha` | `molinoX` |
| `barrio` | `toldos` (couleur des stores) |
| `patio` | `texte: "Colegio"`, `drapeau: [couleurs]`, `mur`, `bas`, `toit` |
| `aula` | `tableau: "texte\nsur 2 lignes"` · `tables: false`. Pièce : x de −16 à 16, z de −12 à 20 |
| `salon` | `mur`, `bas`, `rideaux`, `canape` · `fenetreX` · `table: [x, z]`. Pièce : x de −17 à 17, z de −12 à 20 |

**Tout texte visible est en espagnol** : `station`, `direccion`, `tableau`, `texte`, `badge`.

## Ambiances
`GRAND_JOUR` soleil et nuages · `MATIN_ROSE` doux · `SOIR_DORE` coucher de soleil, émotion · `NUIT_BLEUE` lune et étoiles, visages lisibles · `NUIT_FEU` danger · `PLUIE` gris (ajoute l'effet `pluie`) · `MAGIE` violet · `INTERIEUR` · `INTERIEUR_NUIT`.

Parcours qui marche : jour pour le monde, soir pour le doute, nuit pour la bascule et la catastrophe, jour pour la fin.

## Une ville qui n'est pas dans la liste
Pars du décor le plus proche, et dis-le : Salamanque = `plaza` ou `casco` ; Tolède, Cáceres, Saint-Jacques-de-Compostelle = `casco` ; Cordoue, Ronda, Cadix = `pueblo` ; Malaga, Alicante, Majorque = `playa` ou `valencia` sans les tours (`"torresX": 400`) ; Bilbao, Saragosse = `ciudad` ou `barrio` ; Asturies, Pays basque, Navarre = `bosque` ou `montana`. Ne nomme jamais une ville devant le monument d'une autre. Pour un monument absent, ajoute une fonction `(c) => {…}` inscrite dans `LIEUX` de `moteur/decors.js`, avec les pièces prêtes (`maisons`, `arcade`, `arbre`, `oranger`, `palmier`, `panneau`, `fanions`…) et `c.r()` au lieu de `Math.random()`.

## Des gens d'aujourd'hui
L'Espagne actuelle est variée : mélange peaux, âges, coiffures et prénoms. La robe `flamenca` et le `chaleco` servent à la feria et à l'Andalousie, pas à toute l'Espagne. Évite les clichés : corridas, castagnettes partout, gens paresseux. Ni politique, ni guerre civile, ni question d'indépendance, même en arrière-plan.
