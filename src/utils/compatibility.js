export const PSU_HEADROOM = 1.2

export function estimatePower(items) {
  return items.reduce((sum, item) => sum + (item.power ?? 0), 0)
}

function checkSocket(cpu, motherboard) {
  if (!cpu || !motherboard) return null
  if (cpu.socket === motherboard.socket) {
    return {
      id: 'socket',
      severity: 'success',
      message: `Socket ${cpu.socket}: the processor fits the motherboard.`,
    }
  }
  return {
    id: 'socket',
    severity: 'error',
    message: `Socket mismatch: ${cpu.name} uses ${cpu.socket} but ${motherboard.name} uses ${motherboard.socket}.`,
  }
}

function checkPower(psu, estimatedPower) {
  if (!psu || estimatedPower === 0) return null
  const recommended = Math.ceil(estimatedPower * PSU_HEADROOM)
  if (psu.wattage < estimatedPower) {
    return {
      id: 'power',
      severity: 'error',
      message: `Insufficient power: the build needs about ${estimatedPower} W but ${psu.name} only provides ${psu.wattage} W.`,
    }
  }
  if (psu.wattage < recommended) {
    return {
      id: 'power',
      severity: 'warning',
      message: `Tight power margin: ${psu.wattage} W covers the ${estimatedPower} W estimate, but ${recommended} W or more is recommended.`,
    }
  }
  return {
    id: 'power',
    severity: 'success',
    message: `Power supply is sufficient: ${psu.wattage} W for an estimated ${estimatedPower} W.`,
  }
}

export function checkCompatibility(selectedItems) {
  const estimatedPower = estimatePower(Object.values(selectedItems).filter(Boolean))
  const issues = [
    checkSocket(selectedItems.cpu, selectedItems.motherboard),
    checkPower(selectedItems.psu, estimatedPower),
  ].filter(Boolean)

  return { issues, estimatedPower }
}
