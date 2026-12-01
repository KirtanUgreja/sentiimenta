/**
 * Cabinet: a lateral filing cabinet of four drawers, one for each part of a
 * company's records. The drawer under the pointer slides out on the 700ms
 * curve and shows its hanging folders; its neighbours open a crack, staggered
 * out from it. At rest one drawer stands half open. The slider is how far a
 * drawer opens.
 *
 * The pattern: one of many. Tweens, a stagger by distance, and a hit test on
 * bands at the drawer fronts' rest heights, which never move.
 */
const {
  Cam, clamp, fillet, fit, facing, open, poly, prism, proj, rings, rrect, ringAt,
  tween, tset, tval, tdone, disposer, mk, pointer, put, register, solid,
} = HL;

const W = 66, D = 44, H = 106, N = 4, DH = 23, GAP = 2, BASE = 6, T = 2.4;
const NAMES = ["accounts", "people", "stock", "orders"];
const REST = [0, 4, 15, 0], NEAR = 5;
const z0 = (i) => BASE + i * (DH + GAP);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;
  const C = Cam(45, 0.5, 1.9);
  fit(C, [[0, 0, 0], [W, 0, 0], [0, D + 46, 0], [W, D + 46, 0], [0, 0, H], [W, 0, H], [W, D + 46, z0(3) + DH]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // the body and its plinth
  const [br, bi] = rings(1.5, 1.5, W - 1.5, D, 2, 1);
  put(solid(g), prism(P, front, br, bi, 0, BASE - 1));
  const [cr, ci] = rings(0, 0, W, D, 3, 1.4);
  put(solid(g), prism(P, front, cr, ci, BASE - 1, H));

  // a folder: a plate standing across the drawer at y, its tab at one of three places
  const TABS = [8, 26, 44];
  const folder = (y, zb, k) => {
    const t0 = TABS[k % 3], top = zb + 17;
    const shape = fillet(
      [[6, zb], [W - 6, zb], [W - 6, top], [t0 + 14, top], [t0 + 14, top + 3.2], [t0, top + 3.2], [t0, top], [6, top]],
      [0.5, 0.5, 1, 0.8, 1, 1, 0.8, 1],
    );
    return poly(shape.map(([u, v]) => P(u, y, v)));
  };

  const drawers = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g);
    const mouth = mk("path", { class: "lo" }, grp);
    const files = mk("g", {}, grp);
    const wall = mk("path", { class: "sil" }, grp);
    const face = solid(grp);
    const handle = mk("path", { class: "nf" }, grp), slot = mk("path", { class: "nf lo" }, grp);
    drawers.push({ grp, mouth, files, wall, face, handle, slot, s: tween(REST[i]), drawn: NaN });
  }

  function draw(i, s) {
    const d = drawers[i];
    if (s === d.drawn) return;
    d.drawn = s;
    const zb = z0(i), y1 = D + s, out = s > 0.8;
    // what sticks out: the drawer's mouth, the folders in it, and its near side wall
    d.files.replaceChildren();
    if (!out) { d.mouth.setAttribute("d", ""); d.wall.setAttribute("d", ""); }
    else {
      d.mouth.setAttribute("d", poly(ringAt(P, rrect(3, D - 1, W - 3, y1, 1, 2), zb + DH - 3)));
      for (let y = D + 2.5, k = i; y < y1 - 1.5; y += 4.2, k++) mk("path", { d: folder(y, zb + 2, k), class: "" }, d.files);
      d.wall.setAttribute("d", poly([P(W - 3, D, zb + 1), P(W - 3, y1, zb + 1), P(W - 3, y1, zb + DH - 3), P(W - 3, D, zb + DH - 3)]));
    }
    // the front, a plate proud of the body, with its pull and its label slot
    const [fr, fi] = rings(1.5, y1, W - 1.5, y1 + T, 1.2, 0.5);
    put(d.face, prism(P, front, fr, fi, zb, zb + DH));
    const onFace = (ring) => ring.map((q) => P(q.u, y1 + T, q.v));
    d.handle.setAttribute("d", poly(onFace(rrect(W / 2 - 9, zb + 12.5, W / 2 + 9, zb + 15.5, 1.5, 4))));
    d.slot.setAttribute("d", poly(onFace(rrect(W / 2 - 6, zb + 5.5, W / 2 + 6, zb + 9.5, 0.8, 3))));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    drawers.forEach((d, i) => { draw(i, tval(d.s, now)); if (!tdone(d.s, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  // hit bands: the drawer fronts at rest, closed. They never move.
  const mid = drawers.map((_, i) => P(W / 2, D + T, z0(i) + DH / 2));
  const xl = P(0, D + 40, 0)[0] - 14, xr = P(W, 0, 0)[0] + 14;
  const ytop = P(W / 2, D, H)[1] - 10, ybot = P(W / 2, D + 40, 0)[1] + 10;
  function hit([x, y]) {
    if (x < xl || x > xr || y < ytop || y > ybot) return -1;
    let best = 0;
    mid.forEach((m, i) => { if (Math.abs(m[1] - y) < Math.abs(mid[best][1] - y)) best = i; });
    return best;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act >= 0 ? act : 2;
    act = a;
    drawers.forEach((d, i) => {
      const to = a < 0 ? REST[i] : i === a ? reach : Math.abs(i - a) === 1 ? NEAR : 0;
      tset(d.s, to, now, Math.abs(i - from) * 45);
      d.face.sil.classList.toggle("hi", a < 0 ? i === 2 : i === a);
    });
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = clamp(v, 10, 46); const a = act; act = -2; setActive(a); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "cabinet",
  means: "A filing cabinet of four drawers: the one under the pointer slides out and shows its folders.",
  rules: [1, 2, 6, 8],
  range: [22, 34, 46],
  tour: [[150, 96], [150, 210], [150, 150], null],
  mount,
});
