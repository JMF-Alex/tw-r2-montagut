import { useState } from 'react'
import catalog from './data/components.json'
import Header from './components/Header'
import CategorySection from './components/CategorySection'

function App() {
  const [selection, setSelection] = useState({})

  function handleSelect(categoryId, itemId) {
    setSelection((current) => {
      if (current[categoryId] === itemId) {
        const next = { ...current }
        delete next[categoryId]
        return next
      }
      return { ...current, [categoryId]: itemId }
    })
  }

  const selectedCount = Object.keys(selection).length

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_22rem] lg:items-start lg:px-8">
        <div className="space-y-6">
          {catalog.categories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              selectedId={selection[category.id]}
              onSelect={handleSelect}
            />
          ))}
        </div>
        <aside className="rounded-xl bg-white p-5 shadow-sm lg:sticky lg:top-6">
          <h2 className="text-lg font-semibold">Summary</h2>
          <p className="mt-1 text-sm text-slate-500">
            {selectedCount} of {catalog.categories.length} parts selected.
          </p>
        </aside>
      </main>
    </div>
  )
}

export default App
