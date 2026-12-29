import SwiftUI

enum AnimalKind: String, CaseIterable, Identifiable {
    case tsuki = "tsuki"
    case liangliang = "亮亮"
    case kaka = "kaka"
    case myles = "迈尔斯"
    case louis = "路易"
    case master = "老师傅"
    case ralph = "拉尔夫"

    var id: String { rawValue }

    static func from(_ raw: String) -> AnimalKind {
        let lower = raw.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if lower == "tsuki" { return .tsuki }
        if lower == "kaka" { return .kaka }
        return AnimalKind(rawValue: raw) ?? .tsuki
    }

    var displayName: String {
        switch self {
        case .tsuki: return "Tsuki"
        case .liangliang: return "亮亮"
        case .kaka: return "Kaka"
        case .myles: return "迈尔斯"
        case .louis: return "路易"
        case .master: return "老师傅"
        case .ralph: return "拉尔夫"
        }
    }

    var species: String {
        switch self {
        case .tsuki: return "奶油白兔"
        case .liangliang: return "暖阳柴犬"
        case .kaka: return "抹茶小蛙"
        case .myles: return "森系小鹿"
        case .louis: return "冬日雪人"
        case .master: return "淡定熊猫"
        case .ralph: return "邮差猎犬"
        }
    }

    var signatureLabel: String {
        switch self {
        case .tsuki: return "奶油纸胶带 · 肉垫虚线框"
        case .liangliang: return "暖杏手账 · 斜贴纸胶带"
        case .kaka: return "植物票券 · 绿意角标"
        case .myles: return "牛皮信笺 · 齿边邮票框"
        case .louis: return "冬日信纸 · 双线窗框"
        case .master: return "宣纸留白 · 朱红印章"
        case .ralph: return "航空明信片 · 红蓝斜条"
        }
    }

    var cardBackground: Color {
        switch self {
        case .tsuki: return Color(red: 1.0, green: 0.98, blue: 0.94)
        case .liangliang: return Color(red: 1.0, green: 0.96, blue: 0.92)
        case .kaka: return Color(red: 0.95, green: 0.97, blue: 0.93)
        case .myles: return Color(red: 0.98, green: 0.95, blue: 0.91)
        case .louis: return Color(red: 0.95, green: 0.97, blue: 0.98)
        case .master: return Color(red: 0.98, green: 0.97, blue: 0.94)
        case .ralph: return Color(red: 0.99, green: 0.96, blue: 0.96)
        }
    }

    var borderColor: Color {
        switch self {
        case .tsuki: return Color(red: 0.90, green: 0.83, blue: 0.70)
        case .liangliang: return Color(red: 0.90, green: 0.80, blue: 0.65)
        case .kaka: return Color(red: 0.76, green: 0.83, blue: 0.71)
        case .myles: return Color(red: 0.84, green: 0.74, blue: 0.63)
        case .louis: return Color(red: 0.72, green: 0.80, blue: 0.85)
        case .master: return Color(red: 0.85, green: 0.81, blue: 0.75)
        case .ralph: return Color(red: 0.86, green: 0.75, blue: 0.73)
        }
    }

    var accentColor: Color {
        switch self {
        case .tsuki: return Color(red: 0.84, green: 0.62, blue: 0.32)
        case .liangliang: return Color(red: 0.85, green: 0.51, blue: 0.24)
        case .kaka: return Color(red: 0.37, green: 0.56, blue: 0.33)
        case .myles: return Color(red: 0.56, green: 0.38, blue: 0.24)
        case .louis: return Color(red: 0.36, green: 0.53, blue: 0.62)
        case .master: return Color(red: 0.71, green: 0.28, blue: 0.23)
        case .ralph: return Color(red: 0.72, green: 0.33, blue: 0.29)
        }
    }

    var badgeBackground: Color {
        accentColor.opacity(0.20)
    }

    var inkColor: Color {
        switch self {
        case .kaka: return Color(red: 0.19, green: 0.25, blue: 0.17)
        case .louis: return Color(red: 0.18, green: 0.25, blue: 0.29)
        default: return Color(red: 0.27, green: 0.21, blue: 0.17)
        }
    }

    var mutedColor: Color {
        inkColor.opacity(0.58)
    }
}

enum CardStyleKind: String, CaseIterable, Identifiable {
    case auto = "auto"
    case cream = "cream"
    case lined = "lined"
    case dotted = "dotted"
    case postcard = "postcard"
    case polaroid = "polaroid"
    case memo = "memo"
    case blueprint = "blueprint"

    var id: String { rawValue }

    var label: String {
        switch self {
        case .auto: return "小动物专属排版"
        case .cream: return "奶油纸"
        case .lined: return "横线信纸"
        case .dotted: return "虚线手账"
        case .postcard: return "复古明信片"
        case .polaroid: return "拍立得"
        case .memo: return "便签纸"
        case .blueprint: return "蓝色信纸"
        }
    }
}

