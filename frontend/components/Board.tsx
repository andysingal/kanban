'use client'

import { IBoard, ICard } from '@/lib/types'
import Column from './Column'
import { useState, useEffect } from 'react'
import { getDummyData } from '@/lib/dummyData'

export default function Board() {
  const [board, setBoard] = useState<IBoard | null>(null)
  const [draggedCard, setDraggedCard] = useState<{ cardId: string; columnId: string } | null>(null)

  useEffect(() => {
    setBoard(getDummyData())
  }, [])

  if (!board) return <div className="p-8 text-center text-dark-navy">Loading board...</div>

  const handleAddCard = (columnId: string, card: ICard) => {
    setBoard((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        columns: prev.columns.map((col) =>
          col.id === columnId ? { ...col, cards: [...col.cards, card] } : col
        ),
      }
    })
  }

  const handleDeleteCard = (columnId: string, cardId: string) => {
    setBoard((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        columns: prev.columns.map((col) =>
          col.id === columnId
            ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
            : col
        ),
      }
    })
  }

  const handleRenameColumn = (columnId: string, newTitle: string) => {
    setBoard((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        columns: prev.columns.map((col) =>
          col.id === columnId ? { ...col, title: newTitle } : col
        ),
      }
    })
  }

  const handleDragStart = (e: React.DragEvent, cardId: string, columnId: string) => {
    setDraggedCard({ cardId, columnId })
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/plain', cardId)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'move'
    }
  }

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault()
    if (!draggedCard) return

    const { cardId, columnId } = draggedCard

    if (columnId === targetColumnId) {
      setDraggedCard(null)
      return
    }

    setBoard((prev) => {
      if (!prev) return prev

      let cardToMove: ICard | null = null
      const newColumns = prev.columns.map((col) => {
        if (col.id === columnId) {
          const card = col.cards.find((c) => c.id === cardId)
          if (card) {
            cardToMove = card
            return { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
          }
        }
        return col
      })

      if (!cardToMove) return prev

      return {
        ...prev,
        columns: newColumns.map((col) =>
          col.id === targetColumnId
            ? { ...col, cards: [...col.cards, cardToMove] }
            : col
        ),
      }
    })

    setDraggedCard(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-navy via-blue-900 to-dark-navy p-6 md:p-8">
      <div className="max-w-full">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-white mb-3">{board.name}</h1>
          <div className="h-1 w-24 bg-gradient-to-r from-accent-yellow to-primary-blue rounded"></div>
          <p className="text-primary-blue mt-2 text-sm font-medium">5 Columns - Drag cards to move</p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 pr-4">
          {board.columns.map((column) => (
            <div key={column.id} className="flex-shrink-0">
              <Column
                column={column}
                onAddCard={handleAddCard}
                onDeleteCard={handleDeleteCard}
                onRenameColumn={handleRenameColumn}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
