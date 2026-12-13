import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { CAREER_STOPS, CRAFT_DOMAINS } from "./aboutData";

export function AboutTimeline({
  messages,
  activeStopId,
  onSelect,
}: {
  readonly messages: MessageDict;
  readonly activeStopId: string;
  readonly onSelect: (id: string) => void;
}) {
  return (
    <section className="space-y-2.5">
      <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--lab-muted)] uppercase">
        {t(messages, "about.experienceTitle")}
      </h3>
      <div className="relative space-y-2 pl-4 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-[2px] before:bg-[var(--lab-line)]">
        {CAREER_STOPS.map((stop) => {
          const active = stop.id === activeStopId;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => {
                onSelect(stop.id);
              }}
              aria-expanded={active}
              className={`relative block w-full cursor-pointer rounded-lg border p-3 text-left transition-all ${
                active
                  ? "border-[var(--lab-ink)] bg-[var(--lab-surface)] shadow-[3px_3px_0_#111110]"
                  : "border-[var(--lab-line)] bg-[var(--lab-bg)] hover:border-[var(--lab-line-strong)]"
              }`}
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: stop.color }}
                className="absolute top-4 -left-[15px] h-2.5 w-2.5 rounded-full border border-[var(--lab-ink)]/40"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-[var(--lab-ink)]">{stop.company}</span>
                <span className="font-mono text-[10px] text-[var(--lab-muted)]">
                  {stop.period} · {stop.city}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--lab-muted)]">
                {stop.role}
              </div>
              {active ? (
                <div className="mt-2.5 space-y-2 border-t border-[var(--lab-line)] pt-2.5">
                  <p className="text-xs leading-relaxed text-[var(--lab-ink)]">
                    {t(messages, stop.summaryKey)}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {stop.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-[var(--lab-line)] bg-[var(--lab-bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--lab-ink)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function AboutStackTabs({
  messages,
  domainId,
  onSelect,
}: {
  readonly messages: MessageDict;
  readonly domainId: string;
  readonly onSelect: (id: string) => void;
}) {
  const activeDomain = CRAFT_DOMAINS.find((d) => d.id === domainId) ?? CRAFT_DOMAINS[0];
  if (!activeDomain) return null;

  return (
    <section className="space-y-2.5">
      <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--lab-muted)] uppercase">
        {t(messages, "drawer.stack")}
      </h3>
      <div className="overflow-hidden rounded-xl border border-[var(--lab-line-strong)] bg-[var(--lab-surface)]">
        <div
          role="group"
          aria-label="Skill domains"
          className="grid grid-cols-3 border-b border-[var(--lab-line)] bg-[var(--lab-bg)] p-1"
        >
          {CRAFT_DOMAINS.map((item) => {
            const active = item.id === activeDomain.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item.id);
                }}
                aria-pressed={active}
                style={active ? { backgroundColor: item.color, color: item.ink } : undefined}
                className={`min-h-8 cursor-pointer rounded-[5px] font-mono text-[10px] font-semibold uppercase transition-colors ${
                  active ? "" : "text-[var(--lab-muted)] hover:text-[var(--lab-ink)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="space-y-2.5 p-3.5">
          <p className="text-xs text-[var(--lab-muted)]">{activeDomain.note}</p>
          <div className="flex flex-wrap gap-1.5">
            {activeDomain.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-[4px] border border-[var(--lab-line-strong)] bg-[var(--lab-bg)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--lab-ink)]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
