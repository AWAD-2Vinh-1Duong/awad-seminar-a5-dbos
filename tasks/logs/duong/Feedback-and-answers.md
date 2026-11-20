# Feedback & Trả lời cho các thành viên nhóm (Quang Vinh & Thế Vinh)

> Ngày cập nhật: 21/11/2026  
> Người gửi: Harry (Dương)

---

## 1. Đánh giá commit của Thế Vinh (`ab77144` trên branch `docs/agents-review`)

### 👉 **Câu hỏi: Liệu commit của Thế Vinh đã phù hợp để gộp vô `main` chưa?**

**Trả lời: HOÀN TOÀN PHÙ HỢP VÀ CẦN GỘP VÀO `main` NGAY LẬP TỨC.**

### Lý do chi tiết:
1. **Khớp đúng thực tế kỹ thuật (Ground Truth):**
   - Loại bỏ nhầm lẫn về TypeScript và xóa lệnh `npm run build` không tồn tại; xác nhận dự án chạy thuần JavaScript ESM trên Node.js 22 LTS.
   - Thống nhất loại bỏ SQLite, chuẩn hóa Docker Postgres cho DBOS.
2. **Quy chuẩn hóa công thức đo lường (Cực kỳ quan trọng cho T04, T05, T06):**
   - Đưa ra định nghĩa rõ ràng về **Kill point**, **Re-executed steps** (Baseline = $K$, DBOS = $1$), **Re-executed LLM calls**, và công thức tính **Checkpointing overhead**.
   - Điều này giúp tháo gỡ sự mập mờ cho script Chaos và Measure sắp tới.
