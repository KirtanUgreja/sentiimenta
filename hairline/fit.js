/**
 * Fit: thirty readings stand on stems over a plinth, and a model, a wire
 * surface, is fitted through them. The pointer's x tilts the surface on a
 * spring, and the readings it passes close to are bright. Let go and it
 * settles back on the best fit. The read-out is the fit's score. The slider
 * is how noisy the data is.
 *
 * The pattern: a continuous value on one spring. The hit test is the
 * pointer's x alone, which nothing drawn can move. The surface is a wire
 * mesh, not a plate, so no reading is hidden behind it.
 */
const {
  Cam, clamp, fit, facing, lerp, poly, prism, proj, rings, rrect, seg,
  spring, stepS, disposer, mk, pointer, put, register, solid, place,
} = HL;

const XW = 120, YW = 100, CX = 60, C0 = 30, TRUE_M = 0.3, MLO = -0.35, MHI = 0.5;
// a fixed jitter, so the data is the same on every visit
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) - 0.5; };

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let noise = value;
  const C = Cam(45, 0.5, 1.78);
  fit(C, [[-4, -4, -6], [XW + 4, -4, -6], [-4, YW + 4, -6], [XW + 4, YW + 4, -6], [0, 0, C0 - MLO * CX + 6], [XW, 0, C0 + MHI * CX + 6]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const [pr, pi] = rings(-4, -4, XW + 4, YW + 4, 8, 2);
  put(solid(g), prism(P, front, pr, pi, -6, -2));

  const pts = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    const n = r * 6 + c, x = 10 + c * 20 + hash(n) * 8, y = 10 + r * 20 + hash(n + 50) * 8;
    pts.push({ x, y, e: hash(n + 100) * 2, z: 0 });
  }
  const shape = () => { for (const p of pts) p.z = C0 + TRUE_M * (p.x - CX) + p.e * noise; };
  shape();
  // the best slope through the mean: what the plate settles on when nobody touches it
  const best = () => {
    let sxz = 0, sxx = 0;
    for (const p of pts) { sxz += (p.x - CX) * (p.z - C0); sxx += (p.x - CX) ** 2; }
    return clamp(sxz / sxx, MLO, MHI);
  };
  const score = (m) => {
    const mz = pts.reduce((a, p) => a + p.z, 0) / pts.length;
    let res = 0, tot = 0;
    for (const p of pts) { res += (p.z - (C0 + m * (p.x - CX))) ** 2; tot += (p.z - mz) ** 2; }
    return clamp(1 - res / tot, 0, 1);
  };

  const stems = mk("path", { class: "nf lo" }, g);
  const mesh = mk("path", { class: "nf lo" }, g), rim = mk("path", { class: "nf sil" }, g);
  for (const p of pts) p.dot = mk("circle", { r: 2, class: "dot m" }, g);
  const drawStems = () => stems.setAttribute("d", pts.map((p) => seg(P(p.x, p.y, -2), P(p.x, p.y, p.z))).join(""));

  const sp = spring(best(), { eps: 0.0005 });
  const outer = rrect(0, 0, XW, YW, 7, 10);
  let drawn = NaN, tol = 0;
  function draw() {
    const m = sp.x;
    if (m === drawn) return;
    drawn = m;
    const zf = (x) => C0 + m * (x - CX);
    rim.setAttribute("d", poly(outer.map((q) => P(q.u, q.v, zf(q.u)))));
    let d = "";
    for (let u = 20; u < XW; u += 20) d += seg(P(u, 1, zf(u)), P(u, YW - 1, zf(u)));
    for (let v = 20; v < YW; v += 20) d += seg(P(1, v, zf(1)), P(XW - 1, v, zf(XW - 1)));
    mesh.setAttribute("d", d);
    for (const p of pts) {
      place(p.dot, P(p.x, p.y, p.z));
      p.dot.setAttribute("class", Math.abs(p.z - zf(p.x)) < tol ? "dot" : "dot m");
    }
  }

  const B = register(stage, (dt) => { const m = stepS(sp, dt); draw(); return m; });
  bag.add(B.unregister);

  let over = null;
  function retarget() {
    tol = 1.2 + noise * 0.9;
    drawStems();
    sp.t = over === null ? best() : lerp(MLO, MHI, clamp((over - 90) / 220, 0, 1));
    read.textContent = over === null ? "rest" : `fit ${score(sp.t).toFixed(2)}`;
    drawn = NaN;
    B.wake();
  }
  retarget();

  bag.add(pointer(stage, {
    move: (p) => { over = p[0]; retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { noise = v; shape(); retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "fit",
  means: "Thirty readings and a model surface fitted through them: the pointer tilts it, and the readings it fits light up.",
  rules: [1, 3, 6, 8],
  range: [3, 6, 10],
  tour: [[110, 160], [300, 160], [205, 160], null],
  mount,
});
