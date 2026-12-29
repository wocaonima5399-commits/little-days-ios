(function (global) {
  "use strict";

  const ANIMALS = [
    {
      id: "tsuki",
      name: "Tsuki",
      species: "奶油白兔",
      tagline: "慢悠悠喝茶，把月光藏进口袋",
      signatureLabel: "奶油纸胶带 · 肉垫虚线框",
      signatureLayout: "tsuki",
      palette: {
        bg: "#f7f0df",
        cardBg: "#fffaf0",
        cardBgAlt: "#fff4d9",
        border: "#e6d4b3",
        accent: "#d69d52",
        softAccent: "#f6e3be",
        ink: "#46372c",
        muted: "#95836d",
        stampColor: "#c88547",
        tapeColor: "#f3d8a3",
        tapeStripe: "#e4bc75"
      },
      portraitSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
        <ellipse cx="60" cy="107" rx="34" ry="7" fill="#eadbc2" opacity="0.7"/>
        <ellipse cx="42" cy="30" rx="11" ry="26" transform="rotate(-14 42 30)" fill="#fffdf6" stroke="#6f5a47" stroke-width="2.6"/>
        <ellipse cx="42" cy="31" rx="5.5" ry="16" transform="rotate(-14 42 31)" fill="#f3c5bc"/>
        <ellipse cx="78" cy="30" rx="11" ry="26" transform="rotate(14 78 30)" fill="#fffdf6" stroke="#6f5a47" stroke-width="2.6"/>
        <ellipse cx="78" cy="31" rx="5.5" ry="16" transform="rotate(14 78 31)" fill="#f3c5bc"/>
        <path d="M31 99 C31 74 43 65 60 65 C77 65 89 74 89 99 Z" fill="#fffdf6" stroke="#6f5a47" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M38 77 Q60 88 82 77 L85 88 Q60 99 35 88 Z" fill="#e5a66c" stroke="#6f5a47" stroke-width="2"/>
        <path d="M72 82 L75 103 L66 105 L64 84 Z" fill="#e5a66c" stroke="#6f5a47" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="60" cy="61" rx="30" ry="24" fill="#fffdf6" stroke="#6f5a47" stroke-width="2.6"/>
        <circle cx="48" cy="59" r="3" fill="#4e3d31"/>
        <circle cx="72" cy="59" r="3" fill="#4e3d31"/>
        <circle cx="49" cy="58" r="1" fill="#ffffff"/>
        <circle cx="73" cy="58" r="1" fill="#ffffff"/>
        <ellipse cx="41" cy="66" rx="5.5" ry="3.2" fill="#f6c4bc" opacity="0.75"/>
        <ellipse cx="79" cy="66" rx="5.5" ry="3.2" fill="#f6c4bc" opacity="0.75"/>
        <path d="M57 65 Q60 62 63 65 Q60 68 57 65 Z" fill="#d9918b"/>
        <path d="M60 67 L60 70 M55 71 Q58 74 60 70 Q62 74 65 71" fill="none" stroke="#6f5a47" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="38" cy="95" rx="7" ry="4.5" fill="#fffdf6" stroke="#6f5a47" stroke-width="2"/>
        <ellipse cx="82" cy="95" rx="7" ry="4.5" fill="#fffdf6" stroke="#6f5a47" stroke-width="2"/>
        <circle cx="98" cy="28" r="3" fill="#f0c766"/>
        <path d="M21 38 L22.5 34 L24 38 L28 39.5 L24 41 L22.5 45 L21 41 L17 39.5 Z" fill="#efc66b"/>
      </svg>`,
      badgeSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#fff3cf" stroke="#e4c890" stroke-width="2"/>
        <ellipse cx="17" cy="14" rx="4.2" ry="9" transform="rotate(-12 17 14)" fill="#fffdf7" stroke="#6f5a47" stroke-width="1.8"/>
        <ellipse cx="17" cy="14.5" rx="2" ry="5.5" transform="rotate(-12 17 14.5)" fill="#f3c5bc"/>
        <ellipse cx="31" cy="14" rx="4.2" ry="9" transform="rotate(12 31 14)" fill="#fffdf7" stroke="#6f5a47" stroke-width="1.8"/>
        <ellipse cx="31" cy="14.5" rx="2" ry="5.5" transform="rotate(12 31 14.5)" fill="#f3c5bc"/>
        <ellipse cx="24" cy="27" rx="12.5" ry="10.5" fill="#fffdf7" stroke="#6f5a47" stroke-width="1.8"/>
        <circle cx="19.5" cy="26" r="1.5" fill="#4e3d31"/>
        <circle cx="28.5" cy="26" r="1.5" fill="#4e3d31"/>
        <ellipse cx="16" cy="29.2" rx="2.4" ry="1.4" fill="#f6c4bc" opacity="0.8"/>
        <ellipse cx="32" cy="29.2" rx="2.4" ry="1.4" fill="#f6c4bc" opacity="0.8"/>
        <path d="M22.5 29 Q24 31 25.5 29" fill="none" stroke="#6f5a47" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
      cornerMotifSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
        <path d="M36 14 A18 18 0 1 0 50 42 A14 14 0 1 1 36 14 Z" fill="#f0d592" opacity="0.8"/>
        <circle cx="20" cy="40" r="3.5" fill="#e5be79" opacity="0.8"/>
        <circle cx="15" cy="34" r="1.8" fill="#e5be79" opacity="0.8"/>
        <circle cx="20" cy="31" r="1.8" fill="#e5be79" opacity="0.8"/>
        <circle cx="25" cy="34" r="1.8" fill="#e5be79" opacity="0.8"/>
      </svg>`
    },
    {
      id: "亮亮",
      name: "亮亮",
      species: "暖阳柴犬",
      tagline: "今天也适合晒太阳和散步",
      signatureLabel: "暖杏手账 · 斜贴纸胶带",
      signatureLayout: "liangliang",
      palette: {
        bg: "#f6ebdb",
        cardBg: "#fff6ea",
        cardBgAlt: "#fae9d2",
        border: "#e5cba7",
        accent: "#d9823c",
        softAccent: "#f9dfc2",
        ink: "#4b3526",
        muted: "#9a7e64",
        stampColor: "#c96f2e",
        tapeColor: "#f7cfa0",
        tapeStripe: "#e39c57"
      },
      portraitSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
        <ellipse cx="60" cy="107" rx="34" ry="7" fill="#e6d2ba" opacity="0.7"/>
        <polygon points="33,50 28,22 50,37" fill="#e09a52" stroke="#66442d" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="35,45 32,29 45,39" fill="#f5d1a9"/>
        <polygon points="87,50 92,22 70,37" fill="#e09a52" stroke="#66442d" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="85,45 88,29 75,39" fill="#f5d1a9"/>
        <path d="M32 99 C32 74 44 66 60 66 C76 66 88 74 88 99 Z" fill="#e29f58" stroke="#66442d" stroke-width="2.6"/>
        <ellipse cx="60" cy="91" rx="16" ry="11" fill="#fff5e6"/>
        <path d="M39 76 Q60 85 81 76" fill="none" stroke="#c84c3c" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="60" cy="84" r="5" fill="#f1c557" stroke="#66442d" stroke-width="1.8"/>
        <ellipse cx="60" cy="58" rx="31" ry="25" fill="#e29f58" stroke="#66442d" stroke-width="2.6"/>
        <path d="M33 62 Q47 54 60 61 Q73 54 87 62 Q86 81 60 82 Q34 81 33 62 Z" fill="#fff6e8"/>
        <ellipse cx="47" cy="48" rx="4" ry="2.2" fill="#fff6e8" opacity="0.9"/>
        <ellipse cx="73" cy="48" rx="4" ry="2.2" fill="#fff6e8" opacity="0.9"/>
        <circle cx="48" cy="56" r="3.1" fill="#433022"/>
        <circle cx="72" cy="56" r="3.1" fill="#433022"/>
        <circle cx="49" cy="55" r="1.1" fill="#ffffff"/>
        <circle cx="73" cy="55" r="1.1" fill="#ffffff"/>
        <ellipse cx="60" cy="63" rx="4.5" ry="3.2" fill="#4b3526"/>
        <path d="M60 66 L60 69 M53 70 Q57 75 60 69 Q63 75 67 70" fill="none" stroke="#66442d" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="40" cy="65" rx="5.2" ry="2.8" fill="#f2a991" opacity="0.55"/>
        <ellipse cx="80" cy="65" rx="5.2" ry="2.8" fill="#f2a991" opacity="0.55"/>
        <circle cx="98" cy="24" r="6" fill="#f5c65b" opacity="0.9"/>
      </svg>`,
      badgeSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#fae6c8" stroke="#e4be8b" stroke-width="2"/>
        <polygon points="14,22 12,11 20,17" fill="#e09a52" stroke="#66442d" stroke-width="1.6" stroke-linejoin="round"/>
        <polygon points="34,22 36,11 28,17" fill="#e09a52" stroke="#66442d" stroke-width="1.6" stroke-linejoin="round"/>
        <ellipse cx="24" cy="26" rx="12.5" ry="10.5" fill="#e29f58" stroke="#66442d" stroke-width="1.6"/>
        <path d="M13 28 Q19 24 24 27 Q29 24 35 28 Q34 35.5 24 36 Q14 35.5 13 28 Z" fill="#fff6e8"/>
        <circle cx="19.5" cy="25" r="1.5" fill="#433022"/>
        <circle cx="28.5" cy="25" r="1.5" fill="#433022"/>
        <ellipse cx="24" cy="28.2" rx="2" ry="1.4" fill="#4b3526"/>
        <path d="M21.5 31 Q24 33.2 26.5 31" fill="none" stroke="#66442d" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`,
      cornerMotifSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
        <circle cx="42" cy="22" r="9" fill="#f3c563" opacity="0.8"/>
        <line x1="42" y1="7" x2="42" y2="11" stroke="#e5a24a" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="42" y1="33" x2="42" y2="37" stroke="#e5a24a" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="27" y1="22" x2="31" y2="22" stroke="#e5a24a" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="53" y1="22" x2="57" y2="22" stroke="#e5a24a" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M14 48 C14 44 20 44 20 48 L34 48 C34 44 40 44 40 48 C40 52 34 52 34 52 L20 52 C20 52 14 52 14 48 Z" fill="#ebd6ba" stroke="#cfa97c" stroke-width="1.5"/>
      </svg>`
    },
    {
      id: "kaka",
      name: "Kaka",
      species: "抹茶小蛙",
      tagline: "听着雨声发呆，也是一件正经事",
      signatureLabel: "植物票券 · 绿意角标",
      signatureLayout: "kaka",
      palette: {
        bg: "#e9f1e2",
        cardBg: "#f3f8ee",
        cardBgAlt: "#e6f0dc",
        border: "#c2d4b4",
        accent: "#5e8f54",
        softAccent: "#d4e6c7",
        ink: "#30412c",
        muted: "#6f866a",
        stampColor: "#4f7d47",
        tapeColor: "#c8dfb8",
        tapeStripe: "#9fc08b"
      },
      portraitSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
        <ellipse cx="60" cy="107" rx="34" ry="7" fill="#c7d8bc" opacity="0.75"/>
        <circle cx="42" cy="40" r="12" fill="#9bc27c" stroke="#48613d" stroke-width="2.6"/>
        <circle cx="78" cy="40" r="12" fill="#9bc27c" stroke="#48613d" stroke-width="2.6"/>
        <circle cx="42" cy="40" r="5" fill="#32422b"/>
        <circle cx="78" cy="40" r="5" fill="#32422b"/>
        <circle cx="43.5" cy="38.5" r="1.8" fill="#ffffff"/>
        <circle cx="79.5" cy="38.5" r="1.8" fill="#ffffff"/>
        <path d="M32 99 C32 76 44 68 60 68 C76 68 88 76 88 99 Z" fill="#9bc27c" stroke="#48613d" stroke-width="2.6"/>
        <ellipse cx="60" cy="91" rx="18" ry="12" fill="#eef4df"/>
        <ellipse cx="60" cy="61" rx="33" ry="22" fill="#9bc27c" stroke="#48613d" stroke-width="2.6"/>
        <ellipse cx="38" cy="63" rx="6" ry="3.5" fill="#efada4" opacity="0.7"/>
        <ellipse cx="82" cy="63" rx="6" ry="3.5" fill="#efada4" opacity="0.7"/>
        <path d="M46 65 Q60 74 74 65" fill="none" stroke="#48613d" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M56 39 Q62 24 72 28 Q67 39 56 39 Z" fill="#6d9d57" stroke="#48613d" stroke-width="2"/>
        <circle cx="24" cy="34" r="3" fill="#9ec6d8"/>
        <path d="M24 27 L27 33 A3 3 0 1 1 21 33 Z" fill="#9ec6d8"/>
      </svg>`,
      badgeSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#dfecd4" stroke="#b5cf9f" stroke-width="2"/>
        <circle cx="17.5" cy="18.5" r="5" fill="#9bc27c" stroke="#48613d" stroke-width="1.6"/>
        <circle cx="30.5" cy="18.5" r="5" fill="#9bc27c" stroke="#48613d" stroke-width="1.6"/>
        <ellipse cx="24" cy="28" rx="13" ry="9.5" fill="#9bc27c" stroke="#48613d" stroke-width="1.6"/>
        <circle cx="17.5" cy="18.5" r="2.1" fill="#32422b"/>
        <circle cx="30.5" cy="18.5" r="2.1" fill="#32422b"/>
        <ellipse cx="15" cy="29" rx="2.4" ry="1.4" fill="#efada4" opacity="0.75"/>
        <ellipse cx="33" cy="29" rx="2.4" ry="1.4" fill="#efada4" opacity="0.75"/>
        <path d="M19 30 Q24 34 29 30" fill="none" stroke="#48613d" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
      cornerMotifSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
        <circle cx="32" cy="22" r="7" fill="#98be7b" opacity="0.75"/>
        <circle cx="22" cy="30" r="7" fill="#98be7b" opacity="0.75"/>
        <circle cx="42" cy="30" r="7" fill="#98be7b" opacity="0.75"/>
        <circle cx="32" cy="38" r="7" fill="#98be7b" opacity="0.75"/>
        <path d="M32 36 Q32 48 40 56" fill="none" stroke="#6d9254" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "迈尔斯",
      name: "迈尔斯",
      species: "森系小鹿",
      tagline: "收集秋天的落叶和旧书页的香气",
      signatureLabel: "牛皮信笺 · 齿边邮票框",
      signatureLayout: "myles",
      palette: {
        bg: "#f1e8dc",
        cardBg: "#f9f2e9",
        cardBgAlt: "#efe2d2",
        border: "#d5bca0",
        accent: "#8f623d",
        softAccent: "#e6d2bc",
        ink: "#433126",
        muted: "#8c725a",
        stampColor: "#8c5732",
        tapeColor: "#dfcab2",
        tapeStripe: "#c4a382"
      },
      portraitSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
        <ellipse cx="60" cy="107" rx="34" ry="7" fill="#dbc9b3" opacity="0.75"/>
        <path d="M46 39 L40 20 M40 29 L33 25 M43 24 L48 19" fill="none" stroke="#6e4d35" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M74 39 L80 20 M80 29 L87 25 M77 24 L72 19" fill="none" stroke="#6e4d35" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="33" cy="48" rx="11" ry="6.5" transform="rotate(-24 33 48)" fill="#bc8d64" stroke="#5b3f2b" stroke-width="2.4"/>
        <ellipse cx="87" cy="48" rx="11" ry="6.5" transform="rotate(24 87 48)" fill="#bc8d64" stroke="#5b3f2b" stroke-width="2.4"/>
        <path d="M35 99 C35 76 46 68 60 68 C74 68 85 76 85 99 Z" fill="#bc8d64" stroke="#5b3f2b" stroke-width="2.5"/>
        <path d="M38 78 Q60 88 82 78 L84 87 Q60 96 36 87 Z" fill="#6f8769" stroke="#475942" stroke-width="1.8"/>
        <ellipse cx="60" cy="60" rx="28" ry="23" fill="#c7986f" stroke="#5b3f2b" stroke-width="2.5"/>
        <circle cx="49" cy="47" r="2.2" fill="#f4dfc8"/>
        <circle cx="71" cy="47" r="2.2" fill="#f4dfc8"/>
        <circle cx="60" cy="43" r="2" fill="#f4dfc8"/>
        <ellipse cx="60" cy="68" rx="13" ry="10" fill="#f4e6d5"/>
        <circle cx="48" cy="58" r="2.8" fill="#3f2c20"/>
        <circle cx="72" cy="58" r="2.8" fill="#3f2c20"/>
        <circle cx="49" cy="57" r="1" fill="#ffffff"/>
        <circle cx="73" cy="57" r="1" fill="#ffffff"/>
        <ellipse cx="60" cy="65" rx="4.2" ry="2.8" fill="#523726"/>
        <path d="M60 67.5 L60 70 M55 71 Q60 75 65 71" fill="none" stroke="#5b3f2b" stroke-width="1.9" stroke-linecap="round"/>
      </svg>`,
      badgeSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#efe1cf" stroke="#d2b596" stroke-width="2"/>
        <path d="M18 17 L16 10 M16 14 L13 12" fill="none" stroke="#6e4d35" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M30 17 L32 10 M32 14 L35 12" fill="none" stroke="#6e4d35" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse cx="12" cy="23" rx="4.5" ry="2.6" transform="rotate(-22 12 23)" fill="#bc8d64" stroke="#5b3f2b" stroke-width="1.4"/>
        <ellipse cx="36" cy="23" rx="4.5" ry="2.6" transform="rotate(22 36 23)" fill="#bc8d64" stroke="#5b3f2b" stroke-width="1.4"/>
        <ellipse cx="24" cy="27" rx="11.5" ry="9.8" fill="#c7986f" stroke="#5b3f2b" stroke-width="1.6"/>
        <ellipse cx="24" cy="30.5" rx="5.5" ry="4.2" fill="#f4e6d5"/>
        <circle cx="19.5" cy="25.5" r="1.4" fill="#3f2c20"/>
        <circle cx="28.5" cy="25.5" r="1.4" fill="#3f2c20"/>
        <ellipse cx="24" cy="29.2" rx="1.8" ry="1.2" fill="#523726"/>
      </svg>`,
      cornerMotifSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
        <path d="M18 46 Q20 20 48 16 Q44 44 18 46 Z" fill="#c79563" opacity="0.7"/>
        <path d="M16 48 Q32 32 48 16" fill="none" stroke="#8a5e36" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="18" cy="22" r="2.2" fill="#b47e4f" opacity="0.7"/>
        <circle cx="46" cy="44" r="2.2" fill="#b47e4f" opacity="0.7"/>
      </svg>`
    },
    {
      id: "路易",
      name: "路易",
      species: "冬日雪人",
      tagline: "在安静的蓝白色清晨写一封信",
      signatureLabel: "冬日信纸 · 双线窗框与雪花",
      signatureLayout: "louis",
      palette: {
        bg: "#e7eff3",
        cardBg: "#f2f7f9",
        cardBgAlt: "#e4eef2",
        border: "#b8cdd8",
        accent: "#5b869e",
        softAccent: "#d3e4ec",
        ink: "#2d3f4a",
        muted: "#6d8491",
        stampColor: "#4f7c96",
        tapeColor: "#c9dee8",
        tapeStripe: "#96b9cb"
      },
      portraitSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
        <ellipse cx="60" cy="107" rx="34" ry="7" fill="#c6d8e2" opacity="0.8"/>
        <ellipse cx="60" cy="87" rx="28" ry="20" fill="#ffffff" stroke="#5d7887" stroke-width="2.5"/>
        <circle cx="60" cy="84" r="3" fill="#5d7887"/>
        <circle cx="60" cy="94" r="3" fill="#5d7887"/>
        <path d="M35 67 Q60 77 85 67 L84 76 Q60 85 36 76 Z" fill="#c7645c" stroke="#5d7887" stroke-width="1.8"/>
        <path d="M71 73 L75 94 L66 96 L64 75 Z" fill="#c7645c" stroke="#5d7887" stroke-width="1.8"/>
        <ellipse cx="60" cy="54" rx="23" ry="20" fill="#ffffff" stroke="#5d7887" stroke-width="2.5"/>
        <path d="M40 42 Q60 22 80 42 Z" fill="#6d92a8" stroke="#486373" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="37" y="40" width="46" height="8" rx="4" fill="#dfecf2" stroke="#486373" stroke-width="2"/>
        <circle cx="60" cy="24" r="6" fill="#dfecf2" stroke="#486373" stroke-width="2"/>
        <circle cx="51" cy="54" r="2.7" fill="#324652"/>
        <circle cx="69" cy="54" r="2.7" fill="#324652"/>
        <polygon points="60,57 74,60 60,63" fill="#e58c4e" stroke="#6f482b" stroke-width="1.5" stroke-linejoin="round"/>
        <ellipse cx="44" cy="60" rx="4.5" ry="2.6" fill="#e6b8bc" opacity="0.65"/>
        <ellipse cx="76" cy="60" rx="4.5" ry="2.6" fill="#e6b8bc" opacity="0.65"/>
        <line x1="22" y1="30" x2="22" y2="42" stroke="#8fb3c6" stroke-width="2" stroke-linecap="round"/>
        <line x1="16" y1="36" x2="28" y2="36" stroke="#8fb3c6" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
      badgeSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#e2edf2" stroke="#b3cbd8" stroke-width="2"/>
        <ellipse cx="24" cy="29" rx="11" ry="9.5" fill="#ffffff" stroke="#5d7887" stroke-width="1.6"/>
        <path d="M14 21 Q24 11 34 21 Z" fill="#6d92a8" stroke="#486373" stroke-width="1.4" stroke-linejoin="round"/>
        <rect x="13" y="20" width="22" height="4" rx="2" fill="#dfecf2" stroke="#486373" stroke-width="1.4"/>
        <circle cx="24" cy="11.5" r="2.6" fill="#dfecf2" stroke="#486373" stroke-width="1.4"/>
        <circle cx="20" cy="28" r="1.4" fill="#324652"/>
        <circle cx="28" cy="28" r="1.4" fill="#324652"/>
        <polygon points="24,29.5 30,31 24,32.5" fill="#e58c4e"/>
      </svg>`,
      cornerMotifSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
        <g stroke="#8db4c9" stroke-width="2" stroke-linecap="round" opacity="0.8">
          <line x1="36" y1="12" x2="36" y2="44"/>
          <line x1="20" y1="28" x2="52" y2="28"/>
          <line x1="25" y1="17" x2="47" y2="39"/>
          <line x1="47" y1="17" x2="25" y2="39"/>
        </g>
        <circle cx="18" cy="48" r="3" fill="#b4d0df" opacity="0.8"/>
      </svg>`
    },
    {
      id: "老师傅",
      name: "老师傅",
      species: "淡定熊猫",
      tagline: "泡一壶好茶，慢一点也没关系",
      signatureLabel: "宣纸留白 · 朱红印章与翠竹",
      signatureLayout: "master",
      palette: {
        bg: "#efebe3",
        cardBg: "#faf7f0",
        cardBgAlt: "#f1ece1",
        border: "#d8cfbe",
        accent: "#b5483a",
        softAccent: "#e6e0d4",
        ink: "#322e2a",
        muted: "#827a6e",
        stampColor: "#b5483a",
        tapeColor: "#ddd5c7",
        tapeStripe: "#bdb3a1"
      },
      portraitSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
        <ellipse cx="60" cy="107" rx="34" ry="7" fill="#d9d1c2" opacity="0.75"/>
        <circle cx="36" cy="37" r="10.5" fill="#3a3531"/>
        <circle cx="84" cy="37" r="10.5" fill="#3a3531"/>
        <path d="M32 99 C32 76 44 68 60 68 C76 68 88 76 88 99 Z" fill="#fffdf9" stroke="#3a3531" stroke-width="2.5"/>
        <path d="M34 84 C34 72 44 68 60 68 C76 68 86 72 86 84 L80 86 C70 79 50 79 40 86 Z" fill="#3a3531"/>
        <ellipse cx="60" cy="57" rx="30" ry="24" fill="#fffdf9" stroke="#3a3531" stroke-width="2.5"/>
        <ellipse cx="46" cy="56" rx="8.5" ry="6.5" transform="rotate(-14 46 56)" fill="#3a3531"/>
        <ellipse cx="74" cy="56" rx="8.5" ry="6.5" transform="rotate(14 74 56)" fill="#3a3531"/>
        <line x1="42" y1="56" x2="50" y2="56" stroke="#fffdf9" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="70" y1="56" x2="78" y2="56" stroke="#fffdf9" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="60" cy="63" rx="4.2" ry="2.8" fill="#3a3531"/>
        <path d="M55 69 Q60 72 65 69" fill="none" stroke="#3a3531" stroke-width="2" stroke-linecap="round"/>
        <path d="M46 73 Q53 77 60 73 Q67 77 74 73" fill="none" stroke="#857d72" stroke-width="2" stroke-linecap="round"/>
        <rect x="82" y="79" width="16" height="14" rx="4" fill="#d9cbb3" stroke="#5e5244" stroke-width="1.8"/>
        <path d="M87 74 Q89 69 87 65 M93 74 Q95 69 93 65" fill="none" stroke="#9e9588" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
      badgeSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#efeae0" stroke="#cfc6b5" stroke-width="2"/>
        <circle cx="14.5" cy="17" r="4.5" fill="#3a3531"/>
        <circle cx="33.5" cy="17" r="4.5" fill="#3a3531"/>
        <ellipse cx="24" cy="26" rx="12.5" ry="10.2" fill="#fffdf9" stroke="#3a3531" stroke-width="1.6"/>
        <ellipse cx="18.2" cy="25.5" rx="3.4" ry="2.7" transform="rotate(-14 18.2 25.5)" fill="#3a3531"/>
        <ellipse cx="29.8" cy="25.5" rx="3.4" ry="2.7" transform="rotate(14 29.8 25.5)" fill="#3a3531"/>
        <circle cx="18.5" cy="25.2" r="0.9" fill="#ffffff"/>
        <circle cx="29.5" cy="25.2" r="0.9" fill="#ffffff"/>
        <ellipse cx="24" cy="28.8" rx="1.8" ry="1.2" fill="#3a3531"/>
      </svg>`,
      cornerMotifSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
        <line x1="46" y1="6" x2="46" y2="56" stroke="#7d9471" stroke-width="3" opacity="0.65"/>
        <path d="M46 24 Q34 18 28 12 Q36 26 46 24 Z" fill="#7d9471" opacity="0.65"/>
        <path d="M46 38 Q30 34 22 40 Q34 44 46 38 Z" fill="#7d9471" opacity="0.55"/>
        <rect x="14" y="16" width="10" height="10" rx="2" fill="#b5483a" opacity="0.75"/>
      </svg>`
    },
    {
      id: "拉尔夫",
      name: "拉尔夫",
      species: "邮差猎犬",
      tagline: "把今天的小故事寄往明天的自己",
      signatureLabel: "航空明信片 · 红蓝斜条与邮戳",
      signatureLayout: "ralph",
      palette: {
        bg: "#f2eae8",
        cardBg: "#fcf6f4",
        cardBgAlt: "#f5e9e6",
        border: "#dcbfb9",
        accent: "#b85549",
        softAccent: "#ecd6d1",
        ink: "#422e2b",
        muted: "#92736d",
        stampColor: "#466f92",
        tapeColor: "#e6c7c1",
        tapeStripe: "#c8776c"
      },
      portraitSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
        <ellipse cx="60" cy="107" rx="34" ry="7" fill="#dfcbc7" opacity="0.75"/>
        <ellipse cx="29" cy="61" rx="11" ry="20" transform="rotate(14 29 61)" fill="#a86d55" stroke="#53362c" stroke-width="2.5"/>
        <ellipse cx="91" cy="61" rx="11" ry="20" transform="rotate(-14 91 61)" fill="#a86d55" stroke="#53362c" stroke-width="2.5"/>
        <path d="M33 99 C33 76 44 68 60 68 C76 68 87 76 87 99 Z" fill="#4f6f8c" stroke="#364b5e" stroke-width="2.5"/>
        <path d="M46 70 L60 81 L74 70" fill="#f7efe9" stroke="#364b5e" stroke-width="1.8"/>
        <rect x="64" y="83" width="16" height="12" rx="2" fill="#e6cfa9" stroke="#6c5338" stroke-width="1.8"/>
        <path d="M64 83 L72 90 L80 83" fill="none" stroke="#6c5338" stroke-width="1.6"/>
        <ellipse cx="60" cy="56" rx="28" ry="23" fill="#c98e73" stroke="#53362c" stroke-width="2.5"/>
        <path d="M39 40 L81 40 L76 30 L44 30 Z" fill="#4f6f8c" stroke="#364b5e" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="35" y="39" width="50" height="5.5" rx="2.5" fill="#324659"/>
        <circle cx="60" cy="35" r="2.8" fill="#f0c766"/>
        <ellipse cx="60" cy="66" rx="13" ry="10" fill="#f8ebe3"/>
        <circle cx="48" cy="55" r="2.8" fill="#3f2720"/>
        <circle cx="72" cy="55" r="2.8" fill="#3f2720"/>
        <circle cx="49" cy="54" r="1" fill="#ffffff"/>
        <circle cx="73" cy="54" r="1" fill="#ffffff"/>
        <ellipse cx="60" cy="63" rx="4.4" ry="3" fill="#472d25"/>
        <path d="M60 66 L60 69 M54 70 Q60 74 66 70" fill="none" stroke="#53362c" stroke-width="1.9" stroke-linecap="round"/>
      </svg>`,
      badgeSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#f2e3df" stroke="#dbb9b2" stroke-width="2"/>
        <ellipse cx="11.5" cy="27" rx="4.5" ry="8" transform="rotate(14 11.5 27)" fill="#a86d55" stroke="#53362c" stroke-width="1.4"/>
        <ellipse cx="36.5" cy="27" rx="4.5" ry="8" transform="rotate(-14 36.5 27)" fill="#a86d55" stroke="#53362c" stroke-width="1.4"/>
        <ellipse cx="24" cy="27" rx="11.5" ry="9.5" fill="#c98e73" stroke="#53362c" stroke-width="1.6"/>
        <path d="M15 20 L33 20 L30 14 L18 14 Z" fill="#4f6f8c" stroke="#364b5e" stroke-width="1.4" stroke-linejoin="round"/>
        <rect x="13" y="19" width="22" height="2.8" rx="1.4" fill="#324659"/>
        <ellipse cx="24" cy="30.5" rx="5.5" ry="4" fill="#f8ebe3"/>
        <circle cx="19.5" cy="25.5" r="1.4" fill="#3f2720"/>
        <circle cx="28.5" cy="25.5" r="1.4" fill="#3f2720"/>
        <ellipse cx="24" cy="29" rx="1.9" ry="1.2" fill="#472d25"/>
      </svg>`,
      cornerMotifSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
        <polygon points="32,12 37,24 50,25 40,33 43,46 32,39 21,46 24,33 14,25 27,24" fill="#d97b6f" opacity="0.55"/>
        <circle cx="32" cy="30" r="19" fill="none" stroke="#4f6f8c" stroke-width="2" stroke-dasharray="4 3" opacity="0.6"/>
      </svg>`
    }
  ];

  const LEGACY_MAP = {
    tsuki: "tsuki",
    Tsuki: "tsuki",
    TSUKI: "tsuki",
    "亮亮": "亮亮",
    kaka: "kaka",
    Kaka: "kaka",
    KAKA: "kaka",
    "迈尔斯": "迈尔斯",
    "路易": "路易",
    "老师傅": "老师傅",
    "拉尔夫": "拉尔夫"
  };

  function normalizeAnimalId(id) {
    if (!id) return "tsuki";
    const key = String(id).trim();
    if (LEGACY_MAP[key]) return LEGACY_MAP[key];
    const lower = key.toLowerCase();
    const found = ANIMALS.find(
      (a) => a.id.toLowerCase() === lower || a.name.toLowerCase() === lower
    );
    return found ? found.id : "tsuki";
  }

  function getAnimal(id) {
    const norm = normalizeAnimalId(id);
    return ANIMALS.find((a) => a.id === norm) || ANIMALS[0];
  }

  global.LittleDaysAnimals = {
    ANIMALS,
    normalizeAnimalId,
    getAnimal
  };
})(window);
