/**
 * Phone: a phone lying on its back, its screen a grid of fifteen app tiles.
 * The pointer is projected onto the glass, and each tile rises on its own
 * spring by its distance to it, so the apps near the hand stand up. At rest
 * two tiles stand, the taller bright. The slider is the reach, in tiles.
 *
 * The pattern: a field. Springs, a falloff that reaches a floor, and a hit
 * test on the glass plane, which never moves.
 */
const {
  Cam, clamp, facing, fit, poly, prism, proj, rings, rrect, ringAt, hull, open, run, unproj,
  spring, stepS, disposer, mk, pointer, put, register, solid,
} = HL;

const PW = 64, PH = 128, PZ = 5, COLS = 3, ROWS = 5, TS = 14, PITCH = 19, X0 = 7, Y0 = 18, HMAX = 30;
const NAMES = ["orders", "stock", "visits", "scan", "chat", "maps", "photos", "sign", "pay", "alerts", "reports", "tasks", "team", "files", "admin"];
const falloff = (u) => (u <= 0 ? 1 : u <= 0.45 ? 1 - (u / 0.45) * 0.68 : u <= 1 ? 0.32 - ((u - 0.45) / 0.55) * 0.26 : 0.06);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let R = value * PITCH, over = null;
  const C = Cam(45, 0.5, 2.15);
  fit(C, [[0, 0, 0], [PW + 2, 0, 0], [0, PH, 0], [PW + 2, PH, 0], [0, 0, PZ + HMAX], [PW, PH, PZ + 4]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // the body: a large round, so both rings are built with more steps than rings() takes
  const outer = rrect(0, 0, PW, PH, 11, 14), inner = rrect(1.6, 1.6, PW - 1.6, PH - 1.6, 9.4, 14);
  put(solid(g), prism(P, front, outer, inner, 0, PZ));
  // the side button, on the near long edge
  const [br, bi] = rings(PW - 0.2, 34, PW + 1.4, 48, 0.6, 0.3);
  put(solid(g), prism(P, front, br, bi, 1.4, 3.6));
  // the glass's edge, the camera's pill and the home bar
  mk("path", { d: poly(ringAt(P, rrect(3.4, 3.4, PW - 3.4, PH - 3.4, 8.2, 14), PZ)), class: "nf lo" }, g);
  mk("path", { d: poly(ringAt(P, rrect(PW / 2 - 7, 7, PW / 2 + 7, 10.6, 1.8, 4), PZ)), class: "nf" }, g);
  mk("path", { d: poly(ringAt(P, rrect(PW / 2 - 11, PH - 9, PW / 2 + 11, PH - 7.6, 0.7, 3), PZ)), class: "nf lo" }, g);

  const tiles = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x0 = X0 + c * PITCH + (PW - 2 * X0 - (COLS - 1) * PITCH - TS) / 2, y0 = Y0 + r * PITCH;
    const cx = x0 + TS / 2, cy = y0 + TS / 2;
    const [ring, inn] = rings(x0, y0, x0 + TS, y0 + TS, 3.8, 1);
    const h0 = 0.8 + 18 * Math.exp(-((c - 0.2) ** 2 + (r - 1) ** 2) / 0.9) + 9 * Math.exp(-((c - 2) ** 2 + (r - 3.2) ** 2) / 0.7);
    tiles.push({ n: r * COLS + c, cx, cy, ring, inn, h0, sp: spring(h0, { eps: 0.04 }), drawn: NaN });
  }
  // back to front: by distance from the far corner
  tiles.sort((a, b) => a.cx + a.cy - (b.cx + b.cy));
  for (const t of tiles) t.el = solid(g);
  const peak = tiles.reduce((a, b) => (b.h0 > a.h0 ? b : a));

  function drawTile(t) {
    const h = Math.max(0.6, t.sp.x);
    if (h === t.drawn) return;
    t.drawn = h;
    put(t.el, prism(P, front, t.ring, t.inn, PZ, PZ + h));
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const t of tiles) { if (stepS(t.sp, dt)) m = true; drawTile(t); }
    return m;
  });
  bag.add(B.unregister);

  let lit = null;
  function light(t) {
    if (t === lit) return;
    if (lit) lit.el.sil.classList.remove("hi");
    lit = t;
    lit.el.sil.classList.add("hi");
  }

  function retarget() {
    let under = null;
    for (const t of tiles) {
      if (!over) { t.sp.t = t.h0; continue; }
      const dx = t.cx - over[0], dy = t.cy - over[1];
      t.sp.t = HMAX * falloff(Math.hypot(dx, dy) / R);
      if (Math.abs(dx) <= PITCH / 2 && Math.abs(dy) <= PITCH / 2) under = t;
    }
    const onPhone = over && over[0] > -6 && over[0] < PW + 6 && over[1] > -6 && over[1] < PH + 6;
    if (!onPhone && over) for (const t of tiles) t.sp.t = t.h0;
    light(onPhone && under ? under : peak);
    read.textContent = onPhone && under ? NAMES[under.n] : "rest";
    B.wake();
  }
  light(peak);

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], PZ); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { R = clamp(v, 0.6, 4) * PITCH; if (over) retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "phone",
  means: "A phone lying on its back: the app tiles near the pointer stand up from the glass.",
  rules: [1, 3, 5, 9],
  range: [1, 1.6, 2.4],
  tour: [[236, 120], [170, 190], [128, 232], null],
  mount,
});
