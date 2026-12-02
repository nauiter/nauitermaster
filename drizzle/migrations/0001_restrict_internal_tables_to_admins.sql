DROP POLICY IF EXISTS "Anyone can view mentorship tiers" ON public.mentorship_tiers;
DROP POLICY IF EXISTS "Anyone can view site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Anyone can view lucy knowledge" ON public.lucy_knowledge;
CREATE POLICY "Admins can view mentorship tiers" ON public.mentorship_tiers FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can view site settings" ON public.site_settings FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can view lucy knowledge" ON public.lucy_knowledge FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
COMMENT ON TABLE public.mentorship_tiers IS 'DEPRECATED for public display: mentorship sales disabled since 2026-09-21; kept for admin and future reactivation.';