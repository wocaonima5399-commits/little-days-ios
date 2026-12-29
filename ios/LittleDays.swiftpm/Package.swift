// swift-tools-version: 5.9
import PackageDescription
import AppleProductTypes

let package = Package(
    name: "LittleDays",
    platforms: [
        .iOS("17.0")
    ],
    products: [
        .iOSApplication(
            name: "LittleDays",
            targets: ["AppModule"],
            bundleIdentifier: "com.littledays.journal",
            teamIdentifier: "",
            displayVersion: "4.0",
            bundleVersion: "1",
            appIcon: .placeholder(icon: .palette),
            accentColor: .presetColor(.orange),
            supportedDeviceFamilies: [
                .pad,
                .phone
            ],
            supportedInterfaceOrientations: [
                .portrait,
                .landscapeRight,
                .landscapeLeft,
                .portraitUpsideDown(.when(deviceFamilies: [.pad]))
            ],
            capabilities: [
                .photoLibrary(purposeString: "用于为手账卡片添加相册中的照片。"),
                .photoLibraryAdd(purposeString: "用于将生成的高清手账卡片和年度特刊保存到相册。")
            ]
        )
    ],
    targets: [
        .executableTarget(
            name: "AppModule",
            path: "Sources"
        )
    ]
)
