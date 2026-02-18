export function parseTrackingInput(raw) {
  const clean = (raw || "")
    .split("/")
    .map((x) => x.trim())
    .filter(Boolean);

  // normalize multiple spaces
  const uniq = Array.from(new Set(clean));

  // accept GLX-12345 format but don't hard-crash if other
  return uniq.slice(0, 5); // safety limit
}

export function badgeStatus(status = "") {
  const s = status.toLowerCase();
  if (s.includes("deliver")) return "Delivered";
  if (s.includes("exception") || s.includes("delay") || s.includes("hold")) return "Exception";
  if (s.includes("transit") || s.includes("depart") || s.includes("arriv") || s.includes("out")) return "In transit";
  return status || "Created";
}