enum PhotoLayoutKind: String, CaseIterable, Identifiable {
    case auto = "auto"
    case polaroid = "polaroid"
    case filmstrip = "filmstrip"
    case magazine = "magazine"

    var id: String { rawValue }

    var label: String {
        switch self {
        case .auto: return "智能排版"
        case .polaroid: return "拍立得散落"
        case .filmstrip: return "胶片胶卷"
        case .magazine: return "杂志拼图"
        }
    }
}

enum StickerKind: String, CaseIterable, Identifiable {
    case sun, moon, star, coffee, sakura, clover, cloud, heart, paw, plane, camera, ginkgo

    var id: String { rawValue }

    var label: String {
        switch self {
        case .sun: return "小太阳"
        case .moon: return "弯月"
        case .star: return "星星"
        case .coffee: return "咖啡"
        case .sakura: return "樱花"
        case .clover: return "四叶草"
        case .cloud: return "软云"
        case .heart: return "暖心"
        case .paw: return "肉垫"
        case .plane: return "纸飞机"
        case .camera: return "胶片机"
        case .ginkgo: return "银杏"
        }
    }

    var systemImage: String {
        switch self {
        case .sun: return "sun.max.fill"
        case .moon: return "moon.stars.fill"
        case .star: return "star.fill"
        case .coffee: return "cup.and.saucer.fill"
        case .sakura: return "camera.macro"
        case .clover: return "leaf.fill"
        case .cloud: return "cloud.fill"
        case .heart: return "heart.fill"
        case .paw: return "pawprint.fill"
        case .plane: return "paperplane.fill"
        case .camera: return "camera.fill"
        case .ginkgo: return "leaf.circle.fill"
        }
    }

    var tint: Color {
        switch self {
        case .sun: return .orange
        case .moon: return Color(red: 0.86, green: 0.67, blue: 0.25)
        case .star: return .yellow
        case .coffee: return .brown
        case .sakura: return .pink
        case .clover: return .green
        case .cloud: return Color(red: 0.45, green: 0.68, blue: 0.80)
        case .heart: return Color(red: 0.86, green: 0.42, blue: 0.39)
        case .paw: return Color(red: 0.72, green: 0.50, blue: 0.36)
        case .plane: return Color(red: 0.34, green: 0.51, blue: 0.64)
        case .camera: return .gray
        case .ginkgo: return Color(red: 0.88, green: 0.68, blue: 0.20)
        }
    }
}

struct AnimalIllustrationView: View {
    let animal: AnimalKind
    var size: CGFloat = 44

