# Ứng dụng Học Tiếng Anh 4 Kỹ Năng — bản MVP thử nghiệm

Ứng dụng web cho học viên lớp 1–9 luyện 4 kỹ năng Nghe, Nói, Đọc, Viết.

**Học viên dùng trực tiếp trên máy/điện thoại riêng của mình**: mở https://a2zship.github.io/BeeEnglish/ bằng trình duyệt — không cần cài đặt, không cần tải file gì cả. Mỗi học viên tự tạo hồ sơ trên máy của mình, dữ liệu chỉ lưu ở máy đó (xem mục Giới hạn bên dưới). Site tự deploy qua GitHub Actions mỗi khi Sếp/em push nhánh `main` (repo `a2zship/BeeEnglish`).

Cũng có thể dùng offline: double-click `index.html` để mở trực tiếp bằng trình duyệt, không cần internet (trừ biểu đồ điểm kiểm tra tuần).

## Nội dung

| File | Công dụng |
|---|---|
| `index.html` | Toàn bộ ứng dụng: hồ sơ học viên, khảo sát đầu vào, 4 kỹ năng, tiến độ, kiểm tra tuần |
| `data/noidung.js` | Dữ liệu bài học và câu hỏi — sửa/thêm bài ở đây, không cần đụng vào `index.html` |

## Cách dùng

1. Mở https://a2zship.github.io/BeeEnglish/ (hoặc double-click `index.html` nếu dùng offline).
2. Lần đầu: bấm **"+ Thêm học viên mới"**, nhập họ tên + lớp (có thể đặt mã PIN 4 số nếu nhiều anh chị em dùng chung máy).
3. Làm **Khảo sát đầu vào** (bắt buộc lần đầu) → hệ thống đề xuất cấp độ: Cambridge Primary Giai đoạn 1–3 (lớp 1–3), Giai đoạn 4–6 (lớp 4–6), hoặc Cambridge Lower Secondary Giai đoạn 7–9 (lớp 7–9).
4. Vào **Trang chủ** để xem tiến độ, streak học liên tục, và bài học tiếp theo.
5. Luyện từng kỹ năng ở tab tương ứng (Nghe/Nói/Đọc/Viết); mỗi tuần làm 1 bài **Kiểm tra tuần** để theo dõi trình độ.
6. Vào tab **Hồ sơ** để sửa thông tin, làm lại khảo sát, hoặc xuất file JSON sao lưu.
7. Muốn tự thêm bài học/câu hỏi mới mà không cần sửa code? Bấm **"⚙️ Quản lý nội dung học"** (ở màn hình chọn hồ sơ, hoặc trong tab Hồ sơ) — xem chi tiết ở mục dưới.

## Tự cập nhật nội dung học qua giao diện (không cần biết code)

Bấm **"⚙️ Quản lý nội dung học"** để mở màn hình quản trị, có 3 mục:

- **Bài học**: chọn Cấp độ + Kỹ năng, bấm "+ Thêm bài học mới" → điền form (tiêu đề, đoạn văn/hội thoại/đề bài, câu hỏi trắc nghiệm...) → Lưu. Bài có sẵn hiển thị "Có sẵn" (không sửa/xoá được); bài tự thêm có nút Xoá.
- **Khảo sát đầu vào**: thêm câu hỏi mới vào bài khảo sát xếp cấp độ ban đầu.
- **Kiểm tra tuần**: thêm câu hỏi vào ngân hàng câu hỏi kiểm tra hàng tuần — mỗi tuần app tự chọn ngẫu nhiên 10 câu trong ngân hàng (gồm cả câu có sẵn + câu tự thêm) nên bài kiểm tra sẽ không lặp lại y hệt mỗi tuần.

**Nhập hàng loạt bằng JSON**: mỗi mục đều có nút "⬆️ Nhập hàng loạt (JSON)" — dán một mảng JSON đúng định dạng (có mẫu sẵn ngay trên màn hình) hoặc chọn file `.json` để nhập nhiều bài/câu hỏi cùng lúc. Hữu ích nếu Sếp nhờ AI khác soạn sẵn nội dung theo đúng mẫu rồi dán vào.

**Sao lưu nội dung tự thêm**: nút "⬇️ Xuất toàn bộ" / "⬆️ Nhập toàn bộ" ở đầu màn hình Quản lý nội dung để backup hoặc chuyển nội dung tự thêm sang máy khác.

