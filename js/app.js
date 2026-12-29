(function (global) {
  "use strict";

  const { ANIMALS, normalizeAnimalId, getAnimal } = global.LittleDaysAnimals;
  const { STICKERS, MOODS, WEATHERS, CARD_STYLES, PHOTO_LAYOUTS } = global.LittleDaysDecor;
  const { renderCardHTML, escapeHtml } = global.LittleDaysLayout;
  const {
    exportDiaryCardPNG,
    exportAnnualSpecialPNG,
    downloadDataUrl,
    shareExportResult
  } = global.LittleDaysExporter;

  const STORAGE_KEY = "littleDaysEntries";
  const INIT_KEY = "littleDaysInitialized";

  const $ = (id) => document.getElementById(id);

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function dateKey(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function currentTimeStr() {
    const now = new Date();
    return `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
  }

  function generateId() {
    if (global.crypto && typeof global.crypto.randomUUID === "function") {
      return global.crypto.randomUUID();
    }
    return "ld-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9);
  }

  function normalizeEntry(raw) {
    if (!raw || typeof raw !== "object") return null;
    const photos = Array.isArray(raw.photos)
      ? raw.photos.filter(Boolean)
      : raw.photo
        ? [raw.photo]
        : [];
    return {
      id: raw.id || generateId(),
      title: String(raw.title || ""),
      text: String(raw.text || ""),
      date: /^\d{4}-\d{2}-\d{2}$/.test(raw.date || "") ? raw.date : dateKey(new Date()),
      time: /^\d{2}:\d{2}$/.test(raw.time || "") ? raw.time : "12:00",
      animal: normalizeAnimalId(raw.animal),
      mood: String(raw.mood || ""),
      weather: String(raw.weather || ""),
      style: raw.style || "auto",
      photoLayout: raw.photoLayout || "auto",
      stickers: Array.isArray(raw.stickers) ? raw.stickers.slice(0, 4) : [],
      photos,
      isDemo: Boolean(raw.isDemo)
    };
  }

  function buildDemoEntries() {
    const today = new Date();
    const d0 = dateKey(today);
    const d1 = dateKey(new Date(today.getFullYear(), today.getMonth(), Math.max(1, today.getDate() - 1)));
    const d2 = dateKey(new Date(today.getFullYear(), today.getMonth(), Math.max(1, today.getDate() - 3)));
    const d3 = dateKey(new Date(today.getFullYear(), Math.max(0, today.getMonth() - 1), 15));
    return [
      {
        id: "demo-tsuki-1",
        title: "慢下来的傍晚",
        text: "泡了一杯热呼呼的桂花乌龙，坐在窗边看云慢慢变成橘粉色。\n原来什么也不急的日子，本身就很珍贵。",
        date: d0,
        time: "18:40",
        animal: "tsuki",
        mood: "治愈",
        weather: "多云",
        style: "auto",
        photoLayout: "auto",
        stickers: ["moon", "coffee"],
        photos: [],
        isDemo: true
      },
      {
        id: "demo-myles-2",
        title: "旧书店的意外收获",
        text: "在街角二手书店翻到一本泛黄的散文集，书页里还夹着一枚风干的银杏叶。",
        date: d1,
        time: "15:20",
        animal: "迈尔斯",
        mood: "惊喜",
        weather: "微风",
        style: "auto",
        photoLayout: "auto",
        stickers: ["ginkgo", "star"],
        photos: [],
        isDemo: true
      },
      {
        id: "demo-master-3",
        title: "雨天喝茶",
        text: "窗外淅淅沥沥，屋里安安静静。\n慢慢把手头的事做完，心情也跟着松了下来。",
        date: d2,
        time: "10:15",
        animal: "老师傅",
        mood: "平静",
        weather: "微雨",
        style: "auto",
        photoLayout: "auto",
        stickers: ["clover"],
        photos: [],
        isDemo: true
      },
      {
        id: "demo-louis-4",
        title: "写给下一季的信",
        text: "希望接下来的日子里，依然能记得抬头看月亮、认真吃晚饭、及时记录小小的开心。",
        date: d3,
        time: "21:05",
        animal: "路易",
        mood: "期待",
        weather: "雪天",
        style: "auto",
        photoLayout: "auto",
        stickers: ["cloud", "heart"],
        photos: [],
        isDemo: true
      }
    ];
  }

  // State
  let entries = [];
  let selectedAnimal = "tsuki";
  let selectedDate = new Date();
  let viewMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  let activePage = "diary";
  let editingId = null;
  let editorAnimal = "tsuki";
  let editorPhotos = [];
  let editorStickers = [];
  let currentExportResult = null;
  let toastTimer = null;

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function loadEntries() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(raw)) {
        entries = raw.map(normalizeEntry).filter(Boolean);
      }
    } catch (_) {
      entries = [];
    }

    const initialized = localStorage.getItem(INIT_KEY);
    if (!initialized && entries.length === 0) {
      entries = buildDemoEntries();
      localStorage.setItem(INIT_KEY, "1");
      saveEntries(true);
    }
  }

  function saveEntries(silent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      return true;
    } catch (err) {
      if (!silent) {
        showToast("存储空间已满，请删除部分照片或先导出 JSON 备份。");
      }
      return false;
    }
  }

  function updateDemoBanner() {
    const hasDemo = entries.some((e) => e.isDemo);
    const dismissed = localStorage.getItem("littleDaysDemoDismissed") === "1";
    $("demoBanner").hidden = !hasDemo || dismissed;
  }

  function initSelectOptions() {
    $("entryMood").innerHTML =
      '<option value="">不标记</option>' +
      MOODS.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join("");

    $("entryWeather").innerHTML =
      '<option value="">不标记</option>' +
      WEATHERS.map((w) => `<option value="${escapeHtml(w)}">${escapeHtml(w)}</option>`).join("");

    $("entryStyle").innerHTML = CARD_STYLES.map(
      (s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.label)}</option>`
    ).join("");

    $("entryPhotoLayout").innerHTML = PHOTO_LAYOUTS.map(
      (l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.label)}</option>`
    ).join("");

    $("filterAnimal").innerHTML =
      '<option value="">全部小动物</option>' +
      ANIMALS.map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)}</option>`).join("");

    $("filterMood").innerHTML =
      '<option value="">全部心情</option>' +
      MOODS.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join("");

    $("filterStyle").innerHTML =
      '<option value="">全部卡片样式</option>' +
      CARD_STYLES.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.label)}</option>`).join("");
  }

  function renderSidebarAnimals() {
    $("animals").innerHTML = ANIMALS.map(
      (a) => `<button type="button" class="animal-item ${a.id === selectedAnimal ? "selected" : ""}" data-animal="${escapeHtml(a.id)}">
        <span class="badge">${a.badgeSvg}</span>
        <span class="meta"><strong>${escapeHtml(a.name)}</strong><small>${escapeHtml(a.species)}</small></span>
      </button>`
    ).join("");

    $("animals").querySelectorAll(".animal-item").forEach((btn) => {
      btn.onclick = () => {
        selectedAnimal = btn.dataset.animal;
        syncProfile();
        renderSidebarAnimals();
      };
    });

    const mobileStrip = $("mobileAnimalStrip");
    if (mobileStrip) {
      mobileStrip.innerHTML = ANIMALS.map(
        (a) => `<button type="button" class="animal-chip ${a.id === selectedAnimal ? "active" : ""}" data-mobile-animal="${escapeHtml(a.id)}">
          <span class="chip-badge">${a.badgeSvg}</span>
          <span>${escapeHtml(a.name)}</span>
        </button>`
      ).join("");
      mobileStrip.querySelectorAll(".animal-chip").forEach((btn) => {
        btn.onclick = () => {
          selectedAnimal = btn.dataset.mobileAnimal;
          syncProfile();
          renderSidebarAnimals();
        };
      });
    }
  }

  function syncProfile() {
    const a = getAnimal(selectedAnimal);
    $("currentAvatar").innerHTML = a.badgeSvg;
    $("currentName").textContent = a.name;
    $("currentTagline").textContent = a.tagline;
  }

  function buildCalendarHTML(isFull) {
    const y = viewMonth.getFullYear();
    const m = viewMonth.getMonth();
    const first = new Date(y, m, 1);
    const start = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const selectedKey = dateKey(selectedDate);

    let html = ["一", "二", "三", "四", "五", "六", "日"]
      .map((d) => `<div class="day-name">${d}</div>`)
      .join("");

    for (let i = 0; i < start; i++) html += "<div></div>";

    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${y}-${pad2(m + 1)}-${pad2(d)}`;
      const dayList = entries.filter((e) => e.date === key);
      const has = dayList.length > 0;
      const chosen = key === selectedKey;
      const firstAnimal = has ? getAnimal(dayList[0].animal) : null;
      const firstMood = has ? dayList.find((x) => x.mood)?.mood || "" : "";

      html += `<button type="button" class="day-cell ${has ? "has" : ""} ${chosen ? "chosen" : ""}" data-date="${key}">
        <span>${d}</span>
        ${has && dayList.length > 1 ? `<span class="day-count">${dayList.length}</span>` : ""}
        ${firstAnimal ? `<span class="day-badge">${firstAnimal.badgeSvg}</span>` : ""}
        ${isFull && firstMood ? `<span class="day-mood">${escapeHtml(firstMood)}</span>` : ""}
      </button>`;
    }

    return { html, y, m };
  }

  function renderCalendars() {
    const compact = buildCalendarHTML(false);
    $("monthLabel").textContent = `${compact.y}年${compact.m + 1}月`;
    $("calendarGrid").innerHTML = compact.html;

    const full = buildCalendarHTML(true);
    $("fullMonthLabel").textContent = `${full.y}年${full.m + 1}月`;
    $("fullCalendarGrid").innerHTML = full.html;

    const monthPrefix = `${full.y}-${pad2(full.m + 1)}`;
    const monthEntries = entries.filter((e) => e.date.startsWith(monthPrefix));
    const monthDays = new Set(monthEntries.map((e) => e.date)).size;
    $("fullMonthStats").textContent = `本月记录 ${monthEntries.length} 篇 · ${monthDays} 天`;

    [$("calendarGrid"), $("fullCalendarGrid")].forEach((grid) => {
      grid.querySelectorAll(".day-cell[data-date]").forEach((btn) => {
        btn.onclick = () => {
          selectedDate = new Date(btn.dataset.date + "T12:00:00");
          viewMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
          renderAll();
        };
      });
    });
  }

  function bindCardActions(container) {
    container.querySelectorAll("[data-action]").forEach((btn) => {
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      const entry = entries.find((e) => e.id === id);
      if (!entry) return;
      btn.onclick = async () => {
        if (action === "edit") {
          openEditor(entry);
        } else if (action === "export") {
          showToast("正在生成高清卡片 PNG……");
          try {
            const result = await exportDiaryCardPNG(entry);
            if (result) openExportPreview(result, `${entry.date} · ${getAnimal(entry.animal).name} 卡片`);
          } catch (err) {
            showToast("导出失败，请稍后重试。");
          }
        } else if (action === "delete") {
          if (confirm("确定删除这篇日记吗？删除后无法恢复。")) {
            entries = entries.filter((e) => e.id !== id);
            saveEntries();
            renderAll();
            showToast("已删除该条日记");
          }
        }
      };
    });
  }

  function renderEmptyHTML(text) {
    const a = getAnimal(selectedAnimal);
    return `<div class="empty-state">
      <div class="empty-avatar">${a.portraitSvg}</div>
      <p>${escapeHtml(text)}</p>
    </div>`;
  }

  function renderDayEntries(container, titleEl, countEl) {
    const key = dateKey(selectedDate);
    const list = entries
      .filter((e) => e.date === key)
      .sort((a, b) => a.time.localeCompare(b.time));

    titleEl.textContent = `${selectedDate.getMonth() + 1}月${selectedDate.getDate()}日 · 手账记录`;
    countEl.textContent = `${list.length} 条记录`;

    if (!list.length) {
      container.innerHTML = renderEmptyHTML("这一天还没有留下记录，点击右上角「写日记」吧。");
      return;
    }

    container.innerHTML = list.map((e) => renderCardHTML(e, { showActions: true })).join("");
    bindCardActions(container);
  }

  function renderArchive() {
    const q = ($("searchInput").value || "").trim().toLowerCase();
    const fAnimal = $("filterAnimal").value;
    const fMood = $("filterMood").value;
    const fStyle = $("filterStyle").value;

    const list = entries
      .filter((e) => {
        if (fAnimal && e.animal !== fAnimal) return false;
        if (fMood && e.mood !== fMood) return false;
        if (fStyle && (e.style || "auto") !== fStyle) return false;
        if (q) {
          const hay = `${e.title} ${e.text} ${e.mood} ${e.weather} ${e.date}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));

    $("archiveCountLabel").textContent = `共找到 ${list.length} 条记录`;
    if (!list.length) {
      $("archiveEntries").innerHTML = renderEmptyHTML("没有符合筛选条件的记录。");
      return;
    }
    $("archiveEntries").innerHTML = list.map((e) => renderCardHTML(e, { showActions: true })).join("");
    bindCardActions($("archiveEntries"));
  }

  function getAvailableYears() {
    const years = new Set([String(new Date().getFullYear())]);
    entries.forEach((e) => {
      const y = String(e.date || "").slice(0, 4);
      if (/^\d{4}$/.test(y)) years.add(y);
    });
    return [...years].sort((a, b) => b.localeCompare(a));
  }

  function renderSummary() {
    const years = getAvailableYears();
    const sel = $("summaryYearSelect");
    const prev = sel.value;
    sel.innerHTML = years.map((y) => `<option value="${y}">${y} 年</option>`).join("");
    sel.value = years.includes(prev) ? prev : years[0];
    const year = sel.value;

    const list = entries.filter((e) => String(e.date || "").startsWith(year));
    const days = new Set(list.map((e) => e.date)).size;
    const words = list.reduce((n, e) => n + String(e.text || "").replace(/\s/g, "").length, 0);
    const photos = list.reduce((n, e) => n + (Array.isArray(e.photos) ? e.photos.length : 0), 0);

    const monthCounts = new Array(12).fill(0);
    const animalCounts = {};
    const moodCounts = {};

    list.forEach((e) => {
      const m = parseInt(String(e.date).slice(5, 7), 10);
      if (m >= 1 && m <= 12) monthCounts[m - 1]++;
      const a = getAnimal(e.animal);
      animalCounts[a.id] = (animalCounts[a.id] || 0) + 1;
      if (e.mood) moodCounts[e.mood] = (moodCounts[e.mood] || 0) + 1;
    });

    const sortedAnimals = Object.entries(animalCounts).sort((a, b) => b[1] - a[1]);
    const topAnimal = sortedAnimals.length ? getAnimal(sortedAnimals[0][0]) : getAnimal(selectedAnimal);

    $("summaryHeading").textContent = `${year} 年度特刊`;
    $("summarySubtitle").textContent = list.length
      ? `这一年你留下了 ${list.length} 段日常，最常陪伴你的是 ${topAnimal.name}。`
      : "这一年还没有日记记录，从今天开始写下第一段吧。";
    $("daysCount").textContent = days;
    $("wordsCount").textContent = words;
    $("photosCount").textContent = photos;
    $("topAnimalBadge").innerHTML = topAnimal.badgeSvg;
    $("topAnimalName").textContent = topAnimal.name;

    const maxMonth = Math.max(1, ...monthCounts);
    $("monthChart").innerHTML = monthCounts
      .map((count, i) => {
        const pct = Math.round((count / maxMonth) * 100);
        return `<div class="month-bar-col">
          <span class="month-bar-count">${count || ""}</span>
          <div class="month-bar-track"><div class="month-bar-fill" style="height:${count ? Math.max(10, pct) : 0}%;background:${topAnimal.palette.accent}"></div></div>
          <span class="month-bar-label">${i + 1}月</span>
        </div>`;
      })
      .join("");

    const maxAnimal = sortedAnimals.length ? sortedAnimals[0][1] : 1;
    $("companionList").innerHTML = sortedAnimals.length
      ? sortedAnimals
          .map(([id, count]) => {
            const a = getAnimal(id);
            const pct = Math.round((count / maxAnimal) * 100);
            return `<div class="companion-row">
              <span class="mini-badge">${a.badgeSvg}</span>
              <strong>${escapeHtml(a.name)}</strong>
              <div class="companion-bar"><i style="width:${pct}%;background:${a.palette.accent}"></i></div>
              <span class="muted">${count} 篇</span>
            </div>`;
          })
          .join("")
      : '<p class="muted">暂无数据</p>';

    const sortedMoods = Object.entries(moodCounts).sort((a, b) => b[1] - a[1]);
    $("moodCloud").innerHTML = sortedMoods.length
      ? sortedMoods
          .map(([m, c]) => `<span class="mood-tag">${escapeHtml(m)} · ${c}</span>`)
          .join("")
      : '<p class="muted">还没有标记心情</p>';

    const highlights = list
      .slice()
      .sort((a, b) => {
        const sa = (a.photos.length ? 300 : 0) + a.text.length;
        const sb = (b.photos.length ? 300 : 0) + b.text.length;
        return sb - sa;
      })
      .slice(0, 5);

    $("highlightsList").innerHTML = highlights.length
      ? highlights
          .map((e) => {
            const a = getAnimal(e.animal);
            const thumb = e.photos.length
              ? `<img class="hl-thumb" src="${escapeHtml(e.photos[0])}" alt="片段配图">`
              : "";
            return `<div class="highlight-item">
              <span class="mini-badge">${a.badgeSvg}</span>
              <div class="hl-body">
                <div class="hl-meta">${escapeHtml(e.date)} · ${escapeHtml(a.name)}${e.mood ? " · " + escapeHtml(e.mood) : ""}</div>
                <div class="hl-text">${escapeHtml(e.title || e.text || "（照片记录）")}</div>
              </div>
              ${thumb}
            </div>`;
          })
          .join("")
      : '<p class="muted">这一年还没有可展示的珍藏片段</p>';
  }

  function renderAll() {
    updateDemoBanner();
    syncProfile();
    renderSidebarAnimals();
    renderCalendars();
    renderDayEntries($("entries"), $("dateTitle"), $("countLabel"));
    renderDayEntries($("fullCalendarEntries"), $("fullDateTitle"), $("fullCountLabel"));
    renderArchive();
    renderSummary();
  }

  function openExportPreview(result, titleText) {
    currentExportResult = result;
    $("exportPreviewTitle").textContent = titleText || "高清导出预览";
    $("exportPreviewImg").src = result.dataUrl;
    $("exportPreviewOverlay").classList.add("show");
  }

  function closeExportPreview() {
    $("exportPreviewOverlay").classList.remove("show");
    currentExportResult = null;
  }

  function switchPage(page) {
    activePage = page;
    document.querySelectorAll(".nav button, #mobileTabBar button").forEach((b) => {
      b.classList.toggle("active", b.dataset.page === page);
    });
    $("diaryPage").hidden = page !== "diary";
    $("calendarPage").hidden = page !== "calendar";
    $("archivePage").hidden = page !== "archive";
    $("summaryPage").hidden = page !== "summary";

    const titles = {
      diary: ["今天的记录", "每一段日常，都值得被认真收藏。"],
      calendar: ["日历视图", "翻一翻那些被小动物标记的日子。"],
      archive: ["全部手账", "按关键字、小动物、心情或样式查找过往。"],
      summary: ["年度特刊", "把这一年的小小瞬间，装订成杂志长图。"]
    };
    $("pageTitle").textContent = titles[page][0];
    $("subtitle").textContent = titles[page][1];
    renderAll();
  }

  // Editor helpers
  function renderEditorAnimalPicker() {
    $("animalPicker").innerHTML = ANIMALS.map(
      (a) => `<button type="button" class="animal-chip ${a.id === editorAnimal ? "active" : ""}" data-pick-animal="${escapeHtml(a.id)}">
        <span class="chip-badge">${a.badgeSvg}</span>
        <span>${escapeHtml(a.name)}</span>
      </button>`
    ).join("");
    $("animalPicker").querySelectorAll(".animal-chip").forEach((btn) => {
      btn.onclick = () => {
        editorAnimal = btn.dataset.pickAnimal;
        renderEditorAnimalPicker();
        updateLivePreview();
      };
    });
  }

  function renderStickerPicker() {
    $("stickerPicker").innerHTML = STICKERS.map(
      (st) => `<button type="button" class="sticker-btn ${editorStickers.includes(st.id) ? "active" : ""}" data-sticker="${escapeHtml(st.id)}" title="${escapeHtml(st.label)}">${st.svg}</button>`
    ).join("");
    $("stickerPicker").querySelectorAll(".sticker-btn").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.sticker;
        if (editorStickers.includes(id)) {
          editorStickers = editorStickers.filter((x) => x !== id);
        } else {
          if (editorStickers.length >= 4) {
            showToast("每篇日记最多选择 4 张贴纸哦");
            return;
          }
          editorStickers.push(id);
        }
        renderStickerPicker();
        updateLivePreview();
      };
    });
  }

  function renderPhotoManageStrip() {
    $("photoManageStrip").innerHTML = editorPhotos
      .map(
        (src, i) => `<div class="photo-thumb-card">
          <img src="${escapeHtml(src)}" alt="已选照片 ${i + 1}">
          <div class="photo-thumb-actions">
            <button type="button" data-move="left" data-idx="${i}" ${i === 0 ? "disabled" : ""}>←</button>
            <button type="button" data-move="right" data-idx="${i}" ${i === editorPhotos.length - 1 ? "disabled" : ""}>→</button>
            <button type="button" data-move="del" data-idx="${i}">×</button>
          </div>
        </div>`
      )
      .join("");

    $("photoManageStrip").querySelectorAll("[data-move]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.idx);
        const op = btn.dataset.move;
        if (op === "del") {
          editorPhotos.splice(idx, 1);
        } else if (op === "left" && idx > 0) {
          const tmp = editorPhotos[idx - 1];
          editorPhotos[idx - 1] = editorPhotos[idx];
          editorPhotos[idx] = tmp;
        } else if (op === "right" && idx < editorPhotos.length - 1) {
          const tmp = editorPhotos[idx + 1];
          editorPhotos[idx + 1] = editorPhotos[idx];
          editorPhotos[idx] = tmp;
        }
        renderPhotoManageStrip();
        updateLivePreview();
      };
    });
  }

  function updateLivePreview() {
    const draft = {
      title: $("entryTitle").value,
      text: $("entryContent").value,
      date: $("entryDate").value || dateKey(selectedDate),
      time: $("entryTime").value || currentTimeStr(),
      animal: editorAnimal,
      mood: $("entryMood").value,
      weather: $("entryWeather").value,
      style: $("entryStyle").value,
      photoLayout: $("entryPhotoLayout").value,
      stickers: editorStickers,
      photos: editorPhotos
    };
    $("livePreview").innerHTML = renderCardHTML(draft, { preview: true, showActions: false });
  }

  function openEditor(entry) {
    editingId = entry ? entry.id : null;
    $("modalTitle").textContent = entry ? "编辑日记" : "写下一段日常";
    $("entryTitle").value = entry ? entry.title : "";
    $("entryContent").value = entry ? entry.text : "";
    $("entryDate").value = entry ? entry.date : dateKey(selectedDate);
    $("entryTime").value = entry ? entry.time : currentTimeStr();
    editorAnimal = entry ? normalizeAnimalId(entry.animal) : selectedAnimal;
    $("entryMood").value = entry ? entry.mood : "";
    $("entryWeather").value = entry ? entry.weather : "";
    $("entryStyle").value = entry ? entry.style || "auto" : "auto";
    $("entryPhotoLayout").value = entry ? entry.photoLayout || "auto" : "auto";
    editorPhotos = entry ? entry.photos.slice() : [];
    editorStickers = entry ? entry.stickers.slice() : [];
    $("entryPhotos").value = "";

    renderEditorAnimalPicker();
    renderStickerPicker();
    renderPhotoManageStrip();
    updateLivePreview();
    $("editorOverlay").classList.add("show");
  }

  function closeEditor() {
    $("editorOverlay").classList.remove("show");
  }

  function compressImageFile(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1200;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            const ratio = Math.min(maxDim / w, maxDim / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          try {
            resolve(canvas.toDataURL("image/jpeg", 0.85));
          } catch (_) {
            resolve(reader.result);
          }
        };
        img.onerror = () => resolve(reader.result);
        img.src = reader.result;
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  }

  function bindEvents() {
    document.querySelectorAll(".nav button, #mobileTabBar button").forEach((btn) => {
      btn.onclick = () => switchPage(btn.dataset.page);
    });

    $("mobileToolsBtn").onclick = () => $("toolsOverlay").classList.add("show");
    $("closeToolsModalBtn").onclick = () => $("toolsOverlay").classList.remove("show");
    $("toolsOverlay").onclick = (e) => {
      if (e.target === $("toolsOverlay")) $("toolsOverlay").classList.remove("show");
    };
    $("mobileExportBackupBtn").onclick = () => {
      $("exportBackupBtn").click();
      $("toolsOverlay").classList.remove("show");
    };
    $("mobileImportBackupBtn").onclick = () => {
      $("importBackupBtn").click();
      $("toolsOverlay").classList.remove("show");
    };

    $("closeExportModalBtn").onclick = closeExportPreview;
    $("exportPreviewOverlay").onclick = (e) => {
      if (e.target === $("exportPreviewOverlay")) closeExportPreview();
    };
    $("exportDownloadBtn").onclick = () => {
      if (!currentExportResult) return;
      downloadDataUrl(currentExportResult.dataUrl, currentExportResult.filename);
      showToast("PNG 图片已开始下载");
    };
    $("exportShareBtn").onclick = async () => {
      if (!currentExportResult) return;
      const shared = await shareExportResult(currentExportResult);
      if (!shared) {
        downloadDataUrl(currentExportResult.dataUrl, currentExportResult.filename);
        showToast("当前环境不支持系统分享，已为你触发下载；iPhone 可直接长按上方图片存储到照片。");
      }
    };

    $("togglePreviewBtn").onclick = () => {
      const col = $("editorPreviewCol");
      const collapsed = col.classList.toggle("preview-collapsed");
      $("togglePreviewBtn").textContent = collapsed ? "展开预览" : "收起预览";
    };

    $("newEntryBtn").onclick = () => openEditor(null);
    $("cancelBtn").onclick = closeEditor;
    $("closeModalBtn").onclick = closeEditor;
    $("editorOverlay").onclick = (e) => {
      if (e.target === $("editorOverlay")) closeEditor();
    };

    ["entryTitle", "entryContent", "entryDate", "entryTime", "entryMood", "entryWeather", "entryStyle", "entryPhotoLayout"].forEach(
      (id) => {
        $(id).addEventListener("input", updateLivePreview);
        $(id).addEventListener("change", updateLivePreview);
      }
    );

    $("entryPhotos").onchange = async (e) => {
      const files = [...(e.target.files || [])];
      if (!files.length) return;
      showToast("正在优化照片尺寸……");
      const compressed = await Promise.all(files.map(compressImageFile));
      editorPhotos = editorPhotos.concat(compressed.filter(Boolean)).slice(0, 6);
      $("entryPhotos").value = "";
      renderPhotoManageStrip();
      updateLivePreview();
    };

    $("saveBtn").onclick = () => {
      const title = $("entryTitle").value.trim();
      const text = $("entryContent").value.trim();
      if (!title && !text && !editorPhotos.length) {
        showToast("请先写点文字或添加至少一张照片吧。");
        return;
      }
      const next = {
        id: editingId || generateId(),
        title,
        text,
        date: $("entryDate").value || dateKey(selectedDate),
        time: $("entryTime").value || currentTimeStr(),
        animal: editorAnimal,
        mood: $("entryMood").value,
        weather: $("entryWeather").value,
        style: $("entryStyle").value || "auto",
        photoLayout: $("entryPhotoLayout").value || "auto",
        stickers: editorStickers.slice(0, 4),
        photos: editorPhotos.slice(),
        isDemo: false
      };

      if (editingId) {
        entries = entries.map((e) => (e.id === editingId ? next : e));
      } else {
        entries.push(next);
      }

      selectedDate = new Date(next.date + "T12:00:00");
      viewMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
      selectedAnimal = next.animal;
      if (saveEntries()) {
        closeEditor();
        renderAll();
        showToast(editingId ? "已更新日记" : "已收藏这段日常");
      }
    };

    $("prevMonthBtn").onclick = () => {
      viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1);
      renderCalendars();
    };
    $("nextMonthBtn").onclick = () => {
      viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
      renderCalendars();
    };
    $("fullPrevMonthBtn").onclick = $("prevMonthBtn").onclick;
    $("fullNextMonthBtn").onclick = $("nextMonthBtn").onclick;
    $("todayBtn").onclick = () => {
      selectedDate = new Date();
      viewMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
      renderAll();
    };

    ["searchInput", "filterAnimal", "filterMood", "filterStyle"].forEach((id) => {
      $(id).addEventListener("input", renderArchive);
      $(id).addEventListener("change", renderArchive);
    });

    $("summaryYearSelect").onchange = renderSummary;

    $("exportSummaryPngBtn").onclick = async () => {
      const year = $("summaryYearSelect").value || String(new Date().getFullYear());
      showToast("正在生成高清年度特刊 PNG……");
      try {
        const result = await exportAnnualSpecialPNG(entries, year);
        if (result) openExportPreview(result, `${year} 年度特刊长图`);
      } catch (_) {
        showToast("生成失败，请稍后重试。");
      }
    };

    $("exportSummaryTxtBtn").onclick = () => {
      const year = $("summaryYearSelect").value || String(new Date().getFullYear());
      const list = entries
        .filter((e) => e.date.startsWith(year))
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
      const lines = [
        `little days · ${year} 年度特刊`,
        `记录篇数：${list.length}`,
        `记录天数：${new Set(list.map((e) => e.date)).size}`,
        `累计字数：${list.reduce((n, e) => n + e.text.replace(/\s/g, "").length, 0)}`,
        "",
        ...list.map(
          (e) =>
            `[${e.date} ${e.time} · ${getAnimal(e.animal).name}${e.mood ? " · " + e.mood : ""}]\n${
              e.title ? e.title + "\n" : ""
            }${e.text}\n`
        )
      ];
      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `little-days-${year}-年度特刊.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(a.href);
    };

    $("exportBackupBtn").onclick = () => {
      const blob = new Blob([JSON.stringify({ version: 4, exportedAt: new Date().toISOString(), entries }, null, 2)], {
        type: "application/json;charset=utf-8"
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `little-days-backup-${dateKey(new Date())}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(a.href);
      showToast("JSON 备份已导出");
    };

    $("importBackupBtn").onclick = () => $("importBackupInput").click();
    $("importBackupInput").onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          const list = Array.isArray(parsed) ? parsed : parsed.entries;
          if (!Array.isArray(list)) throw new Error("invalid");
          const existingIds = new Set(entries.map((x) => x.id));
          let added = 0;
          list.forEach((raw) => {
            const norm = normalizeEntry(raw);
            if (norm && !existingIds.has(norm.id)) {
              entries.push(norm);
              existingIds.add(norm.id);
              added++;
            }
          });
          saveEntries();
          renderAll();
          showToast(`成功导入 ${added} 条新日记`);
        } catch (_) {
          showToast("备份文件格式不正确");
        }
      };
      reader.readAsText(file, "utf-8");
      e.target.value = "";
    };

    $("clearDemoBtn").onclick = () => {
      if (confirm("确定清空所有示例手账吗？你自己的记录会完整保留。")) {
        entries = entries.filter((e) => !e.isDemo);
        saveEntries();
        renderAll();
        showToast("已清空示例手账");
      }
    };

    $("dismissDemoBtn").onclick = () => {
      localStorage.setItem("littleDaysDemoDismissed", "1");
      updateDemoBanner();
    };
  }

  function registerServiceWorker() {
    try {
      const proto = global.location && global.location.protocol;
      const host = global.location && global.location.hostname;
      if (
        "serviceWorker" in navigator &&
        (proto === "https:" || host === "localhost" || host === "127.0.0.1")
      ) {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      }
    } catch (_) {}
  }

  function init() {
    loadEntries();
    initSelectOptions();
    bindEvents();
    renderAll();
    registerServiceWorker();
  }

  init();
})(window);
