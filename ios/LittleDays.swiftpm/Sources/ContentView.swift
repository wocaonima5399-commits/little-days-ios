import SwiftUI
import SwiftData
import UniformTypeIdentifiers

struct ContentView: View {
    @Environment(\.modelContext) private var context
    @Query(sort: \DiaryEntry.date, order: .reverse) private var entries: [DiaryEntry]
    @AppStorage("littleDaysDemoSeeded") private var demoSeeded = false

    @State private var selectedDate = Date()
    @State private var selectedAnimal: AnimalKind = .tsuki
    @State private var showingEditor = false
    @State private var editingEntry: DiaryEntry? = nil
    @State private var exportItem: ExportPreviewItem? = nil
    @State private var searchText = ""

    @State private var showingBackupExporter = false
    @State private var showingBackupImporter = false
    @State private var backupDocument = DiaryBackupDocument(data: Data())

    private var dayEntries: [DiaryEntry] {
        entries.filter { Calendar.current.isDate($0.date, inSameDayAs: selectedDate) }
    }

    private var filteredEntries: [DiaryEntry] {
        let q = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !q.isEmpty else { return entries }
        return entries.filter {
            $0.title.localizedCaseInsensitiveContains(q) ||
            $0.text.localizedCaseInsensitiveContains(q) ||
            $0.mood.localizedCaseInsensitiveContains(q)
        }
    }

    var body: some View {
        TabView {
            diaryTab
                .tabItem { Label("日记", systemImage: "book.pages") }
            calendarTab
                .tabItem { Label("日历", systemImage: "calendar") }
            archiveTab
                .tabItem { Label("全部", systemImage: "list.bullet.rectangle") }
            NavigationStack {
                AnnualSpecialView(entries: entries)
                    .navigationTitle("年度特刊")
            }
            .tabItem { Label("年度特刊", systemImage: "sparkles") }
        }
        .sheet(isPresented: $showingEditor) {
            EntryEditorView(defaultDate: selectedDate, defaultAnimal: selectedAnimal)
        }
        .sheet(item: $editingEntry) { entry in
            EntryEditorView(editingEntry: entry)
        }
        .sheet(item: $exportItem) { item in
            ExportPreviewSheet(item: item)
        }
        .fileExporter(
            isPresented: $showingBackupExporter,
            document: backupDocument,
            contentType: .json,
            defaultFilename: "little-days-backup.json"
        ) { _ in }
        .fileImporter(isPresented: $showingBackupImporter, allowedContentTypes: [.json]) { result in
            if case .success(let url) = result,
               url.startAccessingSecurityScopedResource() {
                defer { url.stopAccessingSecurityScopedResource() }
                if let data = try? Data(contentsOf: url) {
                    let imported = BackupCodec.decode(data: data)
                    let existingIds = Set(entries.map { $0.id })
                    for item in imported where !existingIds.contains(item.id) {
                        context.insert(item)
                    }
                }
            }
        }
        .onAppear { seedDemoEntriesIfNeeded() }
    }

    private var diaryTab: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    quickAnimalStrip
                    CalendarGridView(entries: entries, selectedDate: $selectedDate)

                    HStack {
                        Text(selectedDate.formatted(date: .long, time: .omitted))
                            .font(.title3.weight(.semibold))
                        Spacer()
                        Text("\(dayEntries.count) 条记录")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }

                    ForEach(dayEntries) { entry in
                        DiaryCardView(
                            entry: entry,
                            onEdit: { editingEntry = entry },
                            onExport: { exportCard(entry) },
                            onDelete: { context.delete(entry) }
                        )
                    }

