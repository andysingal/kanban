import { getDummyData } from '@/lib/dummyData'

describe('Dummy Data', () => {
  it('should return a board with 5 columns', () => {
    const board = getDummyData()
    expect(board.columns).toHaveLength(5)
  })

  it('should have correct column titles', () => {
    const board = getDummyData()
    const titles = board.columns.map((col) => col.title)
    expect(titles).toEqual(['Backlog', 'To Do', 'In Progress', 'Review', 'Done'])
  })

  it('should have cards in each column', () => {
    const board = getDummyData()
    board.columns.forEach((col) => {
      expect(col.cards.length).toBeGreaterThan(0)
    })
  })

  it('should have cards with title and details', () => {
    const board = getDummyData()
    board.columns.forEach((col) => {
      col.cards.forEach((card) => {
        expect(card.id).toBeDefined()
        expect(card.title).toBeDefined()
        expect(card.details).toBeDefined()
      })
    })
  })
})
