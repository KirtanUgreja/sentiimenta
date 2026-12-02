/**
 * Orbit: our projects on a turntable. A disc spins round a hub (the company), and on it stand one block per
 * project, each shaped after what it is: a shop, a phone, a tower of floors, a dashboard, a clinic, a book. A
 * spoke on the disc joins each one to the hub. The pointer's x turns the table on a spring, a stop per project;
 * the project that comes round to the front lifts on the 700ms curve, takes the bright edge and its spoke, and
 * the read-out names it. At rest the first project faces front. The slider is the table's turn, in projects.
 *
 * The projects come from the slot: data-hl-names='[["name", "shape"], ...]' (src/pages/customers.js), so the
 * page and the figure never disagree. Shapes: shop, phone, tower, dashboard, clinic, book.
 *
 * The pattern: scrub and pick, on a rotating frame. Every block is re-projected each frame from its angle, and
 * the blocks and the hub are re-ordered back to front by x + y, since the table's turn changes who covers whom.
 */
const {
  Cam, circ, clamp, facing, fit, flatDot, open, place, poly, prism, proj, rrect, ringAt, run, seg,
  spring, stepS, tween, tset, tval, tdone, disposer, mk, pointer, put, register, solid,
} = HL;

const RD = 100, DZ = 6, RO = 67, HR = 18, HH = 30, LIFT = 12, FRONT = Math.PI / 4;
// each shape: footprint [along the rim, across it], height, corner radius
const SHAPES = {
  shop: [32, 24, 24, 3],
  phone: [18, 5.5, 42, 2.4],
  tower: [20, 20, 58, 2.5],
  dashboard: [38, 26, 7, 3],
  clinic: [28, 28, 21, 3],
  book: [32, 23, 12, 2],
};

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const slot = stage.closest('[data-hl-slot]');
  let items = [];
  try { items = JSON.parse(slot?.dataset.hlNames || '[]'); } catch { items = []; }
  if (!items.length) items = [['project', 'shop']];
  const N = items.length, STEP = (Math.PI * 2) / N;

  const C = Cam(45, 0.62, 1.46);
  const box = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    box.push([RD * Math.cos(a), RD * Math.sin(a), 0], [RO * Math.cos(a), RO * Math.sin(a), 64 + LIFT]);
  }
  fit(C, box, 200, 168);
  const P = proj(C), front = facing(C);
  const g = mk('g', {}, svg);

  // the table: a disc, its inner groove, the ticks round its rim and the spokes, all on its top
  const disc = circ(RD, 96), discIn = circ(RD - 1.6, 96);
  put(solid(g), prism(P, front, disc, discIn, 0, DZ));
  mk('path', { d: poly(ringAt(P, circ(RD - 13, 96), DZ)), class: 'nf lo' }, g);
  const ticks = mk('path', { class: 'nf lo' }, g);
  const spokes = mk('path', { class: 'nf lo' }, g);
  const spokeHi = mk('path', { class: 'nf' }, g);
  const stand = mk('g', {}, g);

  // the hub: the company, a drum with a seam and a dot on its lid
  const hub = { key: 0, g: mk('g', {}, stand) };
  put(solid(hub.g), prism(P, front, circ(HR, 48), circ(HR - 1.4, 48), DZ, DZ + HH));
  mk('path', { d: open(ringAt(P, run(circ(HR, 48), front), DZ + HH * 0.45)), class: 'nf lo' }, hub.g);
  mk('path', { d: poly(ringAt(P, circ(HR - 6, 32), DZ + HH)), class: 'nf lo' }, hub.g);
  place(flatDot(hub.g, C, 2, 'dot m'), P(0, 0, DZ + HH));

  // a block: its shape in its own frame, a = along the rim, b = out from the hub
  const blocks = items.map(([name, shape], i) => {
    const [w, d, h, r] = SHAPES[shape] || SHAPES.shop;
    const b = { i, name, shape, w, d, h, g: mk('g', {}, stand), lift: tween(0), key: 0 };
    b.ring = rrect(-w / 2, -d / 2, w / 2, d / 2, r, 5);
    b.inner = rrect(-w / 2 + 1.3, -d / 2 + 1.3, w / 2 - 1.3, d / 2 - 1.3, Math.max(0.3, r - 1.3), 5);
    b.body = solid(b.g);
    b.marks = mk('path', { class: 'nf lo' }, b.g);
    return b;
  });

  // where a block stands at the table's turn t: its centre, and a map from its frame to the world
  function frame(b, t) {
    const th = t + b.i * STEP, c = Math.cos(th), s = Math.sin(th);
    const cx = RO * c, cy = RO * s;
    const to = (a, q) => [cx - a * s + q * c, cy + a * c + q * s];
    const ring = (rg) => rg.map((p) => {
      const [u, v] = to(p.u, p.v);
      return { u, v, nu: -p.nu * s + p.nv * c, nv: p.nu * c + p.nv * s };
    });
    return { th, c, s, cx, cy, to, ring };
  }

  // what each shape carries on its lid (and the tower, round its sides), in its own frame
  function marks(b, F, z) {
    const L = (a0, q0, a1, q1) => seg(P(...F.to(a0, q0), z), P(...F.to(a1, q1), z));
    const { w, d } = b;
    switch (b.shape) {
      case 'shop': // a striped awning along the outer edge, and the shop's door line
        return [-1, 0, 1].map((k) => L(-w / 2 + 3, d / 2 - 4 - k * 3 - 3, w / 2 - 3, d / 2 - 4 - k * 3 - 3)).join('') + L(-4, -d / 2 + 3, 4, -d / 2 + 3);
      case 'phone': // the glass on its top edge
        return L(-w / 2 + 2.5, 0, w / 2 - 2.5, 0);
      case 'tower': { // a floor seam every few metres, on the faces the camera sees
        const vis = run(F.ring(b.ring), front);
        return [0.25, 0.5, 0.75].map((k) => open(ringAt(P, vis, z - b.h * k))).join('') + poly(ringAt(P, F.ring(rrect(-w / 2 + 5, -d / 2 + 5, w / 2 - 5, d / 2 - 5, 1, 3)), z));
      }
      case 'dashboard': // four bars of a chart, rising out from the hub
        return [0.45, 0.8, 0.6, 1].map((k, n) => {
          const a = -w / 2 + 5 + n * ((w - 10) / 4), len = (d - 8) * k;
          return poly(ringAt(P, F.ring(rrect(a, -d / 2 + 4, a + (w - 10) / 4 - 2.5, -d / 2 + 4 + len, 0.6, 2)), z));
        }).join('');
      case 'clinic': { // a cross
        const k = 3, m = 8;
        const pts = [[-k, -m], [k, -m], [k, -k], [m, -k], [m, k], [k, k], [k, m], [-k, m], [-k, k], [-m, k], [-m, -k], [-k, -k]];
        return poly(pts.map(([a, q]) => P(...F.to(a, q), z)));
      }
      case 'book': // the spine across the middle and lines of text on both pages
        return L(0, -d / 2 + 2, 0, d / 2 - 2) + [-4, 0, 4].flatMap((q) => [L(-w / 2 + 4, q, -3, q), L(3, q, w / 2 - 4, q)]).join('');
      default:
        return '';
    }
  }

  const rot = spring(FRONT, { k: 70, c: 13, eps: 0.0015 });
  let drawn = NaN, act = 0, order = '';

  function paint(now) {
    const t = rot.x;
    const tk = [];
    for (let k = 0; k < 36; k++) {
      const a = t + (k / 36) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      tk.push(seg(P((RD - 4) * c, (RD - 4) * s, DZ), P((RD - (k % 3 ? 7 : 10)) * c, (RD - (k % 3 ? 7 : 10)) * s, DZ)));
    }
    ticks.setAttribute('d', tk.join(''));
    const sp = [];
    let hi = '';
    for (const b of blocks) {
      const F = frame(b, t), z0 = DZ + tval(b.lift, now), z1 = z0 + b.h;
      put(b.body, prism(P, front, F.ring(b.ring), F.ring(b.inner), z0, z1));
      b.marks.setAttribute('d', marks(b, F, z1));
      b.key = F.cx + F.cy;
      const spoke = seg(P((HR + 3) * F.c, (HR + 3) * F.s, DZ), P((RO - b.d / 2 - 3) * F.c, (RO - b.d / 2 - 3) * F.s, DZ));
      if (b.i === act) hi = spoke; else sp.push(spoke);
    }
    spokes.setAttribute('d', sp.join(''));
    spokeHi.setAttribute('d', hi);
    // back to front: the larger x + y, the nearer the viewer
    const all = [hub, ...blocks].sort((a, b) => a.key - b.key);
    const o = all.map((x) => (x === hub ? 'h' : x.i)).join(',');
    if (o !== order) { order = o; all.forEach((x) => stand.append(x.g)); }
  }

  const B = register(stage, (dt, now) => {
    let m = stepS(rot, dt);
    for (const b of blocks) if (!tdone(b.lift, now)) m = true;
    if (m || rot.x !== drawn) { drawn = rot.x; paint(now); }
    return m;
  });
  bag.add(B.unregister);

  // the pick: the project whose stop is nearest the pointer's x, and the table turns to bring it round
  function pick(i) {
    i = clamp(i, 0, N - 1);
    const now = performance.now();
    rot.t = FRONT - i * STEP;
    if (i !== act || order === '') {
      act = i;
      blocks.forEach((b) => {
        tset(b.lift, b.i === i ? LIFT : 0, now, b.i === i ? 120 : 0);
        b.body.sil.classList.toggle('hi', b.i === i);
      });
    }
    read.textContent = blocks[i].name;
    B.wake();
  }
  // a stop per project across the stage's middle 80%, so the first and the last sit inside the plate
  const x0 = 40, x1 = 360;
  function move(p) {
    const u = clamp((p[0] - x0) / (x1 - x0), 0, 1);
    pick(Math.round(u * (N - 1)));
  }
  pick(clamp(Math.round(value), 0, N - 1));
  paint(performance.now());

  bag.add(pointer(stage, { move, leave: () => {} }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => pick(Math.round(v)),
    destroy: bag.dispose,
  };
}

hairline({
  name: 'orbit',
  means: 'Our projects on a turntable round the company: the pointer turns the table, and the project at the front lifts.',
  rules: [1, 2, 8, 9],
  range: [0, 0, 5],
  tour: [[300, 160], [200, 160], [110, 160], [250, 160], null],
  mount,
});
