# 电子名片小程序 - 运行与部署指南

> **版本**: v1.0.0  
> **更新日期**: 2026-04-24  
> **适用环境**: Windows / Linux / macOS + Docker

---

## 目录

1. [项目概述](#一项目概述)
2. [系统架构](#二系统架构)
3. [技术栈](#三技术栈)
4. [环境要求](#四环境要求)
5. [项目结构](#五项目结构)
6. [快速开始](#六快速开始)
7. [本地开发环境搭建](#七本地开发环境搭建)
8. [Docker 部署](#八docker-部署)
9. [配置说明](#九配置说明)
10. [数据库](#十数据库)
11. [API 接口概览](#十一api-接口概览)
12. [前端页面路由](#十二前端页面路由)
13. [常用命令速查](#十三常用命令速查)
14. [故障排除](#十四故障排除)
15. [性能优化](#十五性能优化)
16. [安全规范](#十六安全规范)
17. [版本历史](#十七版本历史)

---

## 一、项目概述

电子名片小程序 AI 系统是一款基于微信小程序平台的名片管理应用，支持名片 OCR 识别、智能分类、数据备份、批量导出等功能。

### 核心功能

| 模块 | 功能描述 |
|------|----------|
| **名片识别** | 上传名片图片，自动识别姓名、电话、公司等关键信息 |
| **名片管理** | 名片的增删改查、分类管理、关键词搜索 |
| **用户系统** | 微信一键登录、用户信息管理 |
| **数据备份** | 名片数据云端备份与恢复 |
| **批量导出** | 支持 vCard、Excel 格式导出 |

### 部署模式

| 模式 | 适用场景 | 数据库 | 特点 |
|------|----------|--------|------|
| **本地开发** | 开发调试 | H2 内存库 | 快速启动，数据不持久 |
| **Docker 开发** | 团队协作 | H2 内存库 | 环境一致性 |
| **Docker 生产** | 正式部署 | MySQL + Redis | 数据持久，性能优化 |

---

## 二、系统架构

```
┌─────────────────────────────────────────────────────────────┐
│                         客户端层                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  微信小程序   │  │   H5 浏览器   │  │   管理后台    │       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
└─────────┼─────────────────┼─────────────────┼───────────────┘
          │                 │                 │
          └─────────────────┼─────────────────┘
                            │ HTTPS
┌───────────────────────────▼───────────────────────────────┐
│                      网关/代理层                            │
│                     Nginx (Port 80)                        │
│         静态资源托管 / API 反向代理 / 负载均衡                │
└───────────────────────────┬───────────────────────────────┘
                            │
              ┌─────────────┴─────────────┐
              │                           │
┌─────────────▼────────────┐  ┌───────────▼────────────┐
│      前端服务             │  │      后端服务           │
│   Uni-app H5 (Vue3)      │  │  Spring Boot (Port 8080)│
│   - 页面渲染             │  │  - RESTful API         │
│   - 状态管理 (Pinia)     │  │  - 业务逻辑             │
│   - API 调用封装         │  │  - 数据访问             │
└──────────────────────────┘  └───────────┬────────────┘
                                          │
                         ┌────────────────┼────────────────┐
                         │                │                │
            ┌────────────▼────┐  ┌───────▼──────┐  ┌──────▼──────┐
            │   H2 / MySQL    │  │    Redis     │  │  阿里云 OSS  │
            │   关系数据库     │  │    缓存      │  │   文件存储    │
            └─────────────────┘  └──────────────┘  └─────────────┘
```

---

## 三、技术栈

### 前端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue | 3.4+ | 前端框架 |
| Uni-app | 3.0+ | 跨平台小程序框架 |
| TypeScript | 5.0+ | 类型安全 |
| Pinia | 2.1+ | 状态管理 |
| uView Plus | 3.2+ | UI 组件库 |
| Vite | 5.0+ | 构建工具 |

### 后端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Java | 17/18 | 编程语言 |
| Spring Boot | 3.2+ | 应用框架 |
| MyBatis-Plus | 3.5.5+ | ORM 框架 |
| Maven | 3.9+ | 构建工具 |
| JWT | 0.12+ | 身份认证 |
| Fastjson2 | 2.0+ | JSON 处理 |
| Hutool | 5.8+ | 工具库 |
| Jasypt | 3.0+ | 配置加密 |

### 数据存储

| 技术 | 版本 | 用途 | 环境 |
|------|------|------|------|
| H2 Database | 2.2+ | 开发测试数据库 | 开发 |
| MySQL | 8.0+ | 生产数据库 | 生产 |
| Redis | 7.0+ | 缓存 / 会话 | 生产 |

### 部署运维

| 技术 | 版本 | 用途 |
|------|------|------|
| Docker | 24.0+ | 容器化 |
| Docker Compose | 2.20+ | 服务编排 |
| Nginx | 1.24+ | 反向代理 / 静态托管 |

---

## 四、环境要求

### 最低配置

| 组件 | CPU | 内存 | 磁盘 |
|------|-----|------|------|
| 前端服务 | 0.5 核 | 256 MB | 1 GB |
| 后端服务 | 1 核 | 1 GB | 2 GB |
| **合计** | **1.5 核** | **1.5 GB** | **3 GB** |

### 推荐配置

| 组件 | CPU | 内存 | 磁盘 |
|------|-----|------|------|
| 前端服务 | 1 核 | 512 MB | 5 GB |
| 后端服务 | 2 核 | 2 GB | 10 GB |
| MySQL | 1 核 | 1 GB | 20 GB |
| Redis | 0.5 核 | 512 MB | 5 GB |
| **合计** | **4.5 核** | **4 GB** | **40 GB** |

### 开发环境依赖

- **Node.js**: 18.x LTS
- **Java**: 17+ (推荐 Eclipse Temurin)
- **Maven**: 3.9.x
- **Docker Desktop**: 4.20+ (Windows/macOS)
- **Git**: 2.40+

---

## 五、项目结构

```
D:\aspirecode-sdd/
│
├── .aspirecode/                      # 项目规范与文档
│   └── sdd/
│       ├── AGENTS.md                 # Agent 配置
│       ├── rules.md                  # 编码规范
│       ├── spec.md                   # 功能规格
│       └── ...
│
├── backend/                          # 后端项目
│   └── business-card/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       │   └── com/aspiren/businesscard/
│       │       │       ├── BusinessCardApplication.java    # 启动类
│       │       │       ├── config/                         # 配置类
│       │       │       │   ├── WebConfig.java              # Web/CORS 配置
│       │       │       │   ├── MybatisPlusConfig.java      # MyBatis-Plus 配置
│       │       │       │   └── ...
│       │       │       ├── controller/                     # 控制器层
│       │       │       │   ├── AuthController.java
│       │       │       │   ├── BusinessCardController.java
│       │       │       │   ├── CardCategoryController.java
│       │       │       │   ├── BackupController.java
│       │       │       │   └── ExportController.java
│       │       │       ├── service/                        # 服务层
│       │       │       ├── mapper/                         # 数据访问层
│       │       │       ├── entity/                         # 实体类
│       │       │       ├── dto/                            # 数据传输对象
│       │       │       ├── vo/                             # 视图对象
│       │       │       └── common/                         # 通用工具
│       │       │       │   ├── Result.java                 # 统一响应
│       │       │       │   ├── BusinessException.java      # 业务异常
│       │       │       │   ├── ErrorCode.java              # 错误码
│       │       │       │   └── GlobalExceptionHandler.java # 全局异常处理
│       │       └── resources/
│       │           ├── application.yml                     # 主配置
│       │           ├── application-dev.yml                 # 开发配置
│       │           ├── application-prod.yml                # 生产配置（需创建）
│       │           └── db/
│       │               ├── schema-h2.sql                   # H2 初始化脚本
│       │               └── schema.sql                      # MySQL 初始化脚本
│       ├── Dockerfile                                      # Docker 构建文件
│       └── pom.xml                                         # Maven 配置
│
├── businessCard/                     # 前端项目 (Uni-app)
│   ├── src/
│   │   ├── api/                      # API 接口封装
│   │   │   └── index.ts
│   │   ├── components/               # 公共组件
│   │   ├── pages/                    # 页面目录
│   │   │   ├── index/                # 首页
│   │   │   ├── scan/                 # 扫描页
│   │   │   ├── cards/                # 名片列表
│   │   │   ├── card-detail/          # 名片详情
│   │   │   ├── share/                # 分享页
│   │   │   └── profile/              # 个人中心
│   │   ├── stores/                   # Pinia 状态管理
│   │   │   ├── user.ts
│   │   │   └── card.ts
│   │   ├── utils/                    # 工具函数
│   │   ├── App.vue                   # 根组件
│   │   ├── main.ts                   # 入口文件
│   │   ├── manifest.json             # 小程序配置
│   │   └── pages.json                # 页面路由配置
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts                # Vite 配置
│   ├── tsconfig.json
│   ├── Dockerfile                    # Docker 构建文件
│   └── nginx.conf                    # Nginx 配置
│
├── docker-compose.yml                # Docker Compose 编排
├── DOCKER.md                         # Docker 部署指南
├── RELEASE-NOTES.md                  # 发布说明
└── README.md                         # 项目说明（本文档）
```

---

## 六、快速开始

### 方式一：Docker 一键部署（推荐）

```bash
# 1. 进入项目目录
cd D:\aspirecode-sdd

# 2. 构建并启动服务
docker-compose up -d --build

# 3. 查看服务状态
docker-compose ps

# 4. 访问应用
# 前端: http://localhost
# 后端: http://localhost:8080/api/v1
```

### 方式二：本地源码运行

```bash
# 1. 启动后端
cd backend/business-card
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# 2. 启动前端（新终端）
cd businessCard
npm install
npm run dev:h5

# 3. 访问应用
# 前端: http://localhost:3000
# 后端: http://localhost:8080/api/v1
```

---

## 七、本地开发环境搭建

### 7.1 后端环境搭建

#### 步骤 1：安装 Java

```bash
# Windows: 下载 Eclipse Temurin JDK 18
# https://adoptium.net/temurin/releases/

# 验证安装
java -version
# 输出: openjdk version "18.0.1" 2022-04-19
```

#### 步骤 2：安装 Maven

```bash
# 下载 Apache Maven 3.9.6
# https://maven.apache.org/download.cgi

# 解压到 C:\apache-maven
# 添加环境变量 PATH: C:\apache-maven\apache-maven-3.9.6\bin

# 验证安装
mvn -version
```

#### 步骤 3：运行后端

```bash
cd D:\aspirecode-sdd\backend\business-card

# 编译并运行
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# 或者先编译再运行
mvn clean install -DskipTests
java -jar target/business-card-1.0.0.jar --spring.profiles.active=dev
```

#### 后端服务信息

| 项目 | 值 |
|------|-----|
| 服务地址 | http://localhost:8080 |
| API 基础路径 | /api/v1 |
| 完整 API | http://localhost:8080/api/v1 |
| H2 控制台 | http://localhost:8080/api/v1/h2-console |
| JDBC URL | jdbc:h2:mem:business_card_db |
| H2 用户名 | sa |
| H2 密码 | （空） |

### 7.2 前端环境搭建

#### 步骤 1：安装 Node.js

```bash
# 下载 Node.js 18 LTS
# https://nodejs.org/

# 验证安装
node -v   # v18.x.x
npm -v    # 10.x.x
```

#### 步骤 2：安装依赖

```bash
cd D:\aspirecode-sdd\businessCard

# 安装项目依赖
npm install
```

#### 步骤 3：运行前端

```bash
# H5 开发模式
npm run dev:h5

# 微信小程序开发模式
npm run dev:mp-weixin
```

#### 前端服务信息

| 项目 | 值 |
|------|-----|
| H5 地址 | http://localhost:3000 |
| 小程序 | 使用微信开发者工具导入 |

### 7.3 开发环境配置

#### 后端配置（application-dev.yml）

```yaml
server:
  port: 8080
  servlet:
    context-path: /api/v1

spring:
  datasource:
    url: jdbc:h2:mem:business_card_db;DB_CLOSE_DELAY=-1;MODE=MySQL
    username: sa
    password: 
    driver-class-name: org.h2.Driver
  
  h2:
    console:
      enabled: true
      path: /h2-console
  
  sql:
    init:
      mode: always
      schema-locations: classpath:db/schema-h2.sql
```

#### 前端配置（.env）

```bash
# H5 开发环境
VITE_APP_BASE_URL=/api/v1
```

#### Vite 代理配置（vite.config.ts）

```typescript
export default defineConfig({
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
```

---

## 八、Docker 部署

### 8.1 Docker 环境准备

#### 安装 Docker Desktop

```bash
# Windows / macOS
# 下载地址: https://www.docker.com/products/docker-desktop

# Linux (Ubuntu)
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
```

#### 验证 Docker

```bash
docker --version        # Docker version 24.0.x
docker-compose version  # Docker Compose version v2.20.x
docker ps               # 检查守护进程运行状态
```

### 8.2 Docker Compose 部署

#### 服务架构

```
┌────────────────────────────────────────────────────────────┐
│                    Docker Network                           │
│              business-card-network (bridge)                │
│                                                             │
│  ┌─────────────────────┐    ┌─────────────────────┐       │
│  │   business-card     │    │   business-card     │       │
│  │     -frontend       │    │     -backend        │       │
│  │                     │    │                     │       │
│  │  Image: nginx:      │    │  Image: eclipse-    │       │
│  │         alpine      │    │         temurin:18  │       │
│  │  Port: 80 → 80      │    │  Port: 8080 → 8080  │       │
│  │  Role: 静态资源      │    │  Role: API 服务     │       │
│  │        + 代理       │    │        + H2 DB      │       │
│  └─────────────────────┘    └─────────────────────┘       │
│                                                             │
│  访问方式:                                                   │
│  - 前端: http://localhost                                    │
│  - 后端: http://localhost:8080/api/v1                      │
│  - H2:   http://localhost:8080/api/v1/h2-console           │
└────────────────────────────────────────────────────────────┘
```

#### docker-compose.yml 详解

```yaml
services:
  backend:
    build:
      context: ./backend/business-card    # 构建上下文
      dockerfile: Dockerfile              # Dockerfile 路径
    container_name: business-card-backend # 容器名称
    ports:
      - "8080:8080"                       # 端口映射
    environment:
      - SPRING_PROFILES_ACTIVE=dev        # 激活开发配置
      - TZ=Asia/Shanghai                  # 时区设置
    networks:
      - business-card-network             # 加入网络
    restart: unless-stopped               # 重启策略
    healthcheck:                          # 健康检查
      test: ["CMD", "wget", "--no-verbose", "--tries=1", "--spider", "http://localhost:8080/api/v1/card/list"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 60s

  frontend:
    build:
      context: ./businessCard
      dockerfile: Dockerfile
    container_name: business-card-frontend
    ports:
      - "80:80"
    environment:
      - TZ=Asia/Shanghai
    networks:
      - business-card-network
    restart: unless-stopped
    depends_on:
      backend:
        condition: service_healthy        # 等待后端健康才启动
    healthcheck:
      test: ["CMD", "wget", "--no-verbose", "--tries=1", "--spider", "http://localhost/"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 10s

networks:
  business-card-network:
    driver: bridge
    name: business-card-network
```

#### 部署命令

```bash
# 进入项目目录
cd D:\aspirecode-sdd

# 构建镜像（首次或代码更新后）
docker-compose build

# 启动服务（后台运行）
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看实时日志
docker-compose logs -f

# 查看特定服务日志
docker-compose logs -f backend
docker-compose logs -f frontend

# 停止服务
docker-compose down

# 停止并删除镜像/卷
docker-compose down -v --rmi all
```

### 8.3 Dockerfile 详解

#### 后端 Dockerfile

```dockerfile
# ========== 阶段 1: 构建阶段 ==========
FROM eclipse-temurin:18-jdk-alpine AS builder

WORKDIR /app

# 复制 Maven 配置和源码
COPY pom.xml .
COPY src ./src

# 安装 Maven 并构建
RUN apk add --no-cache maven \
    && mvn clean package -DskipTests

# ========== 阶段 2: 运行阶段 ==========
FROM eclipse-temurin:18-jre-alpine

# 设置时区
ENV TZ=Asia/Shanghai
RUN apk add --no-cache tzdata \
    && cp /usr/share/zoneinfo/${TZ} /etc/localtime \
    && echo ${TZ} > /etc/timezone

WORKDIR /app

# 从构建阶段复制 JAR
COPY --from=builder /app/target/business-card-1.0.0.jar app.jar

EXPOSE 8080

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080/api/v1/card/list || exit 1

ENTRYPOINT ["java", "-jar", "app.jar"]
```

**优化点**:
- 多阶段构建：构建阶段使用 JDK，运行阶段使用 JRE，减少镜像体积
- 时区配置：确保容器内时间正确
- 健康检查：自动检测服务可用性
- 仅复制必要文件：避免将源码带入运行镜像

#### 前端 Dockerfile

```dockerfile
# ========== 阶段 1: 构建阶段 ==========
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build:h5

# ========== 阶段 2: 运行阶段 ==========
FROM nginx:alpine

ENV TZ=Asia/Shanghai
RUN apk add --no-cache tzdata \
    && cp /usr/share/zoneinfo/${TZ} /etc/localtime \
    && echo ${TZ} > /etc/timezone

# Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 复制构建产物
COPY --from=builder /app/dist/build/h5 /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
```

#### Nginx 配置（nginx.conf）

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # 前端路由（单页应用）
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API 代理到后端
    location /api/ {
        proxy_pass http://backend:8080/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # 安全响应头
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

### 8.4 生产环境部署

#### 生产环境差异

| 项目 | 开发环境 | 生产环境 |
|------|----------|----------|
| 数据库 | H2 内存 | MySQL 8.0 |
| 缓存 | 无 | Redis 7.0 |
| 日志级别 | DEBUG | INFO/WARN |
| 端口 | 8080/3000 | 80/443 |
| HTTPS | 无 | 必须 |

#### 生产环境 docker-compose.yml 示例

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: business-card-mysql
    environment:
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
      MYSQL_DATABASE: business_card_db
      TZ: Asia/Shanghai
    volumes:
      - mysql_data:/var/lib/mysql
      - ./backend/business-card/src/main/resources/db/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql
    ports:
      - "3306:3306"
    networks:
      - business-card-network
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    container_name: business-card-redis
    command: redis-server --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"
    networks:
      - business-card-network
    restart: unless-stopped

  backend:
    build:
      context: ./backend/business-card
      dockerfile: Dockerfile
    container_name: business-card-backend
    environment:
      - SPRING_PROFILES_ACTIVE=prod
      - DB_PASSWORD=${DB_PASSWORD}
      - REDIS_PASSWORD=${REDIS_PASSWORD}
      - JASYPT_PASSWORD=${JASYPT_PASSWORD}
      - TZ=Asia/Shanghai
    depends_on:
      - mysql
      - redis
    networks:
      - business-card-network
    restart: unless-stopped

  frontend:
    build:
      context: ./businessCard
      dockerfile: Dockerfile
    container_name: business-card-frontend
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - backend
    networks:
      - business-card-network
    restart: unless-stopped

volumes:
  mysql_data:
  redis_data:

networks:
  business-card-network:
    driver: bridge
```

#### 生产环境配置文件（application-prod.yml）

```yaml
server:
  port: 8080
  servlet:
    context-path: /api/v1

spring:
  datasource:
    url: jdbc:mysql://mysql:3306/business_card_db?useUnicode=true&characterEncoding=utf-8&useSSL=true&serverTimezone=Asia/Shanghai
    username: root
    password: ${DB_PASSWORD}
    driver-class-name: com.mysql.cj.jdbc.Driver
  
  redis:
    host: redis
    port: 6379
    password: ${REDIS_PASSWORD}
    database: 0
    timeout: 3000ms
    lettuce:
      pool:
        max-active: 8
        max-idle: 8
        min-idle: 0

mybatis-plus:
  configuration:
    log-impl: org.apache.ibatis.logging.stdout.StdOutImpl
    map-underscore-to-camel-case: true
  global-config:
    db-config:
      id-type: auto
      logic-delete-field: deleted
      logic-delete-value: 1
      logic-not-delete-value: 0

logging:
  level:
    root: info
    com.aspiren.businesscard: info
  pattern:
    console: "%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n"

jasypt:
  encryptor:
    password: ${JASYPT_PASSWORD}
    algorithm: PBEWithMD5AndDES
```

---

## 九、配置说明

### 9.1 后端配置文件

#### application.yml（主配置）

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| `server.port` | 服务端口 | 8080 |
| `server.servlet.context-path` | API 上下文路径 | /api/v1 |
| `spring.datasource.url` | 数据库连接 URL | H2 内存数据库 |
| `spring.datasource.username` | 数据库用户名 | sa |
| `spring.datasource.password` | 数据库密码 | 空 |
| `mybatis-plus.configuration.log-impl` | SQL 日志实现 | StdOutImpl |
| `jasypt.encryptor.password` | 加密密钥 | aspire2024 |

#### 环境变量

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `SPRING_PROFILES_ACTIVE` | 激活的配置文件 | dev / prod |
| `DB_PASSWORD` | 数据库密码 | 123456 |
| `REDIS_PASSWORD` | Redis 密码 | redis123 |
| `JASYPT_PASSWORD` | Jasypt 加密密钥 | aspire2024 |
| `TZ` | 时区 | Asia/Shanghai |

### 9.2 前端配置

#### vite.config.ts

| 配置项 | 说明 | 值 |
|--------|------|-----|
| `server.port` | 开发服务器端口 | 3000 |
| `proxy.target` | API 代理目标 | http://localhost:8080 |

#### .env 文件

```bash
# 开发环境
VITE_APP_BASE_URL=/api/v1

# 生产环境
VITE_APP_BASE_URL=http://localhost:8080/api/v1
```

---

## 十、数据库

### 10.1 H2 开发数据库

**特点**:
- 内存数据库，无需安装
- 启动即初始化，自动执行 schema-h2.sql
- 服务重启数据丢失（适合开发和测试）

**连接信息**:
```
Driver: org.h2.Driver
URL: jdbc:h2:mem:business_card_db
Username: sa
Password: （空）
```

### 10.2 MySQL 生产数据库

**安装**:
```bash
docker run -d \
  --name mysql \
  -e MYSQL_ROOT_PASSWORD=your_password \
  -e MYSQL_DATABASE=business_card_db \
  -p 3306:3306 \
  mysql:8.0
```

**初始化**:
```bash
# 执行 schema.sql 创建表结构
mysql -u root -p business_card_db < schema.sql
```

### 10.3 表结构

#### sys_user（用户表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键，自增 |
| open_id | VARCHAR(64) | 微信 OpenID，唯一 |
| union_id | VARCHAR(64) | 微信 UnionID |
| nick_name | VARCHAR(64) | 昵称 |
| avatar_url | VARCHAR(255) | 头像 URL |
| phone | VARCHAR(20) | 手机号 |
| email | VARCHAR(64) | 邮箱 |
| status | TINYINT | 状态：0-禁用，1-启用 |
| create_time | TIMESTAMP | 创建时间 |
| update_time | TIMESTAMP | 更新时间 |
| deleted | TINYINT | 逻辑删除：0-未删除，1-已删除 |

#### business_card（名片表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键，自增 |
| user_id | BIGINT | 用户 ID |
| name | VARCHAR(64) | 姓名 |
| title | VARCHAR(64) | 职位 |
| company | VARCHAR(128) | 公司 |
| department | VARCHAR(128) | 部门 |
| phone | VARCHAR(20) | 电话 |
| email | VARCHAR(64) | 邮箱 |
| address | VARCHAR(255) | 地址 |
| website | VARCHAR(128) | 网站 |
| wechat | VARCHAR(64) | 微信号 |
| avatar_url | VARCHAR(255) | 头像 URL |
| card_image_url | VARCHAR(255) | 名片图片 URL |
| category_id | BIGINT | 分类 ID |
| remark | VARCHAR(500) | 备注 |
| status | TINYINT | 状态 |
| create_time | TIMESTAMP | 创建时间 |
| update_time | TIMESTAMP | 更新时间 |
| deleted | TINYINT | 逻辑删除 |

#### card_category（分类表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键 |
| user_id | BIGINT | 用户 ID |
| name | VARCHAR(64) | 分类名称 |
| sort_order | INT | 排序 |
| create_time | TIMESTAMP | 创建时间 |
| update_time | TIMESTAMP | 更新时间 |
| deleted | TINYINT | 逻辑删除 |

#### backup_record（备份记录表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键 |
| user_id | BIGINT | 用户 ID |
| file_name | VARCHAR(128) | 文件名 |
| file_url | VARCHAR(255) | 文件 URL |
| file_size | BIGINT | 文件大小 |
| card_count | INT | 名片数量 |
| create_time | TIMESTAMP | 创建时间 |
| deleted | TINYINT | 逻辑删除 |

---

## 十一、API 接口概览

### 11.1 认证模块

| 方法 | 路径 | 说明 | 请求体 |
|------|------|------|--------|
| POST | /auth/login | 用户登录 | `{ "code": "wx_code" }` |

### 11.2 名片模块

| 方法 | 路径 | 说明 | 请求体/参数 |
|------|------|------|-------------|
| POST | /card/recognize | 名片识别 | `multipart/form-data` (file) |
| GET | /card/list | 名片列表 | `?page=1&size=10&keyword=` |
| GET | /card/{id} | 名片详情 | 路径参数 |
| POST | /card | 创建名片 | `{ ... }` |
| PUT | /card/{id} | 更新名片 | `{ ... }` |
| DELETE | /card/{id} | 删除名片 | 路径参数 |

### 11.3 分类模块

| 方法 | 路径 | 说明 | 请求体/参数 |
|------|------|------|-------------|
| GET | /category/list | 分类列表 | 无 |
| POST | /category | 创建分类 | `{ "name": "xxx" }` |
| DELETE | /category/{id} | 删除分类 | 路径参数 |

### 11.4 备份模块

| 方法 | 路径 | 说明 | 请求体/参数 |
|------|------|------|-------------|
| POST | /backup | 创建备份 | 无 |
| GET | /backup/list | 备份列表 | 无 |
| POST | /backup/restore | 恢复备份 | `{ "backupId": 1 }` |

### 11.5 导出模块

| 方法 | 路径 | 说明 | 请求体/参数 |
|------|------|------|-------------|
| GET | /export/vcard | 导出 vCard | `?cardIds=1,2,3` |
| GET | /export/excel | 导出 Excel | `?cardIds=1,2,3` |

### 11.6 统一响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": { ... },
  "timestamp": 1777000232948
}
```

### 11.7 错误码

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权/Token 过期 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |
| 1001 | 名片不存在 |
| 1002 | 分类不存在 |
| 1003 | 用户不存在 |

---

## 十二、前端页面路由

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | /pages/index/index | 快捷入口、最近添加 |
| 名片夹 | /pages/cards/cards | 名片列表、分类筛选 |
| 名片详情 | /pages/card-detail/card-detail | 名片详细信息 |
| 扫描 | /pages/scan/scan | OCR 扫描识别 |
| 分享 | /pages/share/share | 名片分享 |
| 个人中心 | /pages/profile/profile | 用户信息、设置 |

---

## 十三、常用命令速查

### 13.1 Docker 命令

```bash
# 构建并启动
docker-compose up -d --build

# 仅启动
docker-compose up -d

# 停止
docker-compose down

# 停止并清理
docker-compose down -v --rmi all

# 查看状态
docker-compose ps

# 查看日志
docker-compose logs -f [service]

# 进入容器
docker exec -it business-card-backend sh
docker exec -it business-card-frontend sh

# 查看资源
docker stats

# 清理无用资源
docker system prune -a
```

### 13.2 Maven 命令

```bash
# 编译运行
mvn spring-boot:run

# 编译打包
mvn clean package

# 跳过测试打包
mvn clean package -DskipTests

# 指定配置文件运行
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### 13.3 npm 命令

```bash
# 安装依赖
npm install

# H5 开发模式
npm run dev:h5

# 微信小程序开发
npm run dev:mp-weixin

# H5 生产构建
npm run build:h5

# 微信小程序构建
npm run build:mp-weixin
```

### 13.4 测试 API

```bash
# 测试名片列表
curl http://localhost:8080/api/v1/card/list

# 测试分类列表
curl http://localhost:8080/api/v1/category/list

# 创建名片
curl -X POST http://localhost:8080/api/v1/card \
  -H "Content-Type: application/json" \
  -d '{"name":"测试","title":"工程师","company":"测试公司","phone":"13800138000"}'
```

---

## 十四、故障排除

### 14.1 端口冲突

**现象**: `bind: address already in use`

**解决**:
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/macOS
lsof -i :8080
kill -9 <PID>
```

### 14.2 Docker 服务无法启动

**现象**: 容器启动后立即退出

**排查**:
```bash
# 查看日志
docker-compose logs backend

# 常见原因
# 1. 端口被占用 → 关闭占用端口的进程
# 2. 内存不足 → 增加 Docker 内存限制
# 3. 构建失败 → 重新构建 docker-compose build
```

### 14.3 前端无法访问后端 API

**现象**: 404 / CORS 错误 / 连接超时

**排查步骤**:
1. 检查后端是否运行: `curl http://localhost:8080/api/v1/card/list`
2. 检查 Nginx 代理配置
3. 检查网络连通性: `docker network inspect business-card-network`
4. 查看浏览器开发者工具 Network 面板

### 14.4 数据库连接失败

**现象**: `Connection refused` / `Unknown database`

**解决**:
```bash
# H2 开发环境
# 确保 schema-h2.sql 在 classpath:db/ 目录下

# MySQL 生产环境
# 1. 确认 MySQL 容器运行
# 2. 确认数据库已创建
# 3. 确认用户名密码正确
# 4. 检查网络连通性
```

### 14.5 构建失败

**后端构建失败**:
```bash
# 清理并重新构建
mvn clean install -U

# 检查 Java 版本
java -version  # 需要 17+
```

**前端构建失败**:
```bash
# 删除 node_modules 重新安装
rm -rf node_modules package-lock.json
npm install

# 检查 Node 版本
node -v  # 需要 18+
```

### 14.6 微信小程序开发问题

**问题**: `uni.request` 在 H5 中无法使用

**解决**:
```typescript
// 使用条件编译或环境判断
const isH5 = typeof window !== 'undefined'

// H5 中使用 fetch 或 axios
// 小程序中使用 uni.request
```

---

## 十五、性能优化

### 15.1 后端优化

| 优化项 | 配置 | 效果 |
|--------|------|------|
| 数据库连接池 | HikariCP | 默认配置已优化 |
| SQL 日志 | 生产环境关闭 | 减少 IO |
| Redis 缓存 | 热点数据缓存 | 减少数据库查询 |
| Gzip 压缩 | server.compression.enabled=true | 减少传输体积 |

### 15.2 前端优化

| 优化项 | 配置 | 效果 |
|--------|------|------|
| Gzip | Nginx gzip on | 减少 70% 体积 |
| 静态资源缓存 | 30 天 | 减少重复请求 |
| 图片压缩 | 使用 WebP | 减少 50% 体积 |
| 按需加载 | 路由懒加载 | 减少首屏时间 |

### 15.3 Docker 优化

| 优化项 | 配置 | 效果 |
|--------|------|------|
| 多阶段构建 | Dockerfile | 减少 80% 镜像体积 |
| .dockerignore | 排除不需要的文件 | 减少构建上下文 |
| 镜像缓存 | 合理使用层缓存 | 加速构建 |

---

## 十六、安全规范

### 16.1 输入验证

- 所有接口入参使用 `@Valid` 或 `@Validated` 校验
- 前端表单提交前进行客户端校验
- 文件上传限制类型（JPG、PNG、PDF）和大小（≤5MB）

### 16.2 SQL 注入防护

- 使用 MyBatis-Plus 参数绑定
- 禁止字符串拼接 SQL
- 使用预编译语句

### 16.3 认证授权

- 微信小程序登录使用 `wx.login` 获取 code
- 后端使用 JWT Token 进行身份验证
- Token 有效期 7 天
- 敏感接口添加幂等性校验

### 16.4 API 安全

- 所有接口使用 HTTPS（生产环境）
- 接口限流：单用户每分钟最多 60 次请求
- CORS 配置只允许特定域名

### 16.5 敏感信息脱敏

| 级别 | 字段 | 脱敏规则 | 适用场景 |
|------|------|----------|----------|
| P0 | 密码 | 不输出 | 任何场景 |
| P0 | Token | 不输出 | 除登录接口外 |
| P0 | OpenID | 不输出 | 任何场景 |
| P1 | 手机号 | 138****8000 | 日志/响应 |
| P1 | 邮箱 | zha****@example.com | 日志/响应 |
| P1 | 姓名 | 张** | 日志/响应 |

### 16.6 配置加密

- 数据库密码、Redis 密码使用 Jasypt 加密
- 加密密钥通过环境变量注入
- 禁止在代码中硬编码密钥

---

## 十七、版本历史

### v1.0.0 (2026-04-24)

**初始版本**

- ✅ 项目脚手架初始化
- ✅ 前端 Uni-app + Vue3 + TypeScript 框架搭建
- ✅ 后端 Spring Boot 3.2 + MyBatis-Plus 框架搭建
- ✅ 名片 CRUD 功能
- ✅ 分类管理功能
- ✅ 数据备份功能
- ✅ Docker 容器化部署
- ✅ H2 开发数据库支持

**待实现**:
- 百度 OCR API 集成
- 微信登录集成
- MySQL 生产环境支持
- Redis 缓存支持
- 阿里云 OSS 文件存储

---

## 附录

### A. 参考文档

- [Spring Boot 官方文档](https://spring.io/projects/spring-boot)
- [Uni-app 官方文档](https://uniapp.dcloud.net.cn/)
- [Vue 3 官方文档](https://vuejs.org/)
- [Docker 官方文档](https://docs.docker.com/)
- [MyBatis-Plus 官方文档](https://baomidou.com/)

### B. 相关文件

| 文件 | 路径 | 说明 |
|------|------|------|
| Docker 部署指南 | `DOCKER.md` | Docker 相关详细说明 |
| 发布说明 | `RELEASE-NOTES.md` | 版本变更记录 |
| 编码规范 | `.aspirecode/sdd/rules.md` | 项目编码规范 |
| 功能规格 | `.aspirecode/sdd/spec.md` | 功能需求规格 |

### C. 联系方式

- **项目路径**: `D:\aspirecode-sdd`
- **创建日期**: 2026-04-24

---

> **文档版本**: v1.0.0  
> **最后更新**: 2026-04-24  
> **维护者**: AspireCode Team
