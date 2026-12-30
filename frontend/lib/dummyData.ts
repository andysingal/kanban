import { IBoard } from './types'

export const getDummyData = (): IBoard => {
  return {
    id: 'board-1',
    name: 'My Project',
    columns: [
      {
        id: 'col-1',
        title: 'Backlog',
        cards: [
          { id: 'card-1', title: 'Design landing page', details: 'Create mockups and wireframes' },
          { id: 'card-2', title: 'Set up database', details: 'PostgreSQL with initial schema' },
        ],
      },
      {
        id: 'col-2',
        title: 'To Do',
        cards: [
          { id: 'card-3', title: 'Implement authentication', details: 'JWT-based auth system' },
          { id: 'card-4', title: 'Create API endpoints', details: 'REST API for core features' },
        ],
      },
      {
        id: 'col-3',
        title: 'In Progress',
        cards: [
          { id: 'card-5', title: 'Build user dashboard', details: 'Main dashboard layout and components' },
        ],
      },
      {
        id: 'col-4',
        title: 'Review',
        cards: [
          { id: 'card-6', title: 'Write documentation', details: 'API and user documentation' },
        ],
      },
      {
        id: 'col-5',
        title: 'Done',
        cards: [
          { id: 'card-7', title: 'Project setup', details: 'Boilerplate and project structure' },
          { id: 'card-8', title: 'Version control', details: 'Git setup and initial commit' },
        ],
      },
    ],
  }
}
