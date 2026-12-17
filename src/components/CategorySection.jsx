import ComponentCard from './ComponentCard'

function CategorySection({ category, selectedId, onSelect }) {
  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">{category.label}</h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {category.items.map((item) => (
          <ComponentCard
            key={item.id}
            item={item}
            selected={item.id === selectedId}
            onSelect={(itemId) => onSelect(category.id, itemId)}
          />
        ))}
      </div>
    </section>
  )
}

export default CategorySection
