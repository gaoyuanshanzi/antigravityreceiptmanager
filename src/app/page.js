'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

// ============ ICONS ============
const Icon = ({ d, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const ReceiptIcon = () => <Icon d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />;
const FolderIcon = () => <Icon d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />;
const PlusIcon = () => <Icon d="M12 4.5v15m7.5-7.5h-15" />;
const UploadIcon = () => <Icon d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />;
const CameraIcon = () => <Icon d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />;
const TrashIcon = () => <Icon d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />;
const CheckIcon = () => <Icon d="m4.5 12.75 6 6 9-13.5" />;
const CloseIcon = () => <Icon d="M6 18 18 6M6 6l12 12" />;
const RefreshIcon = () => <Icon d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />;
const EyeIcon = () => <Icon d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />;
const LogOutIcon = () => <Icon d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />;
const PencilIcon = () => <Icon d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />;
const ChartIcon = () => <Icon d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />;

// ============ CURRENCY CONFIG ============
const DEFAULT_CURRENCIES = [
  { code: 'KRW', name: '한국 원화', symbol: '₩' },
  { code: 'USD', name: '미국 달러', symbol: '$' },
  { code: 'JPY', name: '일본 엔화', symbol: '¥' },
  { code: 'CNY', name: '중국 위안화', symbol: '¥' },
  { code: 'EUR', name: '유로', symbol: '€' },
  { code: 'GBP', name: '영국 파운드', symbol: '£' },
  { code: 'THB', name: '태국 바트', symbol: '฿' },
  { code: 'SGD', name: '싱가포르 달러', symbol: 'S$' },
  { code: 'HKD', name: '홍콩 달러', symbol: 'HK$' },
  { code: 'AUD', name: '호주 달러', symbol: 'A$' },
  { code: 'CAD', name: '캐나다 달러', symbol: 'C$' },
  { code: 'VND', name: '베트남 동', symbol: '₫' },
  { code: 'MYR', name: '말레이시아 링깃', symbol: 'RM' },
  { code: 'PHP', name: '필리핀 페소', symbol: '₱' },
  { code: 'IDR', name: '인도네시아 루피아', symbol: 'Rp' },
  { code: 'TWD', name: '대만 달러', symbol: 'NT$' },
  { code: 'CUSTOM', name: '직접 입력', symbol: '?' },
];

// ============ IMAGE COMPRESSION ============
async function compressImage(file, maxWidth = 1000, quality = 0.72) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ============ FORMAT HELPERS ============
function formatNumber(n) {
  if (n === null || n === undefined) return '-';
  return Number(n).toLocaleString('ko-KR', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function formatKRW(n) {
  if (!n && n !== 0) return '-';
  return '₩' + Math.round(Number(n)).toLocaleString('ko-KR');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('ko-KR', { month: '2-digit', day: '2-digit' }) + ' ' +
    d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
}

// ============ TOAST ============
let _toastSetter = null;
function toast(msg, type = 'info') {
  if (_toastSetter) _toastSetter(prev => [...prev, { id: Date.now(), msg, type }]);
}

function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  _toastSetter = setToasts;
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => setToasts(t => t.slice(1)), 3000);
    return () => clearTimeout(timer);
  }, [toasts]);
  if (!toasts.length) return null;
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>{t.msg}</div>
      ))}
    </div>
  );
}

// ============ EXPORT UTILITY ============
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 200);
}

// Canvas-based image renderer for PNG & JPG export
async function exportCanvasImages(receiptsWithImages, projectName, format = 'png') {
  toast('이미지 생성 중...', 'info');

  const loadedImages = await Promise.all(receiptsWithImages.map(r => {
    return new Promise(resolve => {
      if (!r.imageData) return resolve({ ...r, imgObj: null });
      const img = new Image();
      img.onload = () => resolve({ ...r, imgObj: img });
      img.onerror = () => resolve({ ...r, imgObj: null });
      img.src = r.imageData;
    });
  }));

  const canvasWidth = 800;
  const padding = 20;

  let currentY = padding + 50;

  const itemPositions = loadedImages.map(r => {
    const startY = currentY;
    let imgH = 0;
    if (r.imgObj) {
      const scale = (canvasWidth - padding * 2) / r.imgObj.width;
      imgH = r.imgObj.height * scale;
      if (imgH > 600) imgH = 600;
    }
    const cardH = 40 + (imgH > 0 ? imgH + 10 : 0) + (r.description ? 30 : 0) + 15;
    currentY += cardH + 15;
    return { ...r, startY, cardH, imgH };
  });

  const totalHeight = Math.max(currentY + padding, 200);

  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvasWidth, totalHeight);

  // Title
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(`🧾 ${projectName} - Receipt Manager`, padding, padding + 30);

  // Items
  itemPositions.forEach((item, idx) => {
    const y = item.startY;
    const w = canvasWidth - padding * 2;

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(padding, y, w, item.cardH);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.strokeRect(padding, y, w, item.cardH);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 15px sans-serif';
    const amountText = `#${idx + 1}  ${item.currency} ${formatNumber(item.amount)}`;
    ctx.fillText(amountText, padding + 12, y + 26);

    ctx.fillStyle = '#64748b';
    ctx.font = '12px sans-serif';
    const dateText = formatDate(item.created_at);
    ctx.fillText(dateText, padding + w - 150, y + 26);

    let imgY = y + 40;

    if (item.imgObj) {
      const scale = Math.min((w - 24) / item.imgObj.width, item.imgH / item.imgObj.height);
      const drawW = item.imgObj.width * scale;
      const drawH = item.imgObj.height * scale;
      const drawX = padding + 12 + (w - 24 - drawW) / 2;

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(padding + 12, imgY, w - 24, item.imgH);
      ctx.drawImage(item.imgObj, drawX, imgY + (item.imgH - drawH) / 2, drawW, drawH);

      imgY += item.imgH + 10;
    }

    if (item.description) {
      ctx.fillStyle = '#334155';
      ctx.font = 'italic 13px sans-serif';
      ctx.fillText(`" ${item.description} "`, padding + 12, imgY + 18);
    }
  });

  const ext = format === 'jpg' || format === 'jpeg' ? 'jpg' : 'png';
  const mimeType = ext === 'jpg' ? 'image/jpeg' : 'image/png';
  const dataUrl = canvas.toDataURL(mimeType, 0.92);

  const byteString = atob(dataUrl.split(',')[1]);
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  const blob = new Blob([ab], { type: mimeType });

  downloadBlob(blob, `${projectName}_images.${ext}`);
  toast(`${ext.toUpperCase()} 이미지 다운로드 완료!`, 'success');
}

