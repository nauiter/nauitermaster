import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 20;
export function ContactMessages() {
  const { t, language } = useLanguage();
  const copy = t.contact.form;
  const [params, setParams] = useSearchParams();
  const rawPage = Number(params.get("contactPage") || 1);
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const { data, isPending, error } = useQuery({
    queryKey: ["contact-submissions", page],
    queryFn: async () => {
      const rows = [];
      const offset = (page - 1) * PAGE_SIZE;
      let count = 0;
      while (rows.length < PAGE_SIZE) {
        const result = await supabase.from("contact_submissions")
          .select("id, name, email, subject, message, notification_sent, created_at", { count: "exact" })
          .eq("is_spam", false).order("created_at", { ascending: false }).order("id", { ascending: false })
          .range(offset + rows.length, offset + PAGE_SIZE - 1);
        if (result.error) throw result.error;
        count = result.count ?? 0;
        rows.push(...result.data);
        if (!result.data.length || offset + rows.length >= count) break;
      }
      return { rows, count };
    },
  });
  function changePage(next: number) {
    setParams((current) => { const updated = new URLSearchParams(current); updated.set("contactPage", String(next)); return updated; });
  }
  return (
    <section className="space-y-5 text-white" aria-labelledby="admin-contact-title">
      <h2 id="admin-contact-title" className="text-2xl font-bold">{copy.adminTitle}</h2>
      {isPending && <p role="status">{copy.loading}</p>}
      {error && <p role="alert">{copy.adminError}</p>}
      {data && !data.rows.length && <p>{copy.adminEmpty}</p>}
      {data?.rows.map((item) => (
        <article key={item.id} className="min-w-0 space-y-3 rounded-xl border border-white/15 bg-white/5 p-5">
          <div className="flex flex-wrap justify-between gap-2">
            <h3 className="break-words font-semibold">{item.name}</h3>
            <time dateTime={item.created_at} className="text-sm text-white/65">{new Date(item.created_at).toLocaleString(language === "pt" ? "pt-BR" : "en-US")}</time>
          </div>
          <p className="break-words text-sm text-white/85">{copy.email}: {item.email}</p>
          {item.subject && <p className="break-words font-medium">{item.subject}</p>}
          <p className="whitespace-pre-wrap break-words text-white/85">{item.message}</p>
          <p className="text-xs text-white/65">{item.notification_sent ? copy.notified : copy.notNotified}</p>
        </article>
      ))}
      {data && <div className="flex gap-3">
        <Button variant="outline" disabled={page <= 1} onClick={() => changePage(page - 1)}>{copy.previous}</Button>
        <Button variant="outline" disabled={page * PAGE_SIZE >= data.count} onClick={() => changePage(page + 1)}>{copy.next}</Button>
      </div>}
    </section>
  );
}
