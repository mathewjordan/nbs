import PageHeader from '../components/PageHeader'
import ColorSwatch from '../components/ColorSwatch'
import { PURPLE_SCALE, RICH_BLACK_SCALE, SECONDARY_BRIGHTS, SECONDARY_DARKS, WHITE, OFFWHITE } from '../tokens/colors'
import './Colors.css'

function SwatchList({ colors }) {
  return (
    <div className="swatch-list">
      {colors.map((color) => (
        <ColorSwatch key={color.hex} color={color} />
      ))}
    </div>
  )
}

function Section({ title, children, description }) {
  return (
    <section className="color-section">
      <h2>{title}</h2>
      {description && <p className="color-section__description">{description}</p>}
      {children}
    </section>
  )
}

function Legend() {
  return (
    <div className="legend">
      <span className="legend__item"><span className="swatch__derived">◆</span> Derived by interpolation (not officially specified)</span>
      <span className="legend__item"><span className="swatch__wcag swatch__wcag--AAA">AAA</span> Passes WCAG 2.1 AAA</span>
      <span className="legend__item"><span className="swatch__wcag swatch__wcag--AA">AA</span> Passes WCAG 2.1 AA</span>
      <span className="legend__item"><span className="swatch__wcag swatch__wcag--large">Large only</span> Large text only</span>
      <span className="legend__item"><span className="swatch__wcag swatch__wcag--decorative">Decorative</span> Decorative use only</span>
    </div>
  )
}

export default function Colors() {
  const darkerShades = PURPLE_SCALE.filter(c => c.stop >= 110)  // 160→110
  const primary      = PURPLE_SCALE.filter(c => c.stop === 100) // 100
  const lighterTints = PURPLE_SCALE.filter(c => c.stop <= 90)   // 90→10

  return (
    <div>
      <PageHeader
        skill="visual/color-skill.md"
        title="Color"
        description="Northwestern's color system is built on Northwestern Purple and its tints and shades, grounded in white space, and extended by a limited secondary palette for differentiation contexts only."
      />

      <Legend />

      <Section
        title="Northwestern Purple"
        description="Purple 160 (darkest) through Purple 10 (lightest). Do not use any purple outside this range."
      >
        <SwatchList colors={[...darkerShades, ...primary, ...lighterTints]} />
      </Section>

      <hr />

      <Section
        title="Rich Black & Gray Scale"
        description="Rich Black (CMYK 50,50,50,100) and its tints. Rich Black 80% is the primary UI text color. Never use pure #000000 in digital interfaces."
      >
        <SwatchList colors={RICH_BLACK_SCALE} />
      </Section>

      <hr />

      <Section title="White & Offwhite">
        <SwatchList colors={[WHITE, OFFWHITE]} />
      </Section>

      <hr />

      <Section
        title="Secondary — Brights"
        description="Use rarely and sparingly. No secondary color may become the predominant color for any school, center, institute, or department."
      >
        <SwatchList colors={SECONDARY_BRIGHTS} />
      </Section>

      <Section
        title="Secondary — Darks"
        description="Each dark pairs with its corresponding bright for use in charts, graphs, and differentiation contexts."
      >
        <SwatchList colors={SECONDARY_DARKS} />
      </Section>
    </div>
  )
}