3. **Tuân thủ đúng quy trình nhóm & AGENTS.md:**
   - Sử dụng đúng Conventional Commits (`docs(metrics): ...`).
   - Cập nhật [AI-LOG.md](file:///home/harry/Documents/Course/advanced-web/seminar/awad-seminar-a5-dbos/AI-LOG.md) và [the-vinh-process-log.md](file:///home/harry/Documents/Course/advanced-web/seminar/awad-seminar-a5-dbos/tasks/logs/the-vinh-process-log.md) theo quy tắc mới nhất ở đầu file.
   - Là commit đầu tiên tuân thủ nghiêm túc việc tạo branch riêng (`docs/agents-review`) thay vì push đè lên `main`.
4. **Không xung đột (No Conflict):** Commit chỉ chỉnh sửa tài liệu và log, không can thiệp code lõi của baseline hay change.

---

## 2. Feedback & Trả lời chi tiết cho Thế Vinh

### A. Phê duyệt & Merge PR
- **Quyết định:** Commit `ab77144` được chấp thuận 100%. Tôi sẽ merge branch `docs/agents-review` vào `main`.

### B. Trả lời các băn khoăn / Xác nhận kỹ thuật
1. **Về quy tắc Git ("Never push directly to `main`"):**
   - **Quyết định:** **Giữ nguyên quy tắc này.** 
   - **Lý do:** Đối với các commit trước đó của Quang Vinh, chúng ta bỏ qua không hồi tố. Tuy nhiên từ giai đoạn T04 trở đi, toàn bộ code (chaos, measurement, scripts) bắt buộc phải đi qua Feature Branch (ví dụ: `test/chaos`, `feat/measure`) rồi mới tạo PR gộp vào `main`. Điều này đảm bảo khi Red-team review lịch sử git sẽ thấy dự án làm việc chuyên nghiệp, bài bản.
2. **Về chiến lược chọn Kill Point ($K$):**
   - **Quyết định:** Chọn **Fixed list** cố định cho 5 lần đo, không dùng seeded random.
   - **Đề xuất kịch bản 5 lần chạy (`measure`):**
     - Run 1: Normal run (No crash) — phục vụ đo thời gian chuẩn và tính Checkpointing overhead.
     - Run 2: Normal run (No crash) — xác nhận độ ổn định thời gian chuẩn.
     - Run 3: Kill tại **Step 3** (LLM Step) — kiểm tra phục hồi ở pha đầu.
     - Run 4: Kill tại **Step 6** (Tool Step) — kiểm tra phục hồi ở pha giữa.
     - Run 5: Kill tại **Step 7** (LLM Step) — kiểm tra phục hồi ở pha sau.
   - **Lý do:** Danh sách cố định giúp việc tái lập kết quả (reproducibility) đạt độ tin cậy tuyệt đối 100%, dễ kiểm chứng từng bước chạy lại mà không phụ thuộc thuật toán sinh số giả ngẫu nhiên.
3. **Process Log:**
   - Nhắc nhở nhỏ: Hãy cập nhật con số cụ thể vào mục `[Time spent: X hours]` trong log ngày 17/11.

### C. Task tiếp theo của Thế Vinh & Tình trạng Blocked
- **[T04] Viết script Chaos:**
  - **Tình trạng:** **KHÔNG BỊ BLOCKED** (sau khi merge PR và chốt kịch bản Kill Point ở trên).
  - **Lưu ý triển khai:** Tạo nhánh `test/chaos`, tạo thư mục `src/scripts/` và viết script bắt đúng output `Starting Step K` từ stdout để phát tín hiệu `SIGKILL`.
- **[T05] Viết lệnh tự động hóa `npm run measure`:**
  - **Tình trạng:** **Đang bị blocked bởi [T04]**. Sau khi T04 hoàn thành mới gom vào vòng lặp đo 5 lần và xuất log ra thư mục `results/`.

---

## 3. Feedback & Trả lời chi tiết cho Quang Vinh

### A. Ghi nhận & Đánh giá công việc [T03]
- Mã nguồn trong [src/change/agent.js](file:///home/harry/Documents/Course/advanced-web/seminar/awad-seminar-a5-dbos/src/change/agent.js) và [src/change/run.js](file:///home/harry/Documents/Course/advanced-web/seminar/awad-seminar-a5-dbos/src/change/run.js) thực hiện rất tốt:
  - Bám sát từng bước của Baseline, đúng các mức delay (1500ms cho LLM, 300ms cho Tool).
  - Đặt log bên trong `DBOS.runStep` rất chuẩn xác, giúp bước đã khôi phục không in lại log thừa.
  - Cấu hình Docker Postgres và pinned version `applicationVersion: "1.0.0"` đúng chuẩn yêu cầu DBOS SDK.

### B. Trả lời các băn khoăn / Xác nhận kỹ thuật
1. **Về việc trùng lặp mã Mock (`mockLlmCall`, `mockToolCall`) giữa Baseline và Change:**
   - **Quyết định:** **Giữ nguyên trạng thái tách biệt (Duplicate) như hiện tại**, chưa cần gộp vào thư mục shared.
   - **Lý do:** Việc tách biệt độc lập giúp tránh mọi hiệu ứng phụ (side-effects) làm thay đổi hành vi Baseline. Vì các tham số mock latency đã cố định (Tier 2 rules) nên không có nhu cầu sửa đổi thường xuyên.
2. **Về quy tắc Git:**
   - Từ các task sau, lưu ý không push thẳng lên `main` mà tạo branch tương ứng (ví dụ: `docs/readme`, `docs/fact-check`).

### C. Task tiếp theo của Quang Vinh & Tình trạng Blocked
- **[T10] Fact-check và chuẩn bị tài liệu tham khảo/trích dẫn:**
  - **Tình trạng:** **HOÀN TOÀN KHÔNG BỊ BLOCKED**. Quang Vinh có thể thực hiện ngay việc thu thập link tài liệu chính thức của DBOS, PostgreSQL, Node.js 22 LTS, trích dẫn chuẩn IEEE/ACM để chuẩn bị cho phần báo cáo.
- **[T07] Viết `README.md` (Hướng dẫn Reproducible):**
  - **Tình trạng:** **ĐANG BỊ BLOCKED bởi [T05] của Thế Vinh**. Quang Vinh chưa thể viết hoàn chỉnh hướng dẫn khi lệnh `npm run measure` và thư mục `results/` chưa sẵn sàng.

---

## 4. Bảng tổng hợp trạng thái & Phân công tiếp theo

| Thành viên | Task tiếp theo | Trạng thái | Yêu cầu hành động |
|---|---|---|---|
| **Dương (Harry)** | Merge PR `docs/agents-review` vào `main` | Sẵn sàng | Thực hiện merge nhánh của Thế Vinh |
| **Thế Vinh** | **[T04]** Viết script Chaos | **Hết bị chặn** (sau khi merge) | Tạo branch `test/chaos`, code kill process theo fixed steps: [3, 6, 7] |
| **Thế Vinh** | **[T05]** Viết lệnh `measure` | Bị chặn bởi T04 | Đợi T04 xong mới làm |
| **Quang Vinh** | **[T10]** Fact-check & Citation | **Không bị chặn** | Làm ngay phần fact-check và tài liệu tham khảo |
| **Quang Vinh** | **[T07]** Viết `README.md` | Bị chặn bởi T05 | Chờ Thế Vinh hoàn thành `npm run measure` |
