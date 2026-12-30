import { COMPANY_INFO, SYSTEM_METRICS } from '../data/siteConfig.js';

function escapePdfText(str) {
  return String(str).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function buildSimplePdfBlob(lines) {
  const textOps = lines
    .map((line, idx) => {
      const fontSize = idx === 0 ? 18 : idx === 1 ? 12 : 10.5;
      const leading = idx === 0 ? 24 : 18;
      return `BT /F1 ${fontSize} Tf 54 ${750 - idx * leading} Td (${escapePdfText(line)}) Tj ET`;
    })
    .join('\n');

  const streamContent = `${textOps}\n`;
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadCompanyProfile(isEN = false) {
  const lines = isEN
    ? [
        'CITYHOUSE MORE - COMPANY PROFILE',
        'Sustainable Wealth & Hospitality Asset Management',
        ' ',
        `Portfolio Scale: ${SYSTEM_METRICS.properties} Properties | ${SYSTEM_METRICS.units.en} Living Units | ${SYSTEM_METRICS.aum.en} AUM`,
        `Annual Guest Arrivals (2025): ${SYSTEM_METRICS.guests2025.en} across HCMC`,
        'Core Solutions:',
        '1. Investment & Project Development Advisory',
        '2. Architectural Renovation & Asset Repositioning',
        '3. Full-Cycle Hospitality Operations & Master Lease',
        ' ',
        `Headquarters: ${COMPANY_INFO.address.en}`,
        `Tax ID: ${COMPANY_INFO.taxId} | Hotline 24/7: ${COMPANY_INFO.hotline}`,
        `Email: ${COMPANY_INFO.email} | Web: ${COMPANY_INFO.website}`,
      ]
    : [
        'CITYHOUSE MORE - HO SO NANG LUC DOANH NGHIEP',
        'Quan ly Gia san & Van hanh Bat dong san Luu tru',
        ' ',
        `Quy mo he thong: ${SYSTEM_METRICS.properties} Bat dong san | 1.000+ Don vi luu tru | 5.000 Ty VND`,
        'Luot khach nam 2025: 200.000+ luot khach tai TP.HCM',
        'Giai phap cot loi:',
        '1. Tu van Dau tu va Phat trien Du an',
        '2. Tu van Cai tao va Tai dinh vi Tai san',
        '3. Khai thac Van hanh & Hop tac Thue khoan',
        ' ',
        'Tru so: 485B Nguyen Dinh Chieu, Phuong Ban Co, TP.HCM',
        `MST: ${COMPANY_INFO.taxId} | Hotline 24/7: ${COMPANY_INFO.hotline}`,
        `Email: ${COMPANY_INFO.email} | Web: ${COMPANY_INFO.website}`,
      ];

  const blob = buildSimplePdfBlob(lines);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = isEN
    ? 'CityHouse-More-Company-Profile-EN.pdf'
    : 'CityHouse-More-Ho-So-Nang-Luc-VI.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
