# 🗄️ DATABASE SCHEMA - MongoDB Collections

## 1. Collection: `candidates`

```javascript
// Thí sinh tham gia thi
{
  _id: ObjectId("..."),
  candidateCode: "TS2024001",         // Số báo danh (unique)
  fullName: "Nguyễn Văn A",
  dateOfBirth: ISODate("2006-05-15"),
  gender: "MALE",                     // MALE | FEMALE | OTHER
  email: "nguyenvana@email.com",
  phone: "0901234567",
  
  // Thông tin trường
  school: {
    code: "THPT001",
    name: "THPT Chuyên Lê Hồng Phong",
    province: "Hồ Chí Minh",
    district: "Quận 5"
  },
  class: "12A1",
  
  // Phân công thi
  examSessionId: ObjectId("..."),     // Kíp thi
  room: "P101",                       // Phòng thi
  seatNumber: "15",                   // Số ghế
  
  // Tài khoản
  account: {
    username: "TS2024001",
    passwordHash: "bcrypt...",
    isActive: true,
    lastLogin: ISODate("...")
  },
  
  // Trạng thái
  status: "REGISTERED",               // REGISTERED | CONFIRMED | COMPLETED | ABSENT
  
  createdAt: ISODate("..."),
  updatedAt: ISODate("..."),
  createdBy: ObjectId("...")          // Admin tạo
}

// Indexes
db.candidates.createIndex({ candidateCode: 1 }, { unique: true })
db.candidates.createIndex({ "school.code": 1 })
db.candidates.createIndex({ examSessionId: 1 })
db.candidates.createIndex({ status: 1 })
db.candidates.createIndex({ fullName: "text" })
```

---

## 2. Collection: `exam_sessions`

```javascript
// Kíp thi
{
  _id: ObjectId("..."),
  code: "KT2024-001",
  name: "Kíp thi sáng 15/03/2024",
  
  examId: ObjectId("..."),            // Đề thi
  
  schedule: {
    date: ISODate("2024-03-15"),
    startTime: "08:00",
    endTime: "10:30",
    duration: 150                     // phút
  },
  
  type: "OFFICIAL",                   // OFFICIAL | MOCK | PRACTICE
  
  settings: {
    allowLateEntry: 15,               // phút cho phép vào muộn
    showResultAfter: true,
    showAnswerAfter: false,
    shuffleQuestions: true,
    shuffleOptions: true
  },
  
  statistics: {
    totalCandidates: 500,
    completed: 0,
    inProgress: 0,
    absent: 0
  },
  
  status: "SCHEDULED",                // SCHEDULED | IN_PROGRESS | COMPLETED | CANCELLED
  
  createdAt: ISODate("..."),
  createdBy: ObjectId("...")
}

// Indexes
db.exam_sessions.createIndex({ code: 1 }, { unique: true })
db.exam_sessions.createIndex({ "schedule.date": 1 })
db.exam_sessions.createIndex({ status: 1 })
```

---

## 3. Collection: `exams`

```javascript
// Đề thi
{
  _id: ObjectId("..."),
  code: "DT2024-TOAN-001",
  name: "Đề thi Toán - Đợt 1 năm 2024",
  subject: "TOAN",                    // TOAN | VAN | ANH | ...
  
  duration: 90,                       // phút
  totalQuestions: 50,
  totalScore: 100,
  passScore: 50,
  
  structure: [
    {
      section: "Phần 1: Trắc nghiệm",
      questionCount: 40,
      scorePerQuestion: 2,
      questionType: "MULTIPLE_CHOICE"
    },
    {
      section: "Phần 2: Điền khuyết",
      questionCount: 10,
      scorePerQuestion: 2,
      questionType: "FILL_BLANK"
    }
  ],
  
  questionIds: [ObjectId("..."), ObjectId("...")],  // Danh sách câu hỏi
  
  status: "PUBLISHED",                // DRAFT | PUBLISHED | ARCHIVED
  version: 1,
  
  createdAt: ISODate("..."),
  createdBy: ObjectId("..."),
  publishedAt: ISODate("...")
}

// Indexes
db.exams.createIndex({ code: 1 }, { unique: true })
db.exams.createIndex({ subject: 1 })
db.exams.createIndex({ status: 1 })
```

---

## 4. Collection: `exam_submissions`

