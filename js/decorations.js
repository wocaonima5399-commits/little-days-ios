(function (global) {
  "use strict";

  const STICKERS = [
    {
      id: "sun",
      label: "小太阳",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <g stroke="#e8a43e" stroke-width="3" stroke-linecap="round">
          <line x1="24" y1="6" x2="24" y2="11"/><line x1="24" y1="37" x2="24" y2="42"/>
          <line x1="6" y1="24" x2="11" y2="24"/><line x1="37" y1="24" x2="42" y2="24"/>
          <line x1="11.3" y1="11.3" x2="14.8" y2="14.8"/><line x1="33.2" y1="33.2" x2="36.7" y2="36.7"/>
          <line x1="36.7" y1="11.3" x2="33.2" y2="14.8"/><line x1="14.8" y1="33.2" x2="11.3" y2="36.7"/>
        </g>
        <circle cx="24" cy="24" r="10.5" fill="#f7cf67" stroke="#d59132" stroke-width="2"/>
        <circle cx="20.5" cy="23" r="1.2" fill="#825621"/><circle cx="27.5" cy="23" r="1.2" fill="#825621"/>
        <path d="M21.5 26.5 Q24 28.8 26.5 26.5" fill="none" stroke="#825621" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "moon",
      label: "弯月",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <path d="M29 10 A14 14 0 1 0 38 32 A11 11 0 1 1 29 10 Z" fill="#f6d884" stroke="#c89e48" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="34" cy="14" r="2" fill="#f6d884"/>
        <path d="M16 14 L17 11 L18 14 L21 15 L18 16 L17 19 L16 16 L13 15 Z" fill="#e7be62"/>
      </svg>`
    },
    {
      id: "star",
      label: "星星",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <polygon points="24,7 29.2,17.6 41,19.3 32.5,27.6 34.5,39.4 24,33.8 13.5,39.4 15.5,27.6 7,19.3 18.8,17.6" fill="#f9d474" stroke="#cf983c" stroke-width="2" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: "coffee",
      label: "手冲咖啡",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <path d="M17 15 Q19 11 17 8 M24 14 Q26 10 24 7 M30 15 Q32 11 30 8" fill="none" stroke="#b5977d" stroke-width="2" stroke-linecap="round"/>
        <path d="M11 20 H33 V31 C33 36.5 28.5 39 22 39 C15.5 39 11 36.5 11 31 Z" fill="#fffaf2" stroke="#6f5340" stroke-width="2.2"/>
        <path d="M33 23 H36.5 C39.5 23 41 25 41 27.5 C41 30 39.5 32 36.5 32 H33" fill="none" stroke="#6f5340" stroke-width="2.2"/>
        <ellipse cx="22" cy="20" rx="11" ry="2.6" fill="#9c6a47" stroke="#6f5340" stroke-width="1.6"/>
        <line x1="9" y1="40" x2="36" y2="40" stroke="#6f5340" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "sakura",
      label: "樱花",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <g fill="#f7c8cf" stroke="#d98e9a" stroke-width="1.4">
          <ellipse cx="24" cy="14" rx="5.5" ry="8.5"/>
          <ellipse cx="33.5" cy="21" rx="5.5" ry="8.5" transform="rotate(72 33.5 21)"/>
          <ellipse cx="29.8" cy="32.5" rx="5.5" ry="8.5" transform="rotate(144 29.8 32.5)"/>
          <ellipse cx="18.2" cy="32.5" rx="5.5" ry="8.5" transform="rotate(216 18.2 32.5)"/>
          <ellipse cx="14.5" cy="21" rx="5.5" ry="8.5" transform="rotate(288 14.5 21)"/>
        </g>
        <circle cx="24" cy="24" r="4.2" fill="#f7dc84"/>
      </svg>`
    },
    {
      id: "clover",
      label: "四叶草",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="15" r="7.5" fill="#9bc980" stroke="#5b8449" stroke-width="1.8"/>
        <circle cx="15" cy="24" r="7.5" fill="#9bc980" stroke="#5b8449" stroke-width="1.8"/>
        <circle cx="33" cy="24" r="7.5" fill="#9bc980" stroke="#5b8449" stroke-width="1.8"/>
        <circle cx="24" cy="32" r="7.5" fill="#9bc980" stroke="#5b8449" stroke-width="1.8"/>
        <path d="M24 31 Q25 40 31 44" fill="none" stroke="#5b8449" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "cloud",
      label: "软云",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <path d="M14 34 H35 C39.5 34 42 30.8 42 27.2 C42 23.8 39.2 21 35.6 21 C34.8 16.3 30.6 13 25.6 13 C20.4 13 16.1 16.6 15.4 21.5 C11.4 21.8 8 24.7 8 28.4 C8 31.8 10.7 34 14 34 Z" fill="#eaf4f9" stroke="#85a8bd" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: "heart",
      label: "暖心",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <path d="M24 40 C24 40 8 30 8 18.5 C8 13.2 12.2 9.5 17 9.5 C20.3 9.5 22.8 11.4 24 14 C25.2 11.4 27.7 9.5 31 9.5 C35.8 9.5 40 13.2 40 18.5 C40 30 24 40 24 40 Z" fill="#e98d84" stroke="#b95c54" stroke-width="2" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: "paw",
      label: "小肉垫",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <ellipse cx="24" cy="30" rx="10" ry="8" fill="#d9a57f" stroke="#7d5840" stroke-width="1.8"/>
        <ellipse cx="12.5" cy="21" rx="4.2" ry="5" transform="rotate(-18 12.5 21)" fill="#d9a57f" stroke="#7d5840" stroke-width="1.8"/>
        <ellipse cx="20" cy="14" rx="4" ry="5.2" fill="#d9a57f" stroke="#7d5840" stroke-width="1.8"/>
        <ellipse cx="28" cy="14" rx="4" ry="5.2" fill="#d9a57f" stroke="#7d5840" stroke-width="1.8"/>
        <ellipse cx="35.5" cy="21" rx="4.2" ry="5" transform="rotate(18 35.5 21)" fill="#d9a57f" stroke="#7d5840" stroke-width="1.8"/>
      </svg>`
    },
    {
      id: "plane",
      label: "纸飞机",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <polygon points="7,23 41,9 30,39 22,29" fill="#e6f0f5" stroke="#53778f" stroke-width="2" stroke-linejoin="round"/>
        <line x1="41" y1="9" x2="22" y2="29" stroke="#53778f" stroke-width="2"/>
        <polygon points="22,29 24,38 30,39" fill="#c5dbe7" stroke="#53778f" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: "camera",
      label: "胶片机",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <rect x="7" y="15" width="34" height="24" rx="5" fill="#706257" stroke="#42372f" stroke-width="2"/>
        <rect x="16" y="11" width="12" height="5" rx="2" fill="#a28f7f" stroke="#42372f" stroke-width="1.8"/>
        <circle cx="24" cy="27" r="7.5" fill="#dce9ef" stroke="#42372f" stroke-width="2"/>
        <circle cx="24" cy="27" r="3.8" fill="#516875"/>
        <circle cx="25.5" cy="25.5" r="1.3" fill="#ffffff"/>
        <circle cx="34.5" cy="20.5" r="2" fill="#f3d078"/>
      </svg>`
    },
    {
      id: "ginkgo",
      label: "银杏叶",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <path d="M24 34 L9 20 C12 12 19 10 24 14 C29 10 36 12 39 20 Z" fill="#f2cf68" stroke="#be9236" stroke-width="2" stroke-linejoin="round"/>
        <path d="M24 34 L24 43" fill="none" stroke="#a88035" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M24 14 L24 27 M24 27 L16 17 M24 27 L32 17" fill="none" stroke="#c89a3d" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`
    }
  ];

  const MOODS = ["开心", "平静", "治愈", "难过", "疲惫", "期待", "惊喜"];
  const WEATHERS = ["晴天", "多云", "微雨", "微风", "雪天", "夜晚"];

  const CARD_STYLES = [
    { id: "auto", label: "小动物专属排版" },
    { id: "cream", label: "奶油纸" },
    { id: "lined", label: "横线信纸" },
    { id: "dotted", label: "虚线手账" },
    { id: "postcard", label: "复古明信片" },
    { id: "polaroid", label: "拍立得" },
    { id: "memo", label: "便签纸" },
    { id: "blueprint", label: "蓝色信纸" }
  ];

  const PHOTO_LAYOUTS = [
    { id: "auto", label: "智能排版" },
    { id: "polaroid", label: "拍立得散落" },
    { id: "filmstrip", label: "胶片胶卷" },
    { id: "magazine", label: "杂志拼图" }
  ];

  function getSticker(id) {
    return STICKERS.find((s) => s.id === id) || null;
  }

  function getStyleLabel(id) {
    const found = CARD_STYLES.find((s) => s.id === id);
    return found ? found.label : "小动物专属排版";
  }

  function getPhotoLayoutLabel(id) {
    const found = PHOTO_LAYOUTS.find((l) => l.id === id);
    return found ? found.label : "智能排版";
  }

  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function drawPaperGrain(ctx, w, h, seed, alpha) {
    const rand = seededRandom(seed || 1031);
    const count = Math.min(2800, Math.floor((w * h) / 650));
    ctx.save();
    for (let i = 0; i < count; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 0.6 + rand() * 1.4;
      const dark = rand() > 0.45;
      ctx.fillStyle = dark
        ? `rgba(110, 88, 62, ${(alpha || 0.032) * (0.4 + rand() * 0.8)})`
        : `rgba(255, 255, 255, ${(alpha || 0.032) * (0.6 + rand() * 0.8)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawWashiTape(ctx, x, y, w, h, angleDeg, color, stripeColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((angleDeg * Math.PI) / 180);
    ctx.fillStyle = color || "rgba(243, 216, 163, 0.84)";
    ctx.globalAlpha = 0.88;
    const j = 5;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2, -h / 2);
    ctx.lineTo(w / 2 - j, -h / 6);
    ctx.lineTo(w / 2, h / 6);
    ctx.lineTo(w / 2 - j, h / 2);
    ctx.lineTo(-w / 2, h / 2);
    ctx.lineTo(-w / 2 + j, h / 6);
    ctx.lineTo(-w / 2, -h / 6);
    ctx.closePath();
    ctx.fill();
    ctx.clip();
    ctx.strokeStyle = stripeColor || "rgba(218, 178, 108, 0.55)";
    ctx.lineWidth = 4;
    for (let sx = -w; sx < w; sx += 18) {
      ctx.beginPath();
      ctx.moveTo(sx, -h);
      ctx.lineTo(sx + h * 0.9, h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPostmark(ctx, cx, cy, dateText, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.14);
    ctx.strokeStyle = color || "#9d6a49";
    ctx.fillStyle = color || "#9d6a49";
    ctx.globalAlpha = 0.48;
    ctx.lineWidth = 2.2;

    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, 35, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = "600 11px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("LITTLE DAYS", 0, -14);
    ctx.fillText(dateText || "2026.12.29", 0, 2);
    ctx.fillText("POST OFFICE", 0, 16);

    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      const oy = i * 11;
      ctx.moveTo(46, oy);
      ctx.bezierCurveTo(60, oy - 7, 74, oy + 7, 88, oy);
      ctx.bezierCurveTo(100, oy - 6, 112, oy + 6, 124, oy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawVermilionSeal(ctx, x, y, size, text) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#b5483a";
    ctx.globalAlpha = 0.86;
    const r = 6;
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(size - r, 0);
    ctx.quadraticCurveTo(size, 0, size, r);
    ctx.lineTo(size, size - r);
    ctx.quadraticCurveTo(size, size, size - r, size);
    ctx.lineTo(r, size);
    ctx.quadraticCurveTo(0, size, 0, size - r);
    ctx.lineTo(0, r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255,248,238,0.65)";
    ctx.lineWidth = 2;
    ctx.strokeRect(5, 5, size - 10, size - 10);

    ctx.fillStyle = "#fff9f0";
    ctx.font = `600 ${Math.round(size * 0.4)}px 'Songti SC','STSong','SimSun',serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const chars = (text || "日常").slice(0, 2);
    if (chars.length === 2) {
      ctx.fillText(chars[0], size / 2, size * 0.34);
      ctx.fillText(chars[1], size / 2, size * 0.7);
    } else {
      ctx.fillText(chars, size / 2, size * 0.52);
    }
    ctx.restore();
  }

  function drawAirmailStripe(ctx, x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = "#faf3ef";
    ctx.fillRect(x, y, w, h);
    const step = 34;
    let idx = 0;
    for (let sx = x - h; sx < x + w + h; sx += step) {
      ctx.fillStyle = idx % 2 === 0 ? "#c86256" : "#557fa1";
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(sx, y + h);
      ctx.lineTo(sx + 16, y + h);
      ctx.lineTo(sx + 16 + h, y);
      ctx.lineTo(sx + h, y);
      ctx.closePath();
      ctx.fill();
      idx++;
    }
    ctx.restore();
  }

  global.LittleDaysDecor = {
    STICKERS,
    MOODS,
    WEATHERS,
    CARD_STYLES,
    PHOTO_LAYOUTS,
    getSticker,
    getStyleLabel,
    getPhotoLayoutLabel,
    drawPaperGrain,
    drawWashiTape,
    drawPostmark,
    drawVermilionSeal,
    drawAirmailStripe
  };
})(window);
