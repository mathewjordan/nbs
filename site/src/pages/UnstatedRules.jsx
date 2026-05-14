import PageHeader from '../components/PageHeader'
import './UnstatedRules.css'

const RULES = [
  {
    category: 'Typography',
    slug: 'typography',
    rules: [
      {
        title: 'Body Font Declaration',
        summary: 'Set the body font with a single CSS shorthand. The 62.5% base makes rem-to-px arithmetic trivial — 1rem = 10px, so every size in the codebase is a clean multiple of 10.',
        rationale: '62.5% of the browser\'s 16px default gives 10px. Instead of calculating that 22px is 1.375rem (÷ 16), you work with 10px as the base — 22px is simply 2.2rem. Every sizing decision becomes a direct multiple of 10, which makes the type scale readable as plain numbers in the source.',
        code: `body {\n  font: 62.5%/1.7em "Akkurat Pro Regular", Arial, sans-serif;\n}`,
      },
      {
        title: 'Load Fonts from the Northwestern CDN',
        summary: 'All three typefaces are hosted on Northwestern\'s central CDN. Use <link rel="preload"> for each font file in <head> — this loads the actual licensed fonts, including Akkurat Pro, which is not available on Google Fonts.',
        rationale: 'The CDN serves the real licensed faces. Preloading prevents flash of unstyled text and ensures correct fonts are in place before first paint. For projects outside Northwestern infrastructure, use the Google Fonts fallback stack.',
        code: `<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-Light.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-Bold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-ExtraBold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/Poppins-ExtraLight.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProLight.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProRegular.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/AkkuratProBold.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/noto-serif-v16-latin-italic.woff" as="font" type="font/woff" crossorigin="anonymous">
<link rel="preload" href="https://common.northwestern.edu/v8/css/fonts/noto-serif-v16-latin-700italic.woff" as="font" type="font/woff" crossorigin="anonymous">`,
      },
      {
        title: 'Always Use Type Scale Tokens',
        summary: 'Every font-size must reference a --type-* CSS custom property. Never hardcode an arbitrary value. If no existing token fits the role, define a new token rather than using a one-off value.',
        rationale: 'Arbitrary font sizes fragment the visual rhythm and make the type scale unauditable. Token-based sizing means every decision is intentional, consistent, and readable at a glance rather than a collection of scattered magic numbers.',
        tableHead: ['Token', 'Value'],
        rows: [
          { context: '--type-display', value: '3rem · 48px', modifier: 'limited' },
          { context: '--type-h1', value: '2.25rem · 36px', modifier: 'limited' },
          { context: '--type-h2', value: '1.75rem · 28px', modifier: 'limited' },
          { context: '--type-h3', value: '1.375rem · 22px', modifier: 'limited' },
          { context: '--type-body-lg', value: '1.3125rem · 21px', modifier: 'limited' },
          { context: '--type-body', value: '1.1875rem · 19px', modifier: 'limited' },
          { context: '--type-body-sm', value: '1.0625rem · 17px', modifier: 'limited' },
          { context: '--type-caption', value: '0.75rem · 12px', modifier: 'limited' },
          { context: '--type-data', value: '0.875rem · 14px', modifier: 'limited' },
        ],
      },
    ],
  },
  {
    category: 'Visual',
    slug: 'visual',
    rules: [
      {
        title: 'Border Radius',
        summary: 'Use sparingly. Default to sharp corners on almost everything — reserve rounding for small, icon-based UI controls only.',
        rationale: "Northwestern's design language is precise, considered, and formal. Excessive rounding signals consumer-product aesthetics that conflict with the brand's institutional authority.",
        tableHead: ['Context', 'Border Radius'],
        rows: [
          { context: 'Cards, panels, tables, containers, layout sections', value: 'None — 0px', modifier: 'default' },
          { context: 'Inline badges, tags, chips, code snippets', value: '3–6px maximum', modifier: 'limited' },
          { context: 'Small icon-based controls (play/pause, toggles, icon buttons)', value: 'Fully rounded / pill', modifier: 'allowed' },
          { context: 'Headers, hero sections, navigation bars, images', value: 'Never rounded', modifier: 'never' },
        ],
      },
      {
        title: 'Element Sizing',
        summary: 'Badges, chips, swatches, and labels should be sized generously. Padding inside elements is whitespace too — cramped elements undermine the brand\'s confident, open character.',
        rationale: 'Generous sizing communicates institutional confidence. Small, cramped UI elements feel utilitarian and low-quality — inconsistent with Northwestern\'s brand presence.',
        tableHead: ['Element', 'Principle'],
        rows: [
          { context: 'Badges and chips', value: 'Generous padding — never tight to the text', modifier: 'default' },
          { context: 'Color specimen blocks', value: 'Wide enough to read as a considered presentation', modifier: 'default' },
          { context: 'Internal padding vs. external spacing', value: 'Both matter equally', modifier: 'limited' },
          { context: 'When in doubt', value: 'More room, not less', modifier: 'allowed' },
        ],
      },
      {
        title: 'Borders',
        summary: 'Use sparingly. Cards, panels, and containers should not rely on a border to define their presence — white space, background, and hierarchy do that work.',
        rationale: "Borders as decoration add visual noise and fragment the layout. Northwestern's brand values open, generous white space — borders work against that.",
        tableHead: ['Context', 'Border'],
        rows: [
          { context: 'Cards, panels, content containers', value: 'None — use spacing', modifier: 'default' },
          { context: 'Table row separators', value: '1px hairline', modifier: 'limited' },
          { context: 'Structural page dividers (hr, section breaks)', value: '1px hairline', modifier: 'limited' },
          { context: 'Accent / active state indicators', value: 'Permitted', modifier: 'allowed' },
          { context: 'Dashed or decorative borders', value: 'Never', modifier: 'never' },
        ],
      },
      {
        title: 'Body Text Font',
        summary: 'Most body text uses Akkurat Pro regular. Reserve Noto Serif for news articles, blog posts, and long-form editorial content only.',
        rationale: 'The official brand docs position Noto Serif as the body substitute for Periódico Text — a print editorial face. In practice, most Northwestern web interfaces are UI-driven, not editorial. Akkurat Pro reads more naturally at UI scale and carries the right functional tone for documentation, descriptions, and interface copy.',
        tableHead: ['Content Type', 'Font'],
        rows: [
          { context: 'UI copy, descriptions, documentation, labels, navigation', value: 'Akkurat Pro regular', modifier: 'default' },
          { context: 'News articles, blog posts, long-form editorial', value: 'Noto Serif regular', modifier: 'allowed' },
          { context: 'Headlines and subheads in either context', value: 'Poppins — always', modifier: 'limited' },
        ],
      },
    ],
  },
]

