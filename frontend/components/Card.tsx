'use client'

import { ICard } from '@/lib/types'
import { useState } from 'react'

interface CardProps {
  card: ICard
  onDelete: (id: string) => void
}

export default function Card({ card, onDelete }: CardProps) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div
      draggable
      className="bg-white border-l-4 border-primary-blue rounded-lg p-4 mb-3 cursor-move hover:shadow-md transition-shadow"
    >
      <h4 className="font-semibold text-dark-navy text-sm truncate">{card.title}</h4>
      <p className="text-xs text-gray-text mt-1 line-clamp-2">{card.details}</p>
      <div className="flex justify-between items-center mt-3">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-xs text-primary-blue hover:underline"
        >
          {showDetails ? 'Hide' : 'View'}
        </button>
        <button
          onClick={() => onDelete(card.id)}
          className="text-xs text-red-500 hover:text-red-700 font-medium"
        >
          Delete
        </button>
      </div>
      {showDetails && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-sm text-dark-navy">{card.details}</p>
        </div>
      )}
    </div>
  )
}
