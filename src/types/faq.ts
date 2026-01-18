export type FAQCategory = string

export interface FAQItem {
  id: number
  category: FAQCategory
  question: string
  answer: string
  images?: string[]
  video?: string
}
