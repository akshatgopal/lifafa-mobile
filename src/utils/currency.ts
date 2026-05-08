const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatInr(amount: number): string {
  return `₹${inrFormatter.format(amount)}`;
}

export function formatCount(n: number): string {
  return inrFormatter.format(n);
}
