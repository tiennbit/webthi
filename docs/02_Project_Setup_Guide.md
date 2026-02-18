# 🚀 HƯỚNG DẪN SETUP PROJECT

## 1. Cấu Trúc Thư Mục

```
tophsa-exam-system/
├── frontend/                    # ReactJS Application
│   ├── admin-portal/           # Admin & Giám thị Portal
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── services/       # API calls
│   │   │   ├── hooks/
│   │   │   ├── store/          # Redux/Zustand
│   │   │   └── utils/
│   │   └── package.json
│   │
│   └── exam-portal/            # Thí sinh Portal
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── services/
│       │   └── utils/
│       └── package.json
│
├── backend/                     # Spring Boot Application
│   ├── src/main/java/com/tophsa/exam/
│   │   ├── config/             # Security, MongoDB, CORS config
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   │   ├── entity/
│   │   │   ├── dto/
│   │   │   └── enums/
│   │   ├── security/           # JWT, Auth
│   │   ├── exception/
│   │   └── util/
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── application-local.yml
│   └── pom.xml
│
├── docker/
│   ├── docker-compose.yml      # MongoDB + Redis
│   └── init-mongo.js
│
└── docs/
    ├── api-spec.yaml           # OpenAPI spec
    └── database-schema.md
```

---

## 2. Frontend Setup

### 2.1 Tech Stack
- **React 18** + TypeScript
- **Vite** (build tool)
- **Ant Design** hoặc **MUI** (UI library)
- **React Query** (data fetching)
- **Zustand** hoặc **Redux Toolkit** (state management)
- **React Router v6** (routing)

### 2.2 Khởi tạo Project

```bash
# Admin Portal
cd frontend
npm create vite@latest admin-portal -- --template react-ts
cd admin-portal
npm install antd @ant-design/icons axios react-router-dom @tanstack/react-query zustand dayjs xlsx

# Exam Portal  
cd ../
npm create vite@latest exam-portal -- --template react-ts
cd exam-portal
npm install antd axios react-router-dom @tanstack/react-query zustand dayjs
```

---

## 3. Backend Setup

### 3.1 Tech Stack
- **Spring Boot 3.x**
- **Java 17+**
- **Spring Data MongoDB**
- **Spring Security + JWT**
- **Maven**

### 3.2 Dependencies (pom.xml)

```xml
<dependencies>
    <!-- Core -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-mongodb</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>
    
    <!-- JWT -->
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-api</artifactId>
        <version>0.11.5</version>
    </dependency>
    
    <!-- Excel Import/Export -->
    <dependency>
        <groupId>org.apache.poi</groupId>
        <artifactId>poi-ooxml</artifactId>
        <version>5.2.3</version>
    </dependency>
    
    <!-- Utils -->
    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <optional>true</optional>
    </dependency>
</dependencies>
```

### 3.3 Khởi tạo Project

```bash
# Dùng Spring Initializr
# https://start.spring.io/

# Hoặc dùng CLI
curl https://start.spring.io/starter.zip \
  -d dependencies=web,data-mongodb,security,validation,lombok \
  -d type=maven-project \
  -d language=java \
  -d bootVersion=3.2.0 \
  -d groupId=com.tophsa \
  -d artifactId=exam-system \
  -d name=TopHSAExamSystem \
  -d packageName=com.tophsa.exam \
  -o backend.zip
```

---

## 4. Database Setup (Local)

### 4.1 Docker Compose

```yaml
# docker/docker-compose.yml
version: '3.8'
services:
  mongodb:
    image: mongo:7.0
    container_name: tophsa-mongodb
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password123
      MONGO_INITDB_DATABASE: tophsa_exam
    volumes:
      - mongodb_data:/data/db
      - ./init-mongo.js:/docker-entrypoint-initdb.d/init-mongo.js
    
  redis:
    image: redis:7-alpine
    container_name: tophsa-redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  mongodb_data:
  redis_data:
```

### 4.2 Chạy Database

```bash
cd docker
docker-compose up -d

# Verify MongoDB
mongosh "mongodb://admin:password123@localhost:27017/tophsa_exam?authSource=admin"
```

---

## 5. Spring Boot Config

```yaml
# application-local.yml
spring:
  data:
    mongodb:
      uri: mongodb://admin:password123@localhost:27017/tophsa_exam?authSource=admin
      
  servlet:
    multipart:
      max-file-size: 10MB
      max-request-size: 10MB

server:
  port: 8080

jwt:
  secret: your-256-bit-secret-key-here-make-it-long
  expiration: 86400000  # 24 hours

cors:
  allowed-origins: http://localhost:5173,http://localhost:5174
```

---

## 6. Checklist Hàng Ngày

### Dev 1 (Backend Core)
```bash
cd backend
mvn spring-boot:run -Dspring.profiles.active=local
# Server chạy tại http://localhost:8080
```

### Dev 2 (Backend Exam)
```bash
# Cùng project với Dev 1, focus vào Exam module
```

### Dev 3 (Frontend)
```bash
cd frontend/admin-portal
npm run dev
# Admin Portal chạy tại http://localhost:5173

cd frontend/exam-portal  
npm run dev
# Exam Portal chạy tại http://localhost:5174
```

---

## 7. Git Workflow

```bash
# Branch naming
feature/candidate-crud
feature/exam-interface
feature/auth-jwt
bugfix/exam-timer
hotfix/security-patch

# Commit convention
feat: add candidate import excel
fix: correct timer countdown
docs: update API spec
refactor: optimize query performance
```
