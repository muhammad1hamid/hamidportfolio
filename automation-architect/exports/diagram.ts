import type { Workflow } from "../types";
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[c]!,
  );
export function workflowSvg(workflow: Workflow): string {
  const minX = Math.min(0, ...workflow.nodes.map((n) => n.position.x)) - 40;
  const minY = Math.min(0, ...workflow.nodes.map((n) => n.position.y)) - 70;
  const width =
    Math.max(600, ...workflow.nodes.map((n) => n.position.x + 300)) - minX + 40;
  const height =
    Math.max(300, ...workflow.nodes.map((n) => n.position.y + 150)) - minY + 40;
  const links = workflow.edges
    .map((e) => {
      const a = workflow.nodes.find((n) => n.id === e.source);
      const b = workflow.nodes.find((n) => n.id === e.target);
      if (!a || !b) return "";
      const x1 = a.position.x + 130;
      const y1 = a.position.y + 104;
      const x2 = b.position.x + 130;
      const y2 = b.position.y;
      return `<path d="M${x1} ${y1}C${x1} ${y1 + 50},${x2} ${y2 - 50},${x2} ${y2}" fill="none" stroke="${e.port === "error" ? "#ba5d40" : "#87847e"}" stroke-width="1.5" marker-end="url(#arrow)"/><text x="${(x1 + x2) / 2 + 8}" y="${(y1 + y2) / 2}" fill="#594c41" font-size="12">${escape(e.port)}</text>`;
    })
    .join("");
  const nodes = workflow.nodes
    .map(
      (n, i) =>
        `<g transform="translate(${n.position.x},${n.position.y})"><rect width="260" height="104" rx="10" fill="#fffaf1" stroke="#9d9185"/><text x="14" y="24" font-size="12" fill="#985626">${i + 1} · ${escape(n.kind)}</text><text x="14" y="49" font-size="15" font-weight="600" fill="#181817">${escape(n.title.slice(0, 32))}</text><text x="14" y="73" font-size="11" fill="#58534b">${escape(n.description.slice(0, 40))}</text><text x="14" y="91" font-size="10" fill="#58534b">Planning / simulation only</text></g>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width)}" height="${Math.round(height)}" viewBox="${minX} ${minY} ${width} ${height}" role="img" aria-label="${escape(workflow.name)}"><title>${escape(workflow.name)} — HAMID LABS planning diagram</title><defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#87847e"/></marker></defs><rect x="${minX}" y="${minY}" width="${width}" height="${height}" fill="#f5f0e8"/><g font-family="Arial,sans-serif"><text x="${minX + 30}" y="${minY + 32}" font-size="18" fill="#181817">HAMID LABS · ${escape(workflow.name.slice(0, 60))}</text>${links}${nodes}</g></svg>`;
}
export function downloadBlob(
  contents: BlobPart,
  filename: string,
  type: string,
) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
