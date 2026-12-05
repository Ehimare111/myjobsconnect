import { PDFDocument, rgb, StandardFonts, type PDFFont, type PDFPage } from "pdf-lib";
import type { TailoredCv } from "@/lib/cvTailor";

const W = 595.28, H = 841.89, M = 50; // A4, points
const INK = rgb(0.07, 0.09, 0.15), SOFT = rgb(0.33, 0.38, 0.47), BLUE = rgb(0.06, 0.3, 0.61), LINE = rgb(0.86, 0.89, 0.94);

/** Builds a clean one-column CV as a PDF, in the browser. */
export async function buildCvPdf(cv: TailoredCv): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`${cv.name} CV`);
  doc.setCreator("myjobsconnect.co");
  const reg = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const ok = new Set(reg.getCharacterSet());
  // Standard PDF fonts only cover Western characters: swap or drop anything else.
  const clean = (s: string) => Array.from(s.replace(/₦/g, "N").replace(/[‐-‒]/g, "-").replace(/−/g, "-").replace(/[\t\r\n]+/g, " "))
    .filter((c) => ok.has(c.codePointAt(0)!)).join("");

  let page: PDFPage = doc.addPage([W, H]);
  let y = H - M;
  const ensure = (h: number) => { if (y - h < M) { page = doc.addPage([W, H]); y = H - M; } };

  const wrap = (text: string, font: PDFFont, size: number, width: number) => {
    const lines: string[] = [];
    let line = "";
    for (const word of clean(text).split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) <= width) { line = next; continue; }
      if (line) lines.push(line);
      line = word;
      while (font.widthOfTextAtSize(line, size) > width && line.length > 1) { // very long word
        let cut = line.length - 1;
        while (cut > 1 && font.widthOfTextAtSize(line.slice(0, cut), size) > width) cut--;
        lines.push(line.slice(0, cut));
        line = line.slice(cut);
      }
    }
    if (line) lines.push(line);
    return lines;
  };

  const text = (s: string, o: { font?: PDFFont; size?: number; color?: ReturnType<typeof rgb>; x?: number; width?: number; gap?: number } = {}) => {
    const font = o.font ?? reg, size = o.size ?? 10, x = o.x ?? M, lh = size * 1.35;
    for (const l of wrap(s, font, size, o.width ?? W - M - x)) {
      ensure(lh);
      page.drawText(l, { x, y: y - size, size, font, color: o.color ?? INK });
      y -= lh;
    }
    y -= o.gap ?? 0;
  };

  const heading = (s: string) => {
    ensure(40);
    y -= 10;
    page.drawText(clean(s.toUpperCase()), { x: M, y: y - 10.5, size: 10.5, font: bold, color: BLUE });
    y -= 15;
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.8, color: LINE });
    y -= 7;
  };

  const bullet = (s: string, indent = 0) => {
    const x = M + 12 + indent;
    const first = wrap(s, reg, 10, W - M - x);
    if (!first.length) return;
    ensure(13.5);
    page.drawText("•", { x: x - 10, y: y - 10, size: 10, font: reg, color: SOFT });
    text(s, { x, gap: 1.5 });
  };

  // Header
  text(cv.name || "Curriculum Vitae", { font: bold, size: 21, gap: 2 });
  if (cv.headline) text(cv.headline, { size: 11.5, color: BLUE, gap: 2 });
  if (cv.contact.length) text(cv.contact.join("  |  "), { size: 9.5, color: SOFT, gap: 2 });

  if (cv.summary) { heading("Profile"); text(cv.summary, { gap: 2 }); }
  if (cv.skills.length) { heading("Key skills"); text(cv.skills.join("  •  "), { gap: 2 }); }

  if (cv.experience.length) {
    heading("Experience");
    cv.experience.forEach((e, i) => {
      ensure(40);
      if (i) y -= 6;
      const dates = clean(e.dates);
      const dw = dates ? reg.widthOfTextAtSize(dates, 9.5) + 12 : 0;
      const top = y;
      text(e.role, { font: bold, size: 10.5, width: W - 2 * M - dw });
      if (dates) page.drawText(dates, { x: W - M - dw + 12, y: top - 10.5, size: 9.5, font: reg, color: SOFT });
      const where = [e.organisation, e.location].filter(Boolean).join(", ");
      if (where) text(where, { color: SOFT, size: 9.5, gap: 2 });
      e.bullets.forEach((b) => bullet(b));
    });
  }

  if (cv.education.length) {
    heading("Education");
    cv.education.forEach((e) => {
      ensure(28);
      const dates = clean(e.dates);
      const dw = dates ? reg.widthOfTextAtSize(dates, 9.5) + 12 : 0;
      const top = y;
      text(e.qualification, { font: bold, size: 10.5, width: W - 2 * M - dw });
      if (dates) page.drawText(dates, { x: W - M - dw + 12, y: top - 10.5, size: 9.5, font: reg, color: SOFT });
      if (e.institution) text(e.institution, { color: SOFT, size: 9.5, gap: 4 });
    });
  }

  if (cv.certifications.length) { heading("Certifications"); cv.certifications.forEach((c) => bullet(c)); }
  cv.extras.forEach((x) => { heading(x.heading); x.items.forEach((it) => bullet(it)); });

  return doc.save();
}

export function cvFileName(cv: TailoredCv) {
  const base = (cv.name || "My").replace(/[^A-Za-z0-9 -]/g, "").trim().replace(/\s+/g, "-") || "My";
  return `${base}-CV.pdf`;
}
