import { useMemo, useState } from 'react'
import { Badge, Button, Card, Input } from '../components'
import styles from './Configurator.module.css'

type Finish = 'All' | 'Oak' | 'Painted' | 'Walnut'
type Range = 'All' | 'Wall' | 'Base' | 'Tall'

interface Product {
  id: string
  name: string
  finish: Exclude<Finish, 'All'>
  range: Exclude<Range, 'All'>
  widthMm: number
  price: string
  stock: 'In stock' | 'Low stock' | 'Made to order'
  emoji: string
}

const PRODUCTS: Product[] = [
  {
    id: 'w-oak-600',
    name: 'Shaker Wall Unit',
    finish: 'Oak',
    range: 'Wall',
    widthMm: 600,
    price: '£189',
    stock: 'In stock',
    emoji: '🪵',
  },
  {
    id: 'b-paint-1000',
    name: 'Handleless Base',
    finish: 'Painted',
    range: 'Base',
    widthMm: 1000,
    price: '£245',
    stock: 'In stock',
    emoji: '🗄️',
  },
  {
    id: 't-walnut-600',
    name: 'Larder Tall',
    finish: 'Walnut',
    range: 'Tall',
    widthMm: 600,
    price: '£420',
    stock: 'Low stock',
    emoji: '📐',
  },
  {
    id: 'w-paint-300',
    name: 'End Panel Wall',
    finish: 'Painted',
    range: 'Wall',
    widthMm: 300,
    price: '£96',
    stock: 'In stock',
    emoji: '📦',
  },
  {
    id: 'b-oak-800',
    name: 'Drawer Base',
    finish: 'Oak',
    range: 'Base',
    widthMm: 800,
    price: '£310',
    stock: 'Made to order',
    emoji: '🧰',
  },
  {
    id: 't-paint-500',
    name: 'Appliance Housing',
    finish: 'Painted',
    range: 'Tall',
    widthMm: 500,
    price: '£355',
    stock: 'In stock',
    emoji: '🧊',
  },
]

function stockTone(stock: Product['stock']) {
  if (stock === 'In stock') return 'success' as const
  if (stock === 'Low stock') return 'warning' as const
  return 'info' as const
}

export function Configurator() {
  const [query, setQuery] = useState('')
  const [finish, setFinish] = useState<Finish>('All')
  const [range, setRange] = useState<Range>('All')
  const [quoteCount, setQuoteCount] = useState(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((product) => {
      if (finish !== 'All' && product.finish !== finish) return false
      if (range !== 'All' && product.range !== range) return false
      if (!q) return true
      return (
        product.name.toLowerCase().includes(q) ||
        product.finish.toLowerCase().includes(q) ||
        String(product.widthMm).includes(q)
      )
    })
  }, [query, finish, range])

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <h2>Cabinet Configurator</h2>
          <p>
            Build a trade quote from Homestead ranges. Filter by finish and unit
            type, then add cabinets to your depot collection.
          </p>
        </div>
        <div className={styles.heroMeta}>
          <Badge tone="brand">Trade counter</Badge>
          <span>Depot · Leeds North</span>
        </div>
      </header>

      {/*
        TODO(demo): Implement PromoBanner from Figma via Code Connect.
        Expected: a slim promotional strip below the hero — seasonal trade offer
        (e.g. "Spring soft-close upgrade · free with 10+ units") using Button + Badge.
        Leave this slot empty until the live Cursor + Figma handoff demo.
      */}
      <div
        className={styles.todoSlot}
        data-demo-slot="promo-banner"
        aria-label="Promo banner placeholder for Figma demo"
      >
        <p>
          <strong>Missing section — implement from Figma</strong>
        </p>
        <p>
          PromoBanner goes here. See <code>TODO(demo)</code> in{' '}
          <code>Configurator.tsx</code>.
        </p>
      </div>

      <div className={styles.layout}>
        <aside>
          <Card elevated={false} className={styles.filters}>
            <h3>Filters</h3>
            <Input
              label="Search"
              placeholder="Name, finish, width…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />

            <fieldset className={styles.filterGroup}>
              <legend>Finish</legend>
              <div className={styles.chipRow}>
                {(['All', 'Oak', 'Painted', 'Walnut'] as Finish[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`${styles.chip} ${finish === option ? styles.chipActive : ''}`}
                    onClick={() => setFinish(option)}
                    aria-pressed={finish === option}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className={styles.filterGroup}>
              <legend>Unit type</legend>
              <div className={styles.chipRow}>
                {(['All', 'Wall', 'Base', 'Tall'] as Range[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`${styles.chip} ${range === option ? styles.chipActive : ''}`}
                    onClick={() => setRange(option)}
                    aria-pressed={range === option}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery('')
                setFinish('All')
                setRange('All')
              }}
            >
              Clear filters
            </Button>
          </Card>
        </aside>

        <section>
          <div className={styles.resultsHeader}>
            <h3>Cabinets</h3>
            <p className={styles.resultsMeta}>
              {filtered.length} result{filtered.length === 1 ? '' : 's'}
            </p>
          </div>

          {filtered.length === 0 ? (
            /*
              TODO(demo): Replace this plain message with an EmptyState component
              designed in Figma (illustration + title + secondary CTA).
              Wire via Code Connect once the EmptyState node is published.
            */
            <Card elevated={false}>
              <div className={styles.todoSlot} data-demo-slot="empty-state">
                <p>
                  <strong>No cabinets match</strong>
                </p>
                <p>
                  EmptyState component not implemented yet — pull from Figma in the
                  live demo (<code>TODO(demo)</code>).
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery('')
                    setFinish('All')
                    setRange('All')
                  }}
                >
                  Reset filters
                </Button>
              </div>
            </Card>
          ) : (
            <div className={styles.grid}>
              {filtered.map((product) => (
                <Card key={product.id} padding="sm">
                  <div className={styles.productMedia} aria-hidden>
                    {product.emoji}
                  </div>
                  <div className={styles.productBody}>
                    <Badge tone={stockTone(product.stock)}>{product.stock}</Badge>
                    <h4>{product.name}</h4>
                    <p>
                      {product.finish} · {product.range} · {product.widthMm}mm
                    </p>
                    <div className={styles.priceRow}>
                      <span className={styles.price}>{product.price}</span>
                      <span>ex VAT</span>
                    </div>
                    <div className={styles.productActions}>
                      <Button
                        size="sm"
                        onClick={() => setQuoteCount((count) => count + 1)}
                      >
                        Add to quote
                      </Button>
                      <Button size="sm" variant="ghost">
                        Spec
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>

      <footer className={styles.ctaBar}>
        <div>
          <strong>
            {quoteCount === 0
              ? 'Your quote is empty'
              : `${quoteCount} item${quoteCount === 1 ? '' : 's'} in quote`}
          </strong>
          <span>Collect from Leeds North · next-day cut available</span>
        </div>
        <div className={styles.ctaActions}>
          <Button variant="secondary">Save draft</Button>
          <Button disabled={quoteCount === 0}>Review quote</Button>
        </div>
      </footer>
    </div>
  )
}
