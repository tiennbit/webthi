# 📋 ĐỀ BÀI CHI TIẾT - HỆ THỐNG KHẢO THÍ TOPHSA

## 1. Tổng Quan Dự Án

### 1.1 Mô tả
Xây dựng hệ thống tổ chức, quản lý và thi trực tuyến chuyên nghiệp, phục vụ kỳ thi đánh giá năng lực (ĐGNL) với khả năng hỗ trợ **25,000 thí sinh thi đồng thời**.

### 1.2 Tech Stack
| Layer | Technology |
|-------|------------|
| Frontend | ReactJS + TypeScript |
| Backend | Spring Boot (Java 17+) |
| Database | MongoDB |
| Cache | Redis (cho session & realtime) |
| Message Queue | RabbitMQ/Kafka (cho async jobs) |

### 1.3 Đội ngũ
- **3 Senior Developers**
- Timeline: **ASAP** - áp dụng Agile với Sprint 1 tuần

---

## 2. Phân Chia Module & Ưu Tiên

```mermaid
graph LR
    subgraph "Phase 1 - MVP"
        A[Quản lý Thí sinh]
        B[Giao diện Thi]
    end
    subgraph "Phase 2"
        C[Quản lý Câu hỏi]
        D[Quản lý Đề thi]
    end
    subgraph "Phase 3"
        E[Báo cáo & Phân tích]
        F[Quản trị hệ thống]
    end
    A --> B --> C --> D --> E --> F
```

---

## 3. Chi Tiết Module Phase 1

### 3.1 Module Quản Lý Thí Sinh

#### Actors
- Quản trị viên (Admin)
- Giám thị

#### Features

| Feature | Mô tả | Priority |
|---------|-------|----------|
| **CRUD Thí sinh** | Thêm/sửa/xóa/xem thông tin thí sinh | P0 |
| **Import Excel** | Upload danh sách thí sinh từ file Excel | P0 |
| **Export Excel** | Xuất danh sách thí sinh ra file | P1 |
| **Tìm kiếm/Lọc** | Tìm theo tên, SBD, trường, lớp | P0 |
| **Phân phòng thi** | Gán thí sinh vào phòng thi | P1 |
| **Cấp tài khoản** | Tạo tài khoản đăng nhập cho thí sinh | P0 |

#### Data Model - Thí Sinh (Candidate)

```json
{
  "_id": "ObjectId",
  "candidateCode": "string",      // Số báo danh
  "fullName": "string",
  "dateOfBirth": "Date",
  "gender": "enum[MALE, FEMALE, OTHER]",
  "email": "string",
  "phone": "string",
  "school": {
    "code": "string",
    "name": "string",
    "province": "string"
  },
  "class": "string",
  "examSession": "ObjectId",      // Kíp thi
  "room": "string",               // Phòng thi
  "status": "enum[REGISTERED, CONFIRMED, COMPLETED, ABSENT]",
  "account": {
    "username": "string",
    "passwordHash": "string",
    "isActive": "boolean"
  },
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

#### API Endpoints

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/candidates` | Lấy danh sách thí sinh (có phân trang, filter) |
| GET | `/api/candidates/{id}` | Lấy chi tiết 1 thí sinh |
| POST | `/api/candidates` | Tạo thí sinh mới |
| PUT | `/api/candidates/{id}` | Cập nhật thí sinh |
| DELETE | `/api/candidates/{id}` | Xóa thí sinh |
| POST | `/api/candidates/import` | Import từ Excel |
| GET | `/api/candidates/export` | Export ra Excel |
| POST | `/api/candidates/assign-room` | Phân phòng thi |

---

### 3.2 Module Giao Diện Thi

#### Actors
- Thí sinh (Học viên)

#### Features

| Feature | Mô tả | Priority |
|---------|-------|----------|
| **Đăng nhập thi** | Thí sinh đăng nhập bằng SBD + mật khẩu | P0 |
| **Hiển thị đề thi** | Hiển thị câu hỏi theo từng trang hoặc all-in-one | P0 |
| **Đồng hồ đếm ngược** | Timer realtime, tự động nộp bài khi hết giờ | P0 |
| **Điều hướng câu hỏi** | Navigation panel hiển thị trạng thái các câu | P0 |
| **Lưu tạm đáp án** | Auto-save đáp án mỗi 30 giây | P0 |
| **Nộp bài** | Submit bài thi, xác nhận trước khi nộp | P0 |
| **Xem kết quả** | Hiển thị điểm và đáp án sau khi thi (tùy cấu hình) | P1 |
| **Anti-cheat** | Log thoát tab, chống copy, fullscreen mode | P1 |

#### Data Model - Bài Thi (ExamSubmission)

