import './ColorSwatch.css'

const WCAG_LABELS = {
  AAA:        { label: 'AAA',        title: 'Passes WCAG 2.1 AAA — all text sizes' },
  AA:         { label: 'AA',         title: 'Passes WCAG 2.1 AA — all text sizes' },
  large:      { label: 'Large only', title: 'Passes WCAG 2.1 AA for large text only (≥18pt / ≥14pt bold)' },
  decorative: { label: 'Decorative', title: 'Fails contrast — decorative use only, never for text' },
}

export default function ColorSwatch({ color }) {
  const { name, hex, rgb, official, primary, note, wcag } = color
  const wcagInfo = wcag ? WCAG_LABELS[wcag] : null

  const isDark = rgb && (rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114) < 140
  const textOnSwatch = isDark ? '#FFFFFF' : '#342F2E'

  return (
    <div className={`swatch${primary ? ' swatch--primary' : ''}`}>
      <div
        className="swatch__block"
        style={{ backgroundColor: hex, color: textOnSwatch }}
        title={hex}
      >
        {primary && <span className="swatch__primary-label">Primary</span>}
      </div>
      <div className="swatch__info">
        <span className="swatch__name">{name}</span>
        <code className="swatch__hex">{hex}</code>
        {rgb && <span className="swatch__rgb">RGB {rgb.join(', ')}</span>}
        <div className="swatch__meta">
          {!official && <span className="swatch__derived" title="Derived by interpolation — not officially specified">◆</span>}
          {wcagInfo && (
            <span className={`swatch__wcag swatch__wcag--${wcag}`} title={wcagInfo.title}>
              {wcagInfo.label}
            </span>
          )}
        </div>
        {note && <p className="swatch__note">{note}</p>}
      </div>
    </div>
  )
}
