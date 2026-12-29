(function (global) {
  "use strict";

  const { getAnimal } = global.LittleDaysAnimals;
  const { getSticker, getStyleLabel } = global.LittleDaysDecor;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return "";
    const parts = String(dateStr).split("-");
    if (parts.length !== 3) return dateStr;
    return `${parts[0]}.${parts[1]}.${parts[2]}`;
  }

  function extractPhotos(entry) {
    if (!entry) return [];
    if (Array.isArray(entry.photos) && entry.photos.length) {
      return entry.photos.filter(Boolean);
    }
    if (entry.photo) return [entry.photo];
    return [];
  }

  function resolvePhotoLayout(requested, count) {
    if (!count) return "none";
    if (requested && requested !== "auto") return requested;
    if (count === 1) return "hero";
    if (count === 2) return "dual";
    if (count === 3) return "magazine";
    return "grid";
  }

  function getTextTier(text) {
    const clean = String(text || "").replace(/\s/g, "");
    if (!clean.length) return "empty";
    if (clean.length <= 42) return "short";
    if (clean.length <= 130) return "medium";
    return "long";
  }

  function buildCardModel(entry) {
    const animal = getAnimal(entry.animal);
    const requestedStyle = entry.style || "auto";
    const isSignature = requestedStyle === "auto";
    const effectiveStyle = isSignature ? animal.signatureLayout : requestedStyle;
    const photos = extractPhotos(entry);
    const photoLayout = resolvePhotoLayout(entry.photoLayout || "auto", photos.length);
    const stickerIds = Array.isArray(entry.stickers) ? entry.stickers.slice(0, 4) : [];
    const stickers = stickerIds.map((id) => getSticker(id)).filter(Boolean);
    const textTier = getTextTier(entry.text);

    return {
      id: entry.id || "",
      title: String(entry.title || "").trim(),
      text: String(entry.text || ""),
      date: entry.date || "",
      displayDate: formatDisplayDate(entry.date),
      time: entry.time || "",
      mood: entry.mood || "",
      weather: entry.weather || "",
      animal,
      requestedStyle,
      isSignature,
      effectiveStyle,
      styleLabel: isSignature ? `专属 · ${animal.signatureLabel}` : getStyleLabel(requestedStyle),
      photos,
      photoLayout,
      stickers,
      textTier,
      sealText: entry.mood ? entry.mood.slice(0, 2) : animal.name.slice(0, 2)
    };
  }

  function renderPhotosHTML(model) {
    if (!model.photos.length) return "";
    const layoutClass = `photo-collage layout-${model.photoLayout}`;
    const items = model.photos
      .map((src, i) => {
        const tilt = model.photoLayout === "polaroid" ? ` data-tilt="${i % 3}"` : "";
        return `<figure class="collage-item"${tilt}><img src="${escapeHtml(src)}" alt="日记照片 ${i + 1}" loading="lazy"></figure>`;
      })
      .join("");
    return `<div class="${layoutClass}" data-count="${model.photos.length}">${items}</div>`;
  }

  function renderDecorHTML(model) {
    const pieces = [];
    const s = model.effectiveStyle;
    if (s === "tsuki" || s === "cream" || s === "memo" || s === "liangliang") {
      pieces.push(`<span class="deco-tape" aria-hidden="true"></span>`);
    }
    if (s === "liangliang") {
      pieces.push(`<span class="deco-tape deco-tape-right" aria-hidden="true"></span>`);
    }
    if (s === "ralph" || s === "postcard") {
      pieces.push(`<span class="deco-airmail-top" aria-hidden="true"></span>`);
      pieces.push(
        `<span class="deco-postmark" aria-hidden="true"><strong>POST</strong><small>${escapeHtml(model.displayDate || "TODAY")}</small></span>`
      );
    }
    if (s === "myles") {
      pieces.push(
        `<span class="deco-stamp-box" aria-hidden="true"><small>FOREST</small><b>${escapeHtml(model.displayDate.slice(5) || "NOTE")}</b></span>`
      );
    }
    if (s === "master") {
      pieces.push(
        `<span class="deco-seal" aria-hidden="true">${escapeHtml(model.sealText)}</span>`
      );
    }
    if (s === "kaka") {
      pieces.push(
        `<span class="deco-ticket-tab" aria-hidden="true">${escapeHtml(model.displayDate.slice(5) || "DAY")}</span>`
      );
    }
    if (s === "louis") {
      pieces.push(`<span class="deco-window-frame" aria-hidden="true"></span>`);
    }
    pieces.push(
      `<span class="deco-corner-motif" aria-hidden="true">${model.animal.cornerMotifSvg}</span>`
    );
    return pieces.join("");
  }

  function renderCardHTML(entry, options) {
    const opts = options || {};
    const model = buildCardModel(entry);
    const { animal } = model;
    const isPreview = Boolean(opts.preview);

    const metaParts = [];
    if (model.displayDate) metaParts.push(`<span class="meta-date">${escapeHtml(model.displayDate)}</span>`);
    if (model.time) metaParts.push(`<span class="meta-time">${escapeHtml(model.time)}</span>`);
    if (model.weather) metaParts.push(`<span class="meta-pill">${escapeHtml(model.weather)}</span>`);
    if (model.mood) metaParts.push(`<span class="meta-pill mood">${escapeHtml(model.mood)}</span>`);

    const stickersHtml = model.stickers.length
      ? `<div class="card-stickers" aria-label="贴纸">${model.stickers
          .map((st) => `<span class="sticker-chip" title="${escapeHtml(st.label)}">${st.svg}</span>`)
          .join("")}</div>`
      : "";

    const titleHtml = model.title
      ? `<h3 class="entry-title">${escapeHtml(model.title)}</h3>`
      : "";

    const bodyText = model.text || (isPreview && !model.photos.length ? "你的文字会显示在这里……" : "");
    const textHtml = bodyText
      ? `<div class="entry-text tier-${model.textTier}${!model.text && isPreview ? " is-placeholder" : ""}">${escapeHtml(bodyText)}</div>`
      : "";

    const actionsHtml =
      opts.showActions && model.id
        ? `<div class="entry-actions">
            <button type="button" data-action="edit" data-id="${escapeHtml(model.id)}">✎ 编辑</button>
            <button type="button" data-action="export" data-id="${escapeHtml(model.id)}">↓ 导出卡片</button>
            <button type="button" class="danger" data-action="delete" data-id="${escapeHtml(model.id)}">删除</button>
          </div>`
        : "";

    const styleVars = [
      `--c-bg:${animal.palette.cardBg}`,
      `--c-bg-alt:${animal.palette.cardBgAlt}`,
      `--c-border:${animal.palette.border}`,
      `--c-accent:${animal.palette.accent}`,
      `--c-soft:${animal.palette.softAccent}`,
      `--c-ink:${animal.palette.ink}`,
      `--c-muted:${animal.palette.muted}`,
      `--c-stamp:${animal.palette.stampColor}`,
      `--c-tape:${animal.palette.tapeColor}`,
      `--c-tape-stripe:${animal.palette.tapeStripe}`
    ].join(";");

    return `<article class="diary-card style-${escapeHtml(model.effectiveStyle)} animal-${escapeHtml(animal.signatureLayout)}${isPreview ? " is-preview" : ""}" style="${styleVars}" data-id="${escapeHtml(model.id)}" data-animal="${escapeHtml(animal.id)}">
      ${renderDecorHTML(model)}
      <header class="entry-head">
        <div class="entry-meta">${metaParts.join("")}</div>
        <div class="entry-author">
          <span class="author-badge">${animal.badgeSvg}</span>
          <span>${escapeHtml(animal.name)}</span>
        </div>
      </header>
      <div class="entry-body">
        ${titleHtml}
        ${textHtml}
        ${renderPhotosHTML(model)}
        ${stickersHtml}
      </div>
      <footer class="entry-foot">
        <span class="style-caption">${escapeHtml(model.styleLabel)}</span>
        ${actionsHtml}
      </footer>
      <div class="entry-portrait" aria-hidden="true">${animal.portraitSvg}</div>
    </article>`;
  }

  global.LittleDaysLayout = {
    escapeHtml,
    formatDisplayDate,
    extractPhotos,
    resolvePhotoLayout,
    buildCardModel,
    renderCardHTML
  };
})(window);
