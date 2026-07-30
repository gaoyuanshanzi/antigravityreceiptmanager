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
const MenuIcon = () => <Icon d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />;
const CloseIcon = () => <Icon d="M6 18 18 6M6 6l12 12" />;
const CheckIcon = () => <Icon d="m4.5 12.75 6 6 9-13.5" />;
const RefreshIcon = () => <Icon d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />;
const DownloadIcon = () => <Icon d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />;
const EyeIcon = () => <Icon d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />;
const LogOutIcon = () => <Icon d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />;
const ChevronRight = () => <Icon d="m8.25 4.5 7.5 7.5-7.5 7.5" />;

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

// ============ EXPORT FUNCTIONS ============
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

  // ---- Export B: Grid CSV ----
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

  // ---- Load images for A and C ----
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

  // ---- Build HTML content ----
  const gridHTML = `
    <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:13px;font-family:sans-serif;">
      <thead style="background:#f0f0f0;">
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
            <td style="text-align:right;color:#16a34a"><b>${formatKRW(krw)}</b></td>
          </tr>`;
        }).join('')}
        ${currencies.map(c => {
          const total = byCurrency[c].reduce((s, r) => s + Number(r.amount), 0);
          const krwT = byCurrency[c].reduce((s, r) => s + Number(r.amount) * Number(r.exchange_rate), 0);
          return `<tr style="background:#fef9c3;font-weight:bold;">
            <td colspan="2">${c} 소계</td>
            <td style="text-align:right">${formatNumber(total)} ${c}</td>
            <td colspan="3"></td>
            <td style="text-align:right;color:#16a34a">${formatKRW(krwT)}</td>
          </tr>`;
        }).join('')}
        <tr style="background:#dcfce7;font-weight:bold;font-size:14px;">
          <td colspan="6" style="text-align:right">총합계 (원화)</td>
          <td style="text-align:right;color:#15803d">${formatKRW(grand)}</td>
        </tr>
      </tbody>
    </table>
  `;

  const imagesHTML = (receiptsWithImages).map((r, i) => `
    <div style="page-break-inside:avoid;margin-bottom:24px;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
      <div style="background:#f9fafb;padding:8px 12px;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-weight:600;">#${i + 1} ${r.currency} ${formatNumber(r.amount)}</span>
        <span style="color:#6b7280;font-size:12px;">${formatDate(r.created_at)}</span>
      </div>
      ${r.imageData ? `<img src="${r.imageData}" style="width:100%;max-height:400px;object-fit:contain;display:block;background:#f9fafb;" />` : ''}
      ${r.description ? `<div style="padding:8px 12px;font-size:13px;color:#374151;border-top:1px solid #e5e7eb;">${r.description}</div>` : ''}
    </div>
  `).join('');

  const fullHTML = `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8">
<title>${projectName} - 영수증</title>
<style>body{font-family:'Malgun Gothic',sans-serif;margin:24px;color:#111;}h1{font-size:20px;margin-bottom:16px;}h2{font-size:16px;margin:24px 0 12px;}@media print{body{margin:0;}}</style>
</head><body>
<h1>📄 ${projectName}</h1>
${(type === 'A' || type === 'C') ? `<h2>영수증 이미지</h2>${imagesHTML}` : ''}
${(type === 'B' || type === 'C') ? `<h2>정산 요약</h2>${gridHTML}` : ''}
</body></html>`;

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

    // Excel cannot embed base64 images - also download images as HTML separately
    if (type === 'C') {
      toast('Excel은 표 데이터만 포함됩니다. 이미지는 별도 HTML 파일로 함께 다운로드합니다.', 'info');
      await new Promise(r => setTimeout(r, 500));
      const imgHtml = `<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><title>${projectName} - 영수증 이미지</title><style>body{font-family:sans-serif;margin:24px;}h1{font-size:18px;}div{margin-bottom:20px;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;}img{width:100%;max-height:500px;object-fit:contain;display:block;background:#f9fafb;}p{padding:8px 12px;font-size:13px;margin:0;border-top:1px solid #e5e7eb;}</style></head><body><h1>📷 ${projectName} - 영수증 이미지</h1>${receiptsWithImages.map((r,i)=>`<div><img src="${r.imageData||''}" alt="영수증${i+1}" /><p>#${i+1} | ${r.currency} ${formatNumber(r.amount)} | ${r.description||''} | ${formatDate(r.created_at)}</p></div>`).join('')}</body></html>`;
      const imgBlob = new Blob([imgHtml], { type: 'text/html;charset=utf-8;' });
      downloadBlob(imgBlob, `${projectName}_images.html`);
    } else {
      toast('Excel 파일 다운로드 완료', 'success');
    }
    return;
  }
}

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

