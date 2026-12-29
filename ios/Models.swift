import Foundation
import SwiftData

@Model
final class DiaryEntry {
    var id: UUID
    var title: String
    var date: Date
    var text: String
    var animalId: String
    var mood: String
    var weather: String
    var cardStyle: String
    var photoLayout: String
    var stickersData: Data?
    @Attribute(.externalStorage) var photosData: Data?

    init(
        id: UUID = UUID(),
        title: String = "",
        date: Date = .now,
        text: String = "",
        animalId: String = "tsuki",
        mood: String = "",
        weather: String = "",
        cardStyle: String = "auto",
        photoLayout: String = "auto",
        stickers: [String] = [],
        photos: [Data] = []
    ) {
        self.id = id
        self.title = title
        self.date = date
        self.text = text
        self.animalId = animalId
        self.mood = mood
        self.weather = weather
        self.cardStyle = cardStyle
        self.photoLayout = photoLayout
        self.stickersData = try? JSONEncoder().encode(stickers)
        self.photosData = try? JSONEncoder().encode(photos)
    }

    var stickers: [String] {
        get {
            guard let data = stickersData,
                  let decoded = try? JSONDecoder().decode([String].self, from: data) else {
                return []
            }
            return decoded
        }
        set {
            stickersData = try? JSONEncoder().encode(newValue)
        }
    }

    var photos: [Data] {
        get {
            guard let data = photosData,
                  let decoded = try? JSONDecoder().decode([Data].self, from: data) else {
                return []
            }
            return decoded
        }
        set {
            photosData = try? JSONEncoder().encode(newValue)
        }
    }

    var animal: AnimalKind {
        AnimalKind.from(animalId)
    }

    var resolvedCardStyle: CardStyleKind {
        CardStyleKind(rawValue: cardStyle) ?? .auto
    }

    var resolvedPhotoLayout: PhotoLayoutKind {
        PhotoLayoutKind(rawValue: photoLayout) ?? .auto
    }

    var wordCount: Int {
        text.filter { !$0.isWhitespace && !$0.isNewline }.count
    }
}
