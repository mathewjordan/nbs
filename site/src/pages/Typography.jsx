import PageHeader from '../components/PageHeader'
import './Typography.css'

const TYPE_SCALE = [
  {
    role: 'Display / Hero',
    family: 'Poppins',
    cssFamily: "'Poppins', sans-serif",
    size: '3rem',
    sizePx: 48,
    weight: 700,
    lineHeight: 1.1,
    specimen: 'Northwestern Excellence',
    usage: 'Hero banners, page-level display moments',
    headingColor: true,
  },
  {
    role: 'H1',
    family: 'Poppins',
    cssFamily: "'Poppins', sans-serif",
    size: '2.25rem',
    sizePx: 36,
    weight: 700,
    lineHeight: 1.15,
    specimen: 'Research That Shapes the World',
    usage: 'Page title — exactly one per page',
    headingColor: true,
  },
  {
    role: 'H2',
    family: 'Poppins',
    cssFamily: "'Poppins', sans-serif",
    size: '1.75rem',
    sizePx: 28,
    weight: 600,
    lineHeight: 1.2,
    specimen: 'Section Heading',
    usage: 'Major page sections',
    headingColor: true,
  },
  {
    role: 'H3',
    family: 'Poppins',
    cssFamily: "'Poppins', sans-serif",
    size: '1.375rem',
    sizePx: 22,
    weight: 600,
    lineHeight: 1.25,
    specimen: 'Subsection or Category Label',
    usage: 'Sub-sections and grouped content',
    headingColor: true,
  },
  {
    role: 'Body Large',
    family: 'Noto Serif',
    cssFamily: "'Noto Serif', serif",
    size: '1.3125rem',
    sizePx: 21,
    weight: 400,
    lineHeight: 1.7,
    specimen: 'Northwestern scholars pursue breakthroughs that matter — in medicine, policy, law, engineering, and the arts. The spirit of discovery drives every program.',
    usage: 'Lead paragraphs, editorial introductions',
    headingColor: false,
  },
  {
    role: 'Body',
    family: 'Noto Serif',
    cssFamily: "'Noto Serif', serif",
    size: '1.1875rem',
    sizePx: 19,
    weight: 400,
    lineHeight: 1.65,
    specimen: 'Northwestern scholars pursue breakthroughs that matter — in medicine, policy, law, engineering, and the arts. The spirit of discovery drives every program.',
    usage: 'Standard body copy and article text',
    headingColor: false,
  },
  {
    role: 'Body Small',
    family: 'Noto Serif',
    cssFamily: "'Noto Serif', serif",
    size: '1.0625rem',
    sizePx: 17,
    weight: 400,
    lineHeight: 1.65,
    specimen: 'Northwestern scholars pursue breakthroughs that matter — in medicine, policy, law, engineering, and the arts. The spirit of discovery drives every program.',
    usage: 'Supporting copy and secondary paragraphs',
    headingColor: false,
  },
  {
    role: 'Caption / Label',
    family: 'Poppins',
    cssFamily: "'Poppins', sans-serif",
    size: '0.75rem',
    sizePx: 12,
    weight: 600,
    lineHeight: 1.4,
    specimen: "Figure 1. Northwestern's Evanston Campus, 2024",
    usage: 'Image captions, form labels, UI labels',
    headingColor: false,
    textColor: 'var(--color-rich-black-60)',
  },
  {
    role: 'Data / UI Text',
    family: 'Akkurat Pro',
    cssFamily: '"Akkurat Pro Regular", \'IBM Plex Sans\', Arial, sans-serif',
    size: '0.875rem',
    sizePx: 14,
    weight: 400,
    lineHeight: 1.5,
    specimen: 'Enrollment 23,161 · Faculty 3,780 · Patents filed 2,450',
    usage: 'Tables, charts, data labels, UI controls',
    headingColor: false,
  },
]

