const THEME_FRAMES = {
  luxury: { start: '#181612', end: '#0B0A08', accent: '#C8A045', ink: '#14120F', badgeBg: '#F7F1E2', badgeInk: '#7A5B18' },
  classic: { start: '#2E3A30', end: '#1B241D', accent: '#A6874A', ink: '#1C221D', badgeBg: '#F3EFE6', badgeInk: '#5F4B25' },
  botanical: { start: '#3A5340', end: '#223326', accent: '#6B8B6E', ink: '#1E2E22', badgeBg: '#EFF4EE', badgeInk: '#355039' },
  modern: { start: '#1B1A18', end: '#0C0B0A', accent: '#B89B62', ink: '#141312', badgeBg: '#F3F1EC', badgeInk: '#4A4336' },
  heritage: { start: '#3A271B', end: '#1E140D', accent: '#C89B54', ink: '#261A12', badgeBg: '#F6EDE0', badgeInk: '#7A5420' },
  celestial: { start: '#334E68', end: '#1D2F42', accent: '#7FA3C2', ink: '#1D2F42', badgeBg: '#EDF3F8', badgeInk: '#2F4D6B' },
  velvet: { start: '#3A141D', end: '#1E080D', accent: '#D4A770', ink: '#260E14', badgeBg: '#F8EEF0', badgeInk: '#6B2435' },
  paper: { start: '#10233F', end: '#0A1629', accent: '#9EC0EA', ink: '#10233F', badgeBg: '#EDF2F7', badgeInk: '#1E4B85' },
  coastal: { start: '#245675', end: '#17364A', accent: '#9EC6DF', ink: '#17364A', badgeBg: '#E9F1F6', badgeInk: '#245675' },
  deco: { start: '#0F3A3B', end: '#082425', accent: '#E3BE75', ink: '#0F3A3B', badgeBg: '#F7F3EC', badgeInk: '#9E752B' },
  serambi: { start: '#9E492D', end: '#6A2E1B', accent: '#DFAA8B', ink: '#3B251B', badgeBg: '#F3E9DC', badgeInk: '#9E492D' },
  nabawi: { start: '#1D5B40', end: '#0E3323', accent: '#E3C179', ink: '#1D2B22', badgeBg: '#EEF1EC', badgeInk: '#1D5B40' },
  pavilion: { start: '#355A3D', end: '#1D3322', accent: '#A8C4A9', ink: '#223326', badgeBg: '#F3F6F1', badgeInk: '#355A3D' },
  mahligai: { start: '#2B2015', end: '#17110B', accent: '#E7BF71', ink: '#17110B', badgeBg: '#FAF2E4', badgeInk: '#82581E' },
  dewata: { start: '#21293B', end: '#121621', accent: '#E7BC78', ink: '#121621', badgeBg: '#F6F1E8', badgeInk: '#943E3B' },
  chateau: { start: '#20273B', end: '#121622', accent: '#E3C179', ink: '#282420', badgeBg: '#F8F5EE', badgeInk: '#7A5E2B' },
};

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadQrImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Gagal memuat gambar QRIS untuk pembuatan kartu.'));

    if (!src) {
      reject(new Error('URL QRIS kosong.'));
      return;
    }

    if (src.startsWith('data:') || src.startsWith('/')) {
      img.src = src;
      return;
    }

    try {
      const parsed = new URL(src);
      if (parsed.origin === window.location.origin) {
        img.src = src;
      } else {
        img.src = `/api/qris-proxy?url=${encodeURIComponent(src)}`;
      }
    } catch {
      img.src = src;
    }
  });
}

