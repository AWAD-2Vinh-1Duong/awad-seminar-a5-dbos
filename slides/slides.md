---
marp: true
theme: default
paginate: true
size: 16:9
title: Durable Execution for Long-Running Agents with DBOS
footer: Seminar A5 · DBOS Durable Execution
style: |
  section {
    font-family: 'Noto Sans', 'Helvetica Neue', sans-serif;
  }
  section.small-table table { font-size: 0.85em; }
  /* Seminar additions: see slides/visual-template-seminar-vi.md */
  section {
    font-size: 26px;
    color: #191919;
    background: #ffffff;
    padding: 48px 64px 56px;
    justify-content: flex-start;
  }
  h1 { font-size: 40px; color: #191919; margin: 0 0 18px; }
  h1 .muted { color: #666666; font-weight: 400; }
  code, pre { font-family: 'JetBrains Mono', 'DejaVu Sans Mono', monospace; }
  code { background: #f2f2f2; color: #191919; padding: 1px 6px; border-radius: 4px; font-size: 0.9em; }
  strong { color: #191919; }
  table { border-collapse: collapse; font-size: 23px; margin: 6px 0; }
  th { background: #f2f2f2; color: #191919; }
  th, td { border: 1px solid #d9d9d9; padding: 6px 14px; }
  footer { color: #8c8c8c; font-size: 14px; }
  section::after { color: #8c8c8c; font-size: 14px; }
  .base { color: #3d3d3d; font-weight: 700; }
  .dbos { color: #1f6feb; font-weight: 700; }
  .crash { color: #d1242f; font-weight: 700; }
  .small { font-size: 18px; color: #666666; }
  .row { display: flex; gap: 10px; margin: 6px 0; align-items: center; }
  .step { flex: 1; border-radius: 10px; padding: 8px 6px; text-align: center; font-size: 17px; line-height: 1.25; min-height: 68px; display: flex; flex-direction: column; justify-content: center; }
  .done { background: #1f6feb; color: #fff; }
  .hit { background: #fff; color: #d1242f; border: 4px solid #d1242f; font-weight: 700; }
  .todo { background: #ececec; color: #666666; }
  .llm { background: #e7f0fe; color: #1f6feb; border: 2px solid #1f6feb; }
  .tool { background: #f2f2f2; color: #3d3d3d; border: 2px solid #8c8c8c; }
  .kpis { display: flex; gap: 18px; margin-top: 18px; }
  .kpi { flex: 1; border: 2px solid #d9d9d9; border-radius: 12px; padding: 14px 18px; font-size: 22px; }
  .kpi b { display: block; font-size: 26px; margin-bottom: 4px; }
  .cols { display: flex; gap: 22px; }
  .cols > div { flex: 1; }
  .card { border: 2px solid #d9d9d9; border-radius: 12px; padding: 12px 18px; font-size: 21px; }
  section.roomy .card { font-size: 26px; padding: 18px 24px; }
  section.roomy .small { font-size: 21px; }
  .card.b { border-color: #3d3d3d; }
  .card.d { border-color: #1f6feb; }
  .term { background: #1e1e1e; color: #e6e6e6; border-radius: 10px; padding: 10px 14px; font-family: 'JetBrains Mono', monospace; font-size: 13.5px; line-height: 1.35; white-space: pre; overflow: hidden; }
  .term .k { color: #ff7b72; }
  .term .g { color: #8b949e; }
  .term .y { color: #e3b341; }
  .big { font-size: 96px; font-weight: 800; color: #1f6feb; line-height: 1; }
  .big small { font-size: 34px; font-weight: 600; }
  section.lead { justify-content: center; text-align: center; }
  section.lead h1 { font-size: 52px; margin-bottom: 8px; }
  section.lead h2 { font-size: 28px; color: #3d3d3d; font-weight: 400; }
  section.lead p { font-size: 26px; color: #3d3d3d; }
---

<!-- _class: lead -->
<!-- _paginate: false -->

# Durable Execution for Long-Running Agents with DBOS
## Seminar A5 · CSC13114 — Advanced Web Application Development

**Dương · Quang Vinh · Thế Vinh**

<span class="dbos">Một workflow 10 bước phục hồi thế nào sau khi tiến trình bị dừng?</span>

**Date:** 2026-12

<!--
[Dương · 0:20]
Nhóm em khảo sát durable execution cho agent chạy nhiều bước. Bọn em chạy cùng một workflow trên Node.js thuần và trên DBOS, rồi dừng tiến trình giữa chừng để xem mỗi cách phải làm lại bao nhiêu việc.
-->

---

# Sau crash, agent phải làm lại bao nhiêu?

<div class="row">
<div class="step done">① Lập kế hoạch ✓</div><div class="step done">② Lấy phản hồi phần 1 ✓</div><div class="step done">③ Tóm tắt phần 1 ✓</div><div class="step done">④ Lấy phản hồi phần 2 ✓</div><div class="step done">⑤ Tóm tắt phần 2 ✓</div>
</div>
<div class="row">
<div class="step hit">⑥ Lấy phản hồi phần 3 ⚡</div><div class="step todo">⑦ Tóm tắt phần 3</div><div class="step todo">⑧ Lấy tùy chọn</div><div class="step todo">⑨ Tổng hợp báo cáo</div><div class="step todo">⑩ Mô phỏng lưu báo cáo</div>
</div>
<p class="small">Xanh: đã hoàn thành · <span class="crash">Đỏ: <code>SIGKILL</code> khi log in <code>Starting Step 6</code></span> · Xám: chưa bắt đầu</p>

- Khi trạng thái chỉ nằm trong RAM, tiến trình mới mất kết quả đã tạo.
- **Câu hỏi nghiên cứu:** DBOS giảm bao nhiêu bước và lượt gọi LLM chạy lại, với chi phí checkpoint bao nhiêu ms/bước?

<div class="kpis">
<div class="kpi"><b>Bước chạy lại</b>sau khi restart</div>
<div class="kpi"><b>Lượt gọi LLM chạy lại</b>bước 1, 3, 5, 7, 9</div>
<div class="kpi"><b>Overhead</b>khi chạy bình thường (ms/bước)</div>
</div>

<!--
[Dương · 0:45]
Hãy hình dung agent đã xử lý năm bước và vừa bắt đầu bước sáu thì bị dừng. Nếu chỉ giữ kết quả trong RAM, lần chạy mới phải làm lại từ đầu. DBOS lưu kết quả của từng bước để dùng lại sau crash, nhưng việc lưu cũng thêm thời gian cho lượt chạy bình thường. Nhóm đo cả lượng công việc phải lặp lẫn overhead để thấy hai mặt của lựa chọn này.
-->

---

# Cùng workflow phân tích phản hồi khách hàng

<div class="row">
<div class="step llm">1 · Lập kế hoạch<br><b>LLM</b></div><div class="step tool">2 · Lấy phần phản hồi 1<br><b>Tool</b></div><div class="step llm">3 · Tóm tắt phần 1<br><b>LLM</b></div><div class="step tool">4 · Lấy phần phản hồi 2<br><b>Tool</b></div><div class="step llm">5 · Tóm tắt phần 2<br><b>LLM</b></div>
</div>
<div class="row">
<div class="step tool">6 · Lấy phần phản hồi 3<br><b>Tool</b></div><div class="step llm">7 · Tóm tắt phần 3<br><b>LLM</b></div><div class="step tool">8 · Lấy tùy chọn người dùng<br><b>Tool</b></div><div class="step llm">9 · Tổng hợp báo cáo<br><b>LLM</b></div><div class="step tool">10 · Mô phỏng lưu báo cáo<br><b>Tool</b></div>
</div>

- Cùng đầu vào, logic và thứ tự ở <span class="base">Baseline</span> và <span class="dbos">DBOS</span>.
- LLM mock **1.500 ms**, Tool mock **300 ms** mỗi bước.
- Không cần API key. Chi phí gọi LLM thật bằng 0.

<!--
[Dương · 0:45]
Agent lập kế hoạch, đọc và tóm tắt ba phần phản hồi, lấy tùy chọn người dùng rồi tổng hợp và lưu báo cáo mô phỏng. Hai bản chạy đúng mười thao tác này với cùng độ trễ giả lập. LLM nằm ở bước lẻ và tool ở bước chẵn. Quang Vinh sẽ giải thích khác biệt ở cách hai bản lưu tiến độ.
-->

---

# DBOS dùng lại kết quả đã checkpoint

![w:780](assets/s04-checkpoint-lanes.svg)

<div style="font-size:20px">

| | <span class="base">Baseline — Node.js thuần</span> | <span class="dbos">Change — DBOS</span> |
|---|---|---|
| Khi đang chạy | Giữ trạng thái trong RAM | `DBOS.runStep` lưu kết quả bước vào PostgreSQL |
| Khởi động lại | Thực thi từ bước 1 | Cùng workflow ID, phát lại đầu ra đã lưu của bước 1–5 |

</div>

<!--
[Quang Vinh · 0:55]
Ở Baseline, tiến trình chết thì trạng thái trong RAM mất theo. Ở Change, mỗi thao tác nằm trong một DBOS.runStep. Khi khởi động lại với cùng cơ sở dữ liệu, phiên bản ứng dụng và workflow ID, DBOS chạy lại thân workflow để dựng trạng thái từ đầu ra đã lưu. Callback của bước 1 đến 5 được bỏ qua. Bước 6 chưa lưu được kết quả nên callback chạy lại, rồi workflow tiếp tục các bước 7 đến 10.
-->

---

# Thiết kế phép đo

<div class="kpis" style="margin-top:0">
<div class="kpi" style="text-align:center"><b>5 vòng × 2 engine × 4 kịch bản = 40 lượt kịch bản</b>Kịch bản: không crash · <code>SIGKILL</code> tại <code>Starting Step 3</code>, <code>6</code>, <code>7</code></div>
</div>

<div class="cols" style="margin-top:18px">
<div class="card">

**Bước / LLM chạy lại**

Bước xuất hiện trong log `Starting Step` **cả trước kill và sau restart**, kể cả bước đang dở. Lọc bước lẻ (1, 3, 5, 7, 9) để đếm lượt LLM.

</div>
<div class="card">

**Overhead (ms/bước)**

Mỗi vòng: **(DBOS − Baseline) / 10** từ cặp chạy không crash, đo bởi script gọi. Báo cáo **median** và **min–max** của 5 vòng.

</div>
</div>

<p class="small" style="margin-top:22px">Node.js 22.22.1 · DBOS SDK 5.5.0 · PostgreSQL 16 trong Docker cục bộ · nguồn: <code>results/2026-12-15T02-25-41-985Z/meta.json</code></p>

<!--
[Quang Vinh · 0:45]
Mỗi vòng chạy đầy đủ bốn kịch bản trên cả hai engine. Script chờ dòng báo bắt đầu bước rồi gửi SIGKILL. Một bước được tính chạy lại nếu nó xuất hiện trong log bắt đầu của cả hai lần chạy, kể cả bước đang dở lúc bị kill. Để đo overhead, nhóm lấy chênh lệch thời gian workflow giữa hai lượt không crash trong cùng vòng rồi chia mười.
-->

---

# Demo crash ở bước 6

<p style="margin:0 0 8px; font-size:22px"><code>npm ci</code> → <code>npm run measure</code> → <code>results/&lt;timestamp&gt;/</code> · cùng điểm dừng <code>Starting Step 6</code></p>

<div class="cols">
<div>
<p style="margin:0 0 6px; font-size:21px"><span class="base">Baseline</span> · bắt đầu lại ở bước <b>1</b> · chạy lại <b>6</b> · LLM <b>3</b></p>
<div class="term"><span class="g">── sau restart ──</span>
Starting Step 1: Analyze request and create…
Completed Step 1
Starting Step 2: Fetch feedback chunk 1 from DB
<span class="g">…</span>
Starting Step 5: Summarize chunk 2
Completed Step 5
<span class="k">Starting Step 6: Fetch feedback chunk 3 from DB</span>
Completed Step 6
<span class="g">… Step 7–10 …</span>
<span class="y">{"totalExecutionTimeMs":9027,"totalTokensUsed":750}</span></div>
</div>
<div>
<p style="margin:0 0 6px; font-size:21px"><span class="dbos">DBOS</span> · bắt đầu lại ở bước <b>6</b> · chạy lại <b>1</b> · LLM <b>0</b></p>
<div class="term"><span class="g">── sau restart ──</span>
Initializing DBOS (v5.5.0)
<span class="g">…</span>
Application version: 1.0.0
<span class="y">Recovering 1 workflows from application version 1.0.0</span>
DBOS launched!
Durable workflow ID: chaos-durable-k6-1797301598697
<span class="k">Starting Step 6: Fetch feedback chunk 3 from DB</span>
Completed Step 6
Starting Step 7: Summarize chunk 3
<span class="g">… Step 8–10 …</span>
<span class="y">{"workflowID":"chaos-durable-k6-…","totalExecutionTimeMs":5026,…}</span></div>
</div>
</div>

<div class="term" style="margin-top:10px; font-size:12.5px">$ npm run analyze results/2026-12-15T02-25-41-985Z
Checkpointing overhead, DBOS vs baseline: 13.3 (min 9.8, max 14.9) ms/step
<span class="k">Kill at Step 6            | 6 (min 6, max 6) | 3 (min 3, max 3) | 1 (min 1, max 1) | 0 (min 0, max 0)</span>
Written to results/2026-12-15T02-25-41-985Z/summary.json</div>

<p class="small" style="margin-top:4px; font-size:15px">Log trích từ <code>run_1.json</code> (vòng 1, K = 6, <code>logs.afterRestart</code>) · chạy lại <code>npm run chaos</code> ngày 19/12 cho cùng kết quả.</p>

<!--
[Quang Vinh · 1:10 — 15 s lệnh đo, 40 s so sánh bước 6, 15 s thư mục kết quả]
Lệnh measure chạy cả ma trận và ghi log từng vòng. Đoạn quay đã cắt phần chờ. Ở tình huống bước sáu, cột trái cho thấy Baseline bắt đầu lại ở bước 1. Cột phải cho thấy DBOS thực thi từ bước 6 vì năm kết quả đầu đã có trong PostgreSQL. Trường reExecutedSteps đếm các bước xuất hiện ở cả hai lần chạy. Từ log của năm vòng, Thế Vinh sẽ trình bày kết quả tổng hợp.
-->

---

# DBOS chạy lại một bước ở ba điểm crash

| Crash tại bước | Bước chạy lại <span class="base">Baseline</span> | Bước chạy lại <span class="dbos">DBOS</span> | LLM chạy lại <span class="base">Baseline</span> | LLM chạy lại <span class="dbos">DBOS</span> |
|---|---:|---:|---:|---:|
| 3 · LLM | 3 | 1 | 2 | 1 |
| <span class="crash">6 · Tool</span> | <span class="crash">6</span> | <span class="crash">1</span> | <span class="crash">3</span> | <span class="crash">0</span> |
| 7 · LLM | 7 | 1 | 4 | 1 |

Median của 5 vòng cho từng kịch bản. Mỗi ô có **min = max**.

<p class="small">Nguồn: <code>results/2026-12-15T02-25-41-985Z/summary.json</code></p>

<!--
[Thế Vinh · 0:45]
Ở K bằng sáu, Baseline lặp sáu bước, trong đó ba bước LLM. DBOS chỉ lặp bước sáu, vốn là tool, nên số lượt LLM chạy lại bằng không. Khi dừng ở bước ba hoặc bảy, DBOS vẫn chỉ lặp một bước, nhưng lần này bước bị gián đoạn là LLM. Mẫu quan sát này giống nhau ở cả năm vòng.
-->

---

# Overhead trung vị 13,3 ms/bước

<div class="cols" style="align-items:center">
<div style="flex:0.9">
<div class="big">13,3 <small>ms/bước</small></div>
<p class="small">≈ 133 ms trên workflow ≈ 9 s</p>

| Không crash | Median | Min–max |
|---|---:|---:|
| Baseline (ms/workflow) | 9.028 | 9.027–9.029 |
| DBOS (ms/workflow) | 9.162 | 9.125–9.178 |
| Overhead (ms/bước) | 13,3 | 9,8–14,9 |

</div>
<div style="flex:1.1">

![w:600](assets/s08-overhead-by-round.svg)

</div>
</div>

<p class="small">Nguồn: <code>results/2026-12-15T02-25-41-985Z/summary.json</code></p>

<!--
[Thế Vinh · 0:40]
Chi phí bổ sung trung vị là 13,3 mili giây mỗi bước, hay khoảng 133 mili giây cho workflow khoảng chín giây. Nhóm tính hiệu thời gian trong từng vòng rồi lấy trung vị của năm hiệu đã chia mười. Timer đo thời gian thực thi workflow, bỏ phần khởi động tiến trình và DBOS.launch().
-->

---

<!-- _class: roomy -->

# Khi nào checkpoint đáng chi phí?

<div class="cols">
<div class="card d">

<span class="dbos">Có lợi khi</span>

- Bước chậm hoặc tốn kém để lặp
- Crash xảy ra đủ thường xuyên

</div>
<div class="card b">

<span class="base">Cân nhắc khi</span>

- Bước ngắn và rẻ
- Crash hiếm hoặc yêu cầu độ trễ nghiêm ngặt

</div>
</div>

<div class="card" style="margin-top:18px; border-color:#d1242f">

<span class="crash">Tác vụ có side effect:</span> thao tác bị gián đoạn có thể chạy lại. Dùng khóa idempotency khi lặp có hậu quả, ví dụ gửi email hai lần.

</div>

<p class="small" style="margin-top:18px"><b>Phạm vi đo:</b> mock, Postgres cục bộ, năm vòng trên một máy, crash ở đầu bước. Chưa đo thời gian phục hồi đầu cuối.</p>

<!--
[Thế Vinh · 0:40]
Checkpoint hữu ích khi việc lặp các bước hoàn thành đắt hơn overhead phải trả trên mọi lượt chạy. Độ trễ đo được ở đây gắn với mock và Postgres cục bộ, nên hệ thống thật cần đo lại theo workload của mình. Nếu bước bị gián đoạn có thể gửi email hoặc tạo thanh toán, phần gọi dịch vụ vẫn cần idempotency để tránh thực hiện trùng.
-->

---

# Kết luận và tái lập

<div class="cols" style="align-items:center">
<div>
<div class="big">1 <small>bước chạy lại</small></div>
<p>với DBOS tại K = 3, 6, 7 · <span class="base">Baseline: 3, 6, 7</span></p>
<div class="big" style="margin-top:18px">13,3 <small>ms/bước</small></div>
<p>overhead trung vị khi không crash</p>
</div>
<div style="flex:0.55; text-align:center">

![w:240](assets/s10-repo-qr.svg)

<p class="small">github.com/AWAD-2Vinh-1Duong/awad-seminar-a5-dbos</p>
</div>
</div>

<!--
[Thế Vinh · 0:25]
Với ba điểm crash đã thử, DBOS giữ được kết quả của các bước hoàn thành và chỉ lặp bước đang dở. Chi phí bổ sung trung vị là 13,3 mili giây mỗi bước. Repo có lệnh đo, log và bảng tổng hợp để người xem tái lập và kiểm tra. Cảm ơn thầy cô và các bạn.
-->

**Tái lập:** Node.js 22 + Docker Compose → `npm ci` → `npm run measure`
