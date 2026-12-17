import { useMemo } from 'react'
import catalog from './data/components.json'
import Header from './components/Header'
import CategorySection from './components/CategorySection'
import Summary from './components/Summary'
import SavedConfigs from './components/SavedConfigs'
import MobileTotalBar from './components/MobileTotalBar'
import { useLocalStorage } from './hooks/useLocalStorage'
import { calculateTotals } from './utils/pricing'
import { checkCompatibility } from './utils/compatibility'

const MAX_SAVED_CONFIGS = 3

function App() {
  const [selection, setSelection] = useLocalStorage('pc-configurator:selection', {})
  const [savedConfigs, setSavedConfigs] = useLocalStorage('pc-configurator:saved', [])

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

  function handleReset() {
    setSelection({})
  }

  function handleSaveConfig(name) {
    setSavedConfigs((current) => {
      if (current.length >= MAX_SAVED_CONFIGS) return current
      return [...current, { id: Date.now().toString(), name, selection }]
    })
  }

  function handleLoadConfig(configId) {
    const config = savedConfigs.find((saved) => saved.id === configId)
    if (config) setSelection(config.selection)
  }

  function handleDeleteConfig(configId) {
    setSavedConfigs((current) => current.filter((saved) => saved.id !== configId))
  }

  const rows = useMemo(
    () =>
      catalog.categories.map((category) => ({
        category,
        item: category.items.find((item) => item.id === selection[category.id]) ?? null,
      })),
    [selection],
  )

  const totals = useMemo(
    () => calculateTotals(rows.filter((row) => row.item).map((row) => row.item)),
    [rows],
  )

  const compatibility = useMemo(
    () =>
      checkCompatibility(
        Object.fromEntries(rows.map((row) => [row.category.id, row.item])),
      ),
    [rows],
  )

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pb-28 pt-6 sm:px-6 lg:grid-cols-[1fr_22rem] lg:items-start lg:px-8 lg:pb-6">
        <div className="space-y-6">
          <SavedConfigs
            configs={savedConfigs}
            maxConfigs={MAX_SAVED_CONFIGS}
            hasSelection={Object.keys(selection).length > 0}
            onSave={handleSaveConfig}
            onLoad={handleLoadConfig}
            onDelete={handleDeleteConfig}
          />
          {catalog.categories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              selectedId={selection[category.id]}
              onSelect={handleSelect}
            />
          ))}
        </div>
        <Summary
          rows={rows}
          totals={totals}
          compatibility={compatibility}
          onReset={handleReset}
        />
      </main>
      <MobileTotalBar
        total={totals.total}
        selectedCount={rows.filter((row) => row.item).length}
        partCount={rows.length}
      />
    </div>
  )
}

export default App
