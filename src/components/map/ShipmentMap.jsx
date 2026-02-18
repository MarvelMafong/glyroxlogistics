import { useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// ✅ DO NOT import marker PNGs in production builds.
// Use real URL strings (this avoids Vite/Netlify asset weirdness).
const marker1x = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const marker2x = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const markerShadow = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const DefaultMarkerIcon = L.icon({
  iconRetinaUrl: marker2x,
  iconUrl: marker1x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Apply globally once
if (typeof window !== "undefined") {
  L.Marker.prototype.options.icon = DefaultMarkerIcon;
}

function pickNumber(v) {
  if (v === null || v === undefined) return null;
  const n = typeof v === "string" ? Number(v) : v;
  return Number.isFinite(n) ? n : null;
}

function getCoordsFromShipment(s, type) {
  const lat = pickNumber(s?.[`${type}_lat`]) ?? pickNumber(s?.[`${type}Lat`]);
  const lng =
    pickNumber(s?.[`${type}_lng`]) ??
    pickNumber(s?.[`${type}_long`]) ??
    pickNumber(s?.[`${type}Lng`]);
  return lat !== null && lng !== null ? [lat, lng] : null;
}

function fitTo(map, points) {
  if (!map || !points?.length) return;
  const b = L.latLngBounds(points.map((p) => L.latLng(p[0], p[1])));
  map.fitBounds(b.pad(0.25));
}

function FlyFit({ points }) {
  const map = useMap();
  useEffect(() => {
    fitTo(map, points);
  }, [map, points]);
  return null;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpLatLng(p1, p2, t) {
  return [lerp(p1[0], p2[0], t), lerp(p1[1], p2[1], t)];
}

export default function ShipmentMap({ shipment, events = [] }) {
  const origin = useMemo(() => getCoordsFromShipment(shipment, "origin"), [shipment]);
  const dest = useMemo(() => getCoordsFromShipment(shipment, "destination"), [shipment]);

  const eventPoints = useMemo(() => {
    const pts = [];
    for (const e of events || []) {
      const lat = pickNumber(e.lat ?? e.event_lat);
      const lng = pickNumber(e.lng ?? e.event_lng);
      if (lat !== null && lng !== null) pts.push([lat, lng]);
    }
    return pts;
  }, [events]);

  const route = useMemo(() => {
    const pts = [];
    if (origin) pts.push(origin);
    for (const p of eventPoints) pts.push(p);
    if (dest) pts.push(dest);
    return pts;
  }, [origin, dest, eventPoints]);

  const center = useMemo(() => {
    if (origin) return origin;
    if (dest) return dest;
    return [6.0, 12.0];
  }, [origin, dest]);

  const [pos, setPos] = useState(origin || center);
  const rafRef = useRef(null);
  const segRef = useRef({ seg: 0, t: 0 });

  useEffect(() => {
    if (!route?.length || route.length < 2) {
      setPos(origin || dest || center);
      return;
    }

    segRef.current = { seg: 0, t: 0 };
    setPos(route[0]);

    const speed = 0.0025;

    const tick = () => {
      const s = segRef.current;
      const a = route[s.seg];
      const b = route[s.seg + 1];

      s.t += speed;

      if (s.t >= 1) {
        s.seg += 1;
        s.t = 0;

        if (s.seg >= route.length - 1) {
          setPos(route[route.length - 1]);
          return;
        }
      }

      setPos(lerpLatLng(a, b, s.t));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [route, origin, dest, center]);

  if (!shipment) {
    return (
      <div className="card" style={{ padding: 14, borderStyle: "dashed" }}>
        <span className="small-muted">No shipment loaded.</span>
      </div>
    );
  }

  if (!origin || !dest) {
    return (
      <div className="card" style={{ padding: 14, borderStyle: "dashed" }}>
        <div style={{ fontWeight: 900, marginBottom: 6 }}>Map unavailable</div>
        <div className="small-muted">
          Origin/destination coordinates are missing. Pick origin + destination from suggestions and save.
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: 10, borderRadius: 12, overflow: "hidden" }}>
      <div style={{ height: 340, width: "100%" }}>
        <MapContainer center={center} zoom={5} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
          <FlyFit points={route} />

          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={origin}>
            <Popup>
              <b>Origin</b>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                {shipment.origin_text || shipment.origin_city || "—"}
              </div>
            </Popup>
          </Marker>

          <Marker position={dest}>
            <Popup>
              <b>Destination</b>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                {shipment.destination_text || shipment.destination_city || "—"}
              </div>
            </Popup>
          </Marker>

          {route?.length >= 2 ? <Polyline positions={route} pathOptions={{ weight: 4 }} /> : null}

          <Marker position={pos}>
            <Popup>
              <b>Live progress</b>
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                Simulated movement based on timeline updates.
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
