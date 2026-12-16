import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/hooks/useLanguage";
import { contactSchema } from "@/lib/contact";
import { supabase } from "@/integrations/supabase/client";

type Feedback = "success" | "saved" | "error" | "invalid";
export function ContactForm() {
  const { t, language } = useLanguage();
  const copy = t.contact.form;
  const submitting = useRef(false);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: values.get("name"), email: values.get("email"), subject: values.get("subject"),
      message: values.get("message"), trap: values.get("trap"), pageUrl: `${window.location.origin}${window.location.pathname}`,
    });
    if (!parsed.success) { setFeedback("invalid"); return; }
    submitting.current = true;
    setPending(true); setFeedback(null);
    try {
      const { data, error } = await supabase.functions.invoke("contact-submit", { body: parsed.data });
      if (error || !data?.ok) { setFeedback("error"); return; }
      form.reset();
      setFeedback(data.notified ? "success" : "saved");
    } catch { setFeedback("error"); }
    finally { submitting.current = false; setPending(false); }
  }
  const field = "mt-2 h-12 rounded-lg border-white/20 bg-white/5 text-base text-white focus-visible:ring-primary focus-visible:ring-offset-0";
  const label = "block text-sm font-medium text-white/90";
  return (
    <div className="relative mt-10 rounded-2xl border border-white/15 bg-white/[0.04] p-5 text-left shadow-xl backdrop-blur-md sm:mt-12 sm:p-8">
      <motion.div key={language} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
        <p className="text-xs font-semibold tracking-[0.2em] text-primary">{copy.eyebrow}</p>
        <h3 id="contact-form-title" className="mt-3 text-2xl font-semibold text-white sm:text-3xl">{copy.title}</h3>
        <p className="mt-3 text-sm leading-6 text-white/75">{copy.description}</p>
      </motion.div>
      <form aria-labelledby="contact-form-title" aria-busy={pending} onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>{copy.name}<Input name="name" autoComplete="name" required maxLength={100} className={field} /></label>
          <label className={label}>{copy.email}<Input name="email" type="email" autoComplete="email" required maxLength={255} className={field} /></label>
        </div>
        <label className={label}>{copy.subject}<Input name="subject" maxLength={150} className={field} /></label>
        <label className={label}>{copy.message}<Textarea name="message" required maxLength={2000} rows={6} className={`${field} h-auto min-h-[160px] resize-y leading-6`} /></label>
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label>{copy.trap}<input name="trap" type="text" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button type="submit" disabled={pending} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet to-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-cosmic-base disabled:cursor-wait disabled:opacity-60">
          {pending ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
          {pending ? copy.sending : copy.send}
        </button>
        <div aria-live="polite" aria-atomic="true">
          {feedback && <p role={feedback === "error" || feedback === "invalid" ? "alert" : "status"} className={`border-l-2 pl-3 text-sm leading-6 text-white/90 ${feedback === "error" || feedback === "invalid" ? "border-destructive" : "border-primary"}`}>{copy[feedback]}</p>}
        </div>
      </form>
      <p className="mt-5 text-xs leading-6 text-white/65">{copy.privacy}</p>
    </div>
  );
}
