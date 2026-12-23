// Gestes : t = images depuis le début du geste -> angles en degrés.
// bd / bg = bras droit / gauche [avant, écart] ou [avant, 0, vers le milieu] · jd / jg = jambes · tete [bas, côté, penche] · corps (penche en avant) · saut · tour
const R = (t, v = 0.42, o = 0.5) => (t <= 0 ? 0 : 1 - Math.exp(-t * v) * Math.cos(t * o)); // ressort : part vite, dépasse, se pose
const S = (t, p) => Math.sin((t / p) * Math.PI * 2);
export const GESTES = {
  repos: () => ({ bd: [0, 4], bg: [0, 4], tete: [0, 0, 0], corps: 0 }),
  ecarte: (t) => ({ bd: [22 * R(t), 66 * R(t)], bg: [22 * R(t), 66 * R(t)], tete: [-3 * R(t), 0, 7 * R(t)] }),
  main_levee: (t) => ({ bd: [166 * R(t), 8], tete: [-6 * R(t), 0, 0] }),
  montre_haut: (t) => ({ bd: [(150 + 6 * S(t, 14)) * R(t), 14], tete: [-9 * R(t), -8 * R(t), 0] }),
  montre: (t) => ({ bd: [88 * R(t, 0.6), 6], corps: 4 * R(t) }),
  bras_leves: (t) => ({ bd: [170 * R(t), 20], bg: [170 * R(t), 20], saut: t < 10 && t > 0 ? 0.5 * Math.sin((t / 10) * Math.PI) : 0 }),
  salue: (t) => ({ bd: [158 * R(t), 22 + 20 * S(t, 15) * R(t)], tete: [0, 0, 5 * S(t, 30)] }),
  tend: (t) => ({ bd: [74 * R(t, 0.2), 4], corps: 8 * R(t, 0.2), tete: [5 * R(t, 0.2), 0, 0] }),
  presente: (t) => ({ bd: [52 * R(t, 0.3), 46 * R(t, 0.3)], tete: [0, -16 * R(t, 0.3), 0] }),
  lance: (t) => { const a = t < 8 ? -50 * R(t, 0.5, 0.1) : -50 + 150 * R(t - 8, 0.8, 0.5); return { bd: [a, 8], corps: t < 8 ? -8 * R(t) : 14 * R(t - 8) }; },
  pense: (t) => ({ bd: [90 * R(t, 0.3), 4, 36], tete: [-4, 12 * R(t, 0.3), 8 * R(t, 0.3)] }),
  facepalme: (t) => ({ bd: [124 * R(t, 0.6), 4, 44], tete: [20 * R(t, 0.6), 0, 0] }),
  hanches: (t) => ({ bd: [-20 * R(t), 30 * R(t)], bg: [-20 * R(t), 30 * R(t)], tete: [-5 * R(t), 0, 0] }),
  applaudit: (t) => { const k = Math.abs(S(t, 14)); return { bd: [80 * R(t), 4, 14 + 24 * k], bg: [80 * R(t), 4, 14 + 24 * k] }; },
  fete: (t) => ({ bd: [160 + 14 * S(t, 12), 16], bg: [160 - 14 * S(t, 12), 16], saut: 0.5 * Math.abs(S(t, 24)), tete: [-6, 0, 5 * S(t, 24)] }),
  danse: (t) => ({ bd: [60 + 60 * S(t, 20), 24], bg: [60 - 60 * S(t, 20), 24], jd: 14 * S(t, 20), jg: -14 * S(t, 20), tete: [0, 14 * S(t, 40), 8 * S(t, 20)], saut: 0.22 * Math.abs(S(t, 20)), tour: 12 * S(t, 40) }),
  tremble: (t) => ({ bd: [62, 4, 34], bg: [62, 4, 34], corps: 6, tete: [8, 3 * S(t, 3), 0], tour: 1.6 * S(t, 2.7) }),
  abattu: (t) => ({ bd: [8 * R(t, 0.2), 2], bg: [8 * R(t, 0.2), 2], corps: 12 * R(t, 0.15, 0.1), tete: [24 * R(t, 0.15, 0.1), 0, 0] }),
  saute: (t) => ({ saut: 1.5 * Math.abs(S(t, 36)), bd: [60 * Math.abs(S(t, 36)), 24], bg: [60 * Math.abs(S(t, 36)), 24] }),
  assis: () => ({ jd: 88, jg: 88, saut: -1.15, bd: [30, 2], bg: [30, 2] }),
  a_terre: (t) => ({ chute: 88 * R(t, 0.3, 0.35), bd: [40, 60], bg: [40, 60] }),
  // gestes de refs : simples, exagérés, faciles à refaire devant un téléphone
  napatu: (t) => { const k = R(t, 0.6), s = S(t, 16); return { bd: [(158 + 12 * s) * k, 26 * k], bg: [-22 * k, 34 * k], corps: 6 * k * Math.abs(s), tour: 26 * s * k, tete: [0, -14 * s * k, 14 * s * k], saut: 0.55 * Math.abs(s) * k }; },
  bote: (t) => { const k = R(t, 0.6), a = Math.abs(Math.cos((t / 14) * Math.PI)); return { bd: [(34 + 44 * a) * k, 6], bg: [-18 * k, 30 * k], corps: 13 * k, jd: 16 * k, jg: -10 * k, tete: [-7 * k + 4 * a, 0, 0], saut: 0.1 * a }; },
  chulo: (t) => ({ bd: [78 * R(t), 4, 42 * R(t)], bg: [70 * R(t), 4, 42 * R(t)], corps: -4 * R(t), tete: [9 * Math.max(0, S(t, 16)), 0, 0] }),
  ailes: (t) => { const a = Math.abs(S(t, 12)); return { bd: [10, 20 + 62 * a], bg: [10, 20 + 62 * a], corps: 14 * R(t), tete: [12 * S(t, 12), 0, 0], saut: 0.3 * a }; },
  trompete: (t) => ({ bd: [128 * R(t), 4, 34 * R(t)], bg: [104 * R(t), 4, 30 * R(t)], corps: -9 * R(t), tete: [-12 * R(t), 7 * S(t, 18), 0], tour: 8 * S(t, 18) }),
  robot: (t) => { const a = Math.floor(t / 7) % 2 ? 1 : -1; return { bd: [90, a > 0 ? 8 : 50], bg: [90, a > 0 ? 50 : 8], tour: 16 * a, tete: [0, -20 * a, 0] }; },
  marche: (d) => ({ jd: 34 * S(d, 4.4), jg: -34 * S(d, 4.4), bd: [-30 * S(d, 4.4), 4], bg: [30 * S(d, 4.4), 4], saut: 0.1 * Math.abs(S(d, 4.4)), tour: 4 * S(d, 4.4) }),
  course: (d) => ({ jd: 58 * S(d, 7), jg: -58 * S(d, 7), bd: [-64 * S(d, 7), 8], bg: [64 * S(d, 7), 8], corps: 16, tete: [-10, 0, 0], saut: 0.32 * Math.abs(S(d, 7)) }),
};
