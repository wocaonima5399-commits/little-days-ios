import SwiftUI
import UIKit

final class PhotoLibrarySaver: NSObject, ObservableObject {
    private var completion: ((Error?) -> Void)?

    func save(_ image: UIImage, completion: @escaping (Error?) -> Void) {
        self.completion = completion
        UIImageWriteToSavedPhotosAlbum(
            image,
            self,
            #selector(saveCompleted(_:didFinishSavingWithError:contextInfo:)),
            nil
        )
    }

    @objc private func saveCompleted(
        _ image: UIImage,
        didFinishSavingWithError error: Error?,
        contextInfo: UnsafeRawPointer
    ) {
        DispatchQueue.main.async {
            self.completion?(error)
            self.completion = nil
        }
    }
}

struct ExportPreviewItem: Identifiable {
    let id = UUID()
    let title: String
    let image: UIImage
}

struct ExportPreviewSheet: View {
    let item: ExportPreviewItem
    @Environment(\.dismiss) private var dismiss
    @StateObject private var saver = PhotoLibrarySaver()
    @State private var statusMessage: String? = nil
    @State private var isError: Bool = false

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 18) {
                    Image(uiImage: item.image)
                        .resizable()
                        .scaledToFit()
                        .clipShape(RoundedRectangle(cornerRadius: 16))
                        .shadow(color: .black.opacity(0.14), radius: 12, y: 6)
                        .padding(.horizontal)

                    if let statusMessage {
                        Text(statusMessage)
                            .font(.footnote.weight(.medium))
                            .foregroundStyle(isError ? .red : .green)
                            .padding(.horizontal, 14)
                            .padding(.vertical, 8)
                            .background((isError ? Color.red : Color.green).opacity(0.12), in: Capsule())
                    }

                    VStack(spacing: 10) {
                        Button {
                            saver.save(item.image) { error in
                                if let error {
                                    isError = true
                                    statusMessage = "保存失败：\(error.localizedDescription)"
                                } else {
                                    isError = false
                                    statusMessage = "已保存到 iPhone 相册！"
                                }
                            }
                        } label: {
                            Label("保存到 iPhone 相册", systemImage: "square.and.arrow.down")
                                .font(.headline)
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 14)
                                .background(Color(red: 0.26, green: 0.21, blue: 0.17), in: Capsule())
                                .foregroundStyle(.white)
                        }

                        ShareLink(
                            item: Image(uiImage: item.image),
                            preview: SharePreview(item.title, image: Image(uiImage: item.image))
                        ) {
                            Label("分享或发送图片", systemImage: "square.and.arrow.up")
                                .font(.subheadline.weight(.semibold))
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 12)
                                .background(Color(red: 0.94, green: 0.90, blue: 0.82), in: Capsule())
                                .foregroundStyle(Color(red: 0.26, green: 0.21, blue: 0.17))
                        }
                    }
                    .padding(.horizontal)
                }
                .padding(.vertical)
            }
            .background(Color(red: 0.97, green: 0.95, blue: 0.91))
            .navigationTitle(item.title)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("完成") { dismiss() }
                }
            }
        }
    }
}

enum CardExportHelper {
    @MainActor
    static func renderCardImage(entry: DiaryEntry) -> UIImage? {
        let view = DiaryCardView(entry: entry, showActions: false)
            .frame(width: 400)
            .padding(20)
            .background(entry.animal.cardBackground)

        let renderer = ImageRenderer(content: view)
        renderer.scale = 3.0
        return renderer.uiImage
    }

    @MainActor
    static func renderViewImage<V: View>(view: V, width: CGFloat = 420) -> UIImage? {
        let renderer = ImageRenderer(content: view.frame(width: width).padding(16))
        renderer.scale = 3.0
        return renderer.uiImage
    }
}
