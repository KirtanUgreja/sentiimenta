// Hairline figures (hairline/*.js, mounted by hairline/host.js): isometric line drawings that answer the
// pointer, one object per service. These are their slots; the drawing itself is added by script.

// what each figure is, for screen readers, and what its read-out says before the pointer arrives
const FIGURES = {
  stack: {
    label: 'A line drawing of one system in four layers: its data, an AI model, the ERP and the app on top. Moving the pointer across it spreads the layers and picks one.',
  },
  cabinet: {
    title: 'ERP records · 4 drawers', rest: 'Point at a drawer',
    label: 'A line drawing of a filing cabinet with four drawers: orders, stock, people and accounts. The drawer under the pointer slides out and shows its folders.',
  },
  forklift: {
    title: 'Forklift tablet app', rest: 'Point high or low',
    label: 'A line drawing of a forklift with a tablet mounted on its cab. Moving the pointer up lifts the crate, and the gauge on the tablet rises with it.',
  },
  phone: {
    title: 'Field staff app · 15 screens', rest: 'Point at an app',
    label: 'A line drawing of a phone lying flat with fifteen app tiles on its screen. The tiles near the pointer rise from the glass.',
  },
  orbit: {
    rest: 'Point left or right',
    label: 'A line drawing of a turntable: a hub in the middle and one block per project round it, each shaped after the project. Moving the pointer sideways turns the table, and the project that comes to the front lifts and is named.',
  },
  fit: {
    title: '>>> model.fit(readings)', rest: 'Point left or right',
    label: 'A line drawing of thirty data readings with a model surface fitted through them. Moving the pointer sideways tilts the model, and the readings it fits light up.',
  },
}

// The kernel reads the pointer as if the stage were 400 × 320, so a stage is always 5:4. In a box of any
// other shape it sits centred in .hl__box (a size container), as large as fits times --hl-zoom; past 1 the
// box clips the viewBox's empty margins, never the stage's proportions, so the pointer still lands true.
function Stage({ name }) {
  return (
    <div className="hl__box">
      <div className="hl__stage" data-hl-stage role="img" aria-label={FIGURES[name].label} />
    </div>
  )
}

// the bare drawing
export function Figure({ name, className = '', play = true }) {
  return (
    <div className={`hl ${className}`} data-hl-slot={name} data-hl-play={play ? '' : undefined}>
      <Stage name={name} />
    </div>
  )
}

// a framed drawing: a bar with its title and the live read-out over the stage
export function Plate({ name, className = '', title, foot, spot, names }) {
  const f = FIGURES[name]
  return (
    <div className={`hl hl-plate ${className}`} data-hl-slot={name} data-hl-play="" data-hl-names={names}
      {...(spot ? { 'data-moment': 'cursor-spotlight', 'data-moment-opts': '{"rest": [0.62, 0.42], "radius": 380}' } : {})}>
      <div className="hl-plate__bar">
        <span className="hl-plate__title">{title || f.title}</span>
        <span className="hl-plate__read" data-hl-read data-rest={f.rest} aria-hidden="true">{f.rest}</span>
      </div>
      <Stage name={name} />
      {foot}
    </div>
  )
}