```javascript
// Bài làm của thí sinh
{
  _id: ObjectId("..."),
  candidateId: ObjectId("..."),
  examSessionId: ObjectId("..."),
  examId: ObjectId("..."),
  examCode: "DT2024-TOAN-001-A",      // Mã đề (nếu có nhiều phiên bản)
  
  timing: {
    startTime: ISODate("2024-03-15T08:05:00"),
    endTime: ISODate("2024-03-15T09:35:00"),    // Dự kiến
    submitTime: ISODate("2024-03-15T09:30:00"), // Thực tế nộp
    timeSpent: 85                               // phút làm bài
  },
  
  status: "SUBMITTED",                // NOT_STARTED | IN_PROGRESS | SUBMITTED | GRADED
  
  answers: [
    {
      questionId: ObjectId("..."),
      questionNumber: 1,
      selectedOption: "B",            // Đáp án chọn
      isCorrect: true,
      score: 2,
      answeredAt: ISODate("...")
    },
    {
      questionId: ObjectId("..."),
      questionNumber: 2,
      selectedOption: null,           // Chưa trả lời
      isCorrect: false,
      score: 0,
      answeredAt: null
    }
  ],
  
  score: {
    total: 78,
    correct: 39,
    wrong: 8,
    unanswered: 3,
    percentage: 78
  },
  
  rank: {
    inSession: 15,                    // Xếp hạng trong kíp
    inSchool: 5,                      // Xếp hạng trong trường
    overall: 150                      // Xếp hạng chung
  },
  
  // Anti-cheat logs
  logs: [
    {
      action: "START",
      timestamp: ISODate("..."),
      details: { ip: "192.168.1.1", userAgent: "..." }
    },
    {
      action: "TAB_SWITCH",
      timestamp: ISODate("..."),
      details: { count: 1 }
    },
    {
      action: "SUBMIT",
      timestamp: ISODate("..."),
      details: { type: "manual" }
    }
  ],
  
  flags: {
    tabSwitchCount: 2,
    suspiciousActivity: false,
    reviewRequired: false
  },
  
  createdAt: ISODate("..."),
  updatedAt: ISODate("...")
}

// Indexes
db.exam_submissions.createIndex({ candidateId: 1, examSessionId: 1 }, { unique: true })
db.exam_submissions.createIndex({ examSessionId: 1 })
db.exam_submissions.createIndex({ status: 1 })
db.exam_submissions.createIndex({ "score.total": -1 })
```

---

## 5. Collection: `questions` (Phase 2)

```javascript
// Ngân hàng câu hỏi
{
  _id: ObjectId("..."),
  code: "Q-TOAN-001",
  
  type: "MULTIPLE_CHOICE",            // MULTIPLE_CHOICE | FILL_BLANK | READING
  subject: "TOAN",
  topic: "Hàm số",
  difficulty: "MEDIUM",               // EASY | MEDIUM | HARD
  
  content: {
    question: "Cho hàm số y = x² + 2x + 1. Tìm giá trị nhỏ nhất của hàm số.",
    options: [
      { key: "A", value: "0" },
      { key: "B", value: "1" },
      { key: "C", value: "-1" },
      { key: "D", value: "2" }
    ],
    correctAnswer: "A",
    explanation: "y = (x+1)² ≥ 0, dấu = xảy ra khi x = -1"
  },
  
  metadata: {
    source: "Đề thi thử 2023",
    usageCount: 5,
    correctRate: 0.65
  },
  
  status: "ACTIVE",                   // DRAFT | ACTIVE | ARCHIVED
  
  createdAt: ISODate("..."),
  createdBy: ObjectId("...")
}

// Indexes
db.questions.createIndex({ code: 1 }, { unique: true })
db.questions.createIndex({ subject: 1, topic: 1 })
db.questions.createIndex({ difficulty: 1 })
db.questions.createIndex({ status: 1 })
```

---

## 6. Collection: `users`

```javascript
// Admin, Giám thị, Giáo viên
{
  _id: ObjectId("..."),
  username: "admin01",
  email: "admin@tophsa.vn",
  passwordHash: "bcrypt...",
  
  profile: {
    fullName: "Nguyễn Thị B",
    phone: "0909876543",
    avatar: "url..."
  },
  
  role: "ADMIN",                      // ADMIN | SUPERVISOR | TEACHER
  permissions: ["MANAGE_CANDIDATES", "CREATE_EXAM", "VIEW_REPORTS"],
  
  isActive: true,
  lastLogin: ISODate("..."),
  
  createdAt: ISODate("..."),
  updatedAt: ISODate("...")
}

// Indexes
db.users.createIndex({ username: 1 }, { unique: true })
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ role: 1 })
```

---

## 7. Sample Data Script

```javascript
// init-mongo.js - Chạy khi khởi tạo MongoDB

db = db.getSiblingDB('tophsa_exam');

// Tạo admin mặc định
db.users.insertOne({
  username: "admin",
  email: "admin@tophsa.vn",
  passwordHash: "$2a$10$...",  // password: admin123
  profile: {
    fullName: "System Admin",
    phone: ""
  },
  role: "ADMIN",
  permissions: ["*"],
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
});

// Tạo thí sinh mẫu
db.candidates.insertMany([
  {
    candidateCode: "TS2024001",
    fullName: "Nguyễn Văn A",
    dateOfBirth: new Date("2006-05-15"),
    gender: "MALE",
    school: { code: "THPT001", name: "THPT Lê Hồng Phong", province: "TP.HCM" },
    class: "12A1",
    account: { username: "TS2024001", passwordHash: "$2a$10$...", isActive: true },
    status: "REGISTERED",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  // ... thêm data mẫu
]);

print("Database initialized successfully!");
```
