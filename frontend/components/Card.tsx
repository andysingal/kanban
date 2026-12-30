'use client'

import { ICard } from '@/lib/types'
import { useState } from 'react'

interface CardProps {
  card: ICard
  onDelete: (id: string) => void
  onDragStart?: (e: React.DragEvent, cardId: string) => void
  isDragging?: boolean
}

export default function Card({ card, onDelete, onDragStart, isDragging }: CardProps) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart?.(e, card.id)}
      className={`bg-gradient-to-br from-white to-gray-50 border-l-4 border-secondary-purple rounded-lg p-4 mb-3 cursor-move transition-all ${
        isDragging
          ? 'opacity-50 shadow-lg scale-95 ring-2 ring-accent-yellow'
          : 'hover:shadow-lg hover:scale-102 hover:border-l-accent-yellow'
      }`}
    >
      <h4 className="font-semibold text-dark-navy text-sm truncate">{card.title}</h4>
      <p className="text-xs text-gray-text mt-1 line-clamp-2">{card.details || 'No details yet'}</p>
      <div className="flex justify-between items-center mt-3">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-xs font-medium text-secondary-purple hover:text-purple-700 hover:underline transition-colors"
        >
          {showDetails ? 'Hide' : 'View'}
        </button>
        <button
          onClick={() => onDelete(card.id)}
          className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
        >
          Delete
        </button>
      </div>
      {showDetails && (
        <div className="mt-3 pt-3 border-t-2 border-accent-yellow">
          <p className="text-sm text-dark-navy bg-yellow-50 p-2 rounded">{card.details || 'No details'}</p>
        </div>
      )}
    </div>
  )
}
