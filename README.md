# Seminar A5: Durable Execution with DBOS

## How to run the measurement

Measurement instructions will be added here.

# awad-seminar-a5-dbos

**File structure**  
```bash
awad-seminar-a5-dbos/
├── README.md                 # Hướng dẫn chạy từ fresh clone đến lệnh measure (Rubric bắt buộc)
├── REPORT.md                 # Báo cáo chính (tối đa 3 trang, link repo ở dòng 1)
├── AI-LOG.md                 # Nhật ký dùng AI (Rubric bắt buộc)
├── SELF_ASSESSMENT_REPORT.md # Bảng tự đánh giá điểm (Rubric bắt buộc)
├── TALK.md                   # Chứa link video thuyết trình (Rubric bắt buộc)
├── slides.pdf                # File slide đã xuất ra PDF (Rubric bắt buộc)
├── package.json              # Chứa lệnh "npm run measure"
├── results/                  # Thư mục chứa raw log của ít nhất 5 lần chạy (Rubric bắt buộc)
│   ├── run_1.log
│   └── ...
├── src/                      # Source code hệ thống
│   ├── baseline/             # Code Node.js thuần (Agent bị sập chạy lại từ đầu)
│   ├── change/               # Code DBOS Durable Workflow
│   └── scripts/              # Chứa file measure.js (Chaos test + đếm số liệu)
├── docs/                     # Tài liệu thiết kế hệ thống
│   └── architecture.md       # Giải thích luồng hoạt động
└── tasks/                    # Quản lý công việc nội bộ
    ├── checklist.md          # Checklist tổng thể của dự án
    ├── role-tasks.md         # Nhiệm vụ cụ thể của Dương, Q.Vinh, T.Vinh
    └── logs/                 # Nhật ký làm việc hàng ngày
        ├── duong-process-log.md
        ├── quang-vinh-process-log.md
        └── the-vinh-process-log.md

```


