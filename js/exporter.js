(function (global) {
  "use strict";

  const { getAnimal } = global.LittleDaysAnimals;
  const {
    drawPaperGrain,
    drawWashiTape,
    drawPostmark,
    drawVermilionSeal,
    drawAirmailStripe
  } = global.LittleDaysDecor;
  const { buildCardModel } = global.LittleDaysLayout;

  function loadImage(src) {
    return new Promise((resolve) => {
      if (!src) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function svgToImage(svgMarkup) {
    if (!svgMarkup) return Promise.resolve(null);
    const dataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgMarkup);
    return loadImage(dataUrl);
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, x, y, w, h, radius) {
    if (!img || !img.width || !img.height) return;
    ctx.save();
    roundRectPath(ctx, x, y, w, h, radius || 12);
    ctx.clip();
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let sx = 0,
      sy = 0,
      sw = img.width,
      sh = img.height;
    if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
  }

  function wrapParagraphs(ctx, text, maxWidth) {
    const lines = [];
    const paragraphs = String(text || "").split(/\r?\n/);
    for (const para of paragraphs) {
      if (!para.length) {
        lines.push("");
        continue;
      }
      let current = "";
      for (const ch of para) {
        const test = current + ch;
        if (ctx.measureText(test).width > maxWidth && current.length > 0) {
          lines.push(current);
          current = ch;
        } else {
          current = test;
        }
      }
      if (current.length) lines.push(current);
    }
    return lines;
  }

  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl || "").split(",");
    const mimeMatch = (parts[0] || "").match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : "image/png";
    const bin = atob(parts[1] || "");
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  function canvasToResult(canvas, filename) {
    const dataUrl = canvas.toDataURL("image/png");
    return new Promise((resolve) => {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob(
          (blob) => {
            resolve({
              dataUrl,
              blob: blob || dataUrlToBlob(dataUrl),
              filename
            });
          },
          "image/png",
          1.0
        );
      } else {
        resolve({
          dataUrl,
          blob: dataUrlToBlob(dataUrl),
          filename
        });
      }
    });
  }

  function downloadDataUrl(dataUrl, filename) {
    const a = document.createElement("a");
    a.download = filename;
    a.href = dataUrl;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  async function shareExportResult(result) {
    if (!result || !result.blob || typeof navigator === "undefined" || typeof navigator.share !== "function") {
      return false;
    }
    try {
      const file = new File([result.blob], result.filename || "little-days.png", { type: "image/png" });
      if (typeof navigator.canShare === "function" && !navigator.canShare({ files: [file] })) {
        return false;
      }
      await navigator.share({
        files: [file],
        title: result.filename || "little days"
      });
      return true;
    } catch (err) {
      if (err && err.name === "AbortError") return true;
      return false;
    }
  }

  function getPhotoBlockHeight(layout, count, innerW) {
    if (!count) return 0;
    if (layout === "hero") return 460;
    if (layout === "dual") return 340;
    if (layout === "magazine") return 470;
    if (layout === "filmstrip") {
      const cols = Math.min(count, 2);
      const rows = Math.ceil(count / cols);
      return rows * 290 + 96;
    }
    if (layout === "polaroid") {
      const rows = Math.ceil(count / 2);
      return rows * 370 + 36;
    }
    const rows = Math.ceil(count / 2);
    return rows * 310 + (rows - 1) * 18;
  }

  function drawCardBackgroundAndChrome(ctx, w, h, model, cornerImg) {
    const { animal, effectiveStyle } = model;
    const p = animal.palette;

    // Outer desk frame
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    const m = 34;
    const cw = w - m * 2;
    const ch = h - m * 2;

    // Soft card drop shadow
    ctx.save();
    ctx.shadowColor = "rgba(70, 52, 32, 0.14)";
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = p.cardBg;
    roundRectPath(ctx, m, m, cw, ch, effectiveStyle === "postcard" || effectiveStyle === "ralph" ? 12 : 28);
    ctx.fill();
    ctx.restore();

    // Base fill per style
    ctx.save();
    roundRectPath(ctx, m, m, cw, ch, effectiveStyle === "postcard" || effectiveStyle === "ralph" ? 12 : 28);
    ctx.clip();

    if (effectiveStyle === "cream" || effectiveStyle === "tsuki") {
      ctx.fillStyle = "#fffaf0";
    } else if (effectiveStyle === "lined") {
      ctx.fillStyle = "#fffefa";
    } else if (effectiveStyle === "memo") {
      ctx.fillStyle = "#fff8cf";
    } else if (effectiveStyle === "blueprint") {
      ctx.fillStyle = "#eef5f8";
    } else if (effectiveStyle === "polaroid") {
      ctx.fillStyle = "#ffffff";
    } else if (effectiveStyle === "postcard" || effectiveStyle === "ralph") {
      ctx.fillStyle = "#fcf5f2";
    } else {
      ctx.fillStyle = p.cardBg;
    }
    ctx.fillRect(m, m, cw, ch);

    drawPaperGrain(ctx, w, h, 2026 + (model.date || "").length * 17, 0.036);

    if (effectiveStyle === "lined") {
      ctx.strokeStyle = "#e3dfeb";
      ctx.lineWidth = 2;
      for (let ly = m + 132; ly < m + ch - 40; ly += 60) {
        ctx.beginPath();
        ctx.moveTo(m + 48, ly);
        ctx.lineTo(m + cw - 48, ly);
        ctx.stroke();
      }
      ctx.strokeStyle = "#e9b9b3";
      ctx.beginPath();
      ctx.moveTo(m + 108, m);
      ctx.lineTo(m + 108, m + ch);
      ctx.stroke();
    }

    if (effectiveStyle === "blueprint") {
      ctx.strokeStyle = "rgba(130, 168, 190, 0.25)";
      ctx.lineWidth = 1.5;
      for (let gx = m + 40; gx < m + cw; gx += 44) {
        ctx.beginPath();
        ctx.moveTo(gx, m);
        ctx.lineTo(gx, m + ch);
        ctx.stroke();
      }
      for (let gy = m + 40; gy < m + ch; gy += 44) {
        ctx.beginPath();
        ctx.moveTo(m, gy);
        ctx.lineTo(m + cw, gy);
        ctx.stroke();
      }
    }

    if (effectiveStyle === "memo") {
      ctx.fillStyle = p.accent;
      ctx.globalAlpha = 0.7;
      ctx.fillRect(m, m, 18, ch);
      ctx.globalAlpha = 1;
    }

    if (effectiveStyle === "postcard" || effectiveStyle === "ralph") {
      drawAirmailStripe(ctx, m, m, cw, 20);
      drawAirmailStripe(ctx, m, m + ch - 20, cw, 20);
    }

    if (cornerImg) {
      ctx.globalAlpha = 0.48;
      ctx.drawImage(cornerImg, m + cw - 150, m + 56, 118, 118);
      ctx.globalAlpha = 1;
    }

    ctx.restore();

    // Borders
    ctx.save();
    roundRectPath(ctx, m, m, cw, ch, effectiveStyle === "postcard" || effectiveStyle === "ralph" ? 12 : 28);
    ctx.strokeStyle = p.border;
    ctx.lineWidth = effectiveStyle === "postcard" || effectiveStyle === "ralph" ? 4 : 3;
    if (effectiveStyle === "dotted" || effectiveStyle === "tsuki") {
      ctx.setLineDash([12, 9]);
    }
    ctx.stroke();
    ctx.restore();

    if (effectiveStyle === "louis") {
      ctx.save();
      roundRectPath(ctx, m + 16, m + 16, cw - 32, ch - 32, 20);
      ctx.strokeStyle = p.border;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    if (effectiveStyle === "myles") {
      ctx.save();
      const sx = m + cw - 148;
      const sy = m + 42;
      ctx.fillStyle = "#fff9f1";
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.fillRect(sx, sy, 96, 108);
      ctx.strokeRect(sx, sy, 96, 108);
      ctx.setLineDash([]);
      ctx.fillStyle = p.accent;
      ctx.font = "600 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("FOREST", sx + 48, sy + 42);
      ctx.font = "700 22px Georgia, serif";
      ctx.fillText((model.displayDate || "").slice(5) || "NOTE", sx + 48, sy + 76);
      ctx.restore();
    }

    if (effectiveStyle === "kaka") {
      ctx.save();
      roundRectPath(ctx, m + 36, m - 14, 152, 42, 16);
      ctx.fillStyle = p.accent;
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "600 20px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText((model.displayDate || "TODAY").slice(5), m + 112, m + 7);
      ctx.restore();
    }

    // Tape / Postmark / Seal
    if (effectiveStyle === "tsuki" || effectiveStyle === "cream" || effectiveStyle === "memo") {
      drawWashiTape(ctx, w / 2, m + 6, 200, 38, -2.5, p.tapeColor, p.tapeStripe);
    }
    if (effectiveStyle === "liangliang") {
      drawWashiTape(ctx, m + 112, m + 20, 168, 34, -8, p.tapeColor, p.tapeStripe);
      drawWashiTape(ctx, m + cw - 110, m + ch - 22, 152, 30, -6, p.tapeColor, p.tapeStripe);
    }
    if (effectiveStyle === "ralph" || effectiveStyle === "postcard") {
      drawPostmark(ctx, m + cw - 196, m + 118, model.displayDate, p.stampColor);
    }
    if (effectiveStyle === "master") {
      drawVermilionSeal(ctx, m + cw - 134, m + 66, 72, model.sealText);
    }
  }

  function drawPhotos(ctx, photoImgs, layout, x, y, w) {
    const imgs = photoImgs.filter(Boolean);
    if (!imgs.length) return y;

    if (layout === "hero") {
      const h = 440;
      ctx.save();
      ctx.shadowColor = "rgba(40,30,20,0.14)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = "#fff";
      roundRectPath(ctx, x, y, w, h + 18, 18);
      ctx.fill();
      ctx.restore();
      drawCoverImage(ctx, imgs[0], x + 10, y + 10, w - 20, h - 2, 12);
      return y + h + 28;
    }

    if (layout === "dual") {
      const gap = 20;
      const cellW = (w - gap) / 2;
      const cellH = 330;
      imgs.slice(0, 2).forEach((img, idx) => {
        drawCoverImage(ctx, img, x + idx * (cellW + gap), y, cellW, cellH, 16);
      });
      return y + cellH + 16;
    }

    if (layout === "magazine" && imgs.length >= 3) {
      const gap = 18;
      const leftW = Math.floor((w - gap) * 0.58);
      const rightW = w - gap - leftW;
      const totalH = 456;
      const rightH = (totalH - gap) / 2;
      drawCoverImage(ctx, imgs[0], x, y, leftW, totalH, 16);
      drawCoverImage(ctx, imgs[1], x + leftW + gap, y, rightW, rightH, 16);
      drawCoverImage(ctx, imgs[2], x + leftW + gap, y + rightH + gap, rightW, rightH, 16);
      return y + totalH + 16;
    }

    if (layout === "filmstrip") {
      const cols = Math.min(imgs.length, 2);
      const rows = Math.ceil(imgs.length / cols);
      const stripH = rows * 290 + 82;
      ctx.save();
      roundRectPath(ctx, x, y, w, stripH, 14);
      ctx.fillStyle = "#2b2522";
      ctx.fill();
      ctx.fillStyle = "#f2eae0";
      for (let sx = x + 22; sx < x + w - 26; sx += 44) {
        roundRectPath(ctx, sx, y + 14, 22, 14, 4);
        ctx.fill();
        roundRectPath(ctx, sx, y + stripH - 28, 22, 14, 4);
        ctx.fill();
      }
      ctx.restore();
      const pad = 22;
      const gap = 18;
      const cellW = (w - pad * 2 - gap * (cols - 1)) / cols;
      const cellH = 266;
      imgs.forEach((img, idx) => {
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        drawCoverImage(ctx, img, x + pad + c * (cellW + gap), y + 42 + r * 286, cellW, cellH, 6);
      });
      return y + stripH + 16;
    }

    if (layout === "polaroid") {
      const gap = 28;
      const cellW = (w - gap) / 2;
      const cellH = 310;
      const angles = [-0.032, 0.028, 0.018, -0.026];
      imgs.forEach((img, idx) => {
        const c = idx % 2;
        const r = Math.floor(idx / 2);
        const cx = x + c * (cellW + gap) + cellW / 2;
        const cy = y + r * 365 + (cellH + 54) / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angles[idx % angles.length]);
        ctx.shadowColor = "rgba(45, 34, 22, 0.18)";
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 8;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-cellW / 2, -(cellH + 54) / 2, cellW, cellH + 54);
        ctx.restore();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angles[idx % angles.length]);
        drawCoverImage(ctx, img, -cellW / 2 + 14, -(cellH + 54) / 2 + 14, cellW - 28, cellH - 28, 4);
        ctx.fillStyle = "#9b8c79";
        ctx.font = "italic 18px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText(`#0${idx + 1}`, 0, (cellH + 54) / 2 - 20);
        ctx.restore();
      });
      const rows = Math.ceil(imgs.length / 2);
      return y + rows * 365 + 20;
    }

    // Standard 2-col grid
    const gap = 18;
    const cellW = (w - gap) / 2;
    const cellH = 296;
    imgs.forEach((img, idx) => {
      const c = idx % 2;
      const r = Math.floor(idx / 2);
      drawCoverImage(ctx, img, x + c * (cellW + gap), y + r * (cellH + gap), cellW, cellH, 16);
    });
    const rows = Math.ceil(imgs.length / 2);
    return y + rows * (cellH + gap);
  }

  async function exportDiaryCardPNG(entry, options) {
    if (!entry) return null;
    const model = buildCardModel(entry);
    const { animal } = model;
    const p = animal.palette;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const width = 1200;
    const padX = 104;
    const innerW = width - padX * 2;
    const textMaxW = innerW - 18;

    const fontSize = model.textTier === "short" ? 48 : model.textTier === "medium" ? 40 : 35;
    const lineH = Math.round(fontSize * 1.62);
    ctx.font = `${fontSize}px 'Songti SC','STSong','SimSun',Georgia,serif`;
    const bodyLines = model.text ? wrapParagraphs(ctx, model.text, textMaxW) : [];

    const titleH = model.title ? 76 : 0;
    const photoH = getPhotoBlockHeight(model.photoLayout, model.photos.length, innerW);
    const stickerH = model.stickers.length ? 86 : 0;

    const height = Math.max(
      620,
      200 + titleH + bodyLines.length * lineH + (photoH ? photoH + 34 : 0) + stickerH + 210
    );

    canvas.width = width;
    canvas.height = height;

    const [portraitImg, cornerImg, photoImgs, stickerImgs] = await Promise.all([
      svgToImage(animal.portraitSvg),
      svgToImage(animal.cornerMotifSvg),
      Promise.all(model.photos.map((src) => loadImage(src))),
      Promise.all(model.stickers.map((s) => svgToImage(s.svg)))
    ]);

    drawCardBackgroundAndChrome(ctx, width, height, model, cornerImg);

    // Header meta
    let y = 120;
    ctx.fillStyle = p.muted;
    ctx.font = "600 24px -apple-system,'PingFang SC','Microsoft YaHei',sans-serif";
    const meta = [model.displayDate, model.time, model.weather, model.mood].filter(Boolean).join("   ·   ");
    ctx.fillText(meta, padX, y);

    ctx.strokeStyle = p.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, y + 24);
    ctx.lineTo(width - padX - (model.effectiveStyle === "master" ? 110 : 0), y + 24);
    ctx.stroke();

    y += 88;

    // Optional title
    if (model.title) {
      ctx.fillStyle = p.ink;
      ctx.font = "700 44px 'Songti SC','STSong','SimSun',Georgia,serif";
      ctx.fillText(model.title, padX, y);
      y += 74;
    }

    // Body text
    ctx.fillStyle = p.ink;
    ctx.font = `${fontSize}px 'Songti SC','STSong','SimSun',Georgia,serif`;
    for (const line of bodyLines) {
      ctx.fillText(line, padX, y);
      y += lineH;
    }

    // Photos
    if (photoImgs.some(Boolean)) {
      y += 26;
      y = drawPhotos(ctx, photoImgs, model.photoLayout, padX, y, innerW);
    }

    // Stickers
    const validStickers = stickerImgs.filter(Boolean);
    if (validStickers.length) {
      y += 26;
      validStickers.forEach((stImg, idx) => {
        ctx.drawImage(stImg, padX + idx * 72, y, 56, 56);
      });
    }

    // Bottom footer + animal portrait
    const footY = height - 86;
    ctx.fillStyle = p.muted;
    ctx.font = "500 21px -apple-system,'PingFang SC','Microsoft YaHei',sans-serif";
    ctx.fillText(`little days  ·  ${animal.name}  ·  ${model.styleLabel}`, padX, footY);

    if (portraitImg) {
      ctx.drawImage(portraitImg, width - 252, height - 242, 168, 168);
    }

    const filename = `little-days-${model.date || "card"}-${animal.name}.png`;
    const result = await canvasToResult(canvas, filename);
    if (options && options.autoDownload) {
      downloadDataUrl(result.dataUrl, result.filename);
    }
    return result;
  }

  async function exportAnnualSpecialPNG(allEntries, year, options) {
    const yearStr = String(year);
    const list = (allEntries || []).filter((e) => String(e.date || "").startsWith(yearStr));
    const daysSet = new Set(list.map((e) => e.date).filter(Boolean));
    const totalWords = list.reduce(
      (sum, e) => sum + String(e.text || "").replace(/\s/g, "").length,
      0
    );
    const totalPhotos = list.reduce(
      (sum, e) => sum + (Array.isArray(e.photos) ? e.photos.length : e.photo ? 1 : 0),
      0
    );

    const monthCounts = new Array(12).fill(0);
    const animalCounts = {};
    const moodCounts = {};
    for (const e of list) {
      const m = parseInt(String(e.date || "").slice(5, 7), 10);
      if (m >= 1 && m <= 12) monthCounts[m - 1]++;
      const a = getAnimal(e.animal);
      animalCounts[a.id] = (animalCounts[a.id] || 0) + 1;
      if (e.mood) moodCounts[e.mood] = (moodCounts[e.mood] || 0) + 1;
    }

    const sortedAnimals = Object.entries(animalCounts).sort((a, b) => b[1] - a[1]);
    const topAnimal = sortedAnimals.length ? getAnimal(sortedAnimals[0][0]) : getAnimal("tsuki");
    const sortedMoods = Object.entries(moodCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const highlights = list
      .slice()
      .sort((a, b) => {
        const scoreA = (Array.isArray(a.photos) && a.photos.length ? 300 : 0) + String(a.text || "").length;
        const scoreB = (Array.isArray(b.photos) && b.photos.length ? 300 : 0) + String(b.text || "").length;
        return scoreB - scoreA;
      })
      .slice(0, 4);

    const width = 1200;
    const height = 1320 + highlights.length * 164;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    // Background & magazine frame
    ctx.fillStyle = "#f4ede0";
    ctx.fillRect(0, 0, width, height);
    drawPaperGrain(ctx, width, height, 777 + Number(year), 0.04);

    ctx.save();
    roundRectPath(ctx, 42, 42, width - 84, height - 84, 30);
    ctx.fillStyle = "#fffdf6";
    ctx.fill();
    ctx.strokeStyle = "#dfd2b9";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    drawWashiTape(ctx, width / 2, 44, 240, 40, -1.8, "#f0d49c", "#dfb56d");

    const topPortrait = await svgToImage(topAnimal.portraitSvg);
    const companionImgs = await Promise.all(
      sortedAnimals.slice(0, 4).map(([id]) => svgToImage(getAnimal(id).badgeSvg))
    );
    const highlightPhotos = await Promise.all(
      highlights.map((e) => {
        const src = Array.isArray(e.photos) && e.photos.length ? e.photos[0] : e.photo || null;
        return loadImage(src);
      })
    );
    const highlightBadges = await Promise.all(
      highlights.map((e) => svgToImage(getAnimal(e.animal).badgeSvg))
    );

    // Masthead
    ctx.fillStyle = "#9b8971";
    ctx.font = "600 22px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("LITTLE DAYS  ·  MY YEAR IN LITTLE MOMENTS", width / 2, 134);

    ctx.fillStyle = "#403127";
    ctx.font = "700 66px 'Songti SC','STSong','SimSun',Georgia,serif";
    ctx.fillText(`${yearStr} 年度特刊`, width / 2, 224);

    ctx.fillStyle = "#8c7a64";
    ctx.font = "400 25px 'Songti SC','STSong','SimSun',serif";
    ctx.fillText(
      `这一年共写下 ${list.length} 段日常，被 ${topAnimal.name} 陪伴最多。`,
      width / 2,
      276
    );
    ctx.textAlign = "left";

    // Divider
    ctx.strokeStyle = "#e3d6be";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(96, 316);
    ctx.lineTo(width - 96, 316);
    ctx.stroke();

    // 4 KPI capsules
    const kpiData = [
      { label: "记录天数", value: String(daysSet.size) },
      { label: "累计字数", value: String(totalWords) },
      { label: "珍藏照片", value: String(totalPhotos) },
      { label: "年度伙伴", value: topAnimal.name }
    ];
    const gap = 22;
    const cardW = (width - 192 - gap * 3) / 4;
    kpiData.forEach((k, idx) => {
      const kx = 96 + idx * (cardW + gap);
      ctx.save();
      roundRectPath(ctx, kx, 356, cardW, 148, 22);
      ctx.fillStyle = idx === 3 ? topAnimal.palette.cardBg : "#fcf6e8";
      ctx.fill();
      ctx.strokeStyle = "#e6d8be";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#8d7b64";
      ctx.font = "500 20px sans-serif";
      ctx.fillText(k.label, kx + 26, 404);
      ctx.fillStyle = "#3f3026";
      ctx.font = "700 42px Georgia, serif";
      ctx.fillText(k.value, kx + 26, 468);
    });

    if (topPortrait) {
      ctx.drawImage(topPortrait, width - 216, 342, 108, 108);
    }

    // 12-month bar chart
    let cy = 564;
    ctx.fillStyle = "#46372c";
    ctx.font = "700 28px 'Songti SC','STSong','SimSun',serif";
    ctx.fillText("月度记录轨迹", 96, cy);

    const chartX = 96;
    const chartY = cy + 28;
    const chartW = width - 192;
    const chartH = 190;
    ctx.save();
    roundRectPath(ctx, chartX, chartY, chartW, chartH, 22);
    ctx.fillStyle = "#fbf5e8";
    ctx.fill();
    ctx.strokeStyle = "#e8dcc4";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    const maxMonth = Math.max(1, ...monthCounts);
    const barSlot = (chartW - 64) / 12;
    monthCounts.forEach((count, i) => {
      const bx = chartX + 32 + i * barSlot + barSlot * 0.22;
      const bw = barSlot * 0.56;
      const bh = Math.max(8, (count / maxMonth) * 110);
      const by = chartY + 138 - bh;
      roundRectPath(ctx, bx, by, bw, bh, 8);
      ctx.fillStyle = count > 0 ? topAnimal.palette.accent : "#e5dccb";
      ctx.fill();
      ctx.fillStyle = "#8a7a65";
      ctx.font = "500 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${i + 1}月`, bx + bw / 2, chartY + 168);
      if (count > 0) {
        ctx.fillStyle = "#49372c";
        ctx.font = "600 17px sans-serif";
        ctx.fillText(String(count), bx + bw / 2, by - 10);
      }
    });
    ctx.textAlign = "left";

    // Companions + moods row
    cy = chartY + chartH + 64;
    ctx.fillStyle = "#46372c";
    ctx.font = "700 28px 'Songti SC','STSong','SimSun',serif";
    ctx.fillText("最常陪伴的小动物", 96, cy);
    ctx.fillText("今年的心情底色", 640, cy);

    const maxAnimal = sortedAnimals.length ? sortedAnimals[0][1] : 1;
    sortedAnimals.slice(0, 4).forEach(([id, count], idx) => {
      const a = getAnimal(id);
      const ry = cy + 32 + idx * 66;
      if (companionImgs[idx]) ctx.drawImage(companionImgs[idx], 96, ry, 46, 46);
      ctx.fillStyle = "#46372c";
      ctx.font = "600 22px sans-serif";
      ctx.fillText(`${a.name}`, 156, ry + 30);
      const barW = 280;
      roundRectPath(ctx, 260, ry + 14, barW, 18, 9);
      ctx.fillStyle = "#eee5d4";
      ctx.fill();
      roundRectPath(ctx, 260, ry + 14, Math.max(18, (count / maxAnimal) * barW), 18, 9);
      ctx.fillStyle = a.palette.accent;
      ctx.fill();
      ctx.fillStyle = "#8a7862";
      ctx.font = "600 20px sans-serif";
      ctx.fillText(`${count} 篇`, 554, ry + 30);
    });

    if (sortedMoods.length) {
      let mx = 640;
      let my = cy + 36;
      sortedMoods.forEach(([mood, count]) => {
        const label = `${mood}  ${count}`;
        ctx.font = "600 21px sans-serif";
        const tw = ctx.measureText(label).width + 40;
        if (mx + tw > width - 96) {
          mx = 640;
          my += 58;
        }
        roundRectPath(ctx, mx, my, tw, 44, 22);
        ctx.fillStyle = "#f4e8d2";
        ctx.fill();
        ctx.fillStyle = "#5c4939";
        ctx.fillText(label, mx + 20, my + 29);
        mx += tw + 14;
      });
    } else {
      ctx.fillStyle = "#9d8d78";
      ctx.font = "400 22px sans-serif";
      ctx.fillText("暂未标记心情", 640, cy + 68);
    }

    // Highlight moments
    cy += 330;
    ctx.fillStyle = "#46372c";
    ctx.font = "700 28px 'Songti SC','STSong','SimSun',serif";
    ctx.fillText("年度珍藏片段", 96, cy);
    cy += 30;

    highlights.forEach((e, idx) => {
      const a = getAnimal(e.animal);
      const boxH = 140;
      ctx.save();
      roundRectPath(ctx, 96, cy, width - 192, boxH, 20);
      ctx.fillStyle = a.palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = a.palette.border;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      if (highlightBadges[idx]) {
        ctx.drawImage(highlightBadges[idx], 120, cy + 22, 42, 42);
      }
      ctx.fillStyle = a.palette.muted;
      ctx.font = "600 19px sans-serif";
      ctx.fillText(`${e.date}  ·  ${a.name}${e.mood ? "  ·  " + e.mood : ""}`, 176, cy + 49);

      const hasPhoto = Boolean(highlightPhotos[idx]);
      const excerptW = hasPhoto ? width - 460 : width - 300;
      ctx.fillStyle = a.palette.ink;
      ctx.font = "400 25px 'Songti SC','STSong','SimSun',serif";
      const lines = wrapParagraphs(ctx, String(e.text || "（仅照片记录）").replace(/\n+/g, " "), excerptW).slice(0, 2);
      lines.forEach((ln, li) => {
        ctx.fillText(ln, 124, cy + 88 + li * 34);
      });

      if (hasPhoto) {
        drawCoverImage(ctx, highlightPhotos[idx], width - 250, cy + 16, 128, 108, 14);
      }
      cy += boxH + 22;
    });

    // Colophon + seal
    drawVermilionSeal(ctx, width - 190, height - 168, 70, "珍藏");
    ctx.fillStyle = "#9b8971";
    ctx.font = "400 22px 'Songti SC','STSong','SimSun',serif";
    ctx.fillText("愿这些平凡日子里的微光，陪你走过下一段四季。", 96, height - 122);

    const filename = `little-days-${yearStr}-年度特刊.png`;
    const result = await canvasToResult(canvas, filename);
    if (options && options.autoDownload) {
      downloadDataUrl(result.dataUrl, result.filename);
    }
    return result;
  }

  global.LittleDaysExporter = {
    svgToImage,
    wrapParagraphs,
    drawCoverImage,
    downloadDataUrl,
    shareExportResult,
    exportDiaryCardPNG,
    exportAnnualSpecialPNG
  };
})(window);
