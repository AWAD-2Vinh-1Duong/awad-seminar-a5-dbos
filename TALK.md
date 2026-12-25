# Kịch bản slide T12 — Durable Execution for Long-Running Agents with DBOS

**Video thuyết trình:** https://www.youtube.com/watch?v=UGKJHRuhMKw

**Thời lượng mục tiêu: 7:35**, gồm đoạn demo đã cắt và hai lượt chuyển người. Giới hạn 10 phút. Slide và lời thoại dùng tiếng Việt, giữ tên API, lệnh và thuật ngữ kỹ thuật bằng tiếng Anh.

Dùng khung 16:9. Giữ màu Baseline nhất quán (xám đậm), DBOS (xanh dương) và điểm crash (đỏ, kèm nhãn). Chép phần **Nội dung chiếu** lên slide, đưa **Lời thoại** vào speaker notes. Mọi ô `[PLACEHOLDER …]` là việc nhóm cần thay bằng asset hoặc thông tin thật trước khi xuất PDF.

| Người phụ trách | Slide bổ sung nội dung và thuyết trình/quay | Phần việc | Thời lượng |
|---|---|---|---:|
| Dương | 01–03 | Mở đầu, câu hỏi nghiên cứu và workflow chung | 1:50 |
| Quang Vinh | 04–06 | Vẽ cơ chế checkpoint, trình bày cách đo, quay demo Baseline và Change | 3:15 |
| Thế Vinh | 07–10 | Đối chiếu số liệu, dựng bảng/biểu đồ, trình bày kết quả và kết luận | 2:30 |
| **Tổng** | **10 slide** | | **7:35** |

## Slide 01 — Durable Execution for Long-Running Agents with DBOS · 0:20

**Bố cục**

Tiêu đề lớn ở giữa. Dòng môn học và tên nhóm đặt dưới tiêu đề.

**Nội dung chiếu**

- Seminar A5 · CSC13114 — Advanced Web Application Development
- Dương · Quang Vinh · Thế Vinh
- Một workflow 10 bước phục hồi thế nào sau khi tiến trình bị dừng?

**Lời thoại**

> Nhóm em khảo sát durable execution cho agent chạy nhiều bước. Bọn em chạy cùng một workflow trên Node.js thuần và trên DBOS, rồi dừng tiến trình giữa chừng để xem mỗi cách phải làm lại bao nhiêu việc.

## Slide 02 — Sau crash, agent phải làm lại bao nhiêu? · 0:45

**Bố cục**

Nửa trên là timeline ngắn. Nửa dưới có ba ô chỉ số.

**Nội dung chiếu**

- Khi trạng thái chỉ nằm trong RAM, tiến trình mới mất kết quả đã tạo.
- Câu hỏi nghiên cứu: DBOS giảm bao nhiêu bước và lượt gọi LLM chạy lại, với chi phí checkpoint bao nhiêu ms/bước?
- Ba chỉ số: **Bước chạy lại · Lượt gọi LLM chạy lại · Overhead khi chạy bình thường**

**Asset**

**Timeline lúc tiến trình bị dừng** — Dựng hai hàng, mỗi hàng năm ô. Nối cuối hàng 1 với đầu hàng 2 bằng mũi tên.

- **Hàng 1:** ① Lập kế hoạch ✓ → ② Lấy phản hồi phần 1 ✓ → ③ Tóm tắt phần 1 ✓ → ④ Lấy phản hồi phần 2 ✓ → ⑤ Tóm tắt phần 2 ✓
- **Hàng 2:** ⑥ Lấy phản hồi phần 3 ⚡ → ⑦ Tóm tắt phần 3 → ⑧ Lấy tùy chọn → ⑨ Tổng hợp báo cáo → ⑩ Mô phỏng lưu báo cáo

Tô xanh bước 1–5 (**đã hoàn thành**), đánh dấu đỏ ngay đầu bước 6 (**SIGKILL khi log in `Starting Step 6`**) và để xám bước 7–10 (**chưa bắt đầu**). Log trước khi dừng ghi `Completed Step` cho bước 1–5 và chỉ ghi `Starting Step 6` cho bước 6 ở cả hai engine. [Mã workflow](src/baseline/agent.js) · [Log vòng 1](results/2026-12-15T02-25-41-985Z/run_1.json).

**Lời thoại**

