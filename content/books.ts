import { Book } from '@/lib/types'

export const books: Book[] = [
  {
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    cover: '/images/books/design-of-everyday-things.webp',
    review: 'The book that made me realise how much bad design surrounds us — and how much of it we\'ve normalised. Norman\'s concept of affordances changed how I look at every door handle, every button, every interface.',
    rating: 5,
  },
  {
    title: 'Shape Up',
    author: 'Ryan Singer',
    cover: '/images/books/shape-up.webp',
    review: 'A genuinely different way of thinking about product work. The idea of "appetite" instead of estimates flipped something for me. Required reading for anyone who\'s ever felt trapped by a sprint.',
    rating: 5,
  },
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    cover: '/images/books/thinking-fast-and-slow.webp',
    review: 'Dense but worth it. System 1 and System 2 thinking has become part of my vocabulary for explaining why users make decisions that seem irrational — and why design needs to account for that.',
    rating: 4,
  },
  {
    title: 'A Pattern Language',
    author: 'Christopher Alexander',
    cover: '/images/books/pattern-language.webp',
    review: 'Originally about architecture, completely applicable to digital design. The idea of patterns as living, human-centred solutions rather than rigid templates is something I keep coming back to.',
    rating: 4,
  },
]
