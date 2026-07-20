import { Badge, Button, Card, Input } from '../components'
import styles from './Gallery.module.css'

const colorTokens = [
  { name: 'Forest 700', varName: '--color-forest-700', value: '#2f5236' },
  { name: 'Forest 100', varName: '--color-forest-100', value: '#e8f0ea' },
  { name: 'Wood 500', varName: '--color-wood-500', value: '#a67c52' },
  { name: 'Wood 100', varName: '--color-wood-100', value: '#f5ebe0' },
  { name: 'Cream 50', varName: '--color-cream-50', value: '#fdfaf6' },
  { name: 'Ink 900', varName: '--color-ink-900', value: '#1c1917' },
]

export function Gallery() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h2>Design system gallery</h2>
        <p>
          Homestead Trade primitives used across trade-counter and kitchen-planning
          screens. Mapped to Figma via Code Connect for the Cursor demo.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="tokens-heading">
        <h3 id="tokens-heading">Color tokens</h3>
        <div className={styles.swatchGrid}>
          {colorTokens.map((token) => (
            <div key={token.varName} className={styles.swatch}>
              <div
                className={styles.swatchColor}
                style={{ background: `var(${token.varName})` }}
              />
              <div className={styles.swatchMeta}>
                <strong>{token.name}</strong>
                <span>{token.value}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="buttons-heading">
        <h3 id="buttons-heading">Button</h3>
        <div className={styles.row}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" size="sm">
            Small
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="badges-heading">
        <h3 id="badges-heading">Badge</h3>
        <div className={styles.row}>
          <Badge tone="brand">Trade only</Badge>
          <Badge tone="success">In stock</Badge>
          <Badge tone="warning">Low stock</Badge>
          <Badge tone="info">New</Badge>
          <Badge tone="neutral">Archived</Badge>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="inputs-heading">
        <h3 id="inputs-heading">Input</h3>
        <div className={styles.stack}>
          <Input label="Search cabinets" placeholder="e.g. wall unit 600mm" hint="Press Enter to search" />
          <Input label="Trade account" defaultValue="HT-48291" error="Account not found" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="cards-heading">
        <h3 id="cards-heading">Card</h3>
        <div className={styles.cardDemo}>
          <Card>
            <div className={styles.cardBody}>
              <Badge tone="success">In stock</Badge>
              <h4>Shaker Oak Wall</h4>
              <p>600mm · Soft-close hinges · Trade pack of 1</p>
              <Button size="sm">Add to quote</Button>
            </div>
          </Card>
          <Card elevated={false} padding="lg">
            <div className={styles.cardBody}>
              <h4>Flat card</h4>
              <p>Use for nested surfaces and filter panels.</p>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
