import { useState } from 'react'

function SavedConfigs({ configs, maxConfigs, hasSelection, onSave }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const limitReached = configs.length >= maxConfigs

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = name.trim()

    if (!hasSelection) {
      setError('Select at least one part before saving.')
      return
    }
    if (trimmed === '') {
      setError('Enter a name for the configuration.')
      return
    }
    if (configs.some((config) => config.name.toLowerCase() === trimmed.toLowerCase())) {
      setError('A configuration with that name already exists.')
      return
    }

    onSave(trimmed)
    setName('')
    setError('')
  }

  function handleChange(event) {
    setName(event.target.value)
    setError('')
  }

  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold">Saved configurations</h2>
        <span className="text-sm text-slate-500">
          {configs.length} of {maxConfigs}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row" noValidate>
        <input
          type="text"
          value={name}
          onChange={handleChange}
          maxLength={30}
          disabled={limitReached}
          placeholder={limitReached ? 'Limit reached' : 'Configuration name'}
          aria-label="Configuration name"
          aria-invalid={error !== ''}
          className={`min-w-0 flex-1 rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${
            error
              ? 'border-red-400 focus:ring-red-200'
              : 'border-slate-300 focus:border-indigo-400 focus:ring-indigo-200'
          }`}
        />
        <button
          type="submit"
          disabled={limitReached}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Save current
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
      {limitReached && (
        <p className="mt-2 text-sm text-amber-700">
          You reached the limit of {maxConfigs} saved configurations.
        </p>
      )}

      {configs.length > 0 ? (
        <ul className="mt-4 divide-y divide-slate-100">
          {configs.map((config) => (
            <li key={config.id} className="flex items-center justify-between gap-3 py-2 text-sm">
              <span className="min-w-0 truncate font-medium">{config.name}</span>
              <span className="shrink-0 text-slate-500">
                {Object.keys(config.selection).length} parts
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-slate-400">No saved configurations yet.</p>
      )}
    </section>
  )
}

export default SavedConfigs
