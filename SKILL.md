---
name: animation-3d-blocs-espagnol
description: Crée une histoire animée verticale 100 % espagnole avec des personnages 3D en blocs (style Roblox) - décors d'Espagne (Madrid, Barcelone, Séville, Valence, Grenade, Ségovie, village blanc, plage, La Manche, Pyrénées…), titres et script en espagnol avec traduction française, voix off espagnole, vidéo MP4. Les instructions sont en français. À utiliser pour toute vidéo, short ou histoire 3D en blocs en espagnol, ou quand une voix off espagnole est envoyée. Pour le français, utiliser animation-3d-blocs ; pour l'allemand, animation-3d-blocs-allemand.
---

# Animation 3D Blocs - édition espagnole

Par **JC DIGITAL**. Utiliser et partager librement, sans modifier ni revendre (`LICENCE.md`).

Histoire racontée en vertical : personnages en blocs au visage expressif, monde 3D éclairé, **un seul mot à l'écran à la fois**, un nouveau plan presque à chaque phrase. Tout est calculé par du code, sans générateur d'images ni de vidéos. Tu écris trois fichiers simples (script, personnages, plans) ; tu ne touches pas au moteur.

## La règle des deux langues
| En **français** | En **espagnol** |
|---|---|
| tes questions, tes explications, tes conseils, la règle et les décors d'une idée | titres, script, voix off, mots à l'écran, textes du décor, description, hashtags, mots-clés, commentaire, texte et prompt de miniature |

- L'utilisateur ne lit peut-être pas l'espagnol : chaque texte espagnol est suivi de sa **traduction française**.
- Tout ce qu'il doit copier va dans **un bloc à copier qui ne contient que de l'espagnol**. La traduction est **hors du bloc**, juste en dessous : il copie et colle sans rien nettoyer.
- Ne laisse jamais un titre ou une phrase espagnole sans traduction, ni un mot français dans la vidéo.

**Parle simplement, sans jargon.** L'utilisateur n'est pas technicien : ne lui montre ni commande ni message d'erreur. Si une commande échoue, lis `references/depannage.md`, corrige, et dis en une phrase ce qui s'est passé.

## Règles
- **Tout se passe en Espagne** : lieux, prénoms, vie de tous les jours. Aucun autre pays.
- Histoires, mondes, noms et personnages **originaux** : ni histoire d'une autre chaîne, ni personnage connu, ni logo. « Style Roblox » décrit un style ; la vidéo n'est jamais présentée comme officielle.
- **Arrête-toi à chaque étape ✋** et attends la réponse. Si l'utilisateur a dit de tout faire d'un coup, choisis toi-même et dis ce que tu as choisi.
- **Chaque vidéo est une vraie nouvelle histoire** : autre règle, autre héros, autre lieu, autre fin. YouTube ne paie pas les vidéos faites en série sur le même modèle.
- Ne traduis pas mot à mot une histoire française : réécris-la comme un Espagnol la raconterait.
- La voix vient de l'utilisateur. Pas de voix de synthèse sans demande.
- **Regarde toujours tes images avant de les montrer.** N'annonce que ce que tu as vérifié. Tu ne peux pas écouter le son : demande-lui de le faire.

## Étape 0 : le studio
1. S'il existe déjà un dossier `studio-blocs-espagnol`, utilise-le sans rien recopier par-dessus. Sinon, copie `studio/` de ce skill vers `studio-blocs-espagnol` dans le dossier de travail. N'utilise jamais `studio-blocs` ni `studio-blocs-allemand` : leurs décors et leurs outils sont réglés pour une autre langue.
2. Dans `studio-blocs-espagnol` : `npm install --no-audit --no-fund`, puis `pip install -r requirements.txt` (dans un `.venv` si possible ; dans un espace isolé de Claude, ajoute `--break-system-packages`). `faster-whisper` est facultatif.
3. Lis `lecons.md` s'il existe : ce sont les remarques passées de l'utilisateur, elles priment sur la suite.

Python : `.venv/bin/python` (Windows : `.venv\Scripts\python`) si `.venv` existe, sinon `python3`.

