/**
 * Forklift: a forklift with a tablet mounted on its cab. The pointer's height
 * sets the lift: the carriage, the forks and the crate on them ride up the mast
 * on one spring, and the gauge on the tablet's screen rises with them, because
 * the app on the tablet reads the truck. The slider is the mast's reach.
 *
 * The pattern: scrub a position. One spring, a hit test on the pointer's height
 * alone (nothing it tests ever moves), and a rest with the crate half raised.
 */
const {
  Cam, clamp, facing, fit, hull, poly, proj, prism, rings, rrect, circ, seg,
  spring, stepS, disposer, mk, pointer, put, register, solid,
} = HL;

const MAST = 80, F0 = 0.34, M_PER = 0.05;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let R = value;
  const C = Cam(45, 0.5, 2.4);
  fit(C, [[-1, 0, 0], [40, 0, 0], [-1, 92, 0], [40, 92, 0], [5, 58, MAST], [29, 62, MAST], [3, 66, 62 + 20], [31, 92, 82], [-1, 15, 63]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const box = (x0, y0, x1, y1, r, b, z0, z1, cls) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b), s = solid(g);
    put(s, prism(P, front, ring, inner, z0, z1));
    if (cls) s.sil.classList.add(cls);
    return { s, ring, inner };
  };
  const onX = (x, ring) => ring.map((q) => P(x, q.u, q.v));
  const wheel = (xa, xb, yc) => {
    const c = circ(7.5, 16), a = c.map((q) => P(xa, yc + q.u, 7.5 + q.v)), b = c.map((q) => P(xb, yc + q.u, 7.5 + q.v));
    mk("path", { d: poly(hull(a.concat(b))), class: "sil" }, g);
    mk("path", { d: poly(b), class: "nf lo" }, g);
    mk("path", { d: poly(circ(3, 12).map((q) => P(xb + 0.2, yc + q.u, 7.5 + q.v))), class: "nf lo" }, g);
  };

  // back to front: far wheels, the body and what stands on it, the roof, the near posts, the tablet, the near wheels, the mast
  wheel(-1, 6, 12); wheel(-1, 6, 48);
  box(0, 0, 34, 58, 6, 1.6, 5, 19);
  box(1, 0, 33, 15, 5, 1.4, 19, 33);
  box(1, 17, 3.4, 19.4, 1, 0.5, 19, 60);
  box(9, 21, 25, 30, 3, 1, 19, 26);
  box(9, 18, 25, 21, 1.4, 0.6, 26, 38);
  box(1, 44, 3.4, 46.4, 1, 0.5, 19, 60);
  box(10, 40, 24, 46, 2.5, 1, 19, 28);
  box(30.6, 17, 33, 19.4, 1, 0.5, 19, 60);
  box(30.6, 44, 33, 46.4, 1, 0.5, 19, 60);
  const [rr, ri] = rings(-1, 15, 35, 47, 4, 1.6);
  put(solid(g), prism(P, front, rr, ri, 60, 63));
  mk("path", { d: [23, 31, 39].map((y) => seg(P(2, y, 63), P(32, y, 63))).join(""), class: "nf lo" }, g);
  box(32.5, 40.6, 37, 42.8, 0.8, 0.4, 39, 41.2);

  // the tablet, on an arm off the front post: its screen holds a short list and the lift gauge
  const shell = rrect(25, 32, 49, 50, 2.4, 4);
  mk("path", { d: poly(hull(onX(36.6, shell).concat(onX(38, shell)))), class: "sil hi" }, g);
  mk("path", { d: poly(onX(38, shell)), class: "nf lo" }, g);
  mk("path", { d: poly(onX(38.05, rrect(26.8, 33.8, 47.2, 48.2, 1.3, 4))), class: "nf" }, g);
  mk("path", { d: [45.2, 42.2, 39.2, 36.2].map((z) => seg(P(38.1, 29, z), P(38.1, 38.6, z))).join(""), class: "nf lo" }, g);
  mk("path", { d: poly(onX(38.1, rrect(41.4, 35.4, 44.6, 46.6, 1.2, 3))), class: "nf lo" }, g);
  const gauge = mk("path", { class: "nf hi" }, g);

  wheel(28, 35, 12); wheel(28, 35, 48);
  box(5, 58, 9, 62, 1.2, 0.6, 2, MAST);
  box(25, 58, 29, 62, 1.2, 0.6, 2, MAST);
  box(5, 58, 29, 62, 1.2, 0.6, MAST - 3, MAST);

  // what the lift moves: the carriage, two tines and the crate on them
  const moving = [
    [4, 62, 30, 64.5, 1, 0.5, 1, 13],
    [8, 64.5, 12, 92, 1, 0.5, 0, 1.8],
    [22, 64.5, 26, 92, 1, 0.5, 0, 1.8],
    [3, 66, 31, 92, 3, 1.4, 1.8, 20],
  ].map(([x0, y0, x1, y1, r, b, z0, z1]) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    return { ring, inner, z0, z1, s: solid(g) };
  });
  const slats = mk("path", { class: "nf lo" }, g);

  const sp = spring(F0 * R, { eps: 0.05 });
  let drawn = NaN;
  function draw() {
    const L = sp.x;
    if (L === drawn) return;
    drawn = L;
    for (const m of moving) put(m.s, prism(P, front, m.ring, m.inner, L + m.z0, L + m.z1));
    slats.setAttribute("d", [8, 14].map((dz) => seg(P(31, 70, L + 1.8 + dz), P(31, 88, L + 1.8 + dz))).join(""));
    const f = clamp(L / 62, 0, 1);
    gauge.setAttribute("d", poly(onX(38.15, rrect(42.1, 36.1, 43.9, 36.1 + Math.max(1.8, 9.8 * f), 0.8, 3))));
  }

  const B = register(stage, (dt) => { const m = stepS(sp, dt); draw(); return m; });
  bag.add(B.unregister);

  // the pointer's height between the floor under the mast and the mast's top: nothing drawn is tested
  const yFloor = P(17, 60, 0)[1], yTop = P(17, 60, MAST)[1];
  let over = null;
  function retarget() {
    if (over === null) { sp.t = F0 * R; read.textContent = "rest"; }
    else {
      sp.t = clamp((yFloor - over) / (yFloor - yTop), 0, 1) * R;
      read.textContent = `lift ${(sp.t * M_PER).toFixed(1)} m`;
    }
    B.wake();
  }
  bag.add(pointer(stage, {
    move: (p) => { over = p[1]; retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { R = v; retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "forklift",
  means: "A forklift with a tablet on its cab: the pointer's height lifts the crate, and the tablet's gauge rises with it.",
  rules: [1, 3, 8, 9],
  range: [40, 52, 62],
  tour: [[150, 70], [150, 250], [150, 150], null],
  mount,
});
