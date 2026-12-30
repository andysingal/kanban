'use client'

import { IColumn, ICard } from '@/lib/types'
import Card from './Card'
import { useState } from 'react'

interface ColumnProps {
  column: IColumn
  onAddCard: (columnId: string, card: ICard) => void
  onDeleteCard: (columnId: string, cardId: string) => void
  onRenameColumn: (columnId: string, newTitle: string) => void
  onDragStart: (e: React.DragEvent, cardId: string, columnId: string) => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent, targetColumnId: string) => void
  onReorderCards?: (columnId: string, cards: ICard[]) => void
}

export default function Column({
  column,
  onAddCard,
  onDeleteCard,
  onRenameColumn,
  onDragStart,
  onDragOver,
  onDrop,
  onReorderCards,
}: ColumnProps) {
  const [isRenaming, setIsRenaming] = useState(false)
  const [newTitle, setNewTitle] = useState(column.title)
  const [isAddingCard, setIsAddingCard] = useState(false)
  const [cardTitle, setCardTitle] = useState('')
  const [cardDetails, setCardDetails] = useState('')
  const [draggedOverCardId, setDraggedOverCardId] = useState<string | null>(null)
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null)

  const handleRenameSubmit = () => {
    if (newTitle.trim()) {
      onRenameColumn(column.id, newTitle.trim())
      setIsRenaming(false)
    }
  }

  const handleAddCard = () => {
    if (cardTitle.trim()) {
      const newCard: ICard = {
        id: `card-${Date.now()}`,
        title: cardTitle.trim(),
        details: cardDetails.trim(),
      }
      onAddCard(column.id, newCard)
      setCardTitle('')
      setCardDetails('')
      setIsAddingCard(false)
    }
  }

  const handleCardDragStart = (e: React.DragEvent, cardId: string) => {
    setDraggedCardId(cardId)
    onDragStart(e, cardId, column.id)
  }

  const handleCardDragOver = (e: React.DragEvent, cardId: string) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'move'
    }
    setDraggedOverCardId(cardId)
  }

  const handleCardDrop = (e: React.DragEvent, targetCardId: string) => {
    e.preventDefault()
    e.stopPropagation()

    if (!draggedCardId || draggedCardId === targetCardId) {
      setDraggedOverCardId(null)
      return
    }

    const draggedIndex = column.cards.findIndex((c) => c.id === draggedCardId)
    const targetIndex = column.cards.findIndex((c) => c.id === targetCardId)

    if (draggedIndex !== -1 && targetIndex !== -1) {
      const newCards = [...column.cards]
      const [movedCard] = newCards.splice(draggedIndex, 1)
      newCards.splice(targetIndex, 0, movedCard)
      onReorderCards?.(column.id, newCards)
    }

    setDraggedOverCardId(null)
  }

  return (
    <div
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, column.id)}
      className="bg-gradient-to-b from-gray-50 to-blue-50 rounded-lg p-4 w-96 flex-shrink-0 max-h-[calc(100vh-200px)] overflow-y-auto shadow-xl border-2 border-secondary-purple hover:shadow-2xl transition-shadow"
    >
      {isRenaming ? (
        <div className="mb-4 p-3 bg-gradient-to-r from-accent-yellow/10 to-secondary-purple/10 rounded-lg border-2 border-accent-yellow">
          <input
            autoFocus
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleRenameSubmit()}
            className="w-full px-3 py-2 border-2 border-accent-yellow rounded font-bold text-dark-navy text-sm focus:outline-none focus:ring-2 focus:ring-secondary-purple"
          />
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleRenameSubmit}
              className="flex-1 text-sm bg-gradient-to-r from-secondary-purple to-purple-700 text-white px-3 py-2 rounded font-semibold hover:shadow-lg transition-all hover:scale-105"
            >
              Save
            </button>
            <button
              onClick={() => setIsRenaming(false)}
              className="flex-1 text-sm bg-gray-300 text-dark-navy px-3 py-2 rounded font-medium hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-gradient-to-r from-accent-yellow via-secondary-purple to-primary-blue">
          <h3
            onClick={() => setIsRenaming(true)}
            className="font-bold text-dark-navy text-lg cursor-pointer hover:text-secondary-purple hover:scale-105 transition-all"
            title="Click to rename"
          >
            {column.title}
          </h3>
          <span className="bg-gradient-to-r from-accent-yellow to-secondary-purple text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            {column.cards.length}
          </span>
        </div>
      )}

      <div className="mb-4 space-y-2 min-h-32">
        {column.cards.map((card, index) => (
          <div
            key={card.id}
            onDragOver={(e) => handleCardDragOver(e, card.id)}
            onDrop={(e) => handleCardDrop(e, card.id)}
            onDragLeave={() => setDraggedOverCardId(null)}
            className={`transition-all ${
              draggedOverCardId === card.id ? 'pt-6 scale-105' : ''
            }`}
          >
            <Card
              card={card}
              isDragging={draggedCardId === card.id}
              onDelete={(cardId) => onDeleteCard(column.id, cardId)}
              onDragStart={handleCardDragStart}
            />
          </div>
        ))}
      </div>

      {isAddingCard ? (
        <div className="bg-gradient-to-br from-white to-yellow-50 rounded-lg p-4 border-3 border-accent-yellow shadow-lg">
          <label className="block text-xs font-bold text-secondary-purple mb-2">Card Title</label>
          <input
            autoFocus
            type="text"
            placeholder="What needs to be done?"
            value={cardTitle}
            onChange={(e) => setCardTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCard()}
            className="w-full px-3 py-2 border-2 border-secondary-purple rounded text-dark-navy text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-accent-yellow"
          />
          <label className="block text-xs font-bold text-secondary-purple mb-2">Details</label>
          <textarea
            placeholder="Add any details..."
            value={cardDetails}
            onChange={(e) => setCardDetails(e.target.value)}
            className="w-full px-3 py-2 border-2 border-secondary-purple rounded text-dark-navy text-sm mb-3 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-accent-yellow"
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddCard}
              className="flex-1 bg-gradient-to-r from-secondary-purple to-purple-700 text-white px-3 py-2 rounded text-sm font-bold hover:shadow-lg transition-all hover:scale-105"
            >
              Add Card
            </button>
            <button
              onClick={() => {
                setIsAddingCard(false)
                setCardTitle('')
                setCardDetails('')
              }}
              className="flex-1 bg-gray-300 text-dark-navy px-3 py-2 rounded text-sm font-medium hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsAddingCard(true)}
          className="w-full border-3 border-dashed border-accent-yellow bg-gradient-to-r from-yellow-50 to-purple-50 text-dark-navy py-3 rounded font-bold hover:bg-gradient-to-r hover:from-yellow-100 hover:to-purple-100 transition-all hover:shadow-md"
        >
          + Add Card
        </button>
      )}
    </div>
  )
}
