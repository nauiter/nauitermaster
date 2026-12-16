import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";
import { notifyOwner } from "npm:@lovable.dev/email-js@0.12.0";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255).transform((value) => value.toLowerCase()),
  subject: z.string().trim().max(150).default(""),
  message: z.string().trim().min(1).max(2000),
  trap: z.string().trim().max(200).default(""),
  pageUrl: z.string().max(2048).url().refine((value) => {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
  }),
});
const respond = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

// Public contact intake: no caller account is required; no private data is returned.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return respond({ ok: false, code: "method" }, 405);
  try {
    let input: unknown;
    try { input = await req.json(); } catch { return respond({ ok: false, code: "invalid" }, 400); }
    const parsed = schema.safeParse(input);
    if (!parsed.success) return respond({ ok: false, code: "invalid" }, 400);
    const { name, email, subject, message, pageUrl, trap } = parsed.data;
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const id = crypto.randomUUID();
    const { error } = await db.from("contact_submissions").insert({
      id, name, email, subject: subject || null, message,
      page_url: pageUrl, is_spam: trap.length > 0,
    });
    if (error) {
      console.error("contact storage failed", { code: error.code });
      return respond({ ok: false, code: "save" }, 500);
    }
    if (trap) return respond({ ok: true, notified: false });
    const result = await notifyOwner({
      subject: "Nova mensagem de contato — Nauiter Master",
      text: ["Nauiter Master — Contato", `Nome / Name: ${name}`, `Email: ${email}`,
        `Assunto / Subject: ${subject || "—"}`, "", message, "", `Página / Page: ${pageUrl}`,
        `Data / Date: ${new Date().toISOString()}`].join("\n"),
      replyTo: email,
    }, { apiKey: Deno.env.get("LOVABLE_API_KEY"), idempotencyKey: `contact-${id}` });
    // Proof without personal information or credentials; owner emails have no email_send_log row.
    console.log("owner notification", JSON.stringify(result));
    if (result.sent) {
      const { error: updateError } = await db.from("contact_submissions")
        .update({ notification_sent: true }).eq("id", id);
      if (updateError) console.error("contact notification state failed", { code: updateError.code });
    }
    return respond({ ok: true, notified: result.sent });
  } catch {
    console.error("contact request failed");
    return respond({ ok: false, code: "unexpected" }, 500);
  }
});
