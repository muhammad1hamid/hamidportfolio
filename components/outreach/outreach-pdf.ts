import { jsPDF } from "jspdf";
import { outreachReport, type ReportField } from "./planner-report";
import type { Workspace } from "./planner-state";

const color = {
  ink: "#231f1b",
  muted: "#62584d",
  accent: "#903e18",
  rule: "#d9cec1",
};

type TextStyle = {
  size?: number;
  bold?: boolean;
  ink?: string;
  after?: number;
  indent?: number;
  keepWithNext?: number;
  url?: string;
};

function wrapCanvasText(
  text: string,
  ctx: CanvasRenderingContext2D,
  width: number,
): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.trim().split(/\s+/u)) {
    const combined = line ? line + " " + word : word;
    if (ctx.measureText(combined).width <= width) {
      line = combined;
      continue;
    }
    if (line) lines.push(line);
    line = "";
    if (ctx.measureText(word).width <= width) {
      line = word;
      continue;
    }
    const characters =
      typeof Intl.Segmenter === "function"
        ? Array.from(
            new Intl.Segmenter().segment(word),
            ({ segment }) => segment,
          )
        : Array.from(word);
    for (const character of characters) {
      if (line && ctx.measureText(line + character).width > width) {
        lines.push(line);
        line = "";
      }
      line += character;
    }
  }
  lines.push(line);
  return lines;
}

export function createOutreachPdf(workspace: Workspace): Blob {
  const report = outreachReport(workspace);
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
    compress: true,
    putOnlyUsedFonts: true,
  });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 47;
  const right = pageWidth - margin;
  const bottom = pageHeight - 53;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  let y = 0;
  let activeSection = "";

  doc.setProperties({
    title: report.prospect + " - Client outreach plan",
    author: "HAMID LABS",
    subject:
      "Prospect research, audit, solution preparation and personalized outreach",
  });

  function pageHeader() {
    doc.setFont("helvetica", "bold").setFontSize(10).setTextColor(color.accent);
    doc.text("HAMID LABS", margin, 33);
    doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(color.muted);
    doc.text("CLIENT OUTREACH PLANNER", right, 33, { align: "right" });
    doc.setDrawColor(color.rule).setLineWidth(0.65);
    doc.line(margin, 44, right, 44);
    y = 60;
    if (activeSection) {
      doc.text(activeSection + " (continued)", margin, y + 9);
      y += 19;
    }
  }

  function keep(height: number) {
    if (y + height <= bottom) return;
    doc.addPage();
    pageHeader();
  }

  function write(
    value: string,
    {
      size = 11,
      bold = false,
      ink = color.ink,
      after = 3,
      indent = 0,
      keepWithNext = 0,
      url,
    }: TextStyle = {},
  ) {
    const step = Math.ceil(size * 1.45) + 1;
    const x = margin + indent;
    const width = right - x;
    const font = (bold ? "700 " : "400 ") + size + "px Arial, sans-serif";
    const applyTextStyle = () =>
      doc
        .setFont("helvetica", bold ? "bold" : "normal")
        .setFontSize(size)
        .setTextColor(ink);

    for (const paragraph of value
      .trim()
      .replace(/\r\n?/g, "\n")
      .replace(/\t/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .split("\n")) {
      if (!paragraph) {
        if (y + step < bottom) y += step / 2;
        continue;
      }
      // Let the browser shape scripts and glyphs outside the built-in PDF font.
      const nativeText = /^[\x20-\x7e\u00a0-\u00ff]*$/u.test(paragraph);
      let lines: string[];
      if (nativeText) {
        applyTextStyle();
        lines = doc.splitTextToSize(paragraph, width);
      } else {
        if (!ctx) throw new Error("The browser could not render PDF text.");
        ctx.font = font;
        lines = wrapCanvasText(paragraph, ctx, width - 3);
      }

      for (const line of lines) {
        const metrics = nativeText ? undefined : ctx?.measureText(line);
        const baseline = Math.max(
          size + 2,
          (metrics?.actualBoundingBoxAscent || 0) + 2,
        );
        const height = metrics
          ? Math.ceil(
              Math.max(step, baseline + metrics.actualBoundingBoxDescent + 2),
            )
          : step;
        keep(height + keepWithNext);
        if (nativeText) {
          applyTextStyle();
          doc.text(line, x, y + size);
        } else if (ctx) {
          const scale = 3;
          canvas.width = Math.ceil(width * scale);
          canvas.height = height * scale;
          ctx.setTransform(scale, 0, 0, scale, 0, 0);
          ctx.font = font;
          ctx.fillStyle = ink;
          ctx.textBaseline = "alphabetic";
          const firstLetter = line.match(/\p{Letter}/u)?.[0] ?? "";
          const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(firstLetter);
          ctx.direction = rtl ? "rtl" : "ltr";
          ctx.textAlign = rtl ? "right" : "left";
          ctx.fillText(line, rtl ? width - 1.5 : 1.5, baseline);
          doc.addImage(canvas, "PNG", x, y, width, height, undefined, "FAST");
        }
        if (url) doc.link(x, y, width, height, { url });
        y += height;
      }
    }
    y += after;
  }

  function heading(title: string, progress?: string) {
    activeSection = "";
    keep(progress ? 112 : 76);
    y += 11;
    doc.setDrawColor(color.rule);
    doc.line(margin, y, right, y);
    y += 10;
    write(title, {
      size: 17,
      bold: true,
      ink: color.accent,
      after: 2,
      keepWithNext: 18,
    });
    if (progress)
      write(progress, {
        size: 10,
        ink: color.muted,
        after: 7,
        keepWithNext: 14,
      });
    activeSection = title;
  }

  function field({ label, value, url }: ReportField, indent = 0) {
    write(label ? label + ": " + value : value, {
      indent,
      url,
      ink: url ? color.accent : color.ink,
    });
  }

  pageHeader();
  write("Client outreach plan", {
    size: 27,
    bold: true,
    after: 2,
    keepWithNext: 24,
  });
  write(report.prospect, { size: 18, bold: true, keepWithNext: 18 });
  write(
    report.progress +
      (report.date ? "  |  " + report.dateLabel + " " + report.date : ""),
    {
      size: 11,
      ink: color.muted,
      after: 5,
    },
  );
  heading("Prospect details");
  for (const detail of report.details) field(detail);

  for (const section of report.sections) {
    heading(section.heading, section.progress);
    const items = section.items.filter(
      (item) => item.status !== "Open" || item.fields.length,
    );
    if (!items.length)
      write("No details recorded for this stage.", { ink: color.muted });
    for (const item of items) {
      if (!item.fields.length) {
        write(item.heading + (item.status ? " - " + item.status : ""), {
          size: 10,
          ink: color.muted,
          after: 2,
        });
        continue;
      }
      const description =
        item.heading + (item.status ? " - " + item.status : "");
      write(description, { bold: true, after: 2, keepWithNext: 18 });
      for (const detail of item.fields) field(detail, 8);
      y += 3;
    }
  }

  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page);
    doc.setDrawColor(color.rule).setLineWidth(0.65);
    doc.line(margin, pageHeight - 39, right, pageHeight - 39);
    doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(color.muted);
    doc.textWithLink(
      "itshamid.com/tools/client-outreach-planner/",
      margin,
      pageHeight - 24,
      {
        url: "https://itshamid.com/tools/client-outreach-planner/",
      },
    );
    doc.text(page + " / " + pages, right, pageHeight - 24, { align: "right" });
  }
  return doc.output("blob");
}