async function exportReceipts(type, format, receipts, exchangeRates, projectName) {
  if (!receipts || receipts.length === 0) {
    toast('내보낼 영수증이 없습니다', 'error');
    return;
  }
  const byCurrency = {};
  receipts.forEach(r => {
    if (!byCurrency[r.currency]) byCurrency[r.currency] = [];
    byCurrency[r.currency].push(r);
  });
  const currencies = Object.keys(byCurrency);

  // Export B CSV
  if (type === 'B' && format === 'csv') {
    const rows = [['No', '통화', '금액', '적요', '날짜', '기준환율(KRW)', '원화환산']];
    receipts.forEach((r, i) => {
      const krw = Number(r.amount) * Number(r.exchange_rate);
      rows.push([i + 1, r.currency, r.amount, r.description, formatDate(r.created_at), r.exchange_rate, Math.round(krw)]);
    });
    currencies.forEach(c => {
      const total = byCurrency[c].reduce((s, r) => s + Number(r.amount), 0);
      const krwTotal = byCurrency[c].reduce((s, r) => s + Number(r.amount) * Number(r.exchange_rate), 0);
      rows.push([`${c} 합계`, c, total, '', '', '', Math.round(krwTotal)]);
    });
    const grand = receipts.reduce((s, r) => s + Number(r.amount) * Number(r.exchange_rate), 0);
    rows.push(['총합계(원화)', 'KRW', Math.round(grand), '', '', '', Math.round(grand)]);
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    downloadBlob(blob, `${projectName}_summary.csv`);
    toast('CSV 다운로드 완료', 'success');
    return;
  }

  // Load images for A & C
  let receiptsWithImages = receipts;
  if (type === 'A' || type === 'C') {
    receiptsWithImages = await Promise.all(receipts.map(async r => {
      try {
        const res = await fetch(`/api/receipts/image?id=${r.id}`);
        const data = await res.json();
        return { ...r, imageData: data.imageData };
      } catch { return r; }
    }));
  }

  const grand = receipts.reduce((s, r) => s + Number(r.amount) * Number(r.exchange_rate), 0);

  const gridHTML = `
    <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:13px;font-family:sans-serif;">
      <thead style="background:#f1f5f9;">
        <tr>
          <th>No</th><th>통화</th><th>금액</th><th>적요</th><th>날짜</th><th>기준환율(KRW)</th><th>원화환산</th>
        </tr>
      </thead>
      <tbody>
        ${receipts.map((r, i) => {
          const krw = Number(r.amount) * Number(r.exchange_rate);
          return `<tr>
            <td>${i + 1}</td>
            <td><b>${r.currency}</b></td>
            <td style="text-align:right">${formatNumber(r.amount)}</td>
            <td>${r.description || ''}</td>
            <td>${formatDate(r.created_at)}</td>
            <td style="text-align:right">${Number(r.exchange_rate).toFixed(4)}</td>
            <td style="text-align:right;color:#059669"><b>${formatKRW(krw)}</b></td>
          </tr>`;
        }).join('')}
        ${currencies.map(c => {
          const total = byCurrency[c].reduce((s, r) => s + Number(r.amount), 0);
          const krwT = byCurrency[c].reduce((s, r) => s + Number(r.amount) * Number(r.exchange_rate), 0);
          return `<tr style="background:#fef9c3;font-weight:bold;">
            <td colspan="2">${c} 소계</td>
            <td style="text-align:right">${formatNumber(total)} ${c}</td>
            <td colspan="3"></td>
            <td style="text-align:right;color:#059669">${formatKRW(krwT)}</td>
          </tr>`;
        }).join('')}
        <tr style="background:#d1fae5;font-weight:bold;font-size:14px;">
          <td colspan="6" style="text-align:right">총합계 (원화)</td>
          <td style="text-align:right;color:#047857">${formatKRW(grand)}</td>
        </tr>
      </tbody>
    </table>
  `;

  const imagesHTML = (receiptsWithImages).map((r, i) => `
    <div style="page-break-inside:avoid;margin-bottom:24px;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
      <div style="background:#f8fafc;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;">
        <span style="font-weight:700;">#${i + 1} ${r.currency} ${formatNumber(r.amount)}</span>
        <span style="color:#64748b;font-size:12px;">${formatDate(r.created_at)}</span>
      </div>
      ${r.imageData ? `<img src="${r.imageData}" style="width:100%;max-height:420px;object-fit:contain;display:block;background:#0f172a;padding:6px;" />` : ''}
      ${r.description ? `<div style="padding:10px 14px;font-size:13px;color:#334155;border-top:1px solid #e2e8f0;background:#ffffff;">${r.description}</div>` : ''}
    </div>
  `).join('');

  const fullHTML = `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8">
<title>${projectName} - Receipt Manager</title>
<style>body{font-family:'Malgun Gothic',sans-serif;margin:24px;color:#0f172a;background:#fff;}h1{font-size:22px;margin-bottom:16px;}h2{font-size:16px;margin:24px 0 12px;color:#334155;}@media print{body{margin:0;}}</style>
</head><body>
<h1>🧾 ${projectName} - Receipt Manager</h1>
${(type === 'A' || type === 'C') ? `<h2>영수증 이미지</h2>${imagesHTML}` : ''}
${(type === 'B' || type === 'C') ? `<h2>정산 요약</h2>${gridHTML}` : ''}
</body></html>`;

  // JPG & PNG format handling
  if (format === 'jpg' || format === 'png') {
    await exportCanvasImages(receiptsWithImages, projectName, format);
    return;
  }

  if (format === 'html') {
    const blob = new Blob([fullHTML], { type: 'text/html;charset=utf-8;' });
    downloadBlob(blob, `${projectName}_export.html`);
    toast('HTML 다운로드 완료', 'success');
    return;
  }

  if (format === 'pdf') {
    const w = window.open('', '_blank');
    w.document.write(fullHTML);
    w.document.close();
    setTimeout(() => { w.print(); }, 500);
    toast('PDF 인쇄 창이 열렸습니다', 'info');
    return;
  }

  if (format === 'word') {
    const wordHTML = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>${projectName}</title></head><body>${fullHTML.replace(/<!DOCTYPE[^>]*>/i, '').replace(/<html[^>]*>/i, '').replace(/<\/html>/i, '').replace(/<head>[\s\S]*<\/head>/i, '')}</body></html>`;
    const blob = new Blob(['\ufeff', wordHTML], { type: 'application/msword' });
    downloadBlob(blob, `${projectName}_export.doc`);
    toast('Word 파일 다운로드 완료', 'success');
    return;
  }

  if (format === 'excel') {
    const rows = [['No', '통화', '금액', '적요', '날짜', '기준환율(KRW)', '원화환산']];
    receipts.forEach((r, i) => {
      const krw = Number(r.amount) * Number(r.exchange_rate);
      rows.push([i + 1, r.currency, Number(r.amount), r.description || '', formatDate(r.created_at), Number(r.exchange_rate), Math.round(krw)]);
    });
    currencies.forEach(c => {
      const total = byCurrency[c].reduce((s, r) => s + Number(r.amount), 0);
      const krwTotal = byCurrency[c].reduce((s, r) => s + Number(r.amount) * Number(r.exchange_rate), 0);
      rows.push([`${c} 합계`, c, total, '', '', '', Math.round(krwTotal)]);
    });
    rows.push(['총합계(원화)', 'KRW', '', '', '', '', Math.round(grand)]);

    const ws = rows.map(r => r.map(v => `<Cell><Data ss:Type="${typeof v === 'number' ? 'Number' : 'String'}">${v}</Data></Cell>`).join('')).map(r => `<Row>${r}</Row>`).join('');
    const xml = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="정산표"><Table>${ws}</Table></Worksheet></Workbook>`;
    const blob = new Blob([xml], { type: 'application/vnd.ms-excel' });
    downloadBlob(blob, `${projectName}_summary.xls`);

    if (type === 'C') {
      toast('Excel 정산표 저장 중... 이미지는 PNG 파일로 함께 다운로드합니다.', 'info');
      await new Promise(r => setTimeout(r, 600));
      await exportCanvasImages(receiptsWithImages, projectName, 'png');
    } else {
      toast('Excel 파일 다운로드 완료', 'success');
    }
    return;
  }
}

