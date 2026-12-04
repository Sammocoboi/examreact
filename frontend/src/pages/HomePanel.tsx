import { useEffect, useRef, useState } from 'react'
import HomeIcon from './HomeIcon'
import { pieces, stories, type Piece } from './homeContent'

export type Panel =
  | { kind: 'search' | 'bag' | 'notes' | 'archive' }
  | { kind: 'piece'; piece: Piece }

interface PanelProps {
  panel: Panel | null
  bag: string[]
  onClose: () => void
  onOpenPiece: (piece: Piece) => void
  onAddPiece: (id: string) => void
  onRemovePiece: (id: string) => void
  onOpenBag: () => void
}

const panelTitles = {
  search: 'Search',
  bag: 'Your bag',
  notes: stories.notes.title,
  archive: stories.archive.title,
}

function PieceList({ items, onSelect, onRemove }: {
  items: Piece[]
  onSelect: (piece: Piece) => void
  onRemove?: (id: string) => void
}) {
  return (
    <ul className="panel-list">
      {items.map((piece) => (
        <li key={piece.id}>
          <button className="panel-piece" type="button" onClick={() => onSelect(piece)}>
            <img src={piece.image} width="56" height="70" alt="" />
            <span>{piece.name}<small>{piece.category}</small></span>
          </button>
          {onRemove ? (
            <button className="text-link" type="button" aria-label={`Remove ${piece.name}`} onClick={() => onRemove(piece.id)}>
              Remove
            </button>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

function SearchPieces({ onSelect }: { onSelect: (piece: Piece) => void }) {
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const matches = pieces.filter((piece) => `${piece.name} ${piece.category} ${piece.description}`.toLowerCase().includes(term))

  return (
    <>
      <label className="sr-only" htmlFor="piece-search">Search pieces</label>
      <input id="piece-search" className="panel-search" type="search" placeholder="Search pieces" value={query} onChange={(event) => setQuery(event.target.value)} />
      {matches.length > 0 ? <PieceList items={matches} onSelect={onSelect} /> : <p role="status">No pieces found.</p>}
    </>
  )
}

export default function HomePanel({ panel, bag, onClose, onOpenPiece, onAddPiece, onRemovePiece, onOpenBag }: PanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const kind = panel?.kind

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (!kind) {
      if (dialog.open) dialog.close()
      return
    }

    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    if (kind === 'search') {
      dialog.querySelector('input')?.focus()
    } else {
      titleRef.current?.focus()
    }
  }, [kind])

  const story = kind === 'notes' || kind === 'archive' ? stories[kind] : null
  const piece = panel?.kind === 'piece' ? panel.piece : null
  const inBag = piece ? bag.includes(piece.id) : false
  const title = panel?.kind === 'piece' ? panel.piece.name : panel ? panelTitles[panel.kind] : ''

  return (
    <dialog
      className="storefront-panel"
      ref={dialogRef}
      aria-labelledby="panel-title"
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <div className="panel-inner">
        <div className="panel-heading">
          <h2 id="panel-title" ref={titleRef} tabIndex={-1}>{title}</h2>
          <button className="icon-button" type="button" aria-label="Close panel" onClick={onClose}>
            <HomeIcon name="close" />
          </button>
        </div>

        {kind === 'search' ? <SearchPieces onSelect={onOpenPiece} /> : null}
        {kind === 'bag' ? (
          bag.length > 0 ? (
            <PieceList items={pieces.filter((item) => bag.includes(item.id))} onSelect={onOpenPiece} onRemove={onRemovePiece} />
          ) : <p role="status">Your bag is empty.</p>
        ) : null}
        {story ? (
          <article className="panel-story">
            <img src={story.image} alt={story.alt} />
            <h3>{story.subtitle}</h3>
            <p>{story.text}</p>
          </article>
        ) : null}
        {piece ? (
          <div className="panel-product">
            <img src={piece.image} width="720" height="900" alt={piece.alt} />
            <p>{piece.description}</p>
            <button className="outline-action" type="button" onClick={inBag ? onOpenBag : () => onAddPiece(piece.id)}>
              {inBag ? 'View bag' : 'Add to bag'}
            </button>
            <span className="sr-only" role="status">{inBag ? `${piece.name} is in your bag.` : ''}</span>
          </div>
        ) : null}
      </div>
    </dialog>
  )
}
