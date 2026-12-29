import SwiftUI
import UIKit

struct DiaryCardView: View {
    let entry: DiaryEntry
    var showActions: Bool = true
    var onEdit: (() -> Void)? = nil
    var onExport: (() -> Void)? = nil
    var onDelete: (() -> Void)? = nil

    private var animal: AnimalKind { entry.animal }
    private var isSignature: Bool { entry.resolvedCardStyle == .auto }

    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            VStack(alignment: .leading, spacing: 12) {
                headerRow
                if !entry.title.isEmpty {
                    Text(entry.title)
                        .font(.system(size: 19, weight: .bold, design: .serif))
                        .foregroundStyle(animal.inkColor)
                }
                if !entry.text.isEmpty {
                    Text(entry.text)
                        .font(.system(size: entry.wordCount <= 42 ? 18 : 16, design: .serif))
                        .lineSpacing(7)
                        .foregroundStyle(animal.inkColor)
                        .frame(maxWidth: .infinity, alignment: .leading)
                }
                photoGrid
                stickerRow
                footerRow
            }
            .padding(20)
            .padding(.top, effectivePaddingTop)

            AnimalIllustrationView(animal: animal, size: 68)
                .padding(.trailing, 10)
                .padding(.bottom, 8)
                .opacity(0.92)
        }
        .background(cardBackground)
        .overlay(alignment: .top) { topDecoration }
        .overlay(alignment: .topTrailing) { cornerDecoration }
        .overlay { innerFrameOverlay }
        .clipShape(RoundedRectangle(cornerRadius: cornerRadius))
        .overlay {
            RoundedRectangle(cornerRadius: cornerRadius)
                .strokeBorder(
                    animal.borderColor,
                    style: StrokeStyle(
                        lineWidth: 1.5,
                        dash: isDashed ? [8, 6] : []
                    )
                )
        }
        .shadow(color: .black.opacity(0.06), radius: 10, y: 4)
    }

    private var cornerRadius: CGFloat {
        switch entry.resolvedCardStyle {
        case .postcard, .blueprint: return 8
        case .auto where animal == .ralph: return 8
        default: return 20
        }
    }

    private var isDashed: Bool {
        entry.resolvedCardStyle == .dotted || (isSignature && animal == .tsuki)
    }

    private var effectivePaddingTop: CGFloat {
        if entry.resolvedCardStyle == .postcard || (isSignature && animal == .ralph) {
            return 14
        }
        if isSignature && animal == .kaka {
            return 12
        }
        return 0
    }

    @ViewBuilder
    private var cardBackground: some View {
        switch entry.resolvedCardStyle {
        case .lined:
            ZStack {
                Color(red: 1.0, green: 0.996, blue: 0.98)
                Canvas { ctx, size in
                    var y: CGFloat = 52
                    while y < size.height - 16 {
                        var line = Path()
                        line.move(to: CGPoint(x: 18, y: y))
                        line.addLine(to: CGPoint(x: size.width - 18, y: y))
                        ctx.stroke(line, with: .color(Color(red: 0.85, green: 0.84, blue: 0.90).opacity(0.7)), lineWidth: 1)
                        y += 28
                    }
                    var margin = Path()
                    margin.move(to: CGPoint(x: 34, y: 0))
                    margin.addLine(to: CGPoint(x: 34, y: size.height))
                    ctx.stroke(margin, with: .color(Color(red: 0.91, green: 0.72, blue: 0.70).opacity(0.65)), lineWidth: 1)
                }
            }
        case .blueprint:
            ZStack {
                Color(red: 0.93, green: 0.96, blue: 0.97)
                Canvas { ctx, size in
                    let step: CGFloat = 22
                    var x: CGFloat = step
                    while x < size.width {
                        var p = Path()
                        p.move(to: CGPoint(x: x, y: 0))
                        p.addLine(to: CGPoint(x: x, y: size.height))
                        ctx.stroke(p, with: .color(Color(red: 0.50, green: 0.65, blue: 0.74).opacity(0.22)), lineWidth: 0.8)
                        x += step
                    }
                    var y: CGFloat = step
                    while y < size.height {
                        var p = Path()
                        p.move(to: CGPoint(x: 0, y: y))
                        p.addLine(to: CGPoint(x: size.width, y: y))
                        ctx.stroke(p, with: .color(Color(red: 0.50, green: 0.65, blue: 0.74).opacity(0.22)), lineWidth: 0.8)
                        y += step
                    }
                }
            }
        case .memo:
            HStack(spacing: 0) {
                animal.accentColor.opacity(0.72).frame(width: 8)
                Color(red: 1.0, green: 0.97, blue: 0.81)
            }
        case .polaroid:
            Color.white
        case .postcard:
            Color(red: 0.99, green: 0.96, blue: 0.95)
        default:
            animal.cardBackground
        }
    }

    @ViewBuilder
    private var innerFrameOverlay: some View {
        if isSignature && animal == .louis {
            RoundedRectangle(cornerRadius: 14)
                .strokeBorder(animal.borderColor.opacity(0.75), lineWidth: 1)
                .padding(8)
        }
    }

    @ViewBuilder
    private var topDecoration: some View {
        if entry.resolvedCardStyle == .postcard || (isSignature && animal == .ralph) {
            HStack(spacing: 0) {
                ForEach(0..<16, id: \.self) { i in
                    Rectangle()
                        .fill(i.isMultiple(of: 2) ? Color(red: 0.78, green: 0.38, blue: 0.34) : Color(red: 0.33, green: 0.50, blue: 0.63))
                        .opacity(0.75)
                }
            }
            .frame(height: 8)
        } else if entry.resolvedCardStyle == .cream || entry.resolvedCardStyle == .memo || (isSignature && (animal == .tsuki || animal == .liangliang)) {
            RoundedRectangle(cornerRadius: 2)
                .fill(animal.accentColor.opacity(0.38))
                .frame(width: 92, height: 18)
                .rotationEffect(.degrees(-2))
                .offset(y: -7)
        } else if isSignature && animal == .kaka {
            Text(entry.date.formatted(.dateTime.month(.twoDigits).day(.twoDigits)))
                .font(.caption2.bold())
                .foregroundStyle(.white)
                .padding(.horizontal, 12)
                .padding(.vertical, 4)
                .background(animal.accentColor, in: Capsule())
                .offset(x: -110, y: 4)
        }
    }

    @ViewBuilder
    private var cornerDecoration: some View {
        if isSignature && animal == .master {
            Text(entry.mood.isEmpty ? "日常" : String(entry.mood.prefix(2)))
                .font(.system(size: 11, weight: .bold, design: .serif))
                .foregroundStyle(.white)
                .frame(width: 34, height: 34)
                .background(Color(red: 0.71, green: 0.28, blue: 0.23), in: RoundedRectangle(cornerRadius: 5))
                .padding(14)
        } else if isSignature && animal == .myles {
            Text("POST")
                .font(.caption2.bold())
                .foregroundStyle(animal.accentColor)
                .padding(.horizontal, 8)
                .padding(.vertical, 6)
                .overlay(
                    RoundedRectangle(cornerRadius: 3)
                        .strokeBorder(animal.accentColor, style: StrokeStyle(lineWidth: 1, dash: [3, 2]))
                )
                .padding(14)
        } else if entry.resolvedCardStyle == .postcard || (isSignature && animal == .ralph) {
            ZStack {
                Circle()
                    .strokeBorder(animal.accentColor.opacity(0.55), lineWidth: 1.5)
                    .frame(width: 48, height: 48)
                VStack(spacing: 1) {
                    Text("POST")
                        .font(.system(size: 8, weight: .bold))
                    Text(entry.date.formatted(.dateTime.month(.twoDigits).day(.twoDigits)))
                        .font(.system(size: 8))
                }
                .foregroundStyle(animal.accentColor.opacity(0.75))
            }
            .rotationEffect(.degrees(-12))
            .padding(12)
        }
    }

    private var headerRow: some View {
        HStack(spacing: 6) {
            Text(entry.date.formatted(.dateTime.year().month(.twoDigits).day(.twoDigits).hour().minute()))
                .font(.caption)
                .foregroundStyle(animal.mutedColor)
            if !entry.weather.isEmpty {
                pill(entry.weather)
            }
            if !entry.mood.isEmpty {
                pill(entry.mood)
            }
            Spacer()
            Text(animal.displayName)
                .font(.caption.weight(.semibold))
                .foregroundStyle(animal.mutedColor)
        }
        .padding(.bottom, 6)
        .padding(.trailing, 46)
        .overlay(alignment: .bottom) {
            Rectangle().fill(animal.borderColor.opacity(0.45)).frame(height: 1)
        }
    }

    private func pill(_ text: String) -> some View {
        Text(text)
            .font(.caption2.weight(.medium))
            .padding(.horizontal, 8)
            .padding(.vertical, 3)
            .background(animal.accentColor.opacity(0.16), in: Capsule())
            .foregroundStyle(animal.inkColor)
    }

    @ViewBuilder
    private var photoGrid: some View {
        let images = entry.photos.compactMap { UIImage(data: $0) }
        if !images.isEmpty {
            let layout = entry.resolvedPhotoLayout
            if (layout == .magazine || layout == .auto) && images.count == 3 {
                HStack(spacing: 8) {
                    Image(uiImage: images[0])
                        .resizable()
                        .scaledToFill()
                        .frame(maxWidth: .infinity)
                        .frame(height: 186)
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                    VStack(spacing: 8) {
                        Image(uiImage: images[1])
                            .resizable()
                            .scaledToFill()
                            .frame(maxWidth: .infinity)
                            .frame(height: 89)
                            .clipShape(RoundedRectangle(cornerRadius: 10))
                        Image(uiImage: images[2])
                            .resizable()
                            .scaledToFill()
                            .frame(maxWidth: .infinity)
                            .frame(height: 89)
                            .clipShape(RoundedRectangle(cornerRadius: 10))
                    }
                    .frame(maxWidth: .infinity)
                }
                .padding(.trailing, 42)
            } else {
                let isFilm = layout == .filmstrip
                let columns = images.count == 1
                    ? [GridItem(.flexible())]
                    : [GridItem(.flexible(), spacing: 8), GridItem(.flexible(), spacing: 8)]

                VStack(spacing: 6) {
                    if isFilm { filmSprockets }
                    LazyVGrid(columns: columns, spacing: 8) {
                        ForEach(Array(images.enumerated()), id: \.offset) { idx, img in
                            Image(uiImage: img)
                                .resizable()
                                .scaledToFill()
                                .frame(height: images.count == 1 ? 185 : 120)
                                .clipShape(RoundedRectangle(cornerRadius: isFilm ? 4 : 10))
                                .padding(layout == .polaroid ? 6 : 0)
                                .padding(.bottom, layout == .polaroid ? 14 : 0)
                                .background(layout == .polaroid ? Color.white : Color.clear, in: RoundedRectangle(cornerRadius: 4))
                                .rotationEffect(.degrees(layout == .polaroid ? (idx.isMultiple(of: 2) ? -1.8 : 1.8) : 0))
                        }
                    }
                    if isFilm { filmSprockets }
                }
                .padding(isFilm ? 10 : 0)
                .background(isFilm ? Color(red: 0.17, green: 0.15, blue: 0.14) : Color.clear, in: RoundedRectangle(cornerRadius: 10))
                .padding(.trailing, 42)
            }
        }
    }

    private var filmSprockets: some View {
        HStack(spacing: 10) {
            ForEach(0..<8, id: \.self) { _ in
                RoundedRectangle(cornerRadius: 2)
                    .fill(Color(red: 0.95, green: 0.92, blue: 0.88))
                    .frame(height: 6)
            }
        }
    }

    @ViewBuilder
    private var stickerRow: some View {
        let items = entry.stickers.compactMap { StickerKind(rawValue: $0) }
        if !items.isEmpty {
            HStack(spacing: 8) {
                ForEach(items) { sticker in
                    Image(systemName: sticker.systemImage)
                        .font(.body)
                        .foregroundStyle(sticker.tint)
                        .padding(6)
                        .background(Color.white.opacity(0.8), in: Circle())
                }
            }
        }
    }

    private var footerRow: some View {
        HStack(spacing: 8) {
            Text(isSignature ? "专属 · \(animal.signatureLabel)" : entry.resolvedCardStyle.label)
                .font(.caption2)
                .foregroundStyle(animal.mutedColor)

            if showActions {
                if let onEdit {
                    Button("编辑", action: onEdit)
                        .font(.caption.weight(.medium))
                        .padding(.horizontal, 10)
                        .padding(.vertical, 5)
                        .background(animal.accentColor.opacity(0.16), in: Capsule())
                }
                if let onExport {
                    Button(action: onExport) {
                        Label("导出", systemImage: "square.and.arrow.up")
                            .font(.caption.weight(.medium))
                            .padding(.horizontal, 10)
                            .padding(.vertical, 5)
                            .background(animal.accentColor.opacity(0.16), in: Capsule())
                    }
                }
                if let onDelete {
                    Button("删除", role: .destructive, action: onDelete)
                        .font(.caption.weight(.medium))
                        .padding(.horizontal, 10)
                        .padding(.vertical, 5)
                        .background(Color.red.opacity(0.10), in: Capsule())
                }
            }
            Spacer(minLength: 60)
        }
        .buttonStyle(.plain)
    }
}
