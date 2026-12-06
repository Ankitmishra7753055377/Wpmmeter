import { TestResult } from '../types/typing';

/**
 * Generates a branded 1200x630 PNG Result Card via HTML5 Canvas and triggers download.
 */
export function downloadResultCardPng(result: TestResult): void {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Base dark background (#050507)
  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient top-left electric blue glow
  const blueGlow = ctx.createRadialGradient(210, 120, 20, 210, 120, 440);
  blueGlow.addColorStop(0, 'rgba(48, 128, 255, 0.22)');
  blueGlow.addColorStop(1, 'rgba(48, 128, 255, 0)');
  ctx.fillStyle = blueGlow;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient bottom-right teal glow
  const tealGlow = ctx.createRadialGradient(990, 520, 20, 990, 520, 420);
  tealGlow.addColorStop(0, 'rgba(0, 212, 161, 0.18)');
  tealGlow.addColorStop(1, 'rgba(0, 212, 161, 0)');
  ctx.fillStyle = tealGlow;
  ctx.fillRect(0, 0, width, height);

  // Raised card container (#111117)
  const pad = 44;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;
  drawRoundedRect(ctx, pad, pad, cardW, cardH, 20);
  ctx.fillStyle = '#111117';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.stroke();

  // Top gradient accent bar (#3080FF -> #00D4A1)
  const barGrad = ctx.createLinearGradient(pad, pad, pad + cardW, pad);
  barGrad.addColorStop(0, '#3080FF');
  barGrad.addColorStop(1, '#00D4A1');
  ctx.fillStyle = barGrad;
  ctx.fillRect(pad + 20, pad, cardW - 40, 5);

  // Header brand
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 32px Inter, system-ui, sans-serif';
  ctx.fillText('WPM Meter', pad + 48, pad + 72);

  // Date & Mode top right
  const dateStr = new Date(result.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px Inter, system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(
    `${result.examName ? `${result.examName} · ` : ''}${result.modeLabel} · ${dateStr}`,
    pad + cardW - 48,
    pad + 68
  );
  ctx.textAlign = 'left';

  // Primary WPM Hero block
  const wpmGrad = ctx.createLinearGradient(pad + 48, pad + 120, pad + 380, pad + 290);
  wpmGrad.addColorStop(0, '#3080FF');
  wpmGrad.addColorStop(1, '#00D4A1');
  ctx.fillStyle = wpmGrad;
  ctx.font = '800 156px "JetBrains Mono", monospace';
  ctx.fillText(String(result.wpm), pad + 48, pad + 268);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '700 26px Inter, system-ui, sans-serif';
  ctx.fillText('NET WORDS PER MINUTE', pad + 52, pad + 314);

  // Right side metric panels
  const metrics = [
    { label: 'ACCURACY', value: `${result.accuracy}%`, color: '#00D4A1' },
    { label: 'CONSISTENCY', value: `${result.consistency}%`, color: '#3080FF' },
    { label: 'LANGUAGE', value: result.languageName, color: '#F8FAFC' },
    {
      label: 'CHARACTERS',
      value: `${result.correctChars} ok / ${result.incorrectChars} err`,
      color: '#F99C00',
    },
  ];

  const colStartX = pad + 520;
  const colW = 270;
  const rowH = 120;
  metrics.forEach((m, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = colStartX + col * (colW + 20);
    const y = pad + 132 + row * (rowH + 20);

    drawRoundedRect(ctx, x, y, colW, rowH, 14);
    ctx.fillStyle = '#18181F';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 15px Inter, system-ui, sans-serif';
    ctx.fillText(m.label, x + 22, y + 36);

    ctx.fillStyle = m.color;
    ctx.font =
      m.value.length > 10
        ? '700 24px "JetBrains Mono", Inter, sans-serif'
        : '700 38px "JetBrains Mono", monospace';
    ctx.fillText(m.value, x + 22, y + 88);
  });

  // Divider line near bottom
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad + 48, pad + cardH - 86);
  ctx.lineTo(pad + cardW - 48, pad + cardH - 86);
  ctx.stroke();

  // Footer branding URL
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px Inter, system-ui, sans-serif';
  ctx.fillText(
    'Free Multilingual Typing Speed Test · 100% Client-Side',
    pad + 48,
    pad + cardH - 42
  );

  ctx.fillStyle = '#00D4A1';
  ctx.font = '700 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('wpmmeter.com', pad + cardW - 48, pad + cardH - 42);

  // Trigger download
  const link = document.createElement('a');
  link.download = `wpm-meter-${result.wpm}wpm-${result.accuracy}acc.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
