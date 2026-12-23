# Les refs : les mots que le public répète dans les commentaires

Une **ref** est un mot bizarre, avec son geste et son bruit, que personne n'explique. Ceux qui la connaissent se sentent complices, les autres demandent ce qu'elle veut dire : les deux commentent. À la longue, le public vient pour la ref et la réclame quand elle manque.

La liste est dans `studio/refs.json` (mot, geste, bruit, sens). `principale` est la ref de la chaîne.

## Les deux sortes
| | Rôle | Exemples |
|---|---|---|
| **La ref de la chaîne**, inventée par nous | dans **toutes** les vidéos, toujours le même mot, le même geste | `Ñapatú` |
| **La ref invitée**, déjà connue du public | 1 par vidéo au plus, elle change | `Dale dale dale` (il s'entraîne dur pendant que les autres s'amusent), `¿Y si sí?` (et si ça marchait ?), `Y la queso` (je suis comme ça, tant pis) |

- **Ne change pas la ref principale avant 15 à 20 vidéos** : c'est la répétition qui la fait entrer dans les têtes. Si l'utilisateur en veut une autre, il choisit parmi celles « à nous » de `refs.json`, ou une nouvelle.
- Une ref invitée vieillit en quelques semaines. Avant d'en ajouter une, cherche sur le web si elle est encore vivante **en Espagne**, d'où elle vient et si elle a un sens choquant.
- `¿Y si sí?` vient du Mexique et `Y la queso` circule dans plusieurs pays (vérifiés le 23 décembre 2026) : elles marchent aussi avec le public d'Amérique latine. Évite `Anotop At`, partout en ce moment : c'est un mème politique.
- On emprunte le **mot** d'un mème, jamais le son, la voix, le personnage ni l'histoire du créateur d'origine.

## Comment l'écrire
- Dans la 1re ou la 2e phrase, puis environ **7 fois par minute**, seule entre deux points : « ¿La panadera? Ñapatú. »
- **Ne l'explique jamais**, ni dans la vidéo, ni dans la description, ni dans les réponses aux commentaires. Le héros peut demander ce que c'est : tout le monde rougit ou change de sujet.
- Elle ne se conjugue pas : « Cuanto más Ñapatú, más … », « Yo nunca Ñapatú. »
- À chaque vidéo elle joue un autre rôle : salut, monnaie, sport, examen, élection, maladie, mot de passe, langue du chien, héritage…
- Elle revient dans la dernière phrase, pour la chute.
- **Jamais de sens sexuel.** Le comique vient de l'absurde. Des enfants regardent ce style d'images, et la publicité peut être limitée. Le héros de ces histoires est un adulte (`pablo`).

## Inventer une nouvelle ref
3 syllabes environ, facile à crier, à écrire et à refaire avec le corps, avec un son drôle en espagnol (ña, pum, plás, tururú, plún) et l'accent sur la dernière syllabe. Cherche-la sur le web : ni marque, ni insulte, ni mot gênant **dans un autre pays hispanophone** (le même mot peut être innocent à Madrid et vulgaire à Mexico). Ajoute-la dans `refs.json` avec un geste existant. **Demande à une personne de langue espagnole** ce que le mot lui évoque avant de l'adopter.

## Dans la vidéo : automatique
```python
H = Histoire("projets/<nom>", refs=["Ñapatú", "Dale dale dale"], forts=[…])
```
Chaque fois que la voix dit la ref, **tous les personnages du plan et la foule font le geste**, le bruit part et le mot s'affiche en jaune. `sans_ref=True` dans `P(…)`, dans une foule ou dans `H.plan` l'empêche (le héros qui n'y arrive pas, la ville qui se tait).
- Donne-lui son propre plan : `H.plan("Ñapatú.", …)`, en `moyen` ou `basse` pour voir le corps, jamais en très gros plan.
- `Dale dale dale` : ajoute `effets=[effet("ballon")]`, héros en (0, 0).
- Voix : `accelerer.py projets/<nom> --pause 0.32`, pour que le geste ait le temps de se voir.
- Sur ElevenLabs, écoute la prononciation du mot inventé. Si elle est fausse, fais écrire le mot comme il se dit pour l'enregistrement seulement, et garde la vraie écriture dans `script.txt`.

# Le genre « ville absurde » (par défaut, 1 min 15 à 1 min 45)

| Où | Partie | Contenu |
|---|---|---|
| 0 % | La règle | « En esta ciudad … » + une règle absurde, avec la ref |
| 8 % | Les habitants | 3 exemples très courts, du normal au ridicule ; la abuela Carmen en dernier, toujours la plus forte |
| 25 % | Le perdant | « Solo yo, Pablo, no … » et ce que ça lui coûte |
| 35 % | Il essaie | entraînement, 2 ou 3 échecs, de plus en plus bêtes ; la place de la ref invitée |
| 60 % | Le problème | une épreuve, un duel, une panne : cette fois il doit réussir |
| 80 % | Le retournement | il gagne autrement que prévu, ou trop tard |
| 92 % | La chute | « Moraleja: … », une fausse leçon, avec la ref ou la abuela Carmen |

- Environ 190 mots par minute, un plan toutes les 2 à 3 secondes, une blague toutes les 2 phrases.
- Contrôle : `python scripts/verifier_script.py projets/<nom> --duree 90 --genre ciudad`.
- Modèle complet : `projets/napatu/`. Copie la méthode, pas l'histoire.
- **Les habitants reviennent à chaque vidéo** : copie `studio/habitants.json` dans `personnages.json`, sans changer leurs couleurs. Pablo (`pablo`, le perdant), el alcalde (`alcalde`, le maire, se croit le meilleur), la panadera (`panadera`, la boulangère), la cartera (`cartera`, la factrice, sait tout sur tout le monde), la abuela Carmen (`abuela`, gagne toujours). Ajoute 1 ou 2 nouveaux personnages par histoire.
- **Une vraie nouvelle histoire à chaque fois**, avec un autre rôle pour la ref et une autre fin. N'utilise ni les règles, ni les blagues, ni les personnages d'une chaîne que l'utilisateur te montre : garde seulement la mécanique.

## Faire commenter
La ref et la chute font le travail. Ajoute **une seule** de ces idées, dans le commentaire épinglé plutôt que dans la voix :
- « ¿Qué significa Ñapatú? Solo respuestas incorrectas. »
- « ¿Equipo Ñapatú o equipo Dale? »
- « Quien gane a la abuela Carmen será alcalde. ¿Cuántos Ñapatú llevas hoy? »
- Réponds aux commentaires **avec la ref seule** : « Ñapatú. »
- Une fois que le public la connaît, fais une vidéo où elle manque, ou bien où deux refs s'affrontent.
