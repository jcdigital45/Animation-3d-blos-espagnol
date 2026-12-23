// Foules : des dizaines de personnages en quelques dessins groupés. Chacun a son visage, cligne, marche ou applaudit.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { alea, tirage } from "./textures.js";
import { visage } from "./visages.js";
import { CASQUE, MASQUE, TETE } from "./personnages.js";
import { GESTES } from "./gestes.js";

const CLAIRS = ["#f0d0b0", "#e4bd98", "#d7a07c", "#c08a60"], BRUNS = ["#9c663e", "#8a5836", "#7a4c2e", "#a8734a"], NOIRS = ["#17120f", "#2a1c14", "#3a2418"];
// la population d'aujourd'hui, avec des gens venus de partout ; surtout des cheveux bruns
const GENS = [...CLAIRS, ...CLAIRS, ...BRUNS], TETES = ["#d0a868", "#8a5a34", "#6a3a22", "#4a2e20", "#2a1c14", "#17120f", "#3a2418", "#9a9a98"];
export const TENUES = {
  calle: { hauts: ["#2a3a52", "#e8e4da", "#c84a3a", "#f2efe6", "#4a7a8a", "#e0a848", "#7a8a5a", "#b8c8d8", "#d88a6a"], bas: ["#22242a", "#2f4468", "#8a7a5e", "#3a3d44"], peaux: GENS, tetes: TETES },
  pueblo: { hauts: ["#b84a3a", "#f2ead8", "#5a7a4a", "#d8a868", "#3a5a8a", "#e8d8b8", "#8a5a3a"], bas: ["#3a2e28", "#5a4a3a", "#2c3440"], peaux: GENS, tetes: TETES },
  feria: { hauts: ["#d8202c", "#f4f0e6", "#2f8a4a", "#e84a8a", "#2a5aa8", "#f2b830", "#f4f0e6", "#c8202c"], bas: ["#d8202c", "#1f1f26", "#2f8a4a", "#f4f0e6", "#e84a8a"], peaux: GENS, tetes: ["#1a120e", "#2a1c14", "#17120f", "#4a2e20", "#c8202c"] },
  invierno: { hauts: ["#b8342a", "#2a5a7a", "#f2efe6", "#3a6a4a", "#d89a3a", "#6a3a5a"], bas: ["#2b2726", "#3a4454", "#5a4634"], peaux: GENS, tetes: ["#b8342a", "#f2efe6", "#2a5a7a", "#4a2e20", "#3a2418"] },
  colegio: { hauts: ["#e0463a", "#f2b830", "#3a8ad0", "#4aa868", "#f2efe6", "#8a5ab0", "#f08a3a"], bas: ["#2f4468", "#3a3d44", "#6a5a48"], peaux: GENS, tetes: TETES },
  castillo: { hauts: ["#b02a30", "#2a4a90", "#e0b040", "#f0ead8", "#5a2a6a", "#2a6a4a"], bas: ["#3a2e28", "#2c3440", "#6a2028"], peaux: [...CLAIRS, "#8a5836"], tetes: ["#c8ccd4", "#b02a30", ...NOIRS, "#7a3a22"] },
};
export const HUMEURS = { calme: ["content", "doux", "parle", "blase", "joie"], inquiets: ["inquiet", "nerveux", "sidere"], panique: ["panique", "choc", "nerveux", "panique"], joie: ["joie", "rire", "content"], moqueurs: ["rire", "malin", "rire"], sideres: ["choc", "sidere", "inquiet"], faches: ["fache", "rage", "regle"], tristes: ["triste", "abattu", "inquiet"].filter((v) => v !== "abattu") };
const B = (l, h, p) => new RoundedBoxGeometry(l, h, p, 1, 0.08), JAMBE = B(0.96, 2, 0.96).translate(0, -1, 0), TORSE = B(2, 2, 1), BRAS = B(0.95, 2, 0.95).translate(0, -0.82, 0), CHEV = CASQUE.clone().scale(0.75, 0.58, 0.77);

