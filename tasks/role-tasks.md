## Phân công nhiệm vụ chi tiết (`role-tasks.md`)

Task đầu tiên (Quang Vinh và Thế Vinh thực hiện): Kiểm tra và đánh giá các quyết định kiến trúc "stack" trong file awad-seminar-a5-dbos\AGENTS.md đã phù hợp chưa. Có thể dựa vào file awad-seminar-a5-dbos\context-for-agents.md để nắm rõ context của nhóm hiện tại. Ngoài ra, kiểm tra file AGENTS.md có bât kỳ vấn đề nào không đối với yêu cầu Seminar ?.

**👤 Dương (AI Agent & Báo cáo cốt lõi)**

* [x] **[T01]** Khởi tạo repository, cấu trúc file ban đầu và phân quyền.
* [x] **[T02]** Viết mã nguồn cho hệ thống cơ sở (Baseline Agent) bằng Node.js thuần.
* [x] **[T08]** Chịu trách nhiệm ghi chép và rà soát file `AI-LOG.md` hàng ngày.
* [x] **[T09]** Viết phần dẫn nhập và mô tả cơ chế thực thi của hệ thống trong `REPORT.md`.
* [ ] **[T13]** Thuyết trình phần mở đầu trong video báo cáo.
* [ ] **Nhiệm vụ hàng ngày:** Điền nhật ký công việc vào `tasks/logs/duong-process-log.md`.
* *(Cùng nhóm thực hiện: T12, T17, T18).*

**👤 Quang Vinh (Durable Execution & Môi trường chuẩn)**

* [x] **[T03]** Tích hợp DBOS để biến kịch bản Agent thành Durable Workflow và chuẩn hóa môi trường local.
* [ ] **[T07]** Viết tài liệu `README.md` đảm bảo 100% tái tạo lại được kết quả (reproducible).
* [x] **[T10]** Rà soát fact-check và trích dẫn các công cụ sử dụng. Xem [tài liệu bàn giao cho báo cáo](../docs/fact-check.md).
* [ ] **[T14]** Thực hiện demo trực tiếp trong video thuyết trình.
* **Nhiệm vụ hàng ngày:** Điền nhật ký công việc vào `tasks/logs/quang-vinh-process-log.md`.
* *(Cùng nhóm thực hiện: T12, T17, T18).*

**👤 Thế Vinh (Chaos Testing & Đo lường số liệu)**

* [x] **[T04]** Viết script đánh sập tiến trình ngẫu nhiên (Chaos test).
* [x] **[T05]** Viết lệnh tự động hóa `measure` chạy 5 lần và xuất log kết quả thô.
* [x] **[T06]** Viết script tính toán các chỉ số thống kê (trung vị, độ phân tán) từ log thô.
* [x] **[T11]** Viết phần kết quả (Findings) và khuyến nghị (Recommendation) vào `REPORT.md`.
* [ ] **[T15]** Trình bày các con số đo lường ở phần kết video.
* [ ] **[T16]** Xử lý việc upload video và đăng bài lên Facebook.
* **Nhiệm vụ hàng ngày:** Điền nhật ký công việc vào `tasks/logs/the-vinh-process-log.md`.
* *(Cùng nhóm thực hiện: T12, T17, T18).*


### LUỒNG PHỤ THUỘC CÔNG VIỆC (TASK DEPENDENCY FLOW)

**Giai đoạn 1: Coding (Nút thắt cổ chai nằm ở Dương)**
Đây là giai đoạn các task nối đuôi nhau tuyến tính. Người sau bắt buộc phải đợi người trước làm xong mới có thể bắt đầu phần code của mình.

* **[T01] (Dương - Setup Repo)** -> **Block toàn bộ dự án.** Mọi người cần repo để clone về.
* **[T02] (Dương - Code Baseline)** -> **Block [T03] của Quang Vinh.** Quang Vinh bắt buộc phải có luồng Agent 10 bước bằng Node.js thuần của Dương thì mới biết đường dùng DBOS để "bọc" luồng đó lại thành Durable workflow.
* **[T02] & [T03]** -> **Block [T04] của Thế Vinh.** Thế Vinh cần cả 2 bản code (Baseline và DBOS) đã hoàn thiện logic để bắt đầu chèn script "Kill" (đánh sập) vào giữa chừng.

**Giai đoạn 2: Measurement & Automation (Nút thắt cổ chai nằm ở Thế Vinh)**

* **[T04] (Thế Vinh - Chaos Script)** -> **Block [T05] (Tự động hóa 5 lần chạy).** Phải đánh sập được mới có thể cho chạy lặp lại.
* **[T05] (Thế Vinh - Lệnh measure & Log thô)** -> **Block [T06] (Tính toán số liệu)** và **Block [T07] của Quang Vinh (Viết README).** Quang Vinh cần lệnh `npm run measure` chạy trơn tru cuối cùng từ Thế Vinh để có thể viết hướng dẫn `README.md` chính xác từng chữ.
* **[T06] (Thế Vinh - Ra số liệu Median/Spread)** -> **Block [T11] (Thế Vinh - Viết phần Kết quả REPORT).** Có số liệu thật thì mới có thể kết luận và đưa ra khuyến nghị.

**Giai đoạn 3: Documentation & Báo cáo (Chạy song song)**
Trong giai đoạn này, các bạn có thể làm song song, nhưng ghép lại ở phần slide:

* **[T09] (Dương - Mở đầu REPORT)**: Có thể viết ngay sau khi xong [T02].
* **[T10] (Quang Vinh - Fact-check)**: Có thể làm ngay sau khi xong [T03].
* **[T09], [T10], [T11]** -> **Block [T12] (Cả nhóm - Làm Slide).** Slide là bản tóm tắt của Báo cáo, nên Báo cáo phải có đủ dàn ý và số liệu cuối cùng (từ T11) mới làm được Slide.

**Giai đoạn 4: Quay Video & Nộp bài**

* **[T12] (Làm Slide)** -> **Block [T13], [T14], [T15] (Quay Video).** Có slide PDF chung mới có thể chia nhau ra quay màn hình.
* *Lưu ý riêng cho Quang Vinh [T14]:* Để quay video Demo, bắt buộc [T05] và [T07] phải hoàn hảo.


* **[T13], [T14], [T15] (Hoàn thiện file Video)** -> **Block [T16] (Thế Vinh - Upload & Đăng Facebook).**
* **Mọi Task từ T01 đến T16** -> **Block [T17] (Cả nhóm - Self-Assessment & Nén file Zip).** Bạn chỉ có thể đánh giá điểm và nộp bài khi mọi thứ đã nằm đầy đủ trên nhánh `main`.

---

### 💡 Bảng tóm tắt chặn (Blocker Summary) cho từng cá nhân:

* **Quang Vinh** không thể code DBOS nếu **Dương** chưa code xong Baseline Node.js.
* **Thế Vinh** không thể làm tính năng "đánh sập" nếu **Quang Vinh** chưa hoàn thiện DBOS.
* **Quang Vinh** không thể viết `README.md` nếu **Thế Vinh** chưa hoàn thiện lệnh `measure`.
* **Dương và Quang Vinh** không thể kết luận báo cáo và làm slide nếu **Thế Vinh** chưa trích xuất xong số liệu đo lường.
