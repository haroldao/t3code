import { useGT } from "gt-react";
import {
  AlarmClockIcon,
  CheckIcon,
  InboxIcon,
  LayersIcon,
  MessageCircleIcon,
  MessageCircleMoreIcon,
} from "lucide-react";
import { useId } from "react";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";

const sections = ["all", "active", "working", "snoozed", "settled"] as const;
export type FolderStatus = (typeof sections)[number];

function ActiveIcon() {
  return (
    <span className="relative size-4" aria-hidden>
      <MessageCircleIcon className="size-4" />
      <CheckIcon className="absolute inset-1 size-2" strokeWidth={3} />
    </span>
  );
}

const icons = {
  all: LayersIcon,
  active: ActiveIcon,
  working: MessageCircleMoreIcon,
  snoozed: AlarmClockIcon,
  settled: InboxIcon,
};

export function SidebarStatusFilters({
  value,
  counts,
  onChange,
}: {
  value: FolderStatus;
  counts: Record<FolderStatus, number>;
  onChange: (status: FolderStatus) => void;
}) {
  const gt = useGT();
  const group = useId();
  const labels = {
    all: gt({ context: "sidebar section" })`All`,
    active: gt({ context: "sidebar section" })`Active`,
    working: gt({ context: "sidebar section" })`Working`,
    snoozed: gt({ context: "sidebar section" })`Snoozed`,
    settled: gt({ context: "sidebar section" })`Settled`,
  };
  return (
    <div
      role="radiogroup"
      aria-label={gt`Status`}
      data-sidebar-status-filters=""
      className="relative isolate mt-2 grid h-8 shrink-0 grid-cols-5 rounded-full bg-sidebar-foreground/10 text-xs font-medium tabular-nums pointer-coarse:h-10"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -z-10 w-1/5 rounded-full bg-sidebar-foreground/15 motion-safe:transition-[inset-inline-start] motion-safe:duration-200 motion-safe:ease-out"
        style={{ insetInlineStart: `${(sections.indexOf(value) * 100) / sections.length}%` }}
      />
      {sections.map((status) => {
        const Icon = icons[status];
        const count = counts[status];
        return (
          <SharedTooltipTrigger
            key={status}
            label={labels[status]}
            render={
              <label className="relative flex min-w-0 cursor-pointer items-center justify-center gap-1 rounded-full text-sidebar-foreground/75 hover:text-sidebar-foreground has-checked:text-sidebar-foreground has-focus-visible:ring-2 has-focus-visible:ring-inset has-focus-visible:ring-ring" />
            }
          >
            <input
              type="radio"
              name={group}
              value={status}
              checked={value === status}
              aria-label={`${labels[status]} ${count}`}
              className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
              onChange={() => onChange(status)}
            />
            <Icon aria-hidden className="size-4 shrink-0" />
            <span className="truncate">{count}</span>
          </SharedTooltipTrigger>
        );
      })}
    </div>
  );
}