    var body: some View {
        Canvas { ctx, sz in
            let s = min(sz.width, sz.height)
            let cx = sz.width / 2
            let cy = sz.height / 2

            // Circular badge base
            let badgeRect = CGRect(x: cx - s * 0.46, y: cy - s * 0.46, width: s * 0.92, height: s * 0.92)
            ctx.fill(Path(ellipseIn: badgeRect), with: .color(animal.badgeBackground))
            ctx.stroke(Path(ellipseIn: badgeRect), with: .color(animal.borderColor), lineWidth: s * 0.04)

            let outline = animal.inkColor
            let faceRect = CGRect(x: cx - s * 0.26, y: cy - s * 0.16, width: s * 0.52, height: s * 0.42)

            switch animal {
            case .tsuki:
                let leftEar = CGRect(x: cx - s * 0.22, y: cy - s * 0.39, width: s * 0.15, height: s * 0.30)
                let rightEar = CGRect(x: cx + s * 0.07, y: cy - s * 0.39, width: s * 0.15, height: s * 0.30)
                ctx.fill(Path(ellipseIn: leftEar), with: .color(.white))
                ctx.fill(Path(ellipseIn: rightEar), with: .color(.white))
                ctx.stroke(Path(ellipseIn: leftEar), with: .color(outline), lineWidth: s * 0.03)
                ctx.stroke(Path(ellipseIn: rightEar), with: .color(outline), lineWidth: s * 0.03)
                ctx.fill(Path(ellipseIn: faceRect), with: .color(.white))
                ctx.stroke(Path(ellipseIn: faceRect), with: .color(outline), lineWidth: s * 0.03)
            case .liangliang, .ralph:
                let earColor = animal == .liangliang ? Color(red: 0.88, green: 0.62, blue: 0.34) : Color(red: 0.72, green: 0.48, blue: 0.38)
                var le = Path()
                le.move(to: CGPoint(x: cx - s * 0.22, y: cy - s * 0.08))
                le.addLine(to: CGPoint(x: cx - s * 0.27, y: cy - s * 0.30))
                le.addLine(to: CGPoint(x: cx - s * 0.07, y: cy - s * 0.16))
                le.closeSubpath()
                var re = Path()
                re.move(to: CGPoint(x: cx + s * 0.22, y: cy - s * 0.08))
                re.addLine(to: CGPoint(x: cx + s * 0.27, y: cy - s * 0.30))
                re.addLine(to: CGPoint(x: cx + s * 0.07, y: cy - s * 0.16))
                re.closeSubpath()
                ctx.fill(le, with: .color(earColor))
                ctx.fill(re, with: .color(earColor))
                ctx.fill(Path(ellipseIn: faceRect), with: .color(earColor))
                ctx.stroke(Path(ellipseIn: faceRect), with: .color(outline), lineWidth: s * 0.03)
                let snout = CGRect(x: cx - s * 0.14, y: cy + s * 0.02, width: s * 0.28, height: s * 0.18)
                ctx.fill(Path(ellipseIn: snout), with: .color(Color(red: 1.0, green: 0.96, blue: 0.90)))
            case .kaka:
                let le = CGRect(x: cx - s * 0.24, y: cy - s * 0.26, width: s * 0.18, height: s * 0.18)
                let re = CGRect(x: cx + s * 0.06, y: cy - s * 0.26, width: s * 0.18, height: s * 0.18)
                ctx.fill(Path(ellipseIn: le), with: .color(Color(red: 0.61, green: 0.76, blue: 0.49)))
                ctx.fill(Path(ellipseIn: re), with: .color(Color(red: 0.61, green: 0.76, blue: 0.49)))
                ctx.fill(Path(ellipseIn: faceRect), with: .color(Color(red: 0.61, green: 0.76, blue: 0.49)))
                ctx.stroke(Path(ellipseIn: faceRect), with: .color(outline), lineWidth: s * 0.03)
            case .myles:
                var antler = Path()
                antler.move(to: CGPoint(x: cx - s * 0.13, y: cy - s * 0.16))
                antler.addLine(to: CGPoint(x: cx - s * 0.20, y: cy - s * 0.34))
                antler.move(to: CGPoint(x: cx + s * 0.13, y: cy - s * 0.16))
                antler.addLine(to: CGPoint(x: cx + s * 0.20, y: cy - s * 0.34))
                ctx.stroke(antler, with: .color(outline), lineWidth: s * 0.035)
                ctx.fill(Path(ellipseIn: faceRect), with: .color(Color(red: 0.78, green: 0.60, blue: 0.43)))
                ctx.stroke(Path(ellipseIn: faceRect), with: .color(outline), lineWidth: s * 0.03)
            case .louis:
                ctx.fill(Path(ellipseIn: faceRect), with: .color(.white))
                ctx.stroke(Path(ellipseIn: faceRect), with: .color(outline), lineWidth: s * 0.03)
                var hat = Path()
                hat.move(to: CGPoint(x: cx - s * 0.22, y: cy - s * 0.13))
                hat.addLine(to: CGPoint(x: cx, y: cy - s * 0.36))
                hat.addLine(to: CGPoint(x: cx + s * 0.22, y: cy - s * 0.13))
                hat.closeSubpath()
                ctx.fill(hat, with: .color(Color(red: 0.43, green: 0.57, blue: 0.66)))
            case .master:
                let le = CGRect(x: cx - s * 0.29, y: cy - s * 0.24, width: s * 0.16, height: s * 0.16)
                let re = CGRect(x: cx + s * 0.13, y: cy - s * 0.24, width: s * 0.16, height: s * 0.16)
                ctx.fill(Path(ellipseIn: le), with: .color(outline))
                ctx.fill(Path(ellipseIn: re), with: .color(outline))
                ctx.fill(Path(ellipseIn: faceRect), with: .color(.white))
                ctx.stroke(Path(ellipseIn: faceRect), with: .color(outline), lineWidth: s * 0.03)
            }

            // Eyes
            let eyeY = animal == .kaka ? cy - s * 0.18 : cy
            let eyeR = s * 0.035
            ctx.fill(Path(ellipseIn: CGRect(x: cx - s * 0.12 - eyeR, y: eyeY - eyeR, width: eyeR * 2, height: eyeR * 2)), with: .color(outline))
            ctx.fill(Path(ellipseIn: CGRect(x: cx + s * 0.12 - eyeR, y: eyeY - eyeR, width: eyeR * 2, height: eyeR * 2)), with: .color(outline))

            // Smile or carrot nose
            if animal == .louis {
                var nose = Path()
                nose.move(to: CGPoint(x: cx, y: cy + s * 0.04))
                nose.addLine(to: CGPoint(x: cx + s * 0.13, y: cy + s * 0.07))
                nose.addLine(to: CGPoint(x: cx, y: cy + s * 0.10))
                nose.closeSubpath()
                ctx.fill(nose, with: .color(.orange))
            } else {
                var smile = Path()
                smile.move(to: CGPoint(x: cx - s * 0.07, y: cy + s * 0.10))
                smile.addQuadCurve(to: CGPoint(x: cx + s * 0.07, y: cy + s * 0.10), control: CGPoint(x: cx, y: cy + s * 0.16))
                ctx.stroke(smile, with: .color(outline), lineWidth: s * 0.028)
            }
        }
        .frame(width: size, height: size)
    }
}