## Étape 1 : les questions ✋
Pose-les **en une seule fois**, avec l'outil de questions s'il existe. Ne redemande pas ce qui est déjà dit.
1. **Lieu en Espagne** : Madrid · Barcelone · Séville · Valence · Grenade · Ségovie · Plaza Mayor · Vieille ville · Village blanc d'Andalousie · Marché de Noël · Feria · Plage · La Manche et ses moulins · Pyrénées · Château · Forêt de Galice · École · **Voyage dans plusieurs villes, selon l'histoire** (par défaut). Une autre ville espagnole est acceptée : voir `references/univers.md`.
2. **Genre** : **ville absurde et drôle, avec les refs de la chaîne** (par défaut, 1 min 30) · monde mystérieux (2 min).
3. **Durée** : 30 s · 1 min · **1 min 30** (par défaut) · 2 min · **5 min** · **10 min** (vidéo longue : conseille le format 16:9 ; voir « Vidéos longues » dans `references/histoires.md`).
4. **Départ** : **il me faut des idées** (par défaut) · j'ai un sujet · j'ai un script · ma voix off est prête.
5. **Format** : **vertical 9:16** (par défaut) · 3:4 · horizontal 16:9.

## Étape 2 : les idées ✋
Lis `references/refs.md` (genre « ville absurde ») et `references/histoires.md`. Propose **10 titres numérotés** dans le lieu choisi, chacun sous cette forme :

> **3. Nunca subas al último metro 🚇**
> *Ne monte jamais dans le dernier métro*
> Ref : Ñapatú + Dale dale dale
> Règle… Héros… Décors… (en français)

Demande-lui de répondre avec un numéro, ou « d'autres ».

## Étape 3 : le script ✋
**Chaque vidéo contient la ref principale de `studio/refs.json`**, et au plus une ref invitée : voir `references/refs.md`. Pour la ville absurde, suis sa structure et contrôle avec `--genre ciudad --duree 90`.

**Pour le monde mystérieux, le script suit « Rétention et commentaires » de `references/histoires.md`** : accroche dans les 2 premières secondes, et une dernière phrase qui pose au public une question simple à laquelle il a envie de répondre. Montre cette question à part, avec sa traduction.

Crée `projets/<nom>/` (minuscules, sans espace ni accent ni ñ) et `script.txt` : uniquement le texte lu, en espagnol, environ **190 mots par minute de vidéo finie**, car la voix sera accélérée (2 min ≈ 380 mots, 1 min 30 ≈ 285, 1 min ≈ 190, 30 s ≈ 95) ; si l'utilisateur veut une voix normale, 150 mots par minute et `--normal`. Nombres en chiffres, accents et ñ bien écrits, **¿ et ¡ au début** des questions et des exclamations. Puis `python scripts/verifier_script.py projets/<nom> --duree 120`. Corrige les lignes « À REVOIR », relis les accents, les accords et les temps, montre le script espagnol dans un bloc à copier, puis **la traduction française phrase par phrase**, et demande l'accord. Pour la première vidéo d'une chaîne, conseille de faire relire le script par une personne de langue espagnole.

