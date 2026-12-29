import SwiftUI

struct AnnualSpecialView: View {
    let entries: [DiaryEntry]
    @State private var selectedYear: Int = Calendar.current.component(.year, from: Date())
    @State private var exportItem: ExportPreviewItem? = nil

    private var availableYears: [Int] {
        let years = Set(entries.map { Calendar.current.component(.year, from: $0.date) })
            .union([Calendar.current.component(.year, from: Date())])
        return years.sorted(by: >)
    }

    private var yearEntries: [DiaryEntry] {
        entries.filter { Calendar.current.component(.year, from: $0.date) == selectedYear }
    }

    private var dayCount: Int {
        Set(yearEntries.map { Calendar.current.startOfDay(for: $0.date) }).count
    }

    private var wordCount: Int {
        yearEntries.reduce(0) { $0 + $1.wordCount }
    }

    private var photoCount: Int {
        yearEntries.reduce(0) { $0 + $1.photos.count }
    }

    private var animalBreakdown: [(AnimalKind, Int)] {
        Dictionary(grouping: yearEntries, by: { $0.animal })
            .map { ($0.key, $0.value.count) }
            .sorted { $0.1 > $1.1 }
    }

    private var topAnimal: AnimalKind {
        animalBreakdown.first?.0 ?? .tsuki
    }

    private var moodBreakdown: [(String, Int)] {
        Dictionary(grouping: yearEntries.filter { !$0.mood.isEmpty }, by: { $0.mood })
            .map { ($0.key, $0.value.count) }
            .sorted { $0.1 > $1.1 }
    }

    private var highlights: [DiaryEntry] {
        yearEntries.sorted {
            (($0.photos.isEmpty ? 0 : 200) + $0.wordCount) > (($1.photos.isEmpty ? 0 : 200) + $1.wordCount)
        }.prefix(4).map { $0 }
    }

    var body: some View {
        ScrollView {
            VStack(spacing: 18) {
                HStack {
                    Picker("年份", selection: $selectedYear) {
                        ForEach(availableYears, id: \.self) { year in
                            Text("\(String(year)) 年").tag(year)
                        }
                    }
                    .pickerStyle(.menu)

                    Spacer()

                    Button {
                        if let img = CardExportHelper.renderViewImage(view: magazineContent, width: 420) {
                            exportItem = ExportPreviewItem(title: "\(selectedYear) 年度特刊", image: img)
                        }
                    } label: {
                        Label("导出特刊 PNG", systemImage: "square.and.arrow.up")
                            .font(.subheadline.weight(.semibold))
                            .padding(.horizontal, 14)
                            .padding(.vertical, 8)
                            .background(Color(red: 0.26, green: 0.21, blue: 0.17), in: Capsule())
                            .foregroundStyle(.white)
                    }
                }

                magazineContent
            }
            .padding()
        }
        .background(Color(red: 0.96, green: 0.94, blue: 0.89))
        .sheet(item: $exportItem) { item in
            ExportPreviewSheet(item: item)
        }
    }

    private var magazineContent: some View {
        VStack(spacing: 18) {
            VStack(spacing: 6) {
                Text("LITTLE DAYS · MY YEAR IN LITTLE MOMENTS")
                    .font(.caption2)
                    .tracking(2)
                    .foregroundStyle(.secondary)
                Text("\(String(selectedYear)) 年度特刊")
                    .font(.system(size: 28, weight: .bold, design: .serif))
                Text("这一年共留下 \(yearEntries.count) 段日常，最常陪伴你的是 \(topAnimal.displayName)。")
                    .font(.footnote)
                    .foregroundStyle(.secondary)
            }

            LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                kpiBox(label: "记录天数", value: "\(dayCount)")
                kpiBox(label: "累计字数", value: "\(wordCount)")
                kpiBox(label: "珍藏照片", value: "\(photoCount)")
                VStack(spacing: 6) {
                    AnimalIllustrationView(animal: topAnimal, size: 36)
                    Text("年度伙伴 · \(topAnimal.displayName)")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                .frame(maxWidth: .infinity)
                .padding()
                .background(topAnimal.cardBackground, in: RoundedRectangle(cornerRadius: 16))
            }

            monthChart
            companionsPanel
            moodsPanel
            highlightsPanel
        }
        .padding(20)
        .background(Color(red: 1.0, green: 0.99, blue: 0.96), in: RoundedRectangle(cornerRadius: 24))
        .overlay(RoundedRectangle(cornerRadius: 24).strokeBorder(Color(red: 0.88, green: 0.83, blue: 0.72), lineWidth: 1.5))
    }