> Hãy hình dung agent đã xử lý năm bước và vừa bắt đầu bước sáu thì bị dừng. Nếu chỉ giữ kết quả trong RAM, lần chạy mới phải làm lại từ đầu. DBOS lưu kết quả của từng bước để dùng lại sau crash, nhưng việc lưu cũng thêm thời gian cho lượt chạy bình thường. Nhóm đo cả lượng công việc phải lặp lẫn overhead để thấy hai mặt của lựa chọn này.

## Slide 03 — Cùng workflow phân tích phản hồi khách hàng · 0:45

**Bố cục**

Dùng hai hàng, mỗi hàng năm bước. Tô màu nhãn LLM và Tool, giữ số thứ tự dễ đọc.

**Nội dung chiếu**

| Bước | Thao tác | Bước | Thao tác |
|---|---|---|---|
| 1 | Lập kế hoạch · LLM | 6 | Lấy phần phản hồi 3 · Tool |
| 2 | Lấy phần phản hồi 1 · Tool | 7 | Tóm tắt phần 3 · LLM |
| 3 | Tóm tắt phần 1 · LLM | 8 | Lấy tùy chọn người dùng · Tool |
| 4 | Lấy phần phản hồi 2 · Tool | 9 | Tổng hợp báo cáo · LLM |
| 5 | Tóm tắt phần 2 · LLM | 10 | Mô phỏng lưu báo cáo · Tool |

- Cùng đầu vào, logic và thứ tự. LLM mock **1.500 ms**, Tool mock **300 ms** mỗi bước.
- Không cần API key. Chi phí gọi LLM thật bằng 0.

**Lời thoại**

> Agent lập kế hoạch, đọc và tóm tắt ba phần phản hồi, lấy tùy chọn người dùng rồi tổng hợp và lưu báo cáo mô phỏng. Hai bản chạy đúng mười thao tác này với cùng độ trễ giả lập. LLM nằm ở bước lẻ và tool ở bước chẵn. Quang Vinh sẽ giải thích khác biệt ở cách hai bản lưu tiến độ.

## Slide 04 — DBOS dùng lại kết quả đã checkpoint · 1:05

**Bố cục**

Hai lane cho cùng ví dụ crash ở bước 6. Thể hiện PostgreSQL ngay dưới lane DBOS, nối với các checkpoint 1–5.

**Nội dung chiếu**

| | Baseline — Node.js thuần | Change — DBOS |
|---|---|---|
| Khi đang chạy | Giữ trạng thái trong RAM | `DBOS.runStep` lưu kết quả bước vào PostgreSQL |
| Khởi động lại | Thực thi từ bước 1 | Cùng workflow ID, phát lại đầu ra đã lưu của bước 1–5 |
| Bước thực thi tiếp | 1–10 | 6–10 |

**Asset**

![Sơ đồ hai lane sau crash ở bước 6](slides/assets/s04-checkpoint-lanes.svg) — Baseline thực thi lại 1–10 (lặp 1–6); DBOS phát lại 1–5 từ PostgreSQL, thực thi lại bước 6 rồi chạy 7–10. Theo `logs.afterRestart` của K = 6 trong [run_1.json](results/2026-12-15T02-25-41-985Z/run_1.json).

**Lời thoại**

> Xin chào, mình là Phạm Quang Vinh. Tiếp theo, mình sẽ trình bày cơ chế checkpoint của DBOS, cách nhóm đo, và demo khi workflow bị kill ở bước sáu.
>
> Ở Baseline, tiến trình chết thì trạng thái trong RAM mất theo, nên lần chạy lại thực thi từ bước một. Ở Change, DBOS dùng lại kết quả của bước một đến năm từ PostgreSQL. Bước sáu chưa lưu được kết quả nên chạy lại, rồi workflow tiếp tục bước bảy đến mười.
>
> Ở Change, mỗi thao tác nằm trong một `DBOS.runStep`. Khi khởi động lại với cùng cơ sở dữ liệu, phiên bản ứng dụng và workflow ID, DBOS chạy lại thân workflow để dựng trạng thái từ đầu ra đã lưu. Callback của bước một đến năm được bỏ qua. Bước sáu chưa lưu được kết quả nên callback chạy lại.

## Slide 05 — Thiết kế phép đo · 1:00

**Bố cục**

Dải trên trình bày ma trận thí nghiệm. Hai thẻ dưới dành cho định nghĩa chỉ số.

