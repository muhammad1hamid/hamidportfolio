type IconName = "browser" | "chart" | "workflow" | "chat" | "layers" | "trend";

export function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    browser: (
      <>
        <rect x="3" y="5" width="26" height="22" rx="3" />
        <path d="M3 12h26M8 8.5h.1m4 0h.1m4 0h.1" />
      </>
    ),
    chart: <path d="M5 26V18h4v8m5 0V11h4v15m5 0V5h4v21" />,
    workflow: (
      <>
        <rect x="12" y="3" width="8" height="7" rx="1.5" />
        <rect x="3" y="22" width="8" height="7" rx="1.5" />
        <rect x="21" y="22" width="8" height="7" rx="1.5" />
        <path d="M16 10v7M7 22v-5h18v5" />
      </>
    ),
    chat: (
      <>
        <path d="M27 5H5a2 2 0 0 0-2 2v17a2 2 0 0 0 2 2h3v4l6-4h13a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" />
        <path d="M9 15h.1m6.9 0h.1m6.9 0h.1" />
      </>
    ),
    layers: (
      <path d="m16 3 13 8-13 8L3 11 16 3Zm-13 15 13 8 13-8M3 24l13 8 13-8" />
    ),
    trend: <path d="m4 25 8-9 6 5L28 7M19 7h9v9" />,
  };
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
