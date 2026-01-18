import FAQItem from './FAQItem'
import type { FAQItem as FAQType } from '../types/faq'

type Props = {
  items: FAQType[]
  selectedId: number | null
  onSelect: (item: FAQType) => void
}

export default function FAQList({
  items,
  selectedId,
  onSelect,
}: Props) {
  if (items.length === 0) {
    return <p>No results found.</p>
  }

  return (
    <div className="faq-list">
      {items.map((item) => (
        <FAQItem
          key={item.id}
          item={item}
          isSelected={item.id === selectedId}
          onClick={() => onSelect(item)}
        />
      ))}
    </div>
  )
}
