## Danh sách Checklist tổng thể (`checklist.md`)

**Giai đoạn 1: Khởi tạo & Lập trình hệ thống (Code & Setup)**

* [x] **[T01]** Tạo Public GitHub repository và thiết lập phân quyền cho nhóm.


* [x] **[T02]** Code kịch bản Agent 10 bước (Baseline): Bằng Node.js thuần, sử dụng hàm mock giả lập gọi LLM API để đảm bảo tốn 0 đồng chi phí.


* [x] **[T03]** Tích hợp DBOS (Change): Chuyển workflow sang chạy trên framework DBOS, thiết lập cấu hình cơ sở dữ liệu local (như SQLite hoặc Docker Postgres).


* [x] **[T04]** Viết script Chaos: Chèn đoạn mã chủ động giết (`kill`) tiến trình một cách ngẫu nhiên khi nó đang chạy giữa chừng.



**Giai đoạn 2: Đo lường & Ghi nhận kết quả (Measurement)**

* [x] **[T05]** Cấu hình lệnh `npm run measure`: Tự động chạy kịch bản ít nhất 5 lần và ghi toàn bộ kết quả thô vào thư mục `results/`.


* [ ] **[T06]** Viết script phân tích số liệu: Trích xuất độ trễ (overhead ms/step), đếm số bước/số lần gọi LLM phải chạy lại, và tính toán số liệu Trung vị (median) cùng Độ phân tán (spread).


* [ ] **[T07]** Viết `README.md`: Cung cấp hướng dẫn step-by-step để một máy tính mới hoàn toàn (fresh clone) có thể chạy thành công lệnh measure.



**Giai đoạn 3: Viết Báo cáo & Tài liệu (Documentation)**

* [x] **[T08]** Thiết lập và duy trì `AI-LOG.md`: Ghi chép chi tiết các prompt, lỗi sai của AI và cách khắc phục trong suốt dự án.


* [ ] **[T09]** Viết nội dung cốt lõi của `REPORT.md`: Câu hỏi nghiên cứu, mô tả môi trường (setup), định nghĩa Baseline/Change, và giải thích bản chất của lãng phí khi tiến trình sập.


* [x] **[T10]** Kiểm chứng phiên bản, API và ngày phát hành. [Kết quả, trích dẫn và đoạn văn để tích hợp vào báo cáo](../docs/fact-check.md).


* [ ] **[T11]** Viết phần "Findings and recommendation" trong `REPORT.md`: Báo cáo số liệu, giới hạn đo lường, và khuyến nghị khi nào không nên dùng hệ thống lưu trạng thái.



**Giai đoạn 4: Trình bày & Đóng gói nộp bài (Presentation & Submission)**

* [ ] **[T12]** Thiết kế slide thuyết trình và xuất ra file `slides.pdf`.


* [ ] **[T13]** Quay video (Mở đầu): Trình bày vấn đề và câu hỏi nghiên cứu.


* [ ] **[T14]** Quay video (Phần thân): Demo chạy lệnh `measure` và giải thích cơ chế DBOS checkpoint.


* [ ] **[T15]** Quay video (Phần kết): Báo cáo số liệu, độ trễ và chốt kết luận.


* [ ] **[T16]** Đăng tải video (điền link vào `TALK.md`) và đăng bài lên group Facebook AWAD FIT HCMUS.


* [ ] **[T17]** Hoàn thành `SELF_ASSESSMENT_REPORT.md` theo rubric và đóng gói mã nguồn thành file `.zip` đúng định dạng tên.



**Giai đoạn 5: Hậu nộp bài (Red-team)**

* [ ] **[T18]** Phân tích nhóm đối thủ (Red-team): Clone repo của đội bạn, chạy kiểm chứng và mở Issue bắt lỗi có kèm bằng chứng.


