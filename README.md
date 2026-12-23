# GymPro VN — iOS Project (iOS 13.0 → iOS 18+)

Dự án Swift native (`UIKit` + `WKWebView`) của ứng dụng **GymPro VN v1.1.0** (tương thích iPhone & iPad từ **iOS 13.0 đến iOS 18+**).

## Tính năng iOS đã tích hợp
- Đóng gói đầy đủ giáo trình Tại nhà (14 bài) & Phòng Gym (31 bài: Cơ bản, Trung cấp, Nâng cao + Cẩm nang kỹ thuật + 5 lộ trình), 74 thực phẩm phân loại calo, máy tính BMI/BMR/TDEE/Macro và Nhật ký Calo.
- Xem video hướng dẫn YouTube trực tiếp trong app (`allowsInlineMediaPlayback`, hỗ trợ xoay ngang toàn màn hình & Picture-in-Picture) kèm nút mở nhanh ứng dụng YouTube.
- Lưu dữ liệu bền vững trên origin `https://gympro.vn` (không mất dữ liệu khi cập nhật phiên bản).
- Rung phản hồi Haptic (`UIImpactFeedbackGenerator`) và tự động đồng bộ thanh trạng thái Sáng/Tối.

## Cách 1: Tự động xuất file `.ipa` miễn phí không cần máy Mac (GitHub Actions)
1. Tạo một kho lưu trữ (repository) mới trên GitHub và đẩy toàn bộ thư mục này lên nhánh `main`.
2. Mở tab **Actions** trên GitHub → chọn workflow **Build GymPro VN iOS IPA** → bấm **Run workflow** (hoặc chờ tự chạy sau khi push).
3. Sau ~2 phút, tải file **`GymPro-VN-v1.1.0-ios.ipa`** trong mục **Artifacts**.
4. Cài lên iPhone / iPad bằng **AltStore**, **SideStore**, **Sideloadly**, **TrollStore** hoặc **ESign**.

## Cách 2: Build trực tiếp bằng Xcode trên macOS
```bash
brew install xcodegen
xcodegen generate
open GymProVN.xcodeproj
```
Chọn Team Apple ID của bạn trong **Signing & Capabilities** → nhấn **Run (⌘R)** để cài thẳng vào iPhone/iPad, hoặc **Product → Archive** để xuất `.ipa`.