**Nội dung chiếu**

- **5 vòng × 2 engine × 4 kịch bản = 40 lượt kịch bản**
- Kịch bản: không crash, `SIGKILL` tại `Starting Step 3`, `6`, `7`.
- Chạy lại: bước xuất hiện trong log bắt đầu cả trước kill và sau restart. Lọc bước lẻ để đếm lượt LLM.
- Overhead mỗi vòng = **(DBOS − Baseline) / 10** từ cặp chạy không crash. Báo cáo median và min–max.
- Node.js **22.22.1** · DBOS SDK **5.5.0** · PostgreSQL **16** trong Docker cục bộ.

**Lời thoại**

> Để đo, nhóm cho workflow chạy theo bốn kịch bản: một lần không crash, và ba lần bị kill đột ngột ở bước ba, sáu và bảy. Mỗi kịch bản chạy trên cả Baseline lẫn DBOS, lặp lại năm vòng, tổng cộng bốn mươi lượt. Script theo dõi log, thấy dòng "Starting Step" đúng bước cần kill thì gửi SIGKILL, rồi khởi động lại để xem engine phải làm lại bao nhiêu bước.
>
> Nhóm dùng hai chỉ số, đều đếm thẳng từ log.
>
> Chỉ số thứ nhất là số bước chạy lại. Một bước bị tính là chạy lại nếu dòng "Starting Step" của nó xuất hiện cả trước khi bị kill lẫn sau khi khởi động lại. Ví dụ kill ở bước sáu: Baseline làm lại cả sáu bước, còn DBOS chỉ làm lại bước sáu. Trong đó, các bước lẻ là bước gọi LLM, nên nhóm đếm riêng số lượt LLM bị gọi lại.
>
> Chỉ số thứ hai là overhead, tức cái giá phải trả cho việc lưu checkpoint. Nhóm lấy lượt không crash, đem thời gian của DBOS trừ thời gian của Baseline trong cùng vòng, rồi chia cho mười bước. Kết quả là số mili giây DBOS chậm hơn trên mỗi bước, báo cáo theo trung vị của năm vòng.

## Slide 06 — Demo crash ở bước 6 · 1:10

**Bố cục**

Đặt lệnh đo ở đầu slide. Hai cột bên dưới là ảnh terminal Baseline và Change. Khi quay, dùng cùng kích thước chữ và cùng vùng crop cho hai cột.

**Nội dung chiếu**

- Chạy phép đo đầy đủ: `npm ci` → `npm run measure` → `results/<timestamp>/`.
- Cùng điểm dừng: `Starting Step 6`. So sánh **bước thực thi đầu tiên sau restart**.
- **Baseline** — khối terminal trích `logs.afterRestart` (vòng 1, K = 6): bước đầu sau restart **1**, bước chạy lại **6**, LLM chạy lại **3**.
- **Change / DBOS** — khối terminal trích `logs.afterRestart` (vòng 1, K = 6): workflow ID `chaos-durable-k6-1797301598697`, bước đầu sau restart **6**, bước chạy lại **1**, LLM chạy lại **0**.
- đầu ra thật của `npm run analyze results/2026-12-15T02-25-41-985Z` (cùng bảng mà `npm run measure` in ở cuối), thư mục `results/2026-12-15T02-25-41-985Z/`. Kiểm tra lại ngày 19/12 bằng `npm run chaos -- baseline 6` và `npm run chaos -- durable 6` (Postgres tạm cổng 5455): cùng 1 / 6 / 3 và 6 / 1 / 0.

**Chuẩn bị và quay — Quang Vinh**