                    if dayEntries.isEmpty {
                        ContentUnavailableView(
                            "今天还没有记录",
                            systemImage: "pawprint",
                            description: Text("点击右上角写下第一段小小日常吧。")
                        )
                    }
                }
                .padding()
            }
            .background(Color(red: 1.0, green: 0.99, blue: 0.95))
            .navigationTitle("little days")
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Menu {
                        Button("导出 JSON 备份", systemImage: "square.and.arrow.up") {
                            if let data = BackupCodec.encode(entries: entries) {
                                backupDocument = DiaryBackupDocument(data: data)
                                showingBackupExporter = true
                            }
                        }
                        Button("导入 JSON 备份", systemImage: "square.and.arrow.down") {
                            showingBackupImporter = true
                        }
                    } label: {
                        Image(systemName: "ellipsis.circle")
                    }
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button { showingEditor = true } label: {
                        Image(systemName: "square.and.pencil")
                    }
                }
            }
        }
    }

    private var quickAnimalStrip: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 10) {
                ForEach(AnimalKind.allCases) { item in
                    Button {
                        selectedAnimal = item
                    } label: {
                        HStack(spacing: 6) {
                            AnimalIllustrationView(animal: item, size: 26)
                            Text(item.displayName)
                                .font(.caption.weight(selectedAnimal == item ? .bold : .regular))
                        }
                        .padding(.horizontal, 10)
                        .padding(.vertical, 6)
                        .background(
                            selectedAnimal == item ? item.badgeBackground : Color.white.opacity(0.85),
                            in: Capsule()
                        )
                        .overlay(
                            Capsule().strokeBorder(selectedAnimal == item ? item.accentColor : item.borderColor, lineWidth: 1)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    private var calendarTab: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 18) {
                    CalendarGridView(entries: entries, selectedDate: $selectedDate)
                    ForEach(dayEntries) { entry in
                        DiaryCardView(
                            entry: entry,
                            onEdit: { editingEntry = entry },
                            onExport: { exportCard(entry) },
                            onDelete: { context.delete(entry) }
                        )
                    }
                }
                .padding()
            }
            .background(Color(red: 1.0, green: 0.99, blue: 0.95))
            .navigationTitle("日历")
        }
    }

    private var archiveTab: some View {
        NavigationStack {
            ScrollView {
                LazyVStack(spacing: 16) {
                    ForEach(filteredEntries) { entry in
                        DiaryCardView(
                            entry: entry,
                            onEdit: { editingEntry = entry },
                            onExport: { exportCard(entry) },
                            onDelete: { context.delete(entry) }
                        )
                    }
                }
                .padding()
            }
            .background(Color(red: 1.0, green: 0.99, blue: 0.95))
            .navigationTitle("全部手账")
            .searchable(text: $searchText, prompt: "搜索标题、内容或心情")
        }
    }

    @MainActor
    private func exportCard(_ entry: DiaryEntry) {
        if let image = CardExportHelper.renderCardImage(entry: entry) {
            exportItem = ExportPreviewItem(
                title: "\(entry.animal.displayName) 手账卡片",
                image: image
            )
        }
    }

    private func seedDemoEntriesIfNeeded() {
        guard !demoSeeded, entries.isEmpty else { return }
        demoSeeded = true
        let cal = Calendar.current
        let now = Date()
        let samples = [
            DiaryEntry(
                title: "慢下来的傍晚",
                date: now,
                text: "泡了一杯热呼呼的桂花乌龙，坐在窗边看云慢慢变成橘粉色。\n原来什么也不急的日子，本身就很珍贵。",
                animalId: AnimalKind.tsuki.rawValue,
                mood: "治愈",
                weather: "多云",
                stickers: ["moon", "coffee"]
            ),
            DiaryEntry(
                title: "旧书店的意外收获",
                date: cal.date(byAdding: .day, value: -1, to: now) ?? now,
                text: "在街角二手书店翻到一本泛黄的散文集，书页里还夹着一枚风干的银杏叶。",
                animalId: AnimalKind.myles.rawValue,
                mood: "惊喜",
                weather: "微风",
                stickers: ["ginkgo", "star"]
            ),
            DiaryEntry(
                title: "雨天喝茶",
                date: cal.date(byAdding: .day, value: -3, to: now) ?? now,
                text: "窗外淅淅沥沥，屋里安安静静。\n慢慢把手头的事做完，心情也跟着松了下来。",
                animalId: AnimalKind.master.rawValue,
                mood: "平静",
                weather: "微雨",
                stickers: ["clover"]
            ),
            DiaryEntry(
                title: "写给下一季的信",
                date: cal.date(byAdding: .day, value: -12, to: now) ?? now,
                text: "希望接下来的日子里，依然能记得抬头看月亮、认真吃晚饭、及时记录小小的开心。",
                animalId: AnimalKind.louis.rawValue,
                mood: "期待",
                weather: "雪天",
                stickers: ["cloud", "heart"]
            )
        ]
        samples.forEach { context.insert($0) }
    }
}
