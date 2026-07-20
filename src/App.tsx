import { useState } from 'react'
import { Configurator } from './pages/Configurator'
import { Gallery } from './pages/Gallery'
import styles from './App.module.css'

type Tab = 'gallery' | 'configurator'

export default function App() {
  const [tab, setTab] = useState<Tab>('configurator')

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <div className={styles.mark} aria-hidden>
            H
          </div>
          <div className={styles.brandText}>
            <strong>Homestead Trade</strong>
            <span>Design handoff demo</span>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Primary">
          <button
            type="button"
            className={`${styles.navButton} ${tab === 'gallery' ? styles.navButtonActive : ''}`}
            onClick={() => setTab('gallery')}
            aria-pressed={tab === 'gallery'}
          >
            Design system
          </button>
          <button
            type="button"
            className={`${styles.navButton} ${tab === 'configurator' ? styles.navButtonActive : ''}`}
            onClick={() => setTab('configurator')}
            aria-pressed={tab === 'configurator'}
          >
            Cabinet configurator
          </button>
        </nav>
      </header>

      <main className={styles.main}>
        {tab === 'gallery' ? <Gallery /> : <Configurator />}
      </main>

      <footer className={styles.footer}>
        Homestead Trade · fictional brand for Cursor + Figma Code Connect demos
      </footer>
    </div>
  )
}