1. Quay đầu và cuối của một lượt `npm run measure` đã chuẩn bị với Node.js 22 và Docker Compose. Lượt đo tham chiếu mất khoảng 8 phút, nên cắt đoạn chờ ở giữa. Kịch bản đầy đủ sử dụng Postgres riêng của repo hoặc Postgres thử nghiệm đã cấu hình.
2. Để quay riêng tình huống bước 6, dùng `npm run chaos -- baseline 6` và `npm run chaos -- durable 6`. Chuẩn bị Postgres trước khi chạy lệnh durable, ví dụ `npm run db:up` cho cấu hình mặc định. CLI chaos in JSON tóm tắt, dùng `stepsAfterRestart[0]`, `reExecutedSteps` và `reExecutedLlmCalls` để điền các ô trên. Nếu cần ảnh các dòng `Starting Step` thực tế, lấy `logs.afterRestart` từ tệp `run_N.json` của phép đo đầy đủ.
3. Chia 70 giây thành **15 giây** giới thiệu lệnh đo, **40 giây** so sánh hai kết quả bước 6, **15 giây** chỉ thư mục kết quả và chuyển người. Bản PDF dùng ảnh tĩnh, video dùng clip đã cắt.
4. Đối chiếu ảnh với kịch bản bước 6 trong [run_1.json](results/2026-12-15T02-25-41-985Z/run_1.json). Lượt tham chiếu có Baseline **1 / 6 / 3**, DBOS **6 / 1 / 0** theo thứ tự **bước đầu sau restart / bước chạy lại / LLM chạy lại**. Điền từ lần quay thật và giữ riêng khỏi bảng tổng hợp nếu dùng lượt đo khác.

**Lời thoại**

> Lệnh `npm run measure` chạy cả ma trận và ghi log từng vòng. Ở đây nhóm demo riêng tình huống kill ở bước sáu cho cả hai engine.
>
> Cột trái là Baseline. Sau restart, bước đầu tiên là bước một, nên chạy lại sáu bước, trong đó ba lượt gọi LLM. Cột phải là DBOS. Sau restart, workflow thực thi từ bước sáu, vì năm kết quả đầu đã có trong PostgreSQL. Chỉ một bước chạy lại, và không có lượt LLM nào phải gọi lại. Trường `reExecutedSteps` đếm các bước xuất hiện ở cả hai lần chạy.
>
> Log đầy đủ của từng vòng nằm trong thư mục `results`. Từ log của năm vòng, Thế Vinh sẽ trình bày kết quả tổng hợp.

## Slide 07 — DBOS chạy lại một bước ở ba điểm crash · 0:45

**Bố cục**

Bảng ở giữa. Làm nổi hàng K = 6 để nối với demo.

**Nội dung chiếu**

| Crash tại bước | Bước chạy lại Baseline | Bước chạy lại DBOS | LLM chạy lại Baseline | LLM chạy lại DBOS |
|---|---:|---:|---:|---:|
| 3 · LLM | 3 | 1 | 2 | 1 |
| 6 · Tool | 6 | 1 | 3 | 0 |
| 7 · LLM | 7 | 1 | 4 | 1 |

Median của 5 vòng cho từng kịch bản. Mỗi ô có min = max. [Dữ liệu tổng hợp](results/2026-12-15T02-25-41-985Z/summary.json).

**Lời thoại**

> Ở K bằng sáu, Baseline lặp sáu bước, trong đó ba bước LLM. DBOS chỉ lặp bước sáu, vốn là tool, nên số lượt LLM chạy lại bằng không. Khi dừng ở bước ba hoặc bảy, DBOS vẫn chỉ lặp một bước, nhưng lần này bước bị gián đoạn là LLM. Mẫu quan sát này giống nhau ở cả năm vòng.

## Slide 08 — Overhead trung vị 13,3 ms/bước · 0:40

**Bố cục**

Đặt **13,3 ms/bước** làm số lớn, bên cạnh là bảng nhỏ hoặc biểu đồ điểm theo vòng.

**Nội dung chiếu**

| Chỉ số khi không crash | Median | Min–max |
|---|---:|---:|
| Baseline (ms/workflow) | 9.028 | 9.027–9.029 |
| DBOS (ms/workflow) | 9.162 | 9.125–9.178 |
| Overhead theo cặp (ms/bước) | 13,3 | 9,8–14,9 |

**Asset tùy chọn**

![Overhead theo vòng](slides/assets/s08-overhead-by-round.png) — 5 điểm theo vòng (9,8 · 13,3 · 14,9 · 14,6 · 13,3 ms/bước), trục ms/bước, đường median 13,3. Bản vector: [s08-overhead-by-round.svg](slides/assets/s08-overhead-by-round.svg). [Dữ liệu tổng hợp](results/2026-12-15T02-25-41-985Z/summary.json).

**Lời thoại**

> Chi phí bổ sung trung vị là 13,3 mili giây mỗi bước, hay khoảng 133 mili giây cho workflow khoảng chín giây. Nhóm tính hiệu thời gian trong từng vòng rồi lấy trung vị của năm hiệu đã chia mười. Timer đo thời gian thực thi workflow, bỏ phần khởi động tiến trình và `DBOS.launch()`.

