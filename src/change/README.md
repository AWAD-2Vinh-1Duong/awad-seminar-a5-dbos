# Change — DBOS durable workflow

Đây là bản DBOS của workflow 10 bước, dùng cùng dữ liệu đầu vào, logic và độ trễ mô phỏng như baseline. PostgreSQL lưu kết quả các bước để DBOS có thể dùng lại khi khôi phục.

| File | Mô tả |
|---|---|
| [agent.js](agent.js) | Đăng ký workflow với DBOS và bọc từng thao tác mô phỏng trong `DBOS.runStep`. Export `durableAgentWorkflow` và `runDurableWorkflow(requestData, workflowID)` để chạy hoặc lấy kết quả workflow theo ID. |
| [run.js](run.js) | Cấu hình DBOS, kết nối system database, khởi chạy và đóng DBOS. Nhận workflow ID từ đối số đầu tiên, sau đó từ `WORKFLOW_ID`, hoặc dùng `agent-run-1`. Có thể cấu hình kết nối bằng `DBOS_SYSTEM_DATABASE_URL`. |

Từ thư mục gốc dự án, khởi động PostgreSQL bằng `npm run db:up`, sau đó chạy `npm run start:durable -- <workflowID>`. Dùng cùng ID để khôi phục lần chạy bị gián đoạn. Bước chưa có kết quả được lưu có thể chạy lại.
