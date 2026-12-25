# Baseline — Node.js thuần

Đây là bản đối chứng của workflow 10 bước. Trạng thái được giữ trong bộ nhớ tiến trình, vì vậy khi chạy lại sau crash workflow bắt đầu từ bước 1.

| File | Mô tả |
|---|---|
| [agent.js](agent.js) | Định nghĩa và export `runBaselineWorkflow(requestData)`. Chạy tuần tự 10 bước phân tích phản hồi khách hàng, mô phỏng LLM và tool, ghi log bắt đầu/kết thúc từng bước, rồi trả về trạng thái, thời gian và số token mô phỏng. |
| [run.js](run.js) | Điểm khởi chạy baseline. Tạo dữ liệu đầu vào mẫu, gọi workflow và in JSON gồm thời gian thực thi và tổng token. |

Từ thư mục gốc dự án, chạy `npm run start:baseline`. LLM và tool đều được mô phỏng, không cần API key.
