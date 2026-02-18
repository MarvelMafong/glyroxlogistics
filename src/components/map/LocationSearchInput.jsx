// src/components/map/LocationSearchInput.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { geocodeQuery } from "./geocode.js";

function useDebouncedValue(value, ms = 350) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

export default function LocationSearchInput({
  label = "Location",
  placeholder = "Start typing a place…",
  valueText = "",
  onPick, // (picked) => void   picked = { label, lat, lng }
  disabled = false,
}) {
  const [text, setText] = useState(valueText || "");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  const debounced = useDebouncedValue(text, 350);
  const boxRef = useRef(null);

  // keep input synced if parent changes
  useEffect(() => setText(valueText || ""), [valueText]);

  useEffect(() => {
    let alive = true;

    async function run() {
      setErr("");
      const q = (debounced || "").trim();
      if (!q || q.length < 3) {
        setItems([]);
        return;
      }

      setBusy(true);
      const results = await geocodeQuery(q, { limit: 6 });
      if (!alive) return;

      setItems(results);
      setBusy(false);
    }

    run();
    return () => {
      alive = false;
    };
  }, [debounced]);

  useEffect(() => {
    function onDoc(e) {
      if (!boxRef.current) return;
      if (!boxRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const hint = useMemo(() => {
    const q = (text || "").trim();
    if (q.length < 3) return "Type at least 3 characters…";
    if (busy) return "Searching…";
    if (!items.length) return "No results yet.";
    return "";
  }, [text, busy, items.length]);

  function choose(it) {
    setText(it.label);
    setOpen(false);
    setItems([]);
    onPick?.({ label: it.label, lat: it.lat, lng: it.lng });
  }

  return (
    <div className="adminField" ref={boxRef} style={{ position: "relative" }}>
      <label>{label}</label>
      <input
        className="input"
        value={text}
        disabled={disabled}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setText(e.target.value);
          setOpen(true);
        }}
      />

      {open ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "calc(100% + 6px)",
            background: "#fff",
            border: "1px solid var(--a-line, #e7e7e7)",
            borderRadius: 12,
            boxShadow: "0 10px 24px rgba(0,0,0,.08)",
            zIndex: 50,
            overflow: "hidden",
          }}
        >
          {err ? (
            <div style={{ padding: 10, color: "crimson" }}>{err}</div>
          ) : null}

          {hint ? (
            <div style={{ padding: 10, color: "var(--a-muted, #777)", fontSize: 13 }}>{hint}</div>
          ) : null}

          {items.map((it) => (
            <button
              key={`${it.lat}-${it.lng}-${it.label}`}
              type="button"
              onClick={() => choose(it)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "10px 12px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 13 }}>{it.label}</div>
              <div style={{ fontSize: 12, color: "var(--a-muted, #777)" }}>
                {Number.isFinite(it.lat) ? it.lat.toFixed(5) : "—"},{" "}
                {Number.isFinite(it.lng) ? it.lng.toFixed(5) : "—"}
              </div>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
