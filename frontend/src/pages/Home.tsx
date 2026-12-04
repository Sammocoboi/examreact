import { useEffect, useRef, useState } from 'react'
import HomeIcon from './HomeIcon'
import HomePanel, { type Panel } from './HomePanel'
import { campaigns, categories, pieces, type CampaignAction, type CollectionFilter, type Piece } from './homeContent'

const bagKey = 'noir-form:bag:v1'

function readBag(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(bagKey) ?? '[]')
    return Array.isArray(stored) ? pieces.filter((piece) => stored.includes(piece.id)).map((piece) => piece.id) : []
  } catch {
    return []
  }
}

function Campaign({ onAction }: { onAction: (action: CampaignAction) => void }) {
  const [slide, setSlide] = useState(0)
  const campaign = campaigns[slide]

  function moveSlide(by: number) {
    setSlide((current) => (current + by + campaigns.length) % campaigns.length)
  }

  return (
    <section className="campaign" data-slide={slide} aria-label="Campaign" aria-roledescription="carousel">
      <img
        key={campaign.image}
        className="campaign-image"
        src={campaign.image}
        alt={campaign.alt}
        fetchPriority={slide === 0 ? 'high' : 'auto'}
        decoding="async"
      />
      <div className="campaign-copy" aria-live="polite">
        <h1>{campaign.title}</h1>
        <p>{campaign.subtitle}</p>
        <button className="outline-action" type="button" onClick={() => onAction(campaign.action)}>
          {campaign.label}
        </button>
      </div>
      <div className="campaign-controls">
        <span className="campaign-count" aria-label={`Slide ${slide + 1} of ${campaigns.length}`}>
          {String(slide + 1).padStart(2, '0')} / {String(campaigns.length).padStart(2, '0')}
        </span>
        <span className="campaign-progress" aria-hidden="true">
          <span style={{ width: `${((slide + 1) / campaigns.length) * 100}%` }} />
        </span>
        <button className="icon-button" type="button" aria-label="Previous slide" onClick={() => moveSlide(-1)}>
          <HomeIcon name="arrow" className="arrow-back" />
        </button>
        <button className="icon-button" type="button" aria-label="Next slide" onClick={() => moveSlide(1)}>
          <HomeIcon name="arrow" />
        </button>
      </div>
    </section>
  )
}

export default function Home() {
  const collectionRef = useRef<HTMLElement>(null)
  const [filter, setFilter] = useState<CollectionFilter>('All pieces')
  const [panel, setPanel] = useState<Panel | null>(null)
  const [bag, setBag] = useState(readBag)

  const filtered = filter !== 'All pieces'
  const visiblePieces = !filtered ? pieces : pieces.filter((piece) => (
    filter === 'New arrivals' ? piece.isNew : piece.category === filter
  ))

  useEffect(() => {
    try {
      localStorage.setItem(bagKey, JSON.stringify(bag))
    } catch {
      // The shopping bag remains available for this session.
    }
  }, [bag])

  function showCollection(nextFilter: CollectionFilter) {
    setFilter(nextFilter)
    collectionRef.current?.scrollIntoView({ block: 'start' })
  }

  function showCampaignAction(action: CampaignAction) {
    if (action === 'Archive') {
      setPanel({ kind: 'archive' })
    } else {
      showCollection(action)
    }
  }

  function showPiece(piece: Piece) {
    setPanel({ kind: 'piece', piece })
  }

  function addPiece(id: string) {
    setBag((previous) => previous.includes(id) ? previous : [...previous, id])
  }

  return (
    <div className="storefront" id="top">
      <a className="skip-link" href="#collection">Skip to collection</a>
      <header className="masthead">
        <a className="wordmark" href="#top" aria-label="Noir Form home">Noir Form</a>
        <nav className="masthead-nav" aria-label="Main navigation">
          <a href="#collection" onClick={() => setFilter('All pieces')}>Shop</a>
          <button type="button" onClick={() => setPanel({ kind: 'notes' })}>Lookbook</button>
          <button type="button" onClick={() => setPanel({ kind: 'archive' })}>Archive</button>
        </nav>
        <div className="masthead-actions">
          <button className="icon-button" type="button" aria-label="Search the collection" onClick={() => setPanel({ kind: 'search' })}>
            <HomeIcon name="search" />
          </button>
          <button className="icon-button bag-button" type="button" aria-label={`Shopping bag, ${bag.length} ${bag.length === 1 ? 'piece' : 'pieces'}`} onClick={() => setPanel({ kind: 'bag' })}>
            <HomeIcon name="bag" />
            <span aria-hidden="true">{bag.length}</span>
          </button>
        </div>
      </header>

      <main>
        <div className="editorial">
          <nav className="category-rail" aria-label="Collection categories">
            <ul>
              {categories.map((category) => (
                <li key={category}>
                  <button type="button" aria-pressed={filter === category} onClick={() => showCollection(category)}>
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <Campaign onAction={showCampaignAction} />

          <div className="editorial-aside">
            <button className="editorial-tile arrivals-tile" type="button" onClick={() => showCollection('New arrivals')}>
              <img src={campaigns[1].image} alt="" decoding="async" />
              <span className="tile-copy">
                <span className="tile-title">New arrivals</span>
                <span className="tile-link">Explore <HomeIcon name="arrow" /></span>
              </span>
            </button>
            <button className="editorial-tile archive-tile" type="button" onClick={() => setPanel({ kind: 'archive' })}>
              <img src={campaigns[2].image} alt="" decoding="async" />
              <span className="tile-copy">
                <span className="tile-title">The archive</span>
                <span className="tile-link">Discover <HomeIcon name="arrow" /></span>
              </span>
            </button>
          </div>
        </div>

        <section className="collection" id="collection" ref={collectionRef} tabIndex={-1} aria-labelledby="collection-title">
          <div className={filtered ? 'collection-filter' : 'sr-only'}>
            <h2 id="collection-title">{filtered ? filter : 'The collection'}</h2>
            {filtered ? <button className="text-link" type="button" onClick={() => setFilter('All pieces')}>View all pieces</button> : null}
          </div>
          <div className="collection-grid">
            {visiblePieces.map((piece) => (
              <button key={piece.id} className="piece-card" type="button" onClick={() => showPiece(piece)}>
                <span className="piece-frame">
                  <img src={piece.image} alt="" width="720" height="900" loading="lazy" decoding="async" />
                </span>
                <span className="piece-name">{piece.name}</span>
              </button>
            ))}
            <button className="notes-tile" type="button" onClick={() => setPanel({ kind: 'notes' })}>
              <span className="notes-title">Collection notes</span>
              <span className="tile-link">Read the notes <HomeIcon name="arrow" /></span>
            </button>
          </div>
        </section>
      </main>

      <HomePanel
        panel={panel}
        bag={bag}
        onClose={() => setPanel(null)}
        onOpenPiece={showPiece}
        onAddPiece={addPiece}
        onRemovePiece={(id) => setBag((previous) => previous.filter((pieceId) => pieceId !== id))}
        onOpenBag={() => setPanel({ kind: 'bag' })}
      />
    </div>
  )
}