// ============ MAIN HOME COMPONENT ============
export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [receipts, setReceipts] = useState([]);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [selectedReceiptImage, setSelectedReceiptImage] = useState(null);

  // Mobile navigation tab: 'projects' | 'input' | 'summary'
  const [mobileTab, setMobileTab] = useState('projects');
  const [creatingProject, setCreatingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const [exchangeRates, setExchangeRates] = useState({});
  const [ratesLoading, setRatesLoading] = useState(false);

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formCurrency, setFormCurrency] = useState('USD');
  const [formCustomCurrency, setFormCustomCurrency] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formSaving, setFormSaving] = useState(false);
  const [editingReceipt, setEditingReceipt] = useState(null); // null = new, object = editing

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // Auth check
  useEffect(() => {
    const logged = sessionStorage.getItem('rm_auth');
    if (logged === '1') setIsLoggedIn(true);
  }, []);

  // Fetch exchange rates
  const fetchRates = useCallback(async () => {
    setRatesLoading(true);
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/KRW');
      const data = await res.json();
      if (data.rates) {
        const krwRates = {};
        Object.entries(data.rates).forEach(([k, v]) => {
          krwRates[k] = v > 0 ? 1 / v : 1;
        });
        krwRates['KRW'] = 1;
        setExchangeRates(krwRates);
      }
    } catch (e) {
      console.error('Failed to fetch rates', e);
    } finally {
      setRatesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      fetchProjects();
      fetchRates();
    }
  }, [isLoggedIn]);

  async function fetchProjects() {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      if (data.success) setProjects(data.projects);
    } catch (e) { console.error(e); }
  }

  async function fetchReceipts(projectId) {
    try {
      const res = await fetch(`/api/receipts?projectId=${projectId}`);
      const data = await res.json();
      if (data.success) {
        setReceipts(data.receipts);
        setSelectedReceipt(null);
        setSelectedReceiptImage(null);
      }
    } catch (e) { console.error(e); }
  }

  async function loadReceiptImage(receipt) {
    setSelectedReceipt(receipt);
    setSelectedReceiptImage(null);
    try {
      const res = await fetch(`/api/receipts/image?id=${receipt.id}`);
      const data = await res.json();
      if (data.success) setSelectedReceiptImage(data.imageData);
    } catch (e) { console.error(e); }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (data.success) {
        sessionStorage.setItem('rm_auth', '1');
        setIsLoggedIn(true);
      } else {
        setLoginError(data.message || '로그인 실패');
      }
    } catch (e) {
      setLoginError('서버 오류가 발생했습니다');
    } finally {
      setLoginLoading(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('rm_auth');
    setIsLoggedIn(false);
    setLoginForm({ username: '', password: '' });
  }

  async function handleCreateProject() {
    if (!newProjectName.trim()) return;
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newProjectName.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        setProjects(p => [data.project, ...p]);
        setNewProjectName('');
        setCreatingProject(false);
        selectProject(data.project);
        toast(`"${data.project.name}" 프로젝트 생성됨`, 'success');
      } else {
        toast(data.message, 'error');
      }
    } catch (e) { toast('오류 발생', 'error'); }
  }

  function selectProject(project) {
    setSelectedProject(project);
    setReceipts([]);
    fetchReceipts(project.id);
    resetForm();
    // On mobile, automatically switch to input tab once a project is selected
    setMobileTab('input');
  }

  async function handleDeleteProject(e, id) {
    e.stopPropagation();
    if (!confirm('진짜 제거하실래요?\n\n프로젝트와 모든 영수증 이미지 데이터가 Neon DB에서 완전히 삭제됩니다.')) return;
    try {
      const res = await fetch('/api/projects', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setProjects(p => p.filter(x => x.id !== id));
        if (selectedProject?.id === id) {
          setSelectedProject(null);
          setReceipts([]);
        }
        toast('프로젝트 삭제됨', 'success');
      }
    } catch (e) { toast('삭제 실패', 'error'); }
  }

  async function handleImageFile(file) {
    if (!file) return;
    toast('이미지 압축 중...', 'info');
    const compressed = await compressImage(file);
    setImagePreview(compressed);
    setImageFile(compressed);
    toast('이미지 준비 완료', 'success');
  }

  function handleFileInput(e) {
    const file = e.target.files?.[0];
    if (file) handleImageFile(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) handleImageFile(file);
  }

  function resetForm() {
    setImageFile(null);
    setImagePreview(null);
    setFormAmount('');
    setFormCurrency('USD');
    setFormCustomCurrency('');
    setFormDesc('');
    setEditingReceipt(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  }

  async function handleStartEdit(receipt) {
    // Load image data first
    toast('수정 모드 중...', 'info');
    try {
      const res = await fetch(`/api/receipts/image?id=${receipt.id}`);
      const data = await res.json();
      const imgData = data.success ? data.imageData : null;
      setImageFile(imgData);
      setImagePreview(imgData);
    } catch (e) {
      setImageFile(null);
      setImagePreview(null);
    }
    // Match currency to dropdown or CUSTOM
    const knownCodes = ['KRW','USD','JPY','CNY','EUR','GBP','THB','SGD','HKD','AUD','CAD','VND','MYR','PHP','IDR','TWD'];
    if (knownCodes.includes(receipt.currency)) {
      setFormCurrency(receipt.currency);
      setFormCustomCurrency('');
    } else {
      setFormCurrency('CUSTOM');
      setFormCustomCurrency(receipt.currency);
    }
    setFormAmount(String(receipt.amount));
    setFormDesc(receipt.description || '');
    setEditingReceipt(receipt);
    setMobileTab('input');
    toast('수정 모드 활성화 - 내용을 수정하고 저장만 누르세요', 'info');
  }

  function handleCancelEdit() {
    resetForm();
    toast('수정 취소', 'info');
  }

  const currentCurrency = formCurrency === 'CUSTOM' ? formCustomCurrency.trim().toUpperCase() : formCurrency;
  const currentRate = exchangeRates[currentCurrency] || 1;

  async function handleSaveReceipt() {
    if (!selectedProject) {
      toast('프로젝트를 선택해주세요', 'error');
      setMobileTab('projects');
      return;
    }
    if (!imageFile) { toast('영수증 이미지를 올려주세요', 'error'); return; }
    if (!formAmount || isNaN(Number(formAmount))) { toast('금액을 올바르게 입력해주세요', 'error'); return; }
    if (!currentCurrency) { toast('통화를 선택해주세요', 'error'); return; }
    setFormSaving(true);
    try {
      if (editingReceipt) {
        // UPDATE existing receipt
        const res = await fetch('/api/receipts', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingReceipt.id,
            imageData: imageFile,
            amount: Number(formAmount),
            currency: currentCurrency,
            exchangeRate: currentRate,
            description: formDesc,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setReceipts(r => r.map(x => x.id === editingReceipt.id ? data.receipt : x));
          if (selectedReceipt?.id === editingReceipt.id) {
            setSelectedReceipt(data.receipt);
            setSelectedReceiptImage(imageFile);
          }
          resetForm();
          toast('영수증 수정 완료! ✅', 'success');
          setMobileTab('summary');
        } else {
          toast(data.message, 'error');
        }
      } else {
        // CREATE new receipt
        const res = await fetch('/api/receipts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            projectId: selectedProject.id,
            imageData: imageFile,
            amount: Number(formAmount),
            currency: currentCurrency,
            exchangeRate: currentRate,
            description: formDesc,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setReceipts(r => [...r, data.receipt]);
          resetForm();
          toast('영수증 저장 완료! ✅', 'success');
          setMobileTab('summary');
        } else {
          toast(data.message, 'error');
        }
      }
    } catch (e) { toast('저장 실패', 'error'); }
    finally { setFormSaving(false); }
  }

  async function handleDeleteReceipt(id) {
    if (!confirm('진짜 제거하실래요?')) return;
    try {
      const res = await fetch('/api/receipts', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setReceipts(r => r.filter(x => x.id !== id));
        if (selectedReceipt?.id === id) { setSelectedReceipt(null); setSelectedReceiptImage(null); }
        if (editingReceipt?.id === id) { resetForm(); }
        toast('영수증 제거됨', 'success');
      }
    } catch (e) { toast('제거 실패', 'error'); }
  }

  const currencySummary = (() => {
    const byCurrency = {};
    receipts.forEach(r => {
      if (!byCurrency[r.currency]) byCurrency[r.currency] = { amounts: [], krw: [] };
      byCurrency[r.currency].amounts.push(Number(r.amount));
      byCurrency[r.currency].krw.push(Number(r.amount) * Number(r.exchange_rate));
    });
    return Object.entries(byCurrency).map(([currency, v]) => ({
      currency,
      total: v.amounts.reduce((a, b) => a + b, 0),
      krwTotal: v.krw.reduce((a, b) => a + b, 0),
      count: v.amounts.length,
    }));
  })();
  const grandTotalKRW = currencySummary.reduce((s, c) => s + c.krwTotal, 0);

  // ============ LOGIN SCREEN ============
  if (!isLoggedIn) {
    return (
      <>
        <div className="login-screen">
          <div className="login-card">
            <div className="login-logo">
              <div className="login-logo-icon">
                <ReceiptIcon />
              </div>
              <div className="login-title">Receipt Manager</div>
              <div className="login-subtitle">영수증 및 환율 관리 서비스</div>
            </div>
            <form className="login-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label" htmlFor="login-username">아이디</label>
                <input
                  id="login-username"
                  className="form-input"
                  type="text"
                  placeholder="admin"
                  value={loginForm.username}
                  onChange={e => setLoginForm(f => ({ ...f, username: e.target.value }))}
                  required
                  autoComplete="username"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="login-password">비밀번호</label>
                <input
                  id="login-password"
                  className="form-input"
                  type="password"
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))}
                  required
                  autoComplete="current-password"
                />
              </div>
              {loginError && <div className="login-error">{loginError}</div>}
              <button id="login-submit-btn" type="submit" className="btn btn-primary btn-full" disabled={loginLoading}>
                {loginLoading ? <div className="spinner" style={{ borderColor: 'rgba(255,255,255,0.3)', borderTopColor: '#fff' }} /> : '로그인'}
              </button>
            </form>
          </div>
        </div>
        <ToastContainer />
      </>
    );
  }

  // ============ MAIN APP ============
  return (
    <>
      <div className="app-layout">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="topbar-brand">
            <div className="topbar-brand-icon"><ReceiptIcon /></div>
            <div>
              <div className="topbar-title">Receipt Manager</div>
              <div className="topbar-subtitle">{selectedProject ? selectedProject.name : '프로젝트를 선택하세요'}</div>
            </div>
          </div>
          <div className="topbar-actions">
            {ratesLoading ? <div className="spinner" style={{ width: 16, height: 16 }} /> :
              <button id="refresh-rates-btn" className="btn btn-secondary btn-xs" title="환율 새로고침" onClick={fetchRates}>
                <RefreshIcon />
              </button>
            }
            <button id="logout-btn" className="btn btn-secondary btn-sm" title="로그아웃" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <LogOutIcon />
              <span style={{ fontSize: 12, fontWeight: 600 }}>로그아웃</span>
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION LINK BUTTONS (가 요구사항 - Receipt Manager 바로 아래 위치) */}
        <div className="mobile-nav-bar">
          <button
            id="mobile-nav-projects"
            className={`mobile-nav-btn ${mobileTab === 'projects' ? 'active' : ''}`}
            onClick={() => setMobileTab('projects')}
          >
            <FolderIcon />
            <span>프로젝트 목록</span>
          </button>
          <button
            id="mobile-nav-input"
            className={`mobile-nav-btn ${mobileTab === 'input' ? 'active' : ''}`}
            onClick={() => setMobileTab('input')}
          >
            <PencilIcon />
            <span>영수증 입력</span>
          </button>
          <button
            id="mobile-nav-summary"
            className={`mobile-nav-btn ${mobileTab === 'summary' ? 'active' : ''}`}
            onClick={() => setMobileTab('summary')}
          >
            <ChartIcon />
            <span>영수증 목록/정산</span>
          </button>
        </div>

        {/* MAIN PANELS */}
        <div className="main-content">
          {/* LEFT PANEL - Project Directory */}
          <div className={`left-sidebar${mobileTab === 'projects' ? ' mobile-active' : ''}`}>
            <div className="sidebar-header">
              <div className="sidebar-header-title">프로젝트 디렉토리</div>
              <button id="create-project-btn" className="btn btn-primary btn-full btn-sm" onClick={() => setCreatingProject(true)}>
                <PlusIcon /> 프로젝트 만들기
              </button>
            </div>
            <div className="project-list">
              {projects.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 12, padding: 20 }}>
                  생성된 프로젝트가 없습니다.<br />위의 "프로젝트 만들기"를 눌러주세요.
                </div>
              )}
              {projects.map(p => (
                <div
                  key={p.id}
                  id={`project-item-${p.id}`}
                  className={`project-item${selectedProject?.id === p.id ? ' active' : ''}`}
                  onClick={() => selectProject(p)}
                >
                  <div className="project-item-icon"><FolderIcon /></div>
                  <div className="project-item-name">{p.name}</div>
                  <button
                    className="btn btn-danger btn-xs"
                    onClick={e => handleDeleteProject(e, p.id)}
                    id={`del-project-${p.id}`}
                    style={{ flexShrink: 0, padding: '4px 10px', fontSize: 11, fontWeight: 700 }}
                  >
                    제거
                  </button>
                </div>
              ))}
            </div>
            {/* New project form */}
            {creatingProject && (
              <div className="new-project-form">
                <div className="new-project-input-wrap">
                  <input
                    id="new-project-name-input"
                    className="form-input"
                    style={{ flex: 1, padding: '8px 10px' }}
                    placeholder="프로젝트 이름 입력"
                    value={newProjectName}
                    onChange={e => setNewProjectName(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleCreateProject(); if (e.key === 'Escape') { setCreatingProject(false); setNewProjectName(''); } }}
                    autoFocus
                  />
                  <button id="confirm-create-project-btn" className="btn btn-primary btn-sm" onClick={handleCreateProject}><CheckIcon /></button>
                  <button id="cancel-create-project-btn" className="btn btn-secondary btn-sm" onClick={() => { setCreatingProject(false); setNewProjectName(''); }}><CloseIcon /></button>
                </div>
              </div>
            )}
          </div>

          {/* CENTER PANEL - Input Form */}
          <div className={`center-panel${mobileTab === 'input' ? ' mobile-active' : ''}`}>
            <div className="panel-header">
              <div className="panel-title">
                <PencilIcon />
                영수증 입력
              </div>
              {selectedProject ? (
                <span className="badge badge-indigo">{selectedProject.name}</span>
              ) : (
                <button className="btn btn-secondary btn-xs" onClick={() => setMobileTab('projects')}>
                  프로젝트 선택 필요
                </button>
              )}
            </div>
            <div className="panel-body">
              {!selectedProject ? (
                <div className="empty-state">
                  <FolderIcon />
                  <div className="empty-state-text">
                    영수증을 입력할 프로젝트를 먼저 선택해 주세요.
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => setMobileTab('projects')}>
                    프로젝트 선택하기
                  </button>
                </div>
              ) : (
                <div className="receipt-form">
                  {/* Upload zone */}
                  {!imagePreview ? (
                    <div
                      id="upload-zone"
                      className="upload-zone"
                      onDrop={handleDrop}
                      onDragOver={e => e.preventDefault()}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <UploadIcon />
                      <div className="upload-zone-title">영수증 이미지 등록</div>
                      <div className="upload-zone-sub">카메라로 촬영하거나 사진 파일을 올려주세요</div>
                      <div className="upload-actions">
                        <button id="file-upload-btn" className="btn btn-secondary btn-sm" type="button" onClick={e => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                          <UploadIcon /> 사진 파일
                        </button>
                        <button id="camera-btn" className="btn btn-secondary btn-sm" type="button" onClick={e => { e.stopPropagation(); cameraInputRef.current?.click(); }}>
                          <CameraIcon /> 카메라 촬영
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="image-preview">
                      <img src={imagePreview} alt="영수증 미리보기" />
                      <div className="image-preview-actions">
                        <button id="change-image-btn" className="btn btn-secondary btn-xs" onClick={() => { setImagePreview(null); setImageFile(null); }}>
                          다시 선택
                        </button>
                      </div>
                    </div>
                  )}
                  <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileInput} id="hidden-file-input" />
                  <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleFileInput} id="hidden-camera-input" />

                  {/* Currency & Amount */}
                  <div className="form-group">
                    <label className="form-label">통화 선택</label>
                    <div className="currency-row">
                      <select
                        id="currency-select"
                        className="select-input"
                        value={formCurrency}
                        onChange={e => setFormCurrency(e.target.value)}
                      >
                        {DEFAULT_CURRENCIES.map(c => (
                          <option key={c.code} value={c.code}>{c.symbol} {c.name} ({c.code})</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {formCurrency === 'CUSTOM' && (
                    <div className="form-group">
                      <label className="form-label">통화 종류 수동 입력 (예: TWD, CHF)</label>
                      <input
                        id="custom-currency-input"
                        className="form-input"
                        placeholder="예: CHF, MXN..."
                        value={formCustomCurrency}
                        onChange={e => setFormCustomCurrency(e.target.value)}
                        maxLength={10}
                      />
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">금액 (숫자 수동 입력)</label>
                    <input
                      id="amount-input"
                      className="form-input"
                      type="number"
                      placeholder="0.00"
                      value={formAmount}
                      onChange={e => setFormAmount(e.target.value)}
                      min="0"
                      step="any"
                    />
                  </div>

                  {/* Exchange rate info */}
                  {currentCurrency && currentCurrency !== 'KRW' && (
                    <div className="exchange-rate-badge" style={{ fontSize: 11, padding: '5px 10px' }}>
                      <CheckIcon />
                      1 {currentCurrency} = {ratesLoading ? '로딩 중...' : (currentRate ? formatNumber(currentRate) + ' ₩' : '없음')}
                      {formAmount && currentRate && (
                        <span style={{ marginLeft: 'auto', fontWeight: 700, color: 'var(--accent-primary)' }}>
                          = {formatKRW(Number(formAmount) * currentRate)}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Description */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="description-input" style={{ fontSize: 11, fontWeight: 700 }}>영수증 적요 (메모)</label>
                    <textarea
                      id="description-input"
                      className="form-input"
                      placeholder="해당 영수증의 적요를 상세히 입력하세요 (예: 저녁 식사, 택시비, 기념품 구입...)"
                      value={formDesc}
                      onChange={e => setFormDesc(e.target.value)}
                      rows={10}
                      style={{ resize: 'vertical', minHeight: 180 }}
                    />
                  </div>

                  {/* Save / Edit buttons */}
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button id="save-receipt-btn" className="btn btn-primary" style={{ flex: 1 }} onClick={handleSaveReceipt} disabled={formSaving}>
                      {formSaving
                        ? <div className="spinner" style={{ borderColor: 'rgba(255,255,255,0.3)', borderTopColor: '#fff' }} />
                        : editingReceipt ? '✏️ 수정 저장' : '💾 영수증 저장'}
                    </button>
                    {editingReceipt && (
                      <button id="cancel-edit-btn" className="btn btn-secondary" onClick={handleCancelEdit} disabled={formSaving}>
                        취소
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Export section */}
            {selectedProject && receipts.length > 0 && (
              <div className="export-section">
                <div className="export-title">내보내기 (Export)</div>
                <div className="export-groups">
                  <div className="export-group">
                    <span className="export-group-label">A (이미지)</span>
                    <div className="export-btns">
                      <button id="export-a-jpg" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('A', 'jpg', receipts, exchangeRates, selectedProject.name)}>JPG</button>
                      <button id="export-a-png" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('A', 'png', receipts, exchangeRates, selectedProject.name)}>PNG</button>
                      <button id="export-a-pdf" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('A', 'pdf', receipts, exchangeRates, selectedProject.name)}>PDF</button>
                      <button id="export-a-html" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('A', 'html', receipts, exchangeRates, selectedProject.name)}>HTML</button>
                      <button id="export-a-word" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('A', 'word', receipts, exchangeRates, selectedProject.name)}>Word</button>
                    </div>
                  </div>
                  <div className="export-group">
                    <span className="export-group-label">B (정산표)</span>
                    <div className="export-btns">
                      <button id="export-b-pdf" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('B', 'pdf', receipts, exchangeRates, selectedProject.name)}>PDF</button>
                      <button id="export-b-html" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('B', 'html', receipts, exchangeRates, selectedProject.name)}>HTML</button>
                      <button id="export-b-csv" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('B', 'csv', receipts, exchangeRates, selectedProject.name)}>CSV</button>
                    </div>
                  </div>
                  <div className="export-group">
                    <span className="export-group-label">C (통합)</span>
                    <div className="export-btns">
                      <button id="export-c-pdf" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('C', 'pdf', receipts, exchangeRates, selectedProject.name)}>PDF</button>
                      <button id="export-c-html" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('C', 'html', receipts, exchangeRates, selectedProject.name)}>HTML</button>
                      <button id="export-c-word" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('C', 'word', receipts, exchangeRates, selectedProject.name)}>Word</button>
                      <button id="export-c-excel" className="btn btn-secondary btn-xs" onClick={() => exportReceipts('C', 'excel', receipts, exchangeRates, selectedProject.name)}>Excel</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT PANEL - Viewer & Currency Grid */}
          <div className={`right-panel${mobileTab === 'summary' ? ' mobile-active' : ''}`}>
            {/* Top view: Receipt viewer */}
            <div className="receipt-viewer">
              <div className="panel-header">
                <div className="panel-title">
                  <EyeIcon />
                  영수증 목록 및 시각화
                </div>
                {receipts.length > 0 && <span className="badge badge-indigo">{receipts.length}건</span>}
              </div>
              <div className="receipt-viewer-body">
                {!selectedProject ? (
                  <div className="empty-state" style={{ padding: 20 }}>
                    <div className="empty-state-text">프로젝트를 선택해 주세요</div>
                  </div>
                ) : receipts.length === 0 ? (
                  <div className="empty-state" style={{ padding: 20 }}>
                    <div className="empty-state-text">입력된 영수증이 없습니다</div>
                  </div>
                ) : (
                  <>
                    {/* Selected receipt card */}
                    {selectedReceipt && (
                      <div className="receipt-card">
                        {selectedReceiptImage ? (
                          <img src={selectedReceiptImage} className="receipt-card-img" alt="영수증" />
                        ) : (
                          <div style={{ height: 80, background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div className="spinner" style={{ borderColor: 'rgba(255,255,255,0.2)', borderTopColor: '#fff' }} />
                          </div>
                        )}
                        <div className="receipt-card-body">
                          <div>
                            <span className="receipt-card-amount">{formatNumber(selectedReceipt.amount)}</span>
                            <span className="receipt-card-currency">{selectedReceipt.currency}</span>
                          </div>
                          {selectedReceipt.currency !== 'KRW' && (
                            <div className="receipt-card-krw">{formatKRW(Number(selectedReceipt.amount) * Number(selectedReceipt.exchange_rate))}</div>
                          )}
                          {selectedReceipt.description && <div className="receipt-card-desc">"{selectedReceipt.description}"</div>}
                          <div className="receipt-card-date">{formatDate(selectedReceipt.created_at)}</div>
                          {/* 제거 / 수정 버튼 */}
                          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                            <button
                              id={`edit-receipt-card-btn`}
                              className="btn btn-secondary btn-sm"
                              style={{ flex: 1 }}
                              onClick={() => handleStartEdit(selectedReceipt)}
                            >
                              ✏️ 수정
                            </button>
                            <button
                              id={`del-receipt-card-btn`}
                              className="btn btn-danger btn-sm"
                              style={{ flex: 1 }}
                              onClick={() => handleDeleteReceipt(selectedReceipt.id)}
                            >
                              🗑 제거
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Receipt mini list */}
                    <div className="receipt-list-mini">
                      {receipts.map(r => (
                        <div
                          key={r.id}
                          id={`receipt-mini-${r.id}`}
                          className={`receipt-mini-item${selectedReceipt?.id === r.id ? ' selected' : ''}`}
                          onClick={() => loadReceiptImage(r)}
                        >
                          <div style={{ width: 36, height: 36, background: '#f1f5f9', borderRadius: 6, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                            🧾
                          </div>
                          <div className="receipt-mini-info">
                            <div className="receipt-mini-amount">{formatNumber(r.amount)} {r.currency}</div>
                            <div className="receipt-mini-desc">{r.description || '적요 없음'} · {formatDate(r.created_at)}</div>
                          </div>
                          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }} onClick={e => e.stopPropagation()}>
                            <button
                              id={`edit-receipt-${r.id}`}
                              className="btn btn-secondary btn-xs"
                              onClick={() => handleStartEdit(r)}
                              style={{ padding: '4px 8px', fontSize: 11, fontWeight: 600 }}
                              title="수정"
                            >
                              수정
                            </button>
                            <button
                              id={`del-receipt-${r.id}`}
                              className="btn btn-danger btn-xs"
                              onClick={() => handleDeleteReceipt(r.id)}
                              style={{ padding: '4px 8px', fontSize: 11, fontWeight: 600 }}
                              title="제거"
                            >
                              제거
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Bottom view: Currency Grid & Detailed Summary */}
            <div className="currency-grid-panel">
              <div className="panel-header">
                <div className="panel-title">
                  <ChartIcon />
                  통화별 정산 현황 Grid (상세 명세)
                </div>
                {receipts.length > 0 && <span className="badge badge-indigo">총 {receipts.length}건 정산</span>}
              </div>
              <div className="currency-grid-scroll">
                {receipts.length === 0 ? (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 12, padding: 20 }}>
                    입력된 정산 내역이 없습니다
                  </div>
                ) : (
                  <table className="currency-grid-table">
                    <thead>
                      <tr>
                        <th style={{ width: 40, textAlign: 'center' }}>No</th>
                        <th style={{ width: 70 }}>통화</th>
                        <th style={{ textAlign: 'right', width: 110 }}>금액</th>
                        <th>적요 (메모)</th>
                        <th style={{ width: 90, textAlign: 'center' }}>날짜</th>
                        <th style={{ textAlign: 'right', width: 100 }}>기준환율(KRW)</th>
                        <th style={{ textAlign: 'right', width: 130 }}>원화환산 금액</th>
                      </tr>
                    </thead>
                    <tbody>
                      {receipts.map((r, i) => {
                        const krw = Number(r.amount) * Number(r.exchange_rate);
                        return (
                          <tr key={r.id}>
                            <td style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 11 }}>{i + 1}</td>
                            <td><b>{r.currency}</b></td>
                            <td style={{ textAlign: 'right', fontWeight: 600 }}>{formatNumber(r.amount)}</td>
                            <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{r.description || '-'}</td>
                            <td style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-muted)' }}>{formatDate(r.created_at)}</td>
                            <td style={{ textAlign: 'right', fontSize: 11, color: 'var(--text-muted)' }}>{Number(r.exchange_rate).toFixed(2)}</td>
                            <td style={{ textAlign: 'right', color: 'var(--accent-success)', fontWeight: 700 }}>{formatKRW(krw)}</td>
                          </tr>
                        );
                      })}
                      {currencySummary.map(c => (
                        <tr key={`sub-${c.currency}`} style={{ background: '#fef9c3', fontWeight: 'bold' }}>
                          <td colSpan={2} style={{ color: '#854d0e' }}>{c.currency} 소계 ({c.count}건)</td>
                          <td style={{ textAlign: 'right', color: '#854d0e' }}>{formatNumber(c.total)} {c.currency}</td>
                          <td colSpan={3}></td>
                          <td style={{ textAlign: 'right', color: '#047857', fontSize: 13 }}>{formatKRW(c.krwTotal)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              {currencySummary.length > 0 && (
                <div className="grand-total">
                  <div className="grand-total-label">총합계 (원화 기준)</div>
                  <div className="grand-total-amount">{formatKRW(grandTotalKRW)}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
}