// ============ MAIN APP ============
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

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState('input'); // 'input' | 'summary'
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
        // Rates are KRW->other. We need other->KRW = 1/rate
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

  // Fetch projects
  async function fetchProjects() {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      if (data.success) setProjects(data.projects);
    } catch (e) { console.error(e); }
  }

  // Fetch receipts for project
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

  // Load receipt image
  async function loadReceiptImage(receipt) {
    setSelectedReceipt(receipt);
    setSelectedReceiptImage(null);
    try {
      const res = await fetch(`/api/receipts/image?id=${receipt.id}`);
      const data = await res.json();
      if (data.success) setSelectedReceiptImage(data.imageData);
    } catch (e) { console.error(e); }
  }

  // Login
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

  // Logout
  function handleLogout() {
    sessionStorage.removeItem('rm_auth');
    setIsLoggedIn(false);
    setLoginForm({ username: '', password: '' });
  }

  // Create project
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

  // Select project
  function selectProject(project) {
    setSelectedProject(project);
    setReceipts([]);
    fetchReceipts(project.id);
    setSidebarOpen(false);
    resetForm();
  }

  // Delete project
  async function handleDeleteProject(e, id) {
    e.stopPropagation();
    if (!confirm('이 프로젝트와 모든 영수증을 삭제하시겠습니까?')) return;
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

  // Image upload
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

  // Form reset
  function resetForm() {
    setImageFile(null);
    setImagePreview(null);
    setFormAmount('');
    setFormCurrency('USD');
    setFormCustomCurrency('');
    setFormDesc('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  }

  // Get current currency code
  const currentCurrency = formCurrency === 'CUSTOM' ? formCustomCurrency.trim().toUpperCase() : formCurrency;
  const currentRate = exchangeRates[currentCurrency] || 1;

  // Save receipt
  async function handleSaveReceipt() {
    if (!selectedProject) { toast('프로젝트를 선택해주세요', 'error'); return; }
    if (!imageFile) { toast('영수증 이미지를 올려주세요', 'error'); return; }
    if (!formAmount || isNaN(Number(formAmount))) { toast('금액을 올바르게 입력해주세요', 'error'); return; }
    if (!currentCurrency) { toast('통화를 선택해주세요', 'error'); return; }
    setFormSaving(true);
    try {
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
    } catch (e) { toast('저장 실패', 'error'); }
    finally { setFormSaving(false); }
  }

  // Delete receipt
  async function handleDeleteReceipt(id) {
    if (!confirm('이 영수증을 삭제하시겠습니까?')) return;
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
        toast('삭제됨', 'success');
      }
    } catch (e) { toast('삭제 실패', 'error'); }
  }

  // Currency summary grid computation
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
              <div className="login-title">영수증 관리</div>
              <div className="login-subtitle">Receipt Manager Pro</div>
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
                {loginLoading ? <div className="spinner" /> : '로그인'}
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
          <button id="hamburger-btn" className="hamburger-btn" onClick={() => setSidebarOpen(o => !o)} aria-label="메뉴">
            {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
          <div className="topbar-brand">
            <div className="topbar-brand-icon"><ReceiptIcon /></div>
            <div>
              <div className="topbar-title">영수증 관리</div>
              <div className="topbar-subtitle">{selectedProject ? selectedProject.name : '프로젝트를 선택하세요'}</div>
            </div>
          </div>
          <div className="topbar-actions">
            {ratesLoading ? <div className="spinner" style={{ width: 16, height: 16 }} /> :
              <button id="refresh-rates-btn" className="btn btn-secondary btn-icon" title="환율 새로고침" onClick={fetchRates}>
                <RefreshIcon />
              </button>
            }
            <button id="logout-btn" className="btn btn-secondary btn-sm" title="로그아웃" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <LogOutIcon />
              <span style={{ fontSize: 12, fontWeight: 600 }}>로그아웃</span>
            </button>
          </div>
        </div>

        {/* Mobile tabs */}
        <div className="mobile-tabs">
          <button id="mobile-tab-input" className={`mobile-tab ${mobileTab === 'input' ? 'active' : ''}`} onClick={() => setMobileTab('input')}>
            ✏️ 입력
          </button>
          <button id="mobile-tab-summary" className={`mobile-tab ${mobileTab === 'summary' ? 'active' : ''}`} onClick={() => setMobileTab('summary')}>
            📊 요약
          </button>
        </div>

        {/* MAIN */}
        <div className="main-content">
          {/* Sidebar overlay */}
          {sidebarOpen && <div className="sidebar-overlay active" onClick={() => setSidebarOpen(false)} />}

          {/* LEFT SIDEBAR */}
          <div className={`left-sidebar${sidebarOpen ? ' open' : ''}`}>
            <div className="sidebar-header">
              <div className="sidebar-header-title">프로젝트</div>
              <button id="create-project-btn" className="btn btn-primary btn-full btn-sm" onClick={() => setCreatingProject(true)}>
                <PlusIcon /> 새 프로젝트
              </button>
            </div>
            <div className="project-list">
              {projects.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 12, padding: 16 }}>
                  프로젝트가 없습니다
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
                  <span className="project-item-name">{p.name}</span>
                  <button
                    className="project-item-del"
                    onClick={e => handleDeleteProject(e, p.id)}
                    title="삭제"
                    id={`del-project-${p.id}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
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
                    style={{ flex: 1, padding: '9px 12px' }}
                    placeholder="프로젝트 이름"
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
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" style={{ width: 16, height: 16, color: 'var(--accent-primary)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={PlusIcon().props.d} />
                </svg>
                영수증 입력
              </div>
              {selectedProject && <span className="badge badge-indigo">{selectedProject.name}</span>}
            </div>
            <div className="panel-body">
              {!selectedProject ? (
                <div className="empty-state">
                  <FolderIcon />
                  <div className="empty-state-text">왼쪽에서 프로젝트를 선택하거나<br />새 프로젝트를 만들어주세요</div>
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
                      <div className="upload-zone-title">영수증 이미지 업로드</div>
                      <div className="upload-zone-sub">드래그 앤 드롭 또는 클릭하여 파일 선택</div>
                      <div className="upload-actions">
                        <button id="file-upload-btn" className="btn btn-secondary btn-sm" type="button" onClick={e => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                          <UploadIcon /> 파일 선택
                        </button>
                        <button id="camera-btn" className="btn btn-secondary btn-sm" type="button" onClick={e => { e.stopPropagation(); cameraInputRef.current?.click(); }}>
                          <CameraIcon /> 카메라
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="image-preview">
                      <img src={imagePreview} alt="영수증 미리보기" />
                      <div className="image-preview-actions">
                        <button id="change-image-btn" className="btn btn-secondary btn-xs" onClick={() => { setImagePreview(null); setImageFile(null); }}>
                          변경
                        </button>
                      </div>
                    </div>
                  )}
                  {/* Hidden file inputs */}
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
                      <label className="form-label">통화 코드 직접 입력 (예: TWD, CHF)</label>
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
                    <label className="form-label">금액</label>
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

                  {/* Exchange rate badge */}
                  {currentCurrency && currentCurrency !== 'KRW' && (
                    <div className="exchange-rate-badge">
                      <CheckIcon />
                      1 {currentCurrency} = {ratesLoading ? '로딩 중...' : (currentRate ? formatNumber(currentRate) + ' ₩' : '환율 미확인')}
                      {formAmount && currentRate && (
                        <span style={{ marginLeft: 8, color: 'var(--accent-primary)' }}>
                          → {formatKRW(Number(formAmount) * currentRate)}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Description */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="description-input">적요 (메모)</label>
                    <textarea
                      id="description-input"
                      className="form-input"
                      placeholder="예: 점심 식사, 택시비, 기념품..."
                      value={formDesc}
                      onChange={e => setFormDesc(e.target.value)}
                      rows={3}
                    />
                  </div>

                  {/* Save */}
                  <button id="save-receipt-btn" className="btn btn-primary btn-full" onClick={handleSaveReceipt} disabled={formSaving}>
                    {formSaving ? <div className="spinner" /> : '💾 영수증 저장'}
                  </button>
                </div>
              )}
            </div>

            {/* Export section */}
            {selectedProject && receipts.length > 0 && (
              <div className="export-section">
                <div className="export-title">내보내기</div>
                <div className="export-groups">
                  <div className="export-group">
                    <span className="export-group-label">A (이미지)</span>
                    <div className="export-btns">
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

          {/* RIGHT PANEL */}
          <div className={`right-panel${mobileTab === 'summary' ? ' mobile-active' : ''}`}>
            {/* Viewer top half */}
            <div className="receipt-viewer">
              <div className="panel-header">
                <div className="panel-title">
                  <EyeIcon />
                  영수증 목록
                </div>
                {receipts.length > 0 && <span className="badge badge-indigo">{receipts.length}건</span>}
              </div>
              <div className="receipt-viewer-body">
                {!selectedProject ? (
                  <div className="empty-state" style={{ height: 'auto', padding: 24 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>프로젝트를 선택하세요</div>
                  </div>
                ) : receipts.length === 0 ? (
                  <div className="empty-state" style={{ height: 'auto', padding: 24 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>영수증 없음</div>
                  </div>
                ) : (
                  <>
                    {/* Selected receipt viewer */}
                    {selectedReceipt && (
                      <div className="receipt-card" style={{ marginBottom: 12 }}>
                        {selectedReceiptImage ? (
                          <img src={selectedReceiptImage} className="receipt-card-img" alt="영수증" />
                        ) : (
                          <div style={{ height: 80, background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div className="spinner" />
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
                        </div>
                      </div>
                    )}

                    {/* Mini list */}
                    <div className="receipt-list-mini">
                      {receipts.map(r => (
                        <div
                          key={r.id}
                          id={`receipt-mini-${r.id}`}
                          className={`receipt-mini-item${selectedReceipt?.id === r.id ? ' selected' : ''}`}
                          onClick={() => loadReceiptImage(r)}
                        >
                          <div style={{ width: 40, height: 40, background: 'var(--bg-hover)', borderRadius: 6, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                            🧾
                          </div>
                          <div className="receipt-mini-info">
                            <div className="receipt-mini-amount">{formatNumber(r.amount)} {r.currency}</div>
                            <div className="receipt-mini-desc">{r.description || '적요 없음'} · {formatDate(r.created_at)}</div>
                          </div>
                          <button
                            id={`del-receipt-${r.id}`}
                            className="btn btn-danger btn-xs"
                            onClick={e => { e.stopPropagation(); handleDeleteReceipt(r.id); }}
                            style={{ flexShrink: 0 }}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Currency summary grid bottom */}
            <div className="currency-grid-panel">
              <div className="panel-header" style={{ flexShrink: 0 }}>
                <div className="panel-title">📊 통화별 정산</div>
              </div>
              <div className="currency-grid-scroll">
                {currencySummary.length === 0 ? (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 12, padding: 16 }}>데이터 없음</div>
                ) : (
                  <table className="currency-grid-table">
                    <thead>
                      <tr>
                        <th>통화</th>
                        <th style={{ textAlign: 'right' }}>합계</th>
                        <th style={{ textAlign: 'right' }}>원화 환산</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currencySummary.map(c => (
                        <tr key={c.currency}>
                          <td><b>{c.currency}</b> <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>({c.count}건)</span></td>
                          <td style={{ textAlign: 'right' }}>{formatNumber(c.total)}</td>
                          <td style={{ textAlign: 'right', color: 'var(--accent-success)' }}>{formatKRW(c.krwTotal)}</td>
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
