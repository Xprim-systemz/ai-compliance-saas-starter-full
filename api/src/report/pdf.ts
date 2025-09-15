import PDFDocument from 'pdfkit';
import fs from 'fs';

export async function writePdf({ title, org, findings }:{ title:string; org:string; findings:any[] }){
  const doc = new PDFDocument();
  const path = `/tmp/${Date.now()}_${title}.pdf`;
  doc.pipe(fs.createWriteStream(path));
  doc.fontSize(18).text(title);
  doc.moveDown();
  doc.fontSize(12).text(`Organisation: ${org}`);
  doc.moveDown();
  findings.forEach((f:any)=>{ doc.text(`• [${f.severity ?? ''}] ${f.code ?? ''} – ${f.message ?? ''}`); });
  doc.end();
  return path;
}