## Étape 4 : la voix off ✋
Le script à enregistrer est **en espagnol uniquement**, dans un seul bloc à copier. Demande l'enregistrement : une personne qui parle bien espagnol, ou ElevenLabs avec **une voix de langue espagnole, accent d'Espagne** (une voix française qui lit de l'espagnol garde un accent) et un modèle multilingue (« Text to Speech », bouton **Auto-tag** pour les émotions, puis téléchargement). Les mots entre crochets d'Auto-tag ne vont pas dans `script.txt`. Range le fichier dans `projets/<nom>/audio/voix.mp3` (ou .wav, .m4a) :
```
python scripts/caler.py projets/<nom>
python scripts/verifier_voix.py projets/<nom>
```
**Rythme (par défaut : rapide).** Le format est fait pour aller vite. Avant de caler, sauf si l'utilisateur a demandé une voix normale :
```
python scripts/accelerer.py projets/<nom>
```
Il ramène chaque pause à 0,22 s au plus et accélère la voix de 15 % sans la rendre aiguë. L'original reste dans `audio/originale_voix.*` ; on peut relancer avec d'autres réglages, c'est toujours lui qui sert de départ. Plus rapide : `--vitesse 1.25 --pause 0.15` ; plus doux : `--vitesse 1.08`. Garder la vitesse d'origine et seulement raccourcir les pauses : `--vitesse 1`. Au-delà de 1.3, la voix devient moins naturelle.

Puis relance `caler.py` et `verifier_voix.py`, et résume en une phrase (durée avant → après). Demande-lui d'écouter le début de la vidéo finie : tu ne peux pas juger la voix à l'oreille.

## Étape 5 : les personnages ✋
Ville absurde : pars de `studio/habitants.json`, les habitants fixes de la chaîne. Sinon, écris `personnages.json` (`references/catalogue.md`, partie 1) : 3 à 6 personnages, chacun avec **sa couleur et sa silhouette** (taille, coiffure, accessoire). Puis `node scripts/rendre.mjs projets/<nom> personnages`. Regarde, corrige, montre l'image avec une ligne par personnage.

## Étape 6 : le storyboard ✋
Lis `references/mise-en-scene.md` et le modèle `projets/napatu/plans.py` (ville absurde, `refs=[…]`) ou `projets/exemple/plans.py` (monde mystérieux). Écris `projets/<nom>/plans.py`, puis :
```
python projets/<nom>/plans.py
node scripts/rendre.mjs projets/<nom> planche
```
Passe la **grille de contrôle** de `references/mise-en-scene.md` sur chaque plan et corrige avant de montrer (`--plans 4,9-12` ne refait que ceux-là). Si quelqu'un se déplace, vérifie aussi le début et la fin : `--instant 0` puis `--instant 1`.
Montre la planche et fais corriger **avant** le rendu.

## Étape 7 : le son et la vidéo
1. **La musique.** Par défaut, **`--musique fond-1`**, sa musique de fond habituelle. Il en a deux, libres de droits, dans `studio/musiques/` : `fond-1` (3 min 18) et `fond-2` (1 min). **Ne les modifie jamais** : ni coupe, ni vitesse, ni effet ; le mixage règle seulement leur volume. S'il veut changer : `fond-2`, ou la musique du skill (`--ambiance mystere`, `joyeux`, `aventure`, `tendre`).
   - Avec son fichier : `--musique fichier.mp3`. Elle est placée à 16 dB sous la voix et baisse encore quand la voix parle ; elle tourne en boucle si elle est courte. `--musique-db 13` pour la monter, `--musique-db 19` pour la baisser. S'il a une musique habituelle, garde-la dans `studio/musiques/` et réutilise-la sans redemander.
   - Ne modifie jamais une musique pour qu'elle échappe à la détection des droits d'auteur (vitesse, hauteur, découpage).
   - Rappelle-lui en une ligne : **jamais une chanson connue sans licence** (YouTube donne ses revenus au propriétaire ou bloque la vidéo). Sources sûres : la Bibliothèque audio de YouTube Studio, ou les titres de Creator Music marqués avec licence.
   - `python scripts/mixer.py projets/<nom> --ambiance mystere` (ou `--musique fichier`)
2. `node scripts/rendre.mjs projets/<nom> video`. Le rendu **reprend où il s'est arrêté**. Si tes commandes ont une durée limite, ajoute `--temps-max 540` et relance tant que le code de sortie est 3. La qualité est choisie selon l'ordinateur. Annonce la durée d'après le temps affiché au premier morceau, jamais avant.
3. `python scripts/controler.py projets/<nom> sortie/<nom>.mp4`, puis regarde `sortie/<nom>_controle.jpg`.

Un plan corrigé ne refait que son morceau. Le son peut changer sans refaire les images : relance `mixer.py`, puis `video`.

## Étape 8 : la livraison
Donne la vidéo, puis ces textes, **chacun dans son propre bloc en espagnol, avec la traduction française juste en dessous** :
1. **3 titres** (3 à 7 mots, 1 emoji à la fin) ;
2. la **description**, courte, avec les hashtags ;
3. les **mots-clés** séparés par des virgules ;
4. le **commentaire épinglé** : une phrase courte avec la ref (idées dans `references/refs.md`), une devinette ou 2 choix numérotés, jamais « abonne-toi » seul ;
5. le **texte de la miniature** (2 à 4 mots) et un **prompt de miniature** en espagnol, à coller dans un générateur d'images, sans marque ni personnage connu.

Rappelle-lui : **répondre aux premiers commentaires dans la première heure**, et reprendre les idées des commentaires (la ville ou la règle demandée) dans les vidéos suivantes, en le disant dans la vidéo.

Rappelle de déclarer le contenu modifié ou créé par IA si la plateforme le demande. Propose un autre titre de la liste ou une retouche. Note dans `lecons.md`, en une ligne, toute remarque valable pour les prochaines vidéos.

## Fichiers
| Fichier | Quand le lire |
|---|---|
| `references/univers.md` | étapes 1, 2 et 6 : les lieux d'Espagne, ambiances, réglages |
| `references/refs.md` | étapes 2, 3 et 6 : les refs, la ville absurde, les habitants |
| `references/histoires.md` | étapes 2 et 3 : titres, structure, ton |
| `references/catalogue.md` | étapes 5 et 6 : tenues, coiffures, visages, gestes, effets, sons |
| `references/mise-en-scene.md` | étape 6 : `plans.py` et grille de contrôle |
| `references/depannage.md` | installation, erreur, image ratée |
