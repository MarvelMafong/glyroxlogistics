// supabase/functions/shipment-notify/index.ts
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

type Payload = {
  toClient: string;
  toAdmin: string;
  trackingNumber: string;
  trackingLink: string;
  clientName?: string;
  origin?: string;
  destination?: string;
  status?: string;
  goodsType?: string;
};

function json(status: number, data: unknown) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    },
  });
}

serve(async (req) => {
  // CORS preflight
  if (req.method === "OPTIONS") return json(200, { ok: true });

  try {
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    const FROM_EMAIL = Deno.env.get("FROM_EMAIL"); // e.g. "Glyrox <no-reply@yourdomain.com>"
    if (!RESEND_API_KEY) return json(500, { ok: false, error: "Missing RESEND_API_KEY" });
    if (!FROM_EMAIL) return json(500, { ok: false, error: "Missing FROM_EMAIL" });

    const body = (await req.json()) as Payload;

    if (!body?.toClient || !body?.toAdmin) {
      return json(400, { ok: false, error: "toClient and toAdmin are required" });
    }
    if (!body?.trackingNumber || !body?.trackingLink) {
      return json(400, { ok: false, error: "trackingNumber and trackingLink are required" });
    }

    const subjectClient = `Your Glyrox tracking number: ${body.trackingNumber}`;
    const subjectAdmin = `New shipment created: ${body.trackingNumber}`;

    const clientText = [
      `Hi ${body.clientName || "there"},`,
      "",
      `Your shipment has been created.`,
      `Tracking number: ${body.trackingNumber}`,
      `Tracking link: ${body.trackingLink}`,
      "",
      `Status: ${body.status || "In transit"}`,
      `Cargo: ${body.goodsType || "—"}`,
      `Origin: ${body.origin || "—"}`,
      `Destination: ${body.destination || "—"}`,
      "",
      "Thanks,",
      "Glyrox Logistics",
    ].join("\n");

    const adminText = [
      `New shipment created.`,
      `Tracking number: ${body.trackingNumber}`,
      `Client: ${body.clientName || "—"} (${body.toClient})`,
      `Tracking link: ${body.trackingLink}`,
      "",
      `Status: ${body.status || "—"}`,
      `Cargo: ${body.goodsType || "—"}`,
      `Origin: ${body.origin || "—"}`,
      `Destination: ${body.destination || "—"}`,
    ].join("\n");

    // Resend API call
    const send = async (to: string, subject: string, text: string) => {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to,
          subject,
          text,
        }),
      });

      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        return { ok: false, status: r.status, data };
      }
      return { ok: true, data };
    };

    const [adminRes, clientRes] = await Promise.all([
      send(body.toAdmin, subjectAdmin, adminText),
      send(body.toClient, subjectClient, clientText),
    ]);

    if (!adminRes.ok || !clientRes.ok) {
      return json(500, { ok: false, adminRes, clientRes });
    }

    return json(200, { ok: true, adminRes, clientRes });
  } catch (e) {
    return json(500, { ok: false, error: String(e?.message || e) });
  }
});
