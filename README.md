# PC Budget Configurator

Exercise TW-R2 (Tailwind CSS + React). A configurator that lets you build a computer by choosing one part per category, calculates the price with VAT and checks basic compatibility.

## Features

- Seven categories loaded from a JSON file: processor, motherboard, RAM, storage, graphics card, power supply and case.
- One part per category, shown with name, price and specs. Clicking a selected part deselects it.
- Summary with the chosen parts, subtotal, VAT (21%) and total. It is sticky on desktop and a fixed total bar with a link to the summary on mobile.
- Compatibility alerts:
  - Processor socket must match the motherboard socket (error otherwise).
  - Power supply must cover the estimated consumption (error), with a 20% headroom recommendation (warning).
- Reset button to clear the configuration.
- Save up to 3 named configurations, load them and delete them.
- The current selection and the saved configurations persist in `localStorage`.

## Tech stack

- React 19 with Vite
- Tailwind CSS 4 (`@tailwindcss/vite` plugin)
- pnpm

## Getting started

Requirements: Node.js LTS and pnpm.

```bash
pnpm install
pnpm dev
```

Other scripts:

```bash
pnpm build
pnpm preview
pnpm lint
```

## Project structure

```
src/
  main.jsx                   Entry point
  App.jsx                    Global state (selection, saved configs) and page layout
  index.css                  Tailwind import
  data/
    components.json          Catalog: categories and parts (price, specs, socket, power)
  components/
    Header.jsx               Page title
    SavedConfigs.jsx         Save form with validation and list with load/delete
    CategorySection.jsx      A category title and its grid of cards
    ComponentCard.jsx        One part with price, specs and select button
    Summary.jsx              Chosen parts, totals, alerts and reset button
    CompatibilityAlerts.jsx  Alert list styled by severity
    MobileTotalBar.jsx       Fixed total bar shown only on small screens
  hooks/
    useLocalStorage.js       useState-like hook persisted with useEffect
  utils/
    format.js                Euro price formatting
    pricing.js               VAT rate and totals
    compatibility.js         Socket and power checks, consumption estimate
```

### State and data flow

- `App` owns `selection` (`{ categoryId: itemId }`) and `savedConfigs`, both persisted through `useLocalStorage` (`useState` + `useEffect`).
- `rows`, `totals` and `compatibility` are derived with `useMemo` from `selection`.
- Components are presentational and receive data and callbacks through props.

### Responsive design

- Mobile: single column, summary at the end of the page and a fixed bottom bar with the total.
- `sm`: part cards in two columns.
- `lg`: two-column grid with the summary as a sticky sidebar.

## AI usage and external code

This project has been made with the assistance of Claude (by Anthropic).