export const foule = (o, graine) => {
  const T = TENUES[o.tenues]; if (!T) throw new Error(`tenues inconnues « ${o.tenues} ». Choix : ${Object.keys(TENUES).join(", ")}`); const H = HUMEURS[o.humeur ?? "calme"]; if (!H) throw new Error(`humeur inconnue « ${o.humeur} ». Choix : ${Object.keys(HUMEURS).join(", ")}`);
  const g = new THREE.Group(), n = o.nombre, r = alea(graine), [x0, z0, x1, z1] = o.zone, L = x1 - x0, P = z1 - z0, c = new THREE.Color(), tire = (a) => a[Math.floor(r() * a.length)];
  const inst = (geo, k = n, m = new THREE.MeshLambertMaterial()) => { const i = new THREE.InstancedMesh(geo, m, k); i.castShadow = i.receiveShadow = true; i.frustumCulled = false; g.add(i); return i; };
  const M = { jd: inst(JAMBE), jg: inst(JAMBE), t: inst(TORSE), bd: inst(BRAS), bg: inst(BRAS), c: inst(TETE), h: inst(CHEV) };
  const gens = Array.from({ length: n }, (_, i) => { const q = { i, x: x0 + r() * L, z: z0 + r() * P, cap: ((o.regarde ?? 0) + (r() - 0.5) * 34) * (Math.PI / 180), va: r() < (o.marche ?? 0.4), sens: r() < 0.5 ? 1 : -1, fete: r() < (o.fete ?? (o.humeur === "joie" ? 0.5 : o.humeur === "panique" ? 0.6 : 0.05)), ph: r() * 6.28, v: (o.court ? 0.4 : 0.17) * (0.8 + r() * 0.45), k: 0.88 + r() * 0.2, vis: tire(H) }; const a = c.set(tire(T.hauts)).getHex(), pe = c.set(tire(T.peaux)).getHex(), b = c.set(tire(T.bas)).getHex(), te = c.set(tire(T.tetes)).getHex(); for (const k of ["t", "bd", "bg"]) M[k].setColorAt(i, c.setHex(a)); for (const k of ["jd", "jg"]) M[k].setColorAt(i, c.setHex(b)); M.c.setColorAt(i, c.setHex(pe)); M.h.setColorAt(i, c.setHex(te)); return q; });
  const groupes = [...new Set(gens.map((q) => q.vis))].map((v, k) => { const qui = gens.filter((q) => q.vis === v), m = new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, map: visage(v) }), i = inst(MASQUE, qui.length, m); i.castShadow = i.receiveShadow = false; i.renderOrder = 2; return { v, qui, m, i, per: 84 + tirage(k + 3, graine) * 46, d: tirage(k + 9, graine) * 80 }; });
  const base = new THREE.Matrix4(), l = new THREE.Matrix4(), R = new THREE.Matrix4(), e = new THREE.Euler(), s = new THREE.Matrix4(), met = (im, i, x, y, z, rx = 0, rz = 0) => { l.makeRotationFromEuler(e.set(rx, 0, rz, "ZXY")).setPosition(x, y, z); im.setMatrixAt(i, R.multiplyMatrices(base, l)); };
  const enX = L >= P, long = enX ? L : P;
  const maj = (f) => {
    for (const q of gens) {
      let { x, z, cap } = q, j = 0, bd = 0.05, bg = 0.05, y = 0, pen = 0, ed = 0.06, eg = 0.06; const D = Math.PI / 180, ref = (o.ref ?? []).filter((e) => f >= e.f + (q.i % 4) * 1.5).pop();
      if (ref) { const p = GESTES[ref.g](f - ref.f - (q.i % 4) * 1.5), w = (b) => ((b?.[1] ?? 0) - (b?.[2] ?? 0)) * D; bd = (p.bd?.[0] ?? 0) * D; bg = (p.bg?.[0] ?? 0) * D; ed = w(p.bd); eg = w(p.bg); y = p.saut ?? 0; pen = (p.corps ?? 0) * D * 0.6; cap += (p.tour ?? 0) * D; }
      else if (q.va) { const d = q.v * f + q.ph * 9, t0 = (enX ? q.x - x0 : q.z - z0) + d * q.sens, m = ((t0 % (2 * long)) + 2 * long) % (2 * long), va = m < long, p = va ? m : 2 * long - m, s1 = (va ? 1 : -1) * q.sens; if (enX) { x = x0 + p; cap = s1 > 0 ? Math.PI / 2 : -Math.PI / 2; } else { z = z0 + p; cap = s1 > 0 ? 0 : Math.PI; } j = Math.sin((d / (o.court ? 7 : 4.4)) * 6.283) * (o.court ? 1 : 0.58); bd = -j * 0.9; bg = j * 0.9; y = 0.12 * Math.abs(j); pen = o.court ? 0.26 : 0; }
      else if (q.fete) { const a = Math.sin(f * 0.5 * q.k + q.ph); bd = 2.75 + a * 0.25; bg = 2.75 - a * 0.25; y = 0.32 * Math.abs(Math.sin(f * 0.25 * q.k + q.ph)); } else { const a = Math.sin(f * 0.07 + q.ph) * 0.05; bd = a; bg = -a; cap += a * 1.4; }
      base.makeRotationY(cap).setPosition(x, y, z); if (pen) base.multiply(l.makeRotationX(pen)); base.multiply(s.makeScale(q.k, q.k, q.k)); const i = q.i; met(M.jd, i, -0.5, 2, 0, -j); met(M.jg, i, 0.5, 2, 0, j); met(M.t, i, 0, 3, 0); met(M.bd, i, -1.49, 3.82, 0, -bd, -ed); met(M.bg, i, 1.49, 3.82, 0, -bg, eg); met(M.c, i, 0, 3.97, 0); met(M.h, i, 0, 4.85, -0.04, -0.1); q.m = base.clone();
    }
    for (const k in M) M[k].instanceMatrix.needsUpdate = true;
    for (const w of groupes) { w.qui.forEach((q, i) => w.i.setMatrixAt(i, R.multiplyMatrices(q.m, l.makeTranslation(0, 3.97, 0)))); w.i.instanceMatrix.needsUpdate = true; w.m.map = visage(w.v, { cligne: (Math.floor(f) + w.d) % w.per < 4 }); }
  };
  maj(0); return { objet: g, maj };
};