**Lưu ý**: nội dung thêm qua màn hình này áp dụng cho **TẤT CẢ học viên** trên máy, không riêng từng em. Màn hình này không có mật khẩu bảo vệ (giống mã PIN hồ sơ, chỉ để phân biệt chứ không phải bảo mật thật) — phù hợp cho gia đình/nhóm nhỏ dùng chung máy tin cậy nhau. Hiện chỉ hỗ trợ **Thêm** và **Xoá** (chưa hỗ trợ sửa trực tiếp) — muốn chỉnh một bài đã thêm, xoá rồi thêm lại bản mới.

## Khung trình độ (tham chiếu Cambridge)

Cấp độ trong app được tổ chức theo cấu trúc chính thức của Cambridge để dễ đối chiếu với các mốc quen thuộc tại Việt Nam:

| Cấp độ trong app | Khối lớp | Tham chiếu Cambridge |
|---|---|---|
| Giai đoạn 1–3 | Lớp 1–3 | Cambridge Primary (Stage 1–3) · hướng tới Cambridge YLE **Starters** |
| Giai đoạn 4–6 | Lớp 4–6 | Cambridge Primary (Stage 4–6) · hướng tới Cambridge YLE **Movers/Flyers** |
| Giai đoạn 7–9 | Lớp 7–9 | Cambridge Lower Secondary (Stage 7–9) · hướng tới **KET/PET for Schools** |

**Nội dung bài học bám theo từng Stage (1–9) trong khung Cambridge**: mỗi Stage có đúng 1 bài/kỹ năng (36 bài tổng), gắn với 1 trọng tâm ngữ pháp phù hợp tiến trình CEFR mà Cambridge công bố công khai (Stage 1 ≈ Pre-A1 → Stage 9 ≈ B1) — ví dụ Stage 1: "This is.../I like...", Stage 4: quá khứ đơn, Stage 7: câu bị động + điều kiện loại 1, Stage 9: tổng hợp thì + viết luận ý kiến. Khung Cambridge Primary/Lower Secondary ESL không kèm danh mục chủ đề bắt buộc (chủ đề do người dạy tự chọn), nên chủ đề bài học là tự chọn phù hợp lứa tuổi, còn tiến trình ngữ pháp bám theo đúng thứ tự Stage. Khảo sát đầu vào (18 câu) và ngân hàng Kiểm tra tuần (16 câu/cấp độ) cũng được rải đều theo 9 Stage này.

