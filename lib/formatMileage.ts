export function formatMileage(mileage: number): string {
  return mileage.toLocaleString('en-US').replaceAll(',', ' ');
}
