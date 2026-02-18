// supabase/functions/send-email/index.ts
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") || "";
    const ADMIN_EMAIL = Deno.env.get("ADMIN_EMAIL") || "seraphielray@gmail.com";
    const FROM_EMAIL = Deno.env.get("FROM_EMAIL") || "Glyrox <onboarding@resend.dev>"; // change after domain verify

    if (!RESEND_API_KEY) {
      return json({ error: "Missing RESEND_API_KEY in Supabase function env." }, 400);
    }

    const body = await req.json();
    const type = String(body?.type || "");
    const payload = body?.payload || {};

    let subject = "Glyrox Message";
    let html = "<p>New message</p>";

    if (type === "contact") {
      subject = `Contact: ${payload.subject || "New message"}`;
      html = `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${payload.name || "-"}</p>
        <p><b>Email:</b> ${payload.email || "-"}</p>
        <p><b>Subject:</b> ${payload.subject || "-"}</p>
        <p><b>Message:</b><br/>${(payload.message || "").replaceAll("\n", "<br/>")}</p>
        <hr/>
        <p style="color:#777;font-size:12px">Sent from Glyrox website</p>
      `;
    }

    if (type === "quote") {
      subject = `Quote request: ${payload.origin || "-"} → ${payload.destination || "-"}`;
      html = `
        <h2>New Quote Request</h2>
        <p><b>Name:</b> ${payload.full_name || "-"}</p>
        <p><b>Email:</b> ${payload.email || "-"}</p>
        <p><b>Phone:</b> ${payload.phone || "-"}</p>
        <p><b>Service:</b> ${payload.service || "-"}</p>
        <p><b>Route:</b> ${payload.origin || "-"} → ${payload.destination || "-"}</p>
        <p><b>Cargo:</b> ${payload.cargo_type || "-"}</p>
        <p><b>Weight (kg):</b> ${payload.weight_kg ?? "-"}</p>
        <p><b>Note:</b><br/>${(payload.note || "").replaceAll("\n", "<br/>")}</p>
        <hr/>
        <p style="color:#777;font-size:12px">Sent from Glyrox website</p>
      `;
    }

    // Send email to admin (Resend)
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [ADMIN_EMAIL],
        subject,
        html,
        reply_to: payload.email ? [payload.email] : undefined,
      }),
    });

    if (!resendRes.ok) {
      const t = await resendRes.text();
      return json({ error: "Resend failed", details: t }, 500);
    }

    return json({ ok: true });
  } catch (e) {
    return json({ error: String(e?.message || e) }, 500);
  }
});