```json
{
  "_id": "ObjectId",
  "candidateId": "ObjectId",
  "examId": "ObjectId",
  "examCode": "string",           // Mã đề
  "startTime": "Date",
  "endTime": "Date",
  "submitTime": "Date",
  "status": "enum[NOT_STARTED, IN_PROGRESS, SUBMITTED, GRADED]",
  "answers": [
    {
      "questionId": "ObjectId",
      "questionNumber": "number",
      "selectedOption": "string",  // A, B, C, D hoặc text
      "isCorrect": "boolean",
      "answeredAt": "Date"
    }
  ],
  "score": {
    "total": "number",
    "correct": "number",
    "wrong": "number",
    "unanswered": "number"
  },
  "logs": [
    {
      "action": "enum[START, ANSWER, NAVIGATE, TAB_SWITCH, SUBMIT]",
      "timestamp": "Date",
      "details": "object"
    }
  ],
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

#### API Endpoints

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/exam/login` | Thí sinh đăng nhập vào phòng thi |
| GET | `/api/exam/info` | Lấy thông tin bài thi (thời gian, số câu) |
| POST | `/api/exam/start` | Bắt đầu làm bài |
| GET | `/api/exam/questions` | Lấy danh sách câu hỏi |
| POST | `/api/exam/answer` | Lưu đáp án 1 câu |
| POST | `/api/exam/answers/batch` | Lưu nhiều đáp án (auto-save) |
| POST | `/api/exam/submit` | Nộp bài thi |
| GET | `/api/exam/result` | Xem kết quả (nếu được phép) |
| POST | `/api/exam/log` | Ghi log hành vi |

---

## 4. Kiến Trúc Hệ Thống

```mermaid
graph TB
    subgraph "Frontend"
        ADMIN[Admin Portal<br/>ReactJS]
        EXAM[Exam Portal<br/>ReactJS]
    end
    
    subgraph "Backend"
        GW[API Gateway]
        AUTH[Auth Service]
        CANDIDATE[Candidate Service]
        EXAMSERVICE[Exam Service]
        REPORT[Report Service]
    end
    
    subgraph "Data Layer"
        MONGO[(MongoDB)]
        REDIS[(Redis Cache)]
        RABBIT[RabbitMQ]
    end
    
    ADMIN --> GW
    EXAM --> GW
    GW --> AUTH
    GW --> CANDIDATE
    GW --> EXAMSERVICE
    GW --> REPORT
    
    AUTH --> MONGO
    AUTH --> REDIS
    CANDIDATE --> MONGO
    EXAMSERVICE --> MONGO
    EXAMSERVICE --> REDIS
    EXAMSERVICE --> RABBIT
    REPORT --> MONGO
```

---

## 5. Phân Công Công Việc (Sprint 1-2)

### Dev 1: Backend Core + Auth
- Setup Spring Boot project structure
- Implement Authentication (JWT)
- Candidate Service CRUD APIs
- MongoDB configuration

### Dev 2: Backend Exam + Realtime
- Exam Service APIs
- WebSocket for timer sync
- Auto-save mechanism
- Anti-cheat logging

### Dev 3: Frontend
- Admin Portal: Quản lý thí sinh UI
- Exam Portal: Giao diện làm bài
- Integration với Backend APIs

---

## 6. Timeline Đề Xuất

| Sprint | Thời gian | Deliverables |
|--------|-----------|--------------|
| Sprint 1 | Tuần 1-2 | Setup project, Auth, Candidate CRUD basic |
| Sprint 2 | Tuần 3-4 | Exam flow complete, Timer, Auto-save |
| Sprint 3 | Tuần 5-6 | Anti-cheat, Polish UI, Testing |
| Sprint 4 | Tuần 7-8 | Phase 2 bắt đầu (Câu hỏi, Đề thi) |

---

## 7. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| Concurrent Users | 25,000 |
| Response Time | < 500ms cho API thường, < 100ms cho auto-save |
| Uptime | 99.9% trong thời gian thi |
| Data Backup | Mỗi 5 phút trong kíp thi |
| Browser Support | Chrome, Firefox, Edge (2 versions gần nhất) |

---

## 8. Checklist Tài Liệu Cần Chuẩn Bị

- [x] PRD - Product Requirements Document (file này)
- [ ] Database Schema Design (đã có draft ở trên)
- [ ] API Documentation (Swagger/OpenAPI)
- [ ] UI/UX Screens Export từ Figma
- [ ] Test Cases Document
- [ ] Deployment Guide

---

## 9. Rủi Ro & Giải Pháp

| Rủi Ro | Giải pháp |
|--------|-----------|
| Quá tải 25k users đồng thời | Horizontal scaling, Redis cache, CDN |
| Mất dữ liệu bài thi | Auto-save + local storage backup |
| Gian lận | Fullscreen lock, tab-switch detection, log review |
| Timeline tight | Ưu tiên MVP, cắt feature không critical |
