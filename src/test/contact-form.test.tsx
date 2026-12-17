import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { translations } from "@/lib/translations";
import { ContactForm } from "@/components/ContactForm";
const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
vi.mock("@/hooks/useLanguage", () => ({ useLanguage: () => ({ t: translations.en, language: "en" }) }));
afterEach(cleanup);
beforeEach(() => { invoke.mockReset(); });
function fillForm() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Visitor" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "visitor@example.com" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "A message" } });
}
describe("Contact submission feedback", () => {
  it("keeps a saved message successful when owner email fails", async () => {
    invoke.mockResolvedValue({ data: { ok: true, notified: false }, error: null });
    render(<ContactForm />); fillForm(); fireEvent.submit(screen.getByRole("form"));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent(translations.en.contact.form.saved));
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });
  it("retains input on a storage error", async () => {
    invoke.mockResolvedValue({ data: null, error: new Error("failed") });
    render(<ContactForm />); fillForm(); fireEvent.submit(screen.getByRole("form"));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(translations.en.contact.form.error));
    expect(screen.getByLabelText("Message")).toHaveValue("A message");
  });
  it("prevents duplicate requests during submission", async () => {
    let finish: (value: unknown) => void;
    invoke.mockImplementation(() => new Promise((resolve) => { finish = resolve; }));
    render(<ContactForm />); fillForm(); const form = screen.getByRole("form");
    fireEvent.submit(form); fireEvent.submit(form);
    expect(invoke).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Sending…" })).toBeDisabled();
    finish!({ data: { ok: true, notified: true }, error: null });
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent(translations.en.contact.form.success));
  });
  it("does not call the server with invalid input", () => {
    render(<ContactForm />); fireEvent.submit(screen.getByRole("form"));
    expect(screen.getByRole("alert")).toHaveTextContent(translations.en.contact.form.invalid);
    expect(invoke).not.toHaveBeenCalled();
  });
});
