import { useState } from 'react'
import { faqData } from './data/faqData'
import FAQList from './components/FAQList'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import type { FAQItem } from './types/faq'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState<FAQItem | null>(null)

  const categories = Array.from(
    new Set(faqData.map((item) => item.category))
  )

  const filteredFaqs = faqData.filter((item) => {
    const matchesCategory =
      category === 'All' || item.category === category

    const matchesSearch = item.question
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <main className="app-layout">
      <aside className="sidebar">
        <h1>FAQ</h1>

        <SearchBar value={search} onChange={setSearch} />

        <CategoryFilter
          categories={categories}
          activeCategory={category}
          onChange={setCategory}
        />

        <FAQList
          items={filteredFaqs}
          selectedId={selected?.id ?? null}
          onSelect={setSelected}
        />
      </aside>

      <section className="content">
  {!selected && <p>Vælg et spørgsmål for at se et svar.</p>}

  {selected?.images && (
    <div className="media-grid">
      {selected.images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`${selected.question} ${index + 1}`}
          className="media-image"
        />
      ))}
    </div>
  )}

  {selected?.video && (
    <video
      className="media-video"
      controls
      src={selected.video}
    />
  )}
</section>

    </main>
  )
}

export default App
