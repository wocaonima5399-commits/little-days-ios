import SwiftUI
import UIKit
import PhotosUI
import SwiftData

struct EntryEditorView: View {
    @Environment(\.modelContext) private var context
    @Environment(\.dismiss) private var dismiss

    var editingEntry: DiaryEntry?
    @State private var title: String
    @State private var text: String
    @State private var date: Date
    @State private var animal: AnimalKind
    @State private var mood: String
    @State private var weather: String
    @State private var cardStyle: CardStyleKind
    @State private var photoLayout: PhotoLayoutKind
    @State private var selectedStickers: [String]
    @State private var photos: [Data]
    @State private var pickerItems: [PhotosPickerItem] = []

    private let moods = ["开心", "平静", "治愈", "难过", "疲惫", "期待", "惊喜"]
    private let weathers = ["晴天", "多云", "微雨", "微风", "雪天", "夜晚"]

    init(editingEntry: DiaryEntry? = nil, defaultDate: Date = .now, defaultAnimal: AnimalKind = .tsuki) {
        self.editingEntry = editingEntry
        _title = State(initialValue: editingEntry?.title ?? "")
        _text = State(initialValue: editingEntry?.text ?? "")
        _date = State(initialValue: editingEntry?.date ?? defaultDate)
        _animal = State(initialValue: editingEntry?.animal ?? defaultAnimal)
        _mood = State(initialValue: editingEntry?.mood ?? "")
        _weather = State(initialValue: editingEntry?.weather ?? "")
        _cardStyle = State(initialValue: editingEntry?.resolvedCardStyle ?? .auto)
        _photoLayout = State(initialValue: editingEntry?.resolvedPhotoLayout ?? .auto)
        _selectedStickers = State(initialValue: editingEntry?.stickers ?? [])
        _photos = State(initialValue: editingEntry?.photos ?? [])
    }

    private var previewEntry: DiaryEntry {
        DiaryEntry(
            title: title,
            date: date,
            text: text.isEmpty ? "你的文字会显示在这里……" : text,
            animalId: animal.rawValue,
            mood: mood,
            weather: weather,
            cardStyle: cardStyle.rawValue,
            photoLayout: photoLayout.rawValue,
            stickers: selectedStickers,
            photos: photos
        )
    }

    var body: some View {
        NavigationStack {
            Form {
                Section("实时排版预览") {
                    DiaryCardView(entry: previewEntry, showActions: false)
                        .listRowInsets(EdgeInsets(top: 8, leading: 0, bottom: 8, trailing: 0))
                        .listRowBackground(Color.clear)
                }

                Section("记录内容") {
                    TextField("标题（可选）", text: $title)
                    TextEditor(text: $text)
                        .frame(minHeight: 120)
                    DatePicker("日期与时间", selection: $date)
                }

                Section("小动物与氛围") {
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 10) {
                            ForEach(AnimalKind.allCases) { item in
                                Button {
                                    animal = item
                                } label: {
                                    VStack(spacing: 4) {
                                        AnimalIllustrationView(animal: item, size: 42)
                                        Text(item.displayName)
                                            .font(.caption2)
                                    }
                                    .padding(6)
                                    .background(animal == item ? item.badgeBackground : .clear, in: RoundedRectangle(cornerRadius: 12))
                                }
                                .buttonStyle(.plain)
                            }
                        }
                    }

                    Picker("心情", selection: $mood) {
                        Text("不标记").tag("")
                        ForEach(moods, id: \.self) { Text($0).tag($0) }
                    }

                    Picker("天气", selection: $weather) {
                        Text("不标记").tag("")
                        ForEach(weathers, id: \.self) { Text($0).tag($0) }
                    }
                }

                Section("卡片模板与照片") {
                    Picker("卡片样式", selection: $cardStyle) {
                        ForEach(CardStyleKind.allCases) { Text($0.label).tag($0) }
                    }
                    Picker("照片布局", selection: $photoLayout) {
                        ForEach(PhotoLayoutKind.allCases) { Text($0.label).tag($0) }
                    }
                    PhotosPicker("添加照片（最多 6 张）", selection: $pickerItems, maxSelectionCount: 6, matching: .images)

                    if !photos.isEmpty {
                        ScrollView(.horizontal, showsIndicators: false) {
                            HStack(spacing: 10) {
                                ForEach(Array(photos.enumerated()), id: \.offset) { idx, data in
                                    if let img = UIImage(data: data) {
                                        ZStack(alignment: .topTrailing) {
                                            Image(uiImage: img)
                                                .resizable()
                                                .scaledToFill()
                                                .frame(width: 72, height: 72)
                                                .clipShape(RoundedRectangle(cornerRadius: 10))
                                            Button {
                                                photos.remove(at: idx)
                                            } label: {
                                                Image(systemName: "xmark.circle.fill")
                                                    .foregroundStyle(.white, .black.opacity(0.6))
                                            }
                                            .offset(x: 4, y: -4)
                                        }
                                    }
                                }
                            }
                        }
                    }
                }

                Section("贴纸（最多 4 张）") {
                    LazyVGrid(columns: Array(repeating: GridItem(.flexible()), count: 4), spacing: 10) {
                        ForEach(StickerKind.allCases) { sticker in
                            let active = selectedStickers.contains(sticker.rawValue)
                            Button {
                                toggleSticker(sticker.rawValue)
                            } label: {
                                VStack(spacing: 4) {
                                    Image(systemName: sticker.systemImage)
                                        .foregroundStyle(sticker.tint)
                                    Text(sticker.label)
                                        .font(.caption2)
                                }
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 8)
                                .background(active ? Color.yellow.opacity(0.32) : Color.secondary.opacity(0.08), in: RoundedRectangle(cornerRadius: 10))
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
            .navigationTitle(editingEntry == nil ? "写日记" : "编辑日记")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("取消") { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("保存") { save() }
                        .disabled(title.trimmingCharacters(in: .whitespaces).isEmpty && text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty && photos.isEmpty)
                }
            }
            .task(id: pickerItems) {
                var loaded: [Data] = []
                for item in pickerItems {
                    if let data = try? await item.loadTransferable(type: Data.self) {
                        loaded.append(data)
                    }
                }
                if !loaded.isEmpty {
                    photos = Array((photos + loaded).prefix(6))
                }
            }
        }
    }

    private func toggleSticker(_ id: String) {
        if let idx = selectedStickers.firstIndex(of: id) {
            selectedStickers.remove(at: idx)
        } else if selectedStickers.count < 4 {
            selectedStickers.append(id)
        }
    }

    private func save() {
        if let existing = editingEntry {
            existing.title = title.trimmingCharacters(in: .whitespaces)
            existing.text = text.trimmingCharacters(in: .whitespacesAndNewlines)
            existing.date = date
            existing.animalId = animal.rawValue
            existing.mood = mood
            existing.weather = weather
            existing.cardStyle = cardStyle.rawValue
            existing.photoLayout = photoLayout.rawValue
            existing.stickers = selectedStickers
            existing.photos = photos
        } else {
            let entry = DiaryEntry(
                title: title.trimmingCharacters(in: .whitespaces),
                date: date,
                text: text.trimmingCharacters(in: .whitespacesAndNewlines),
                animalId: animal.rawValue,
                mood: mood,
                weather: weather,
                cardStyle: cardStyle.rawValue,
                photoLayout: photoLayout.rawValue,
                stickers: selectedStickers,
                photos: photos
            )
            context.insert(entry)
        }
        dismiss()
    }
}