## Slide 09 — Khi nào checkpoint đáng chi phí? · 0:40

**Bố cục**

Hai cột “Có lợi khi” và “Cân nhắc khi”. Một dải dưới cùng ghi phạm vi đo.

**Nội dung chiếu**

- **Có lợi khi:** bước chậm hoặc tốn kém để lặp, crash xảy ra đủ thường xuyên.
- **Cân nhắc khi:** bước ngắn và rẻ, crash hiếm hoặc yêu cầu độ trễ nghiêm ngặt.
- **Tác vụ có side effect:** thao tác bị gián đoạn có thể chạy lại. Dùng khóa idempotency khi lặp có hậu quả, ví dụ gửi email hai lần.
- **Phạm vi đo:** mock, Postgres cục bộ, năm vòng trên một máy, crash ở đầu bước. Chưa đo thời gian phục hồi đầu cuối.

**Lời thoại**

> Checkpoint hữu ích khi việc lặp các bước hoàn thành đắt hơn overhead phải trả trên mọi lượt chạy. Độ trễ đo được ở đây gắn với mock và Postgres cục bộ, nên hệ thống thật cần đo lại theo workload của mình. Nếu bước bị gián đoạn có thể gửi email hoặc tạo thanh toán, phần gọi dịch vụ vẫn cần idempotency để tránh thực hiện trùng.

## Slide 10 — Kết luận và tái lập · 0:25

**Bố cục**

Hai số liệu lớn ở nửa trên, repo và lệnh chạy ở chân slide.

**Nội dung chiếu**

- **1 bước chạy lại** với DBOS tại K = 3, 6, 7; Baseline lần lượt **3, 6, 7**.
- **13,3 ms/bước** overhead trung vị trong các lượt không crash.
- Tái lập: Node.js 22 + Docker Compose → `npm ci` → `npm run measure`.
- [Mã nguồn và báo cáo](https://github.com/AWAD-2Vinh-1Duong/awad-seminar-a5-dbos) · [Kết quả tham chiếu](results/2026-12-15T02-25-41-985Z/summary.json)

**Asset tùy chọn**

![QR tới GitHub repo](slides/assets/s10-repo-qr.png) — QR trỏ tới https://github.com/AWAD-2Vinh-1Duong/awad-seminar-a5-dbos (đã giải mã lại khớp URL). Bản vector: [s10-repo-qr.svg](slides/assets/s10-repo-qr.svg). Repo hiện đang private: phải chuyển sang public trước khi quay thì người xem mới mở được.

**Lời thoại**

> Với ba điểm crash đã thử, DBOS giữ được kết quả của các bước hoàn thành và chỉ lặp bước đang dở. Chi phí bổ sung trung vị là 13,3 mili giây mỗi bước. Repo có lệnh đo, log và bảng tổng hợp để người xem tái lập và kiểm tra. Cảm ơn thầy cô và các bạn.

## Bàn giao deck

- [ ] Cả nhóm điền các nội dung và tài liệu minh họa còn thiếu theo dải slide được phân công.
- [x] Quang Vinh dùng Claude Code để dựng deck. Bản hiện hành (19/12): `slides/slides.html` theo skill **frontend-slides** (github.com/zarazhangrui/frontend-slides, MIT; preset Swiss Modern, mật độ thưa), 13 slide, lời thoại nằm trong comment đầu mỗi `<section>`; PDF xuất bằng `scripts/export-pdf.sh` của skill ra `slides/slides.pdf` và bản sao `slides.pdf` ở gốc repo. 13 slide vẫn giữ thứ tự 10 slide của kịch bản: Dương 1–4 (kịch bản 01–03), Quang Vinh 5–9 (04–06), Thế Vinh 10–13 (07–10). Bản Marp cũ (`slides/slides.md`) đã xóa ngày 19/12.
- [ ] Cả nhóm chạy thử đủ ba phần với PDF và clip demo đã cắt, kiểm tra thời lượng, ảnh minh họa và khả năng đọc terminal.
- [ ] Dương quay slide 01–03 (T13), Quang Vinh quay slide 04–06 (T14) và Thế Vinh quay slide 07–10 (T15). Mỗi người vừa chiếu PDF chung vừa trình bày phần mình.
