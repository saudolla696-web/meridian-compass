import { useCallback, useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogOut, RefreshCw } from "lucide-react";
import { supabase } from "../../lib/supabase";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Lead Register | Meridian Digital" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminHomePage,
});

function AdminHomePage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLeads = useCallback(async () => {
    if (!supabase) return;

    setIsLoading(true);
    setError("");
    const { data, error: functionError } = await supabase.functions.invoke("admin-leads");

    if (functionError || !Array.isArray(data?.leads)) {
      setError("Couldn’t load enquiries. Try refreshing or sign in again.");
      setIsLoading(false);
      return;
    }

    setLeads(data.leads as Lead[]);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!supabase) {
      void navigate({ to: "/admin/login" });
      return;
    }

    let active = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      if (data.user?.app_metadata?.role !== "admin") {
        void navigate({ to: "/admin/login" });
        return;
      }
      setEmail(data.user.email ?? "Administrator");
      void loadLeads();
    });

    return () => {
      active = false;
    };
  }, [loadLeads, navigate]);

  async function signOut() {
    await supabase?.auth.signOut();
    await navigate({ to: "/admin/login" });
  }

  if (!email)
    return (
      <p className="studio-width pt-32 text-slate-muted" role="status">
        Checking access…
      </p>
    );

  return (
    <div className="studio-width admin-dashboard">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          <p className="studio-label">Admin dashboard</p>
          <h1 className="my-3">Website enquiries</h1>
          <p className="text-sm text-slate-muted wrap-anywhere">{email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <button className="btn-ghost-gold" onClick={() => void loadLeads()} disabled={isLoading}>
            <RefreshCw size={15} aria-hidden="true" />
            {isLoading ? "Refreshing…" : "Refresh"}
          </button>
          <button className="studio-link" onClick={signOut}>
            Sign out <LogOut size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <LeadMetric label="All leads" value={leads.length} />
        <LeadMetric label="New" value={leads.filter((lead) => lead.status === "new").length} />
        <LeadMetric
          label="Contacted"
          value={leads.filter((lead) => lead.status === "contacted").length}
        />
        <LeadMetric
          label="Qualified"
          value={leads.filter((lead) => lead.status === "qualified").length}
        />
      </div>

      <section
        className="surface-panel mt-5 overflow-hidden"
        aria-label="Enquiries, latest first"
        aria-busy={isLoading}
      >
        {error ? (
          <p role="alert" className="p-7 text-sm text-red-200">
            {error}
          </p>
        ) : isLoading ? (
          <p role="status" className="p-7 text-sm text-slate-muted">
            Loading enquiries…
          </p>
        ) : leads.length === 0 ? (
          <p className="p-7 text-sm text-slate-muted">
            New enquiries will appear here when someone submits the contact form.
          </p>
        ) : (
          <LeadTable leads={leads} />
        )}
      </section>
    </div>
  );
}

type Lead = {
  id: string;
  created_at: string;
  name: string;
  business: string;
  website: string | null;
  contact: string;
  message: string | null;
  status: "new" | "contacted" | "qualified" | "closed";
};

function LeadMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="surface-panel px-5 py-4">
      <p className="text-xs uppercase tracking-[0.15em] text-slate-muted">{label}</p>
      <p className="mt-2 font-serif text-4xl text-gold-soft">{value}</p>
    </div>
  );
}

function LeadTable({ leads }: { leads: Lead[] }) {
  return (
    <table className="enquiry-table w-full text-left text-sm">
      <thead className="border-b border-white/10 text-[0.66rem] uppercase tracking-[0.14em] text-slate-muted">
        <tr>
          <th aria-sort="descending" className="px-5 py-4 font-medium sm:px-7">
            Received <span aria-hidden="true">↓</span>
          </th>
          <th className="px-5 py-4 font-medium">Contact</th>
          <th className="px-5 py-4 font-medium">Enquiry</th>
          <th className="px-5 py-4 font-medium">Status</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr className="border-b border-white/5 align-top last:border-0" key={lead.id}>
            <td className="whitespace-nowrap px-5 py-5 text-slate-muted sm:px-7">
              {new Intl.DateTimeFormat("en-ZA", {
                dateStyle: "medium",
                timeStyle: "short",
              }).format(new Date(lead.created_at))}
            </td>
            <td className="px-5 py-5">
              <p className="font-medium text-ivory">{lead.name}</p>
              <p className="mt-1 text-slate-muted">{lead.business}</p>
              <p className="mt-2 text-gold">{lead.contact}</p>
              {lead.website ? (
                <a
                  className="mt-1 block wrap-anywhere text-xs text-slate-muted underline underline-offset-4 hover:text-gold"
                  href={lead.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  {lead.website}
                </a>
              ) : null}
            </td>
            <td className="px-5 py-5 leading-6 text-slate-muted">{lead.message || "No message"}</td>
            <td className="px-5 py-5">
              <span className="rounded-full border border-cyan-200/20 bg-cyan-200/5 px-3 py-1 text-xs capitalize text-cyan-100">
                {lead.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
