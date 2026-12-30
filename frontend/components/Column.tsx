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
}

export default function Column({
  column,
  onAddCard,
  onDeleteCard,
  onRenameColumn,
  onDragStart,
  onDragOver,
  onDrop,
}: ColumnProps) {
  const [isRenaming, setIsRenaming] = useState(false)
  const [newTitle, setNewTitle] = useState(column.title)
  const [isAddingCard, setIsAddingCard] = useState(false)
  const [cardTitle, setCardTitle] = useState('')
  const [cardDetails, setCardDetails] = useState('')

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

  return (
    <div
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, column.id)}
      className="bg-gray-50 rounded-lg p-4 w-96 flex-shrink-0 max-h-[calc(100vh-200px)] overflow-y-auto shadow-lg border border-gray-200"
    >
      {isRenaming ? (
        <div className="mb-4">
          <input
            autoFocus
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleRenameSubmit()}
            className="w-full px-2 py-1 border-2 border-accent-yellow rounded text-dark-navy font-bold text-sm"
          />
          <div className="mt-2 flex gap-2">
            <button
              onClick={handleRenameSubmit}
              className="text-xs bg-secondary-purple text-white px-3 py-1 rounded hover:bg-purple-700 font-medium"
            >
              Save
            </button>
            <button
              onClick={() => setIsRenaming(false)}
              className="text-xs bg-gray-300 text-dark-navy px-3 py-1 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center mb-4 pb-3 border-b-2 border-accent-yellow">
          <h3
            onClick={() => setIsRenaming(true)}
            className="font-bold text-dark-navy text-lg cursor-pointer hover:text-primary-blue transition-colors"
            title="Click to rename"
          >
            {column.title}
          </h3>
          <span className="bg-accent-yellow text-dark-navy text-xs font-bold px-2.5 py-1 rounded">
            {column.cards.length}
          </span>
        </div>
      )}

      <div className="mb-4 space-y-3">
        {column.cards.map((card) => (
          <div key={card.id} onDragStart={(e) => onDragStart(e, card.id, column.id)}>
            <Card card={card} onDelete={(cardId) => onDeleteCard(column.id, cardId)} />
          </div>
        ))}
      </div>

      {isAddingCard ? (
        <div className="bg-white rounded-lg p-3 border-2 border-accent-yellow shadow-md">
          <input
            autoFocus
            type="text"
            placeholder="Card title"
            value={cardTitle}
            onChange={(e) => setCardTitle(e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-dark-navy text-sm mb-2 focus:outline-none focus:border-primary-blue"
          />
          <textarea
            placeholder="Details"
            value={cardDetails}
            onChange={(e) => setCardDetails(e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-dark-navy text-sm mb-2 h-16 resize-none focus:outline-none focus:border-primary-blue"
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddCard}
              className="flex-1 bg-secondary-purple text-white px-3 py-1 rounded text-sm font-medium hover:bg-purple-700 transition-colors"
            >
              Add
            </button>
            <button
              onClick={() => {
                setIsAddingCard(false)
                setCardTitle('')
                setCardDetails('')
              }}
              className="flex-1 bg-gray-300 text-dark-navy px-3 py-1 rounded text-sm hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsAddingCard(true)}
          className="w-full border-2 border-dashed border-accent-yellow text-accent-yellow py-2 rounded font-medium hover:bg-yellow-50 transition-colors"
        >
          + Add Card
        </button>
      )}
    </div>
  )
}
