import { useState } from 'react'
import type { FAQItem as FAQType } from '../types/faq'

type Props = {
  item: FAQType
  isSelected: boolean
  onClick: () => void
}

export default function FAQItem({
  item,
  isSelected,
  onClick,
}: Props) {
  const [open, setOpen] = useState(false)

  const handleClick = () => {
    setOpen(!open)
    onClick()
  }

  return (
    <div className={`faq-item ${isSelected ? 'selected' : ''}`}>
      <button
        className="faq-question"
        onClick={handleClick}
        aria-expanded={open}
      >
        {item.question}
        <span>{open ? '−' : '+'}</span>
      </button>

      {open && <p className="faq-answer">{item.answer}</p>}
    </div>
  )
}
