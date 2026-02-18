export function generateTrackingNumber() {
  const n = Math.floor(10000 + Math.random() * 90000); // 5 digits
  return `GLX-${n}`;
}
