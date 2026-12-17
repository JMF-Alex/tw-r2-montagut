import catalog from './data/components.json'

function App() {
  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center justify-center gap-2">
      <h1 className="text-3xl font-bold text-slate-800">PC Budget Configurator</h1>
      <p className="text-slate-600">{catalog.categories.length} categories loaded</p>
    </main>
  )
}

export default App
