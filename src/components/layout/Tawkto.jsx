import { useEffect } from "react";

export default function Tawkto() {
  useEffect(() => {
    const propertyId = import.meta.env.VITE_TAWK_PROPERTY_ID;
    const widgetId = import.meta.env.VITE_TAWK_WIDGET_ID;

    // Don’t break the site if not set yet
    if (!propertyId || !widgetId) return;

    // Prevent double-inject
    if (document.getElementById("tawkto-script")) return;

    const s1 = document.createElement("script");
    s1.id = "tawkto-script";
    s1.async = true;
    s1.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    document.body.appendChild(s1);

    return () => {
      const script = document.getElementById("tawkto-script");
      if (script) script.remove();
    };
  }, []);

  return null;
}
