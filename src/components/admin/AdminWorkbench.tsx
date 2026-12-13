import { useState } from "react";
import type { AnalyticsSummary } from "../../lib/db/analyticsRepo";
import type { AgentLogRow } from "../../lib/db/auditRepo";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { AuditLogsPanel } from "./AuditLogsPanel";
import { I18nPanel, type AdminI18nRow } from "./I18nPanel";
import { ProjectsPanel } from "./ProjectsPanel";

type TabId = "projects" | "i18n" | "analytics" | "logs";

interface AdminWorkbenchProps {
  readonly initialProjects: readonly ProjectItem[];
  readonly initialI18n: readonly AdminI18nRow[];
  readonly initialSummary: AnalyticsSummary;
  readonly initialLogs: readonly AgentLogRow[];
}

export function AdminWorkbench({
  initialProjects,
  initialI18n,
  initialSummary,
  initialLogs,
}: AdminWorkbenchProps) {
  const [tab, setTab] = useState<TabId>("projects");

  const handleLogout = async (): Promise<void> => {
    await fetch("/api/admin/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    window.location.href = "/admin/login";
  };

  const tabs: readonly { readonly id: TabId; readonly label: string }[] = [
    { id: "projects", label: "Repositories & CMS" },
    { id: "i18n", label: "Texts & AI Translator" },
    { id: "analytics", label: "Traffic Analytics" },
    { id: "logs", label: "Neko Conversations" },
  ];

  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--lab-line)] pb-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-[var(--lab-muted)] uppercase">
            mauc.ai · control plane
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[var(--lab-ink)]">Admin Workbench</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            void handleLogout();
          }}
          className="min-h-10 rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-3.5 font-mono text-xs text-[var(--lab-ink)]"
        >
          Sign Out
        </button>
      </div>

      <div role="tablist" aria-label="Admin sections" className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={tab === item.id}
            onClick={() => {
              setTab(item.id);
            }}
            className={`min-h-10 rounded-lg px-4 font-mono text-xs transition-colors ${
              tab === item.id
                ? "bg-[var(--lab-ink)] text-white"
                : "border border-[var(--lab-line)] bg-[var(--lab-surface)] text-[var(--lab-ink)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "projects" ? <ProjectsPanel initialProjects={initialProjects} /> : null}
      {tab === "i18n" ? <I18nPanel initialRows={initialI18n} /> : null}
      {tab === "analytics" ? <AnalyticsPanel summary={initialSummary} /> : null}
      {tab === "logs" ? <AuditLogsPanel logs={initialLogs} /> : null}
    </div>
  );
}
