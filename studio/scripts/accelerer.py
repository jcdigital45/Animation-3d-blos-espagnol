"""Rend la voix off plus rapide : raccourcit toutes les pauses, puis accélère la voix sans la rendre aiguë.
L'original est gardé une seule fois (audio/originale_voix.*) et on repart toujours de lui : on peut relancer avec d'autres réglages.
  python scripts/accelerer.py projets/<nom> [--vitesse 1.15] [--pause 0.22]     puis relancer caler.py
  --vitesse : 1 = normal · 1.1 léger · 1.15 rapide (par défaut) · 1.25 très rapide (au-delà, la voix devient moins naturelle)
  --pause   : durée maximale d'un silence entre deux phrases, avant accélération (0.15 à 0.4)"""
import argparse, glob, os, subprocess
import numpy as np
from outils import ecrire_wav, ffmpeg, lire_audio
from caler import silences

ap = argparse.ArgumentParser(); ap.add_argument("projet"); ap.add_argument("--vitesse", type=float, default=1.15); ap.add_argument("--pause", type=float, default=0.22); o = ap.parse_args()
if not 1 <= o.vitesse <= 1.4: raise SystemExit("vitesse : entre 1 et 1.4")
dos = os.path.join(o.projet, "audio"); orig = sorted(glob.glob(os.path.join(dos, "originale_voix.*")))
if not orig:
    src = next((f for f in sorted(glob.glob(os.path.join(dos, "voix.*")))), None)
    if not src: raise SystemExit(f"aucune voix off dans {dos}")
    nom = os.path.basename(src); os.replace(src, os.path.join(dos, "originale_" + nom)); orig = [os.path.join(dos, "originale_" + nom)]
src = orig[0]; SR = 48000; a = lire_audio(src, SR); avant = len(a) / SR
_, _, blocs = silences(lire_audio(src, 16000))
# 1. pauses : chaque silence est ramené à --pause au plus ; le silence de tête à 0,15 s, la fin à 0,3 s
out, pos, f, n = [], 0, int(0.008 * SR), 0
for x, b in blocs:
    garde = 0.15 if x <= 0.05 else 0.3 if b >= avant - 0.05 else o.pause
    vire = (b - x) - garde
    if vire < 0.04: continue
    if x <= 0.05: c0, c1 = 0, int(vire * SR)                                          # début : on coupe tout de suite
    elif b >= avant - 0.05: c0, c1 = int((x + garde) * SR), len(a)                    # fin : on coupe le reste
    else: c = int((x + b) / 2 * SR); r = int(vire * SR) // 2; c0, c1 = c - r, c + r   # milieu : on retire le centre du silence
    seg = a[pos:c0].copy()
    if len(seg) > f: seg[-f:] *= np.linspace(1, 0, f)
    out.append(seg); pos = c1; n += 1
    if pos + f < len(a): a[pos:pos + f] *= np.linspace(0, 1, f)
out.append(a[pos:]); y = np.concatenate(out)
tmp = os.path.join(dos, "_pauses.wav"); ecrire_wav(tmp, y, SR)
# 2. vitesse : atempo garde la hauteur de la voix
dest = os.path.join(dos, "voix.wav")
subprocess.run([ffmpeg(), "-v", "error", "-y", "-i", tmp, "-af", f"atempo={o.vitesse:.3f}", "-ar", str(SR), "-ac", "1", dest], check=True); os.remove(tmp)
apres = len(lire_audio(dest, 16000)) / 16000
print(f"{avant:.1f} s -> {apres:.1f} s ({n} pauses raccourcies, vitesse x{o.vitesse:g}). Nouvelle voix : audio/voix.wav. Relance caler.py puis verifier_voix.py.")
