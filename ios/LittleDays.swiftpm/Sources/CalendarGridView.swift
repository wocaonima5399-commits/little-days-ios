import SwiftUI

struct CalendarGridView: View {
    let entries: [DiaryEntry]
    @Binding var selectedDate: Date
    @State private var displayedMonth: Date = Date()

    private let calendar = Calendar.current
    private let weekdays = ["一", "二", "三", "四", "五", "六", "日"]

    var body: some View {
        VStack(spacing: 12) {
            HStack {
                Button { shiftMonth(by: -1) } label: {
                    Image(systemName: "chevron.left")
                        .padding(8)
                        .background(Color.white.opacity(0.8), in: Circle())
                }
                Spacer()
                Text(displayedMonth.formatted(.dateTime.year().month()))
                    .font(.headline)
                Spacer()
                Button { shiftMonth(by: 1) } label: {
                    Image(systemName: "chevron.right")
                        .padding(8)
                        .background(Color.white.opacity(0.8), in: Circle())
                }
            }

            LazyVGrid(columns: Array(repeating: GridItem(.flexible()), count: 7), spacing: 8) {
                ForEach(weekdays, id: \.self) { w in
                    Text(w)
                        .font(.caption2)
                        .foregroundStyle(.secondary)
                }

                ForEach(Array(monthCells().enumerated()), id: \.offset) { _, date in
                    if let date {
                        let dayEntries = entries.filter { calendar.isDate($0.date, inSameDayAs: date) }
                        let isSelected = calendar.isDate(date, inSameDayAs: selectedDate)
                        Button {
                            selectedDate = date
                        } label: {
                            VStack(spacing: 2) {
                                Text("\(calendar.component(.day, from: date))")
                                    .font(.caption.weight(dayEntries.isEmpty ? .regular : .semibold))
                                if let first = dayEntries.first {
                                    AnimalIllustrationView(animal: first.animal, size: 22)
                                } else {
                                    Color.clear.frame(height: 22)
                                }
                            }
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 6)
                            .background(
                                isSelected
                                    ? Color.orange.opacity(0.28)
                                    : (dayEntries.isEmpty ? Color.white.opacity(0.45) : Color.yellow.opacity(0.24)),
                                in: RoundedRectangle(cornerRadius: 12)
                            )
                        }
                        .buttonStyle(.plain)
                    } else {
                        Color.clear.frame(height: 44)
                    }
                }
            }
        }
        .padding(16)
        .background(Color(red: 1.0, green: 0.97, blue: 0.87), in: RoundedRectangle(cornerRadius: 22))
    }

    private func shiftMonth(by delta: Int) {
        if let next = calendar.date(byAdding: .month, value: delta, to: displayedMonth) {
            displayedMonth = next
        }
    }

    private func monthCells() -> [Date?] {
        guard let monthInterval = calendar.dateInterval(of: .month, for: displayedMonth),
              let dayRange = calendar.range(of: .day, in: .month, for: displayedMonth) else {
            return []
        }
        let firstWeekday = calendar.component(.weekday, from: monthInterval.start)
        let leadingBlanks = (firstWeekday + 5) % 7
        var cells: [Date?] = Array(repeating: nil, count: leadingBlanks)
        for day in dayRange {
            if let d = calendar.date(byAdding: .day, value: day - 1, to: monthInterval.start) {
                cells.append(d)
            }
        }
        return cells
    }
}
