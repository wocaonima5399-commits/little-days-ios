# little days — 小动物日记手账 V4（iPhone / iPad 双版本）

专为 **只有 iPhone / iPad、没有 Mac 电脑** 的使用场景准备，同时交付两套完整方案：
1. **iPhone / iPad 直接可用的原生手感版（PWA / 单文件离线版）**
2. **原生 iOS 17+ SwiftUI 工程 + iPad Swift Playgrounds App 包（`.swiftpm`）+ 云端自动打包 `.ipa` 配置**

---

## 方案一：最省事 — 直接在 iPhone / iPad 上打开（推荐立刻使用）

### A. 单文件离线版（隔空投送 / 微信 / 文件 App 直接开）
- 直接把 [little_days_iphone_standalone.html](little_days_iphone_standalone.html) 发到 iPhone 或 iPad。
- **所有样式、7 只小动物矢量插画、12 张贴纸、排版引擎、导出引擎和 App 图标都已内联进这一个文件**，无需联网即可使用。

### B. PWA「添加到主屏幕」（像原生 App 一样全屏运行）
如果把本项目文件夹上传到任意 HTTPS 静态托管（如 GitHub Pages / Cloudflare Pages / Vercel）：
1. 用 **iPhone / iPad 的 Safari 浏览器**打开网址。
2. 点击底部的 **「分享」按钮**（方框向上箭头）。
3. 选择 **「添加到主屏幕」**，桌面就会出现 **小日子** 专属图标，点开即为全屏无地址栏模式。

### iPhone 专属体验升级
- 底部毛玻璃 **4 Tab 导航栏**（日记 / 日历 / 全部 / 年度特刊），适配刘海屏与底部 Home 条安全区。
- 顶部 **横向滑动小动物切换条**，单手就能换陪伴伙伴。
- 所有输入框字体固定 `16px`，避免 iOS Safari 点击输入时画面乱放大。
- 导出卡片 PNG 或年度特刊长图时，自动弹出 **「高清导出预览弹窗」**：
  - 点击 **「保存到相册 / 分享」**（调用系统分享面板）；
  - 或者 **直接长按图片 → 选择「存储到“照片”」**。
- 右上角 **「⋯」** 按钮可随时导出 / 导入 JSON 备份（数据与原生 iOS 版互通）。

---

## 方案二：在 iPad 上直接运行原生 SwiftUI App（免 Mac！）

如果你手边有 **iPad**：
1. 把 [little_days_ios_swiftpm.zip](little_days_ios_swiftpm.zip) 发到 iPad 并解压，得到 **`LittleDays.swiftpm`**。
2. 在 App Store 下载苹果官方免费的 **Swift Playgrounds**。
3. 在 Swift Playgrounds 中直接打开 `LittleDays.swiftpm`，点击运行即可体验真正的原生 SwiftUI + SwiftData 应用（支持保存到相册、多图拼图、年度特刊导出与 JSON 备份）。

---

## 方案三：没有 Mac 也能打包原生 iPhone `.ipa` 安装包

项目已内置：
- `ios/Info.plist`（含相册读写权限说明）
- `ios/Assets.xcassets`（含 1024×1024 专属 Tsuki App 图标）
- `ios/project.yml`（XcodeGen 工程配置）
- `.github/workflows/build-ios-ipa.yml`（GitHub Actions macOS 云端构建工作流）

把整个文件夹推送到你的 GitHub 仓库后，在 **Actions** 页面运行 `Build iOS Unsigned IPA`，即可自动生成 **`LittleDays-unsigned.ipa`**，再配合 AltStore / SideStore / Sideloadly 等工具即可安装到 iPhone。

---

## 文件清单
- `index.html` / `styles.css` / `manifest.json` / `sw.js` / `icons/` / `js/`：iOS PWA 完整源码
- `little_days_iphone_standalone.html`：单文件离线版 HTML（发到手机直接用）
- `ios/`：完整原生 iOS 17+ SwiftUI 工程文件（10 个 `.swift` 文件 + `Info.plist` + `Assets.xcassets` + `project.yml`）
- `ios/LittleDays.swiftpm/`：iPad Swift Playgrounds App 包
- `little_days_ios_swiftpm.zip`：可直接传到 iPad 的 Swift Playgrounds 压缩包
- `little_days_v4.zip`：完整项目归档包
