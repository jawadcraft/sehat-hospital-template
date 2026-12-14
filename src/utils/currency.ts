export function formatPKR(value: number): string {
  if (!value) return 'No booking fee';
  return `PKR ${value.toLocaleString('en-PK')}`;
}
