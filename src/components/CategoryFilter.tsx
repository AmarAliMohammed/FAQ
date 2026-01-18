type Props = {
  categories: string[]
  activeCategory: string
  onChange: (category: string) => void
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onChange,
}: Props) {
  return (
    <div className="category-filter">
      <button
        className={activeCategory === 'All' ? 'active' : ''}
        onClick={() => onChange('All')}
      >
        Alt
      </button>

      {categories.map((category) => (
        <button
          key={category}
          className={activeCategory === category ? 'active' : ''}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