function RuleCard({ rule }) {
  return (
    <div className="rule-card">
      <div className="rule-card__header">
        <h3 className="rule-card__title">{rule.title}</h3>
        <p className="rule-card__summary">{rule.summary}</p>
      </div>

      {rule.rows && (
        <table className="rule-table">
          <thead>
            <tr>
              {rule.tableHead.map((col) => <th key={col}>{col}</th>)}
            </tr>
          </thead>
          <tbody>
            {rule.rows.map(({ context, value, modifier }) => (
              <tr key={context}>
                <td>{context}</td>
                <td>
                  <span className={`rule-badge rule-badge--${modifier}`}>{value}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {rule.code && (
        <pre className="rule-code"><code>{rule.code}</code></pre>
      )}

      <div className="rule-card__rationale">
        <span className="rule-card__rationale-label">Why</span>
        <p>{rule.rationale}</p>
      </div>
    </div>
  )
}

export default function UnstatedRules() {
  return (
    <div>
      <PageHeader
        skill="unstated-rules-skill.md"
        title="Unstated Rules"
        description="Design decisions consistent with Northwestern's brand values that don't appear in the official guidelines — developed through direct experience applying the brand system."
      />

      {RULES.map(({ category, slug, rules }) => (
        <section key={slug} className="unstated-section">
          <h2>{category}</h2>
          <div className="rule-list">
            {rules.map((rule) => (
              <RuleCard key={rule.title} rule={rule} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
