CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
 subject text CHECK (char_length(subject) <= 150),
 message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
 page_url text NOT NULL CHECK (char_length(page_url) <= 2048),
 is_spam boolean NOT NULL DEFAULT false,
 notification_sent boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.contact_submissions TO authenticated;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can view contact submissions" ON public.contact_submissions FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE INDEX contact_submissions_created_at_id_idx ON public.contact_submissions (created_at DESC, id DESC);