export function formatEventDateId(rawDate) {
  if (!rawDate) return '';
  try {
    const clean = String(rawDate).includes('T') ? String(rawDate).split('T')[0] : String(rawDate);
    const dt = new Date(`${clean}T00:00:00+07:00`);
    if (Number.isNaN(dt.getTime())) return '';
    return dt.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function buildQrisShareMessage({ coupleName, eventDateLabel, inviteUrl, isDemo = false }) {
  const safeName = coupleName || 'Mempelai';
  const lines = [
    isDemo
      ? `*Tanda Kasih Digital — ${safeName} (Contoh Demo)*`
      : `*Tanda Kasih Digital — ${safeName}*`,
    '',
  ];
  if (eventDateLabel) {
    lines.push(`📅 Acara: *${eventDateLabel}*`);
  }
  if (inviteUrl) {
    lines.push(`🔗 Undangan: ${inviteUrl}`);
  }
  lines.push(
    '',
    isDemo
      ? 'Ini adalah contoh kartu QRIS demo (bukan rekening sungguhan). Pada undangan asli, tamu cukup memindai kode QR di gambar menggunakan aplikasi bank atau e-wallet pendukung QRIS.'
      : 'Silakan gunakan kode QR pada gambar ini untuk mengirimkan tanda kasih melalui aplikasi bank atau e-wallet pendukung QRIS. Terima kasih atas doa restunya.'
  );
  return lines.join('\n');
}

export async function generateQrisCardBlob({
  qrisUrl,
  coupleName = 'Mempelai',
  theme = 'luxury',
  eventDateLabel = '',
  isDemo = false,
}) {
  const W = 1080;
  const H = 1520;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const frame = THEME_FRAMES[theme] || THEME_FRAMES.luxury;

  // Outer themed gradient frame
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, frame.start);
  grad.addColorStop(1, frame.end);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative hairline frame inside outer border
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 2;
  drawRoundRect(ctx, 34, 34, W - 68, H - 68, 62);
  ctx.stroke();
  ctx.restore();

  // Inner crisp white card
  const cardX = 68;
  const cardY = 86;
  const cardW = W - 136;
  const cardH = H - 172;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.28)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#FFFFFF';
  drawRoundRect(ctx, cardX, cardY, cardW, cardH, 52);
  ctx.fill();
  ctx.restore();

  // Top accent bar inside white card
  ctx.fillStyle = frame.accent;
  drawRoundRect(ctx, cardX + 260, cardY + 46, cardW - 520, 6, 3);
  ctx.fill();

  // QRIS header mark
  ctx.fillStyle = frame.ink;
  ctx.textAlign = 'center';
  ctx.font = '700 44px Arial, sans-serif';
  ctx.fillText('QRIS', W / 2, cardY + 124);

  ctx.fillStyle = '#64748B';
  ctx.font = '600 22px Arial, sans-serif';
  ctx.fillText('TANDA KASIH PERNIKAHAN', W / 2, cardY + 166);

  // Demo watermark pill when previewing demo
  let titleY = cardY + 258;
  if (isDemo) {
    const pillW = 280;
    const pillH = 44;
    ctx.fillStyle = '#FEF3C7';
    drawRoundRect(ctx, (W - pillW) / 2, cardY + 190, pillW, pillH, 22);
    ctx.fill();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#92400E';
    ctx.font = '700 20px Arial, sans-serif';
    ctx.fillText('CONTOH KODE DEMO', W / 2, cardY + 219);
    titleY = cardY + 296;
  }

  // Couple Name
  ctx.fillStyle = frame.ink;
  ctx.font = 'italic 600 62px Georgia, serif';
  ctx.fillText(coupleName, W / 2, titleY, cardW - 100);

  if (eventDateLabel) {
    ctx.fillStyle = '#64748B';
    ctx.font = '500 26px Arial, sans-serif';
    ctx.fillText(eventDateLabel, W / 2, titleY + 46);
  }

  // Clean QR Container (generous white quiet zone for guaranteed scan reliability)
  const qrBoxSize = 620;
  const qrBoxX = (W - qrBoxSize) / 2;
  const qrBoxY = titleY + (eventDateLabel ? 90 : 58);

  ctx.fillStyle = '#FFFFFF';
  drawRoundRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 32);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 3;
  ctx.stroke();

  const img = await loadQrImage(qrisUrl);
  const padding = 34;
  const drawMax = qrBoxSize - padding * 2;
  const ratio = Math.min(drawMax / (img.naturalWidth || 1), drawMax / (img.naturalHeight || 1));
  const dw = (img.naturalWidth || drawMax) * ratio;
  const dh = (img.naturalHeight || drawMax) * ratio;
  ctx.drawImage(img, qrBoxX + (qrBoxSize - dw) / 2, qrBoxY + (qrBoxSize - dh) / 2, dw, dh);

  // Scan hint
  const afterQrY = qrBoxY + qrBoxSize + 64;
  ctx.fillStyle = frame.ink;
  ctx.font = '700 28px Arial, sans-serif';
  ctx.fillText('Pindai dari Galeri atau Kamera', W / 2, afterQrY);

  ctx.fillStyle = '#64748B';
  ctx.font = '400 23px Arial, sans-serif';
  ctx.fillText('Diterima oleh semua aplikasi bank & e-wallet QRIS', W / 2, afterQrY + 40);

  // Supported payment badges row
  const brands = ['GoPay', 'OVO', 'DANA', 'ShopeePay', 'm-Banking'];
  const pillWidths = [126, 102, 114, 158, 156];
  const gap = 14;
  const totalRowW = pillWidths.reduce((a, b) => a + b, 0) + gap * (brands.length - 1);
  let curX = (W - totalRowW) / 2;
  const rowY = afterQrY + 72;

  brands.forEach((label, idx) => {
    const pw = pillWidths[idx];
    ctx.fillStyle = frame.badgeBg;
    drawRoundRect(ctx, curX, rowY, pw, 48, 24);
    ctx.fill();
    ctx.fillStyle = frame.badgeInk;
    ctx.font = '700 21px Arial, sans-serif';
    ctx.fillText(label, curX + pw / 2, rowY + 31);
    curX += pw + gap;
  });

  // Footer divider + FluxWedding brand mark
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 120, cardY + cardH - 96);
  ctx.lineTo(cardX + cardW - 120, cardY + cardH - 96);
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px Arial, sans-serif';
  ctx.fillText('FluxWedding Digital Invitation', W / 2, cardY + cardH - 52);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Gagal membuat file gambar kartu QRIS.'));
      },
      'image/png',
      1
    );
  });
}