const TYPEFACES = [
  {
    name: 'Poppins',
    role: 'Display / Headlines',
    printEquiv: 'Campton',
    source: 'Google Fonts',
    cssFamily: "'Poppins', sans-serif",
    weights: [
      { weight: 700, label: 'Bold · 700', specimen: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789' },
      { weight: 600, label: 'SemiBold · 600', specimen: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789' },
    ],
    rules: [
      'Headlines, subheads, navigation, captions, and form labels',
      'Minimum size for display headlines: 1.375rem (22px)',
      'Never use for body copy or running text',
      'Weights 600 (subheads/nav) and 700 (primary headlines) only',
      "No italic variants — Northwestern's type voice is clean and direct",
    ],
  },
  {
    name: 'Noto Serif',
    role: 'Body / Long-form Text',
    printEquiv: 'Periódico Text',
    source: 'Google Fonts',
    cssFamily: "'Noto Serif', serif",
    weights: [
      { weight: 400, label: 'Regular · 400', specimen: 'The quick brown fox jumps over the lazy dog.' },
      { weight: 700, label: 'Bold · 700', specimen: 'The quick brown fox jumps over the lazy dog.' },
      { weight: 400, label: 'Italic · 400', specimen: 'The quick brown fox jumps over the lazy dog.', italic: true },
    ],
    rules: [
      'Body copy, article text, and all long-form content',
      'Size range: 0.875rem–1.125rem for body; larger in editorial layouts',
      'Italic permitted for inline emphasis and blockquotes only',
      'Never use for primary headlines or navigation',
    ],
  },
  {
    name: 'Akkurat Pro',
    role: 'Data / UI Workhorse',
    printEquiv: null,
    source: 'Northwestern CDN only',
    cssFamily: '"Akkurat Pro Regular", \'IBM Plex Sans\', Arial, sans-serif',
    fallback: 'IBM Plex Sans (Google Fonts)',
    weights: [
      {
        weight: 400,
        label: 'Regular · 400 (IBM Plex Sans fallback shown)',
        specimen: 'Enrollment 23,161 · Faculty 3,780\nABCDEFGHIJKLMNOPQRSTUVWXYZ\n0123456789 / !@#$%',
        cssFamily: "'IBM Plex Sans', sans-serif",
      },
    ],
    rules: [
      'Data tables, charts, UI controls, numeric data, and small-scale labels',
      'Size range: 0.3125rem–1.1875rem (5px–19px)',
      'Never self-host — Northwestern CDN use only',
      'Never use in mobile applications — license prohibits it',
      'Fallback: IBM Plex Sans, then system sans-serif',
    ],
    warning: 'Never self-host Akkurat Pro. Only use via Northwestern\'s central CDN. Mobile apps must not use this font under any circumstances.',
  },
]

const HIERARCHY_RULES = [
  { rule: 'One display typeface per section', detail: 'Do not mix Poppins and Akkurat Pro in the same headline context.' },
  { rule: 'H1 is always Poppins', detail: 'H1 is the primary brand signal on any page — always Poppins in web contexts.' },
  { rule: 'Do not skip heading levels', detail: 'H1 → H2 → H3 must be sequential for accessibility and brand consistency.' },
  { rule: 'Heading color is Northwestern Purple', detail: 'Use #4E2A84 on light backgrounds. Use white on dark or purple backgrounds.' },
  { rule: 'Body text is Rich Black 80%', detail: '#342F2E for all running copy. Never use pure black (#000000) in digital UI.' },
  { rule: 'Captions and labels use Poppins', detail: 'Captions are display-adjacent. Use Poppins 600 at 0.75rem — never Noto Serif.' },
]

const FORBIDDEN_FONTS = [
  { font: 'Campton', reason: 'Licensed for print only — web use is a license violation' },
  { font: 'Periódico Text', reason: 'Licensed for print only — web use is a license violation' },
  { font: 'Periódico Display', reason: 'Licensed for print only — web use is a license violation' },
  { font: 'Arial, Helvetica, Georgia, and system fonts', reason: 'Not part of the Northwestern type system — use the approved web substitutes' },
  { font: 'Any unlicensed web font', reason: 'Brand violation and potential license violation' },
]

const A11Y_RULES = [
  { label: 'Min body text size', value: '0.875rem', sub: '14px', detail: 'Nothing smaller in any running copy' },
  { label: 'Min line-height', value: '1.5', sub: '1.65 preferred', detail: 'Required for all body copy' },
  { label: 'Max line length', value: '72ch', sub: 'measure', detail: 'Beyond this, reading fatigue increases' },
  { label: 'Min font weight', value: '400', sub: 'regular', detail: 'Never lighter for informational text' },
]

const CDN_LOAD_CODE = `<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-Light.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-Bold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-ExtraBold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-ExtraLight.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProLight.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProRegular.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProBold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/noto-serif-v16-latin-italic.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/noto-serif-v16-latin-700italic.woff" as="font" type="font/woff" crossorigin="anonymous">`

const FONT_LOAD_CODE = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Poppins:wght@600;700&display=swap" rel="stylesheet">`

const CSS_VARS_CODE = `--font-display: 'Poppins', sans-serif;
--font-body:    'Noto Serif', serif;
--font-data:    "Akkurat Pro Regular", 'IBM Plex Sans', Arial, sans-serif;`

function TypeSpecimen({ entry }) {
  const textColor = entry.headingColor
    ? 'var(--color-purple-100)'
    : entry.textColor || 'var(--color-rich-black-80)'

  return (
    <div className="type-specimen">
      <div className="type-specimen__header">
        <span className="type-specimen__role">{entry.role}</span>
        <div className="type-specimen__meta">
          <span className="type-chip">{entry.family}</span>
          <span className="type-chip">{entry.size} / {entry.sizePx}px</span>
          <span className="type-chip">{entry.weight}</span>
          <span className="type-chip">lh {entry.lineHeight}</span>
        </div>
      </div>
      <p
        className="type-specimen__text"
        style={{
          fontFamily: entry.cssFamily,
          fontSize: entry.size,
          fontWeight: entry.weight,
          lineHeight: entry.lineHeight,
          color: textColor,
        }}
      >
        {entry.specimen}
      </p>
      <span className="type-specimen__usage">{entry.usage}</span>
    </div>
  )
}

function TypefaceCard({ face }) {
  return (
    <div className="typeface-card">
      <div className="typeface-card__header">
        <p className="typeface-card__name" style={{ fontFamily: face.cssFamily }}>
          {face.name}
        </p>
        <span className="typeface-card__role">{face.role}</span>
      </div>

      <div className="typeface-card__meta">
        <div className="typeface-card__meta-row">
          <span className="typeface-card__label">Source</span>
          <span className="typeface-card__value">{face.source}</span>
        </div>
        {face.printEquiv && (
          <div className="typeface-card__meta-row">
            <span className="typeface-card__label">Print equiv.</span>
            <span className="typeface-card__value">{face.printEquiv} (licensed, not for web)</span>
          </div>
        )}
        {face.fallback && (
          <div className="typeface-card__meta-row">
            <span className="typeface-card__label">Fallback</span>
            <span className="typeface-card__value">{face.fallback}</span>
          </div>
        )}
        <div className="typeface-card__meta-row">
          <span className="typeface-card__label">CSS family</span>
          <code className="typeface-card__code">{face.cssFamily}</code>
        </div>
      </div>

      {face.warning && (
        <div className="typeface-card__warning">{face.warning}</div>
      )}

      <div className="typeface-card__specimens">
        {face.weights.map((w) => (
          <div key={w.label} className="typeface-card__weight">
            <span className="typeface-card__weight-label">{w.label}</span>
            <p
              className="typeface-card__specimen-text"
              style={{
                fontFamily: w.cssFamily || face.cssFamily,
                fontWeight: w.weight,
                fontStyle: w.italic ? 'italic' : 'normal',
              }}
            >
              {w.specimen}
            </p>
          </div>
        ))}
      </div>

      <ul className="typeface-card__rules">
        {face.rules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Typography() {
  return (
    <div>
      <PageHeader
        skill="visual/typography-skill.md"
        title="Typography"
        description="Northwestern's type system uses Poppins for display and headlines, Noto Serif for body copy, and Akkurat Pro for data and UI text. Web fonts are free Google-hosted substitutes for the licensed print faces."
      />

      <section className="type-section">
        <h2>Type Scale</h2>
        <p className="type-section__desc">
          Nine roles, each with a prescribed typeface, size, weight, and line-height. Base font size is 16px (1rem).
        </p>
        <div className="type-scale-list">
          {TYPE_SCALE.map((entry) => (
            <TypeSpecimen key={entry.role} entry={entry} />
          ))}
        </div>
      </section>

      <hr />

      <section className="type-section">
        <h2>Typefaces</h2>
        <p className="type-section__desc">
          Three typefaces cover all digital use cases. Poppins and Noto Serif load from Google Fonts.
          Akkurat Pro requires Northwestern's central CDN — never self-host.
        </p>
        <div className="typeface-grid">
          {TYPEFACES.map((face) => (
            <TypefaceCard key={face.name} face={face} />
          ))}
        </div>
      </section>

      <hr />

      <section className="type-section">
        <h2>Hierarchy Rules</h2>
        <div className="hierarchy-rules">
          {HIERARCHY_RULES.map(({ rule, detail }) => (
            <div key={rule} className="hierarchy-rule">
              <span className="hierarchy-rule__title">{rule}</span>
              <span className="hierarchy-rule__detail">{detail}</span>
            </div>
          ))}
        </div>
      </section>

      <hr />

      <section className="type-section">
        <h2>Not For Web</h2>
        <p className="type-section__desc">
          These fonts are licensed for print only, or are outside the Northwestern type system.
          Using them on the web is a brand violation — in some cases a license violation as well.
        </p>
        <table className="forbidden-table">
          <thead>
            <tr>
              <th>Font</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {FORBIDDEN_FONTS.map(({ font, reason }) => (
              <tr key={font}>
                <td><strong>{font}</strong></td>
                <td>{reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <hr />

      <section className="type-section">
        <h2>Accessibility</h2>
        <div className="a11y-grid">
          {A11Y_RULES.map(({ label, value, sub, detail }) => (
            <div key={label} className="a11y-card">
              <span className="a11y-card__label">{label}</span>
              <div className="a11y-card__value-row">
                <span className="a11y-card__value">{value}</span>
                <span className="a11y-card__sub">{sub}</span>
              </div>
              <span className="a11y-card__detail">{detail}</span>
            </div>
          ))}
        </div>
      </section>

      <hr />

      <section className="type-section">
        <h2>Font Loading</h2>
        <h3>Northwestern CDN — preferred</h3>
        <p className="type-section__desc">
          Place in <code>&lt;head&gt;</code> for Northwestern-hosted properties. Loads the actual licensed fonts including Akkurat Pro. These are preload hints — <code>@font-face</code> declarations are handled by the CDN stylesheet.
        </p>
        <pre className="code-block"><code>{CDN_LOAD_CODE}</code></pre>
        <h3 style={{ marginTop: '40px' }}>Google Fonts — external projects only</h3>
        <p className="type-section__desc">
          For third-party vendors or projects outside Northwestern infrastructure. IBM Plex Sans stands in for Akkurat Pro; Poppins and Noto Serif are identical to the CDN versions.
        </p>
        <pre className="code-block"><code>{FONT_LOAD_CODE}</code></pre>
        <h3 style={{ marginTop: '40px' }}>CSS Custom Properties</h3>
        <pre className="code-block"><code>{CSS_VARS_CODE}</code></pre>
      </section>
    </div>
  )
}
