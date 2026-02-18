export function generateTrackingNumber() {
  // GLX-12345 format (5 digits)
  const n = Math.floor(10000 + Math.random() * 90000);
  return `GLX-${n}`;
}

export function buildPublicTrackingUrl(trackingNumber) {
  const origin = window.location.origin; // deployed domain, not localhost
  return `${origin}/track?tn=${encodeURIComponent(trackingNumber)}`;
}
