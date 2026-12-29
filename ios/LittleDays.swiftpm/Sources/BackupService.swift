import Foundation
import SwiftUI
import UniformTypeIdentifiers

struct DiaryBackupDTO: Codable {
    var id: String
    var title: String
    var text: String
    var date: String
    var time: String
    var animal: String
    var mood: String
    var weather: String
    var style: String
    var photoLayout: String
    var stickers: [String]
    var photos: [String]
}

struct BackupEnvelope: Codable {
    var version: Int = 4
    var exportedAt: String
    var entries: [DiaryBackupDTO]
}

enum BackupCodec {
    private static let dateFmt: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd"
        f.locale = Locale(identifier: "en_US_POSIX")
        return f
    }()

    private static let timeFmt: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "HH:mm"
        f.locale = Locale(identifier: "en_US_POSIX")
        return f
    }()

    private static let dateTimeFmt: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd HH:mm"
        f.locale = Locale(identifier: "en_US_POSIX")
        return f
    }()

    static func encode(entries: [DiaryEntry]) -> Data? {
        let dtos = entries.map { entry -> DiaryBackupDTO in
            let photoURLs = entry.photos.map { data in
                "data:image/jpeg;base64,\(data.base64EncodedString())"
            }
            return DiaryBackupDTO(
                id: entry.id.uuidString,
                title: entry.title,
                text: entry.text,
                date: dateFmt.string(from: entry.date),
                time: timeFmt.string(from: entry.date),
                animal: entry.animalId,
                mood: entry.mood,
                weather: entry.weather,
                style: entry.cardStyle,
                photoLayout: entry.photoLayout,
                stickers: entry.stickers,
                photos: photoURLs
            )
        }
        let envelope = BackupEnvelope(
            version: 4,
            exportedAt: ISO8601DateFormatter().string(from: Date()),
            entries: dtos
        )
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        return try? encoder.encode(envelope)
    }

    static func decode(data: Data) -> [DiaryEntry] {
        let decoder = JSONDecoder()
        let dtos: [DiaryBackupDTO]
        if let envelope = try? decoder.decode(BackupEnvelope.self, from: data) {
            dtos = envelope.entries
        } else if let rawList = try? decoder.decode([DiaryBackupDTO].self, from: data) {
            dtos = rawList
        } else {
            return []
        }

        return dtos.map { dto in
            let parsedDate = dateTimeFmt.date(from: "\(dto.date) \(dto.time)")
                ?? dateFmt.date(from: dto.date)
                ?? Date()
            let photoDatas: [Data] = dto.photos.compactMap { str in
                guard let comma = str.firstIndex(of: ",") else { return nil }
                let b64 = String(str[str.index(after: comma)...])
                return Data(base64Encoded: b64)
            }
            return DiaryEntry(
                id: UUID(uuidString: dto.id) ?? UUID(),
                title: dto.title,
                date: parsedDate,
                text: dto.text,
                animalId: AnimalKind.from(dto.animal).rawValue,
                mood: dto.mood,
                weather: dto.weather,
                cardStyle: dto.style.isEmpty ? "auto" : dto.style,
                photoLayout: dto.photoLayout.isEmpty ? "auto" : dto.photoLayout,
                stickers: Array(dto.stickers.prefix(4)),
                photos: Array(photoDatas.prefix(6))
            )
        }
    }
}

struct DiaryBackupDocument: FileDocument {
    static var readableContentTypes: [UTType] { [.json] }
    var data: Data

    init(data: Data) {
        self.data = data
    }

    init(configuration: ReadConfiguration) throws {
        self.data = configuration.file.regularFileContents ?? Data()
    }

    func fileWrapper(configuration: WriteConfiguration) throws -> FileWrapper {
        FileWrapper(regularFileWithContents: data)
    }
}