**Quan trọng:** đây là khung trình độ tham chiếu do em tự xây dựng dựa trên cấu trúc/chủ đề công khai của Cambridge, **không phải giáo trình hay bài thi chính thức của Cambridge Assessment English / Cambridge University Press**, và app này không có liên kết hay được Cambridge chứng nhận. Toàn bộ bài học, đoạn văn, câu hỏi là nội dung tự soạn — không sao chép từ sách giáo khoa Cambridge có bản quyền (Kid's Box, Prepare...). Nếu Sếp muốn bám sát đúng thứ tự chủ đề của một bộ sách Cambridge cụ thể đang dùng ở trung tâm, cần cung cấp thêm để điều chỉnh nội dung mẫu cho khớp.

## Cách hoạt động của từng kỹ năng

- **Nghe**: dùng tính năng đọc to có sẵn của trình duyệt (Text-to-Speech) để đọc đoạn hội thoại, sau đó học viên trả lời câu hỏi trắc nghiệm — không cần file âm thanh.
- **Đọc**: đoạn văn + từ vựng mới + câu hỏi trắc nghiệm, chấm điểm tự động.
- **Nói**: học viên nghe câu mẫu (đọc to), ghi âm giọng mình bằng micro để tự nghe lại và so sánh, rồi tự đánh dấu "đã luyện tập xong". **Không chấm điểm phát âm tự động** — bản ghi âm chỉ giữ tạm trong phiên làm việc, không lưu vào máy.
- **Viết**: đề bài + gợi ý cấu trúc câu, học viên gõ bài vào ô văn bản, có đếm số từ so với mục tiêu, có thể bấm "Xem bài mẫu" để tự đối chiếu sau khi làm — không chấm điểm tự động, bài làm được lưu lại để xem sau.

## Cách thêm bài học mới (cách khác: sửa trực tiếp code)

Ngoài màn hình "Quản lý nội dung học" ở trên, vẫn có thể mở `data/noidung.js` và thêm object mới vào đúng mảng trong `NOIDUNG.baiHoc.<capDo>.<kyNang>` (capDo: `khoiDong`/`nenTang`/`nangCao`; kyNang: `nghe`/`noi`/`doc`/`viet`), theo đúng cấu trúc các bài có sẵn — nội dung thêm kiểu này sẽ hiển thị là "Có sẵn" cho **tất cả học viên trên mọi máy** một khi đã push lên GitHub (khác với nội dung thêm qua giao diện "Quản lý nội dung học", chỉ lưu trên máy/trình duyệt đó). Muốn thêm câu hỏi vào Khảo sát đầu vào hoặc Kiểm tra tuần thì sửa `NOIDUNG.khaoSat` hoặc `NOIDUNG.kiemTraTuan`. Không cần sửa gì trong `index.html`. Sau khi sửa `data/noidung.js`, push lên nhánh `main` của repo `a2zship/BeeEnglish` — site sẽ tự cập nhật sau khoảng 1 phút (không cần học viên làm gì thêm).

## Giới hạn quan trọng (MVP)

- **Dữ liệu lưu tại trình duyệt (localStorage)** trên máy đang mở app — mỗi học viên chỉ dùng được trên đúng máy/trình duyệt đã tạo hồ sơ, không tự đồng bộ nhiều thiết bị (kể cả khi dùng chung 1 link online). Nếu học viên đổi sang máy khác, tiến độ không tự chuyển theo trừ khi Sếp/em xuất-nhập JSON thủ công. Nếu xoá cache/lịch sử trình duyệt, dữ liệu có thể mất — nên xuất JSON sao lưu định kỳ ở tab Hồ sơ. Link app (https://a2zship.github.io/BeeEnglish/) là link công khai, ai có link cũng mở được, nhưng dữ liệu học tập của từng em vẫn chỉ nằm trên máy em đó, không ai xem được của ai.
- Nội dung tự thêm qua màn "Quản lý nội dung học" (form/JSON) chỉ lưu trên máy/trình duyệt đang thêm — muốn áp dụng cho mọi học viên trên mọi máy, cần sửa `data/noidung.js` rồi push lên GitHub (xem mục "Cách thêm bài học mới" ở trên).
- Mã PIN chỉ để phân biệt hồ sơ giữa các anh chị em dùng chung máy, **không phải bảo mật thật** — không dùng cho dữ liệu nhạy cảm.
- Kỹ năng Nói không chấm điểm phát âm tự động (cần trình duyệt hỗ trợ micro + Web Speech API; nếu trình duyệt không hỗ trợ, học viên vẫn có thể tự đọc to và đánh dấu hoàn thành).
- Biểu đồ điểm kiểm tra tuần cần internet để tải Chart.js; nếu offline, biểu đồ tự chuyển sang bảng số liệu, mọi tính năng khác vẫn hoạt động bình thường.
- Nội dung mẫu hiện có 36 bài học (1 bài/kỹ năng × 9 Stage Cambridge) — đủ để dùng thật và demo quy trình, cần bổ sung thêm để dùng lâu dài.
- Kỹ năng Nghe dùng giọng đọc trình duyệt (TTS) — app tự chia văn bản dài thành từng câu và giữ nhịp đọc để tránh lỗi khựng/ngắt giữa chừng thường gặp ở một số trình duyệt với đoạn văn dài; chất lượng giọng đọc vẫn phụ thuộc giọng có sẵn trên máy/trình duyệt (Chrome/Edge thường có giọng tự nhiên hơn Firefox).
- Không thay thế giáo viên hay trung tâm tiếng Anh chính thức — là công cụ hỗ trợ luyện tập thêm tại nhà.

## Hướng phát triển tiếp theo (nếu Sếp thấy hữu ích sau khi dùng thử)

- Bổ sung thêm nhiều bài học hơn cho từng cấp độ và từng kỹ năng.
- Chuyển dữ liệu sang backend thật (ví dụ Supabase) nếu cần học viên học trên nhiều thiết bị hoặc phụ huynh/giáo viên theo dõi từ xa.
- Thêm chấm điểm phát âm tự động (nhận diện giọng nói) nếu cần chính xác hơn.

Tạo ngày: 14/07/2026
