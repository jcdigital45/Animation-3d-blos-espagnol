"""Contrôle un script espagnol avant l'enregistrement.
  python scripts/verifier_script.py projets/<nom> [--duree 120] [--genre monde|ciudad|voyage] [--normal]
Compte les mots, la durée finale : 190 mots/min avec la voix accélérée (par défaut), 150 avec --normal, la longueur des phrases, la structure, et compare avec les autres projets du studio."""
import argparse, glob, os, re, statistics as st
ap = argparse.ArgumentParser(); ap.add_argument("projet"); ap.add_argument("--duree", type=float, default=120); ap.add_argument("--genre", default="monde"); ap.add_argument("--normal", action="store_true"); o = ap.parse_args()
lire = lambda p: open(p, encoding="utf-8").read().strip().replace("’", "'")
mots = lambda t: [m for m in t.lower().split() if re.search(r"\w", m)]
t = lire(os.path.join(o.projet, "script.txt")); ph = [p.strip() for p in re.split(r"(?<=[.!?…])\s+", t) if re.search(r"\w", p)]; L = [len(mots(p)) for p in ph]; N = sum(L); soucis = []
VILLES = r"(españa|madrid|barcelona|sevilla|valencia|granada|segovia|toledo|salamanca|málaga|cádiz|córdoba|bilbao|zaragoza|galicia|andalucía|asturias|aragón|la mancha|los pirineos)"
DEBUT = r"(en (este|esta|estos|estas|mi|nuestro|nuestra|un|una|cada|todo|toda) |en (el|la|los|las) |en " + VILLES + r"|aquí|hay (un|una) )"
BASCULE = r"((y|pero) (entonces|un día|una (noche|mañana|tarde)|esa (noche|mañana|tarde)|aquel|aquella)|entonces|hasta que|un (día|lunes|martes|miércoles|jueves|viernes|sábado|domingo)|una (noche|mañana|tarde)|esa (noche|mañana|tarde)|aquel día|aquella (noche|mañana|tarde))\b"
RETOUR = r"(y )?(ahora|hoy|desde (entonces|ese|esa|aquel|aquella|hoy)|a partir de)\b"
def ligne(nom, val, ok, conseil=""):
    print(f"  {'ok      ' if ok else 'À REVOIR'} {nom:28s} {val}{'   ' + conseil if not ok else ''}"); ok or soucis.append(nom)
D = 150 if o.normal else 190
cible = o.duree / 60 * D; ou = lambda i: round(sum(L[:i]) / N * 100)
print(f"script : {N} mots, environ {N / D * 60:.0f} s " + ("lu normalement" if o.normal else "après accélération") + "")
ligne("longueur", f"{N} mots (visé : {cible * .88:.0f} à {cible * 1.12:.0f})", cible * .88 <= N <= cible * 1.12)
ligne("phrase moyenne", f"{st.median(L):.0f} mots (visé : 4 à 8)", (3 if o.genre == "ciudad" else 4) <= st.median(L) <= 8.5, "phrases plus courtes" if st.median(L) > 8 else "phrases trop hachées")
ligne("phrase la plus longue", f"{max(L)} mots", max(L) <= 20, f"couper : « {ph[L.index(max(L))][:60]}… »")
ligne("phrases très courtes", f"{sum(x <= 4 for x in L) / len(L) * 100:.0f} % (visé : 15 à {65 if o.genre == 'ciudad' else 45})", .12 <= sum(x <= 4 for x in L) / len(L) <= (.7 if o.genre == "ciudad" else .48), "varier le rythme")
if o.genre == "monde" and o.duree < 60: print("  info     structure complète vérifiée seulement à partir de 60 s")
elif o.genre == "monde":
    ligne("ouverture", ph[0][:60], bool(re.match(DEBUT, ph[0].lower())), "poser le monde dès la 1re phrase : « En este pueblo … », « En Sevilla … »")
    b = next((i for i, p in enumerate(ph) if 28 <= ou(i) <= 50 and re.match(BASCULE, p.lower())), None)
    ligne("le moment qui bascule", "absent" if b is None else f"à {ou(b)} % : {ph[b][:45]}", b is not None, "vers 35-45 % : « Y entonces, una noche, … »")
    f = any(re.match(RETOUR, p.lower()) for p in ph[-6:]); ligne("retour au présent à la fin", "oui" if f else "non", f, "« Hoy … », « Desde entonces … » dans les dernières phrases")
    ligne("dernière phrase", f"{L[-1]} mots : {ph[-1][:50]}", L[-1] <= 14 and not ph[-1].endswith(("…", "...")), "courte, complète, avec un clin d'œil au début")
rep = [m for m, n in {w: mots(t).count(w) for w in set(mots(t)) if len(w) > 7}.items() if n >= 6]
if rep: print("  info     mots très répétés :", ", ".join(rep))
if o.genre == "ciudad":
    import json; R = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "refs.json"), encoding="utf-8")); net = lambda x: " ".join(re.findall(r"\w+", x.lower())); T = net(t); vus = {r["mot"]: len(re.findall(r"\b" + re.escape(net(r["mot"])) + r"\b", T)) for r in R["refs"]}; vus = {m: n for m, n in vus.items() if n}
    ligne("ouverture", ph[0][:60], bool(re.match(r"en (esta|nuestra|mi) (ciudad|calle|escuela|plaza)|en este (pueblo|barrio|colegio)|en mi (pueblo|barrio|colegio)|en " + VILLES, ph[0].lower())), "« En esta ciudad … » + la règle absurde")
    P = max(vus, key=vus.get) if vus else None; visé = max(3, round(o.duree / 60 * 7))
    ligne("ref principale", f"{P} x{vus[P]} (visé : {max(3, visé - 3)} à {visé + 5})" if P else "aucune", bool(P) and max(3, visé - 3) <= vus[P] <= visé + 5, "une ref de refs.json, répétée, jamais expliquée")
    if P: ligne("ref dès le début", f"à {round(T.index(net(P)) / len(T) * 100)} %", T.index(net(P)) / len(T) <= .15, "dans les 2 premières phrases")
    ligne("nombre de refs", ", ".join(vus) or "0", 1 <= len(vus) <= 2, "1 principale + 1 invitée au plus")
    ligne("le héros perdant", "oui" if re.search(r"(solo yo|sólo yo|menos yo|excepto yo|pero yo|y yo|yo nunca|todos menos)\b", t.lower()) else "non", bool(re.search(r"(solo yo|sólo yo|menos yo|excepto yo|pero yo|y yo|yo nunca|todos menos)\b", t.lower())), "« Solo yo no puedo. »")
    ligne("fausse morale", "oui" if "moraleja:" in t.lower() else "non", "moraleja:" in t.lower() or bool(P) and net(ph[-1]).endswith(net(P)), "« Moraleja: … » ou une chute avec la ref")
g = lambda x: {" ".join(re.findall(r"\w+", x.lower())[i:i + 6]) for i in range(len(re.findall(r"\w+", x)) - 5)}; moi = g(t); deja = []
for p in glob.glob(os.path.join(os.path.dirname(os.path.abspath(o.projet)), "*", "script.txt")):
    if os.path.abspath(os.path.dirname(p)) != os.path.abspath(o.projet) and moi & g(lire(p)): deja.append(os.path.basename(os.path.dirname(p)))
ligne("phrases déjà utilisées", ", ".join(deja) or "aucune", not deja, "reformuler")
print("RÉSULTAT :", "prêt à enregistrer" if not soucis else f"{len(soucis)} point(s) à revoir : " + ", ".join(soucis))
