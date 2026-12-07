import { resumeData } from '../data/resume';
import { siteConfig } from '../config/site';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '·') return '-';
      if (ch === '—' || ch === '–') return '-';
      if (ch === '’' || ch === '‘') return "'";
      if (ch === '“' || ch === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  gapAfter?: number;
}

/* Generates a valid standards-compliant PDF 1.4 file purely client-side */
export function buildResumePdfBlob(): Blob {
  const rows: PdfLine[] = [
    { text: resumeData.fullName.toUpperCase(), size: 18, bold: true, gapAfter: 6 },
    { text: `${resumeData.brand} | ${resumeData.title}`, size: 10.5, bold: true, gapAfter: 4 },
    {
      text: `Email: ${siteConfig.email}  |  GitHub: ${siteConfig.githubUrl}`,
      size: 9,
      gapAfter: 14,
    },
    { text: 'PROFILE', size: 11, bold: true, gapAfter: 5 },
    ...wrapText(resumeData.summary, 88).map((line, idx, arr) => ({
      text: line,
      size: 9.5,
      gapAfter: idx === arr.length - 1 ? 12 : 3,
    })),
    { text: 'CONFIRMED TECHNICAL SKILLS', size: 11, bold: true, gapAfter: 5 },
    ...resumeData.skillGroups.map((group, idx, arr) => ({
      text: `${group.label}: ${group.items}`,
      size: 9.5,
      gapAfter: idx === arr.length - 1 ? 12 : 4,
    })),
    { text: 'SELECTED PROJECTS (HELIO DRAKON UNIVERSE)', size: 11, bold: true, gapAfter: 6 },
  ];

  for (const project of resumeData.selectedProjects) {
    rows.push({
      text: `${project.name} - ${project.subtitle}`,
      size: 10,
      bold: true,
      gapAfter: 3,
    });
    rows.push({
      text: `Stack: ${project.stack}`,
      size: 8.5,
      gapAfter: 3,
    });
    const descLines = wrapText(project.summary, 88);
    descLines.forEach((line, idx) => {
      rows.push({
        text: line,
        size: 9.5,
        gapAfter: idx === descLines.length - 1 ? 8 : 3,
      });
    });
  }

  rows.push({ text: 'EDUCATION (EDITABLE TEMPLATE SLOT)', size: 11, bold: true, gapAfter: 5 });
  for (const edu of resumeData.education) {
    rows.push({ text: `${edu.degree} | ${edu.period}`, size: 9.5, bold: true, gapAfter: 3 });
    rows.push({ text: edu.institution, size: 9.5, gapAfter: 3 });
    rows.push({ text: `Focus: ${edu.focus}`, size: 9, gapAfter: 8 });
  }

  const streamCommands: string[] = ['BT'];
  let y = 752;
  const leftMargin = 50;

  for (const row of rows) {
    if (y < 52) break;
    const fontRef = row.bold ? '/F2' : '/F1';
    streamCommands.push(`${fontRef} ${row.size} Tf`);
    streamCommands.push(`1 0 0 1 ${leftMargin} ${y} Tm`);
    streamCommands.push(`(${escapePdfText(row.text)}) Tj`);
    y -= row.size + (row.gapAfter ?? 4);
  }
  streamCommands.push('ET');

  const contentStream = streamCommands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(): void {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sandeep_Elangovan_HELIO_DRAKON_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