    private func kpiBox(label: String, value: String) -> some View {
        VStack(spacing: 6) {
            Text(value)
                .font(.system(size: 28, weight: .bold, design: .serif))
            Text(label)
                .font(.caption)
                .foregroundStyle(.secondary)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(Color(red: 0.98, green: 0.96, blue: 0.90), in: RoundedRectangle(cornerRadius: 16))
    }

    private var monthChart: some View {
        let counts = (1...12).map { m in
            yearEntries.filter { Calendar.current.component(.month, from: $0.date) == m }.count
        }
        let maxCount = max(1, counts.max() ?? 1)
        return VStack(alignment: .leading, spacing: 10) {
            Text("月度记录轨迹")
                .font(.headline)
            HStack(alignment: .bottom, spacing: 6) {
                ForEach(0..<12, id: \.self) { i in
                    VStack(spacing: 4) {
                        RoundedRectangle(cornerRadius: 5)
                            .fill(counts[i] > 0 ? topAnimal.accentColor : Color.secondary.opacity(0.18))
                            .frame(height: max(8, CGFloat(counts[i]) / CGFloat(maxCount) * 86))
                        Text("\(i + 1)")
                            .font(.caption2)
                            .foregroundStyle(.secondary)
                    }
                    .frame(maxWidth: .infinity)
                }
            }
        }
        .padding()
        .background(Color(red: 0.98, green: 0.96, blue: 0.91), in: RoundedRectangle(cornerRadius: 16))
    }

    private var companionsPanel: some View {
        let maxVal = max(1, animalBreakdown.first?.1 ?? 1)
        return VStack(alignment: .leading, spacing: 10) {
            Text("最常陪伴的小动物")
                .font(.headline)
            if animalBreakdown.isEmpty {
                Text("暂无数据").font(.caption).foregroundStyle(.secondary)
            } else {
                ForEach(Array(animalBreakdown.prefix(4)), id: \.0.id) { item in
                    HStack(spacing: 10) {
                        AnimalIllustrationView(animal: item.0, size: 30)
                        Text(item.0.displayName)
                            .font(.subheadline.weight(.medium))
                            .frame(width: 52, alignment: .leading)
                        GeometryReader { geo in
                            RoundedRectangle(cornerRadius: 5)
                                .fill(Color.secondary.opacity(0.14))
                                .overlay(alignment: .leading) {
                                    RoundedRectangle(cornerRadius: 5)
                                        .fill(item.0.accentColor)
                                        .frame(width: max(12, geo.size.width * CGFloat(item.1) / CGFloat(maxVal)))
                                }
                        }
                        .frame(height: 10)
                        Text("\(item.1) 篇")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding()
        .background(Color(red: 0.98, green: 0.96, blue: 0.91), in: RoundedRectangle(cornerRadius: 16))
    }

    private var moodsPanel: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("今年的心情底色")
                .font(.headline)
            if moodBreakdown.isEmpty {
                Text("暂未标记心情").font(.caption).foregroundStyle(.secondary)
            } else {
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 84), spacing: 8)], spacing: 8) {
                    ForEach(Array(moodBreakdown.prefix(6)), id: \.0) { pair in
                        Text("\(pair.0) · \(pair.1)")
                            .font(.caption.weight(.semibold))
                            .padding(.horizontal, 10)
                            .padding(.vertical, 6)
                            .frame(maxWidth: .infinity)
                            .background(Color(red: 0.95, green: 0.90, blue: 0.80), in: Capsule())
                    }
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding()
        .background(Color(red: 0.98, green: 0.96, blue: 0.91), in: RoundedRectangle(cornerRadius: 16))
    }

    private var highlightsPanel: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("年度珍藏片段")
                .font(.headline)
            if highlights.isEmpty {
                Text("这一年还没有记录").font(.caption).foregroundStyle(.secondary)
            } else {
                ForEach(highlights) { entry in
                    HStack(spacing: 10) {
                        AnimalIllustrationView(animal: entry.animal, size: 32)
                        VStack(alignment: .leading, spacing: 2) {
                            Text("\(entry.date.formatted(.dateTime.year().month(.twoDigits).day(.twoDigits))) · \(entry.animal.displayName)")
                                .font(.caption2)
                                .foregroundStyle(.secondary)
                            Text(entry.title.isEmpty ? entry.text : entry.title)
                                .font(.subheadline)
                                .lineLimit(1)
                        }
                        Spacer()
                    }
                    .padding(10)
                    .background(Color.white.opacity(0.85), in: RoundedRectangle(cornerRadius: 12))
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding()
        .background(Color(red: 0.98, green: 0.96, blue: 0.91), in: RoundedRectangle(cornerRadius: 16))
    }
}
