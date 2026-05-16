export function kgToLbs(kg: number): number {
  return kg * 2.20462;
}

export function lbsToKg(lbs: number): number {
  return lbs / 2.20462;
}

export function cmToInches(cm: number): number {
  return cm / 2.54;
}

export function inchesToCm(inches: number): number {
  return inches * 2.54;
}

export function metersToMiles(m: number): number {
  return m / 1609.344;
}

export function metersToKm(m: number): number {
  return m / 1000;
}

export function convertWeightForDisplay(kg: number, unit: 'kg' | 'lbs'): number {
  return unit === 'lbs' ? kgToLbs(kg) : kg;
}

export function convertWeightToKg(value: number, unit: 'kg' | 'lbs'): number {
  return unit === 'lbs' ? lbsToKg(value) : value;
}

export function convertHeightForDisplay(cm: number, unit: 'cm' | 'in'): number {
  return unit === 'in' ? cmToInches(cm) : cm;
}

export function convertHeightToCm(value: number, unit: 'cm' | 'in'): number {
  return unit === 'in' ? inchesToCm(value) : value;
}
