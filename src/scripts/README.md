# Công cụ chaos và đo lường

Các script trong thư mục này chạy thí nghiệm, ghi dữ liệu và tính thống kê. Chạy các lệnh npm từ thư mục gốc dự án.

| File | Mô tả |
|---|---|
| [chaos.js](chaos.js) | Export `runChaos` để chạy baseline hoặc durable, tùy chọn gửi SIGKILL khi log báo bắt đầu bước K rồi khởi động lại. `countReExecuted` đếm bước và lượt LLM xuất hiện trước và sau lần dừng. CLI dùng `npm run chaos -- <baseline\|durable> [K]`; bỏ K để chạy không crash. |
| [chaos.test.js](chaos.test.js) | Kiểm thử cách đếm bước và lượt LLM thực thi lại từ danh sách bước trước và sau crash. |
| [measure.js](measure.js) | Điều phối 5 vòng, mỗi vòng chạy hai engine với bốn kịch bản gồm không crash và kill tại bước 3, 6, 7. Ghi metadata và kết quả thô vào thư mục mới trong `results/`, sau đó gọi phân tích. Khi có `DBOS_SYSTEM_DATABASE_URL`, dùng database được chỉ định và bỏ qua bước reset Docker. Chạy bằng `npm run measure`. |
| [analyze.js](analyze.js) | Đọc các file `run_*.json`, tính median, min và max của overhead, thời gian và số lần thực thi lại, rồi ghi `summary.json`. Chạy `npm run analyze -- [results/<timestamp>]`; nếu bỏ đường dẫn, script chọn thư mục kết quả mới nhất theo tên. |
| [analyze.test.js](analyze.test.js) | Kiểm thử hàm median và phép tính thống kê, bao gồm overhead ghép cặp theo vòng. |

Chạy các kiểm thử bằng `npm test`. Với durable, PostgreSQL cần sẵn sàng khi chạy chaos riêng lẻ; README gốc mô tả yêu cầu và các lệnh thiết lập.
