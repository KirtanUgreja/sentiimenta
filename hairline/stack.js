/**
 * Stack: one company's system taken apart in four layers, floating over each
 * other: its data (a drum of disks), an AI model (a slab with a grid of
 * contacts), the ERP (a window plate with a sidebar and rows) and the app on
 * top (a phone). The pointer's x spreads the layers apart on a spring; its
 * height picks a layer, which lifts on the 700ms curve and takes the bright
 * edge. At rest the stack stands half spread with the app bright. The slider
 * is the widest spread.
 *
 * The pattern: scrub and pick. A spring for the gap, tweens for the lift, and
 * a pick by the layers' heights at the gap's target, never the gap on screen.
 */
const {
  Cam, circ, clamp, facing, fit, lerp, open, poly, prism, proj, rings, rrect, ringAt, run, seg,
  spring, stepS, tween, tset, tval, tdone, flatDot, disposer, mk, place, pointer, put, register, solid,
} = HL;

const CX = 60, CY = 46, G0 = 21, GMIN = 9, LIFT = 7;
const NAMES = ["data", "ai model", "erp", "app"];
const HS = [22, 8, 3, 3.5];
const shift = (ring) => ring.map((q) => ({ ...q, u: q.u + CX, v: q.v + CY }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gmax = value;
  const C = Cam(45, 0.5, 1.7);
  const top = HS.reduce((a, b) => a + b, 0) + 3 * 32 + LIFT;
  fit(C, [[CX - 48, CY - 36, 0], [CX + 48, CY - 36, 0], [CX - 48, CY + 36, 0], [CX + 48, CY + 36, 0], [CX - 48, CY - 36, top - 10], [CX + 14, CY + 27, top]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);
  const layers = HS.map(() => ({ g: mk("g", {}, g), z: tween(0), drawn: NaN }));

  // data: a drum, its two seams on the near half
  const drum = shift(circ(26, 32)), drumIn = shift(circ(24.6, 32));
  const dS = solid(layers[0].g), dSeam = mk("path", { class: "nf lo" }, layers[0].g);
  // ai model: a slab with a 5 × 4 grid of contacts on its lid
  const [mr, mi] = rings(CX - 34, CY - 26, CX + 34, CY + 26, 4, 1.4);
  const mS = solid(layers[1].g), pads = [];
  for (let k = 0; k < 20; k++) pads.push(flatDot(layers[1].g, C, 1.1, k === 7 ? "dot m" : "dot off"));
  // erp: a window plate, a sidebar, a header and its rows
  const [er, ei] = rings(CX - 48, CY - 36, CX + 48, CY + 36, 4, 1.4);
  const eS = solid(layers[2].g), eLines = mk("path", { class: "nf lo" }, layers[2].g), eSide = mk("path", { class: "nf" }, layers[2].g);
  // app: a phone, its glass and its camera pill
  const ar = rrect(CX - 14, CY - 27, CX + 14, CY + 27, 5.5, 8), ai = rrect(CX - 12.8, CY - 25.8, CX + 14 - 1.2, CY + 25.8, 4.3, 8);
  const aS = solid(layers[3].g), aGlass = mk("path", { class: "nf lo" }, layers[3].g), aPill = mk("path", { class: "nf" }, layers[3].g);
  const sil = [dS, mS, eS, aS];

  const paint = [
    (z) => {
      put(dS, prism(P, front, drum, drumIn, z, z + HS[0]));
      dSeam.setAttribute("d", [1 / 3, 2 / 3].map((k) => open(ringAt(P, run(drum, front), z + HS[0] * k))).join(""));
    },
    (z) => {
      put(mS, prism(P, front, mr, mi, z, z + HS[1]));
      pads.forEach((el, k) => place(el, P(CX - 24 + (k % 5) * 12, CY - 15 + Math.floor(k / 5) * 10, z + HS[1])));
    },
    (z) => {
      const t = z + HS[2];
      put(eS, prism(P, front, er, ei, z, t));
      eSide.setAttribute("d", seg(P(CX - 28, CY - 33, t), P(CX - 28, CY + 33, t)));
      eLines.setAttribute("d", [seg(P(CX - 26, CY - 24, t), P(CX + 45, CY - 24, t))]
        .concat([-12, -2, 8, 18, 28].map((y) => seg(P(CX - 22, CY + y, t), P(CX + 42, CY + y, t))))
        .concat([-24, -16, -8].map((y) => seg(P(CX - 44, CY + y, t), P(CX - 33, CY + y, t)))).join(""));
    },
    (z) => {
      const t = z + HS[3];
      put(aS, prism(P, front, ar, ai, z, t));
      aGlass.setAttribute("d", poly(ringAt(P, rrect(CX - 12, CY - 25, CX + 12, CY + 25, 3.8, 8), t)));
      aPill.setAttribute("d", poly(ringAt(P, rrect(CX - 4, CY - 23, CX + 4, CY - 21.4, 0.7, 3), t)));
    },
  ];

  const gap = spring(G0, { eps: 0.03 });
  const base = (i, gp) => HS.slice(0, i).reduce((a, b) => a + b, 0) + i * gp;
  const B = register(stage, (dt, now) => {
    let m = stepS(gap, dt);
    layers.forEach((L, i) => {
      const z = base(i, gap.x) + tval(L.z, now);
      if (!tdone(L.z, now)) m = true;
      if (z !== L.drawn) { L.drawn = z; paint[i](z); }
    });
    return m;
  });
  bag.add(B.unregister);

  // the pick: the layer whose middle, at the gap's target, is nearest the pointer's height
  const xl = P(CX - 48, CY + 36, 0)[0] - 16, xr = P(CX + 48, CY - 36, 0)[0] + 16;
  function hit([x, y]) {
    if (x < xl || x > xr) return -1;
    let best = -1, dist = Infinity;
    HS.forEach((h, i) => {
      const d = Math.abs(P(CX, CY, base(i, gap.t) + h / 2)[1] - y);
      if (d < dist) { dist = d; best = i; }
    });
    return dist < 40 ? best : -1;
  }

  let act = -2;
  function pick(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : 3;
    act = a;
    layers.forEach((L, i) => {
      tset(L.z, i === a ? LIFT : 0, now, Math.abs(i - from) * 40);
      sil[i].sil.classList.toggle("hi", a < 0 ? i === 3 : i === a);
    });
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }
  function move(p) {
    gap.t = lerp(GMIN, gmax, clamp((p[0] - xl) / (xr - xl), 0, 1));
    pick(hit(p));
    B.wake();
  }
  function leave() { gap.t = G0; pick(-1); }
  pick(-1);

  bag.add(pointer(stage, { move, leave }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { gmax = clamp(v, 22, 32); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "stack",
  means: "One system in four layers, data, an AI model, the ERP and the app: the pointer spreads them and picks one.",
  rules: [1, 2, 8, 9],
  range: [24, 28, 32],
  tour: [[300, 70], [250, 150], [150, 230], null],
  mount,
});
