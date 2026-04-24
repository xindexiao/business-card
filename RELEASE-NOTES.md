# 发布说明 - 电子名片小程序 v1.0.0

## 版本概览

- **版本号**: v1.0.0
- **发布日期**: 2026-04-24
- **发布类型**: 初始版本
- **部署环境**: Docker 容器化部署

---

## 功能变更清单

### 新增功能

1. **名片识别模块**
   - OCR 识别名片信息（预留接口）
   - 支持 JPG、PNG、PDF 格式上传
   - 文件大小限制 ≤5MB

2. **名片管理模块**
   - 名片增删改查（CRUD）
   - 名片分类管理
   - 关键词搜索（姓名、公司、电话）
   - 分页查询

3. **用户模块**
   - 微信登录集成（预留接口）
   - JWT Token 身份验证
   - 用户信息管理

4. **数据备份模块**
   - 备份记录创建
   - 备份列表查询
   - 数据恢复功能

5. **导出模块**
   - vCard 格式导出
   - Excel 格式导出

---

## API 变更

### 新增接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /auth/login | 用户登录 |
| POST | /card/recognize | 名片识别 |
| GET | /card/list | 名片列表查询 |
| GET | /card/{id} | 名片详情 |
| POST | /card | 创建名片 |
| PUT | /card/{id} | 更新名片 |
| DELETE | /card/{id} | 删除名片 |
| GET | /category/list | 分类列表 |
| POST | /category | 创建分类 |
| DELETE | /category/{id} | 删除分类 |
| POST | /backup | 创建备份 |
| GET | /backup/list | 备份列表 |
| POST | /backup/restore | 恢复备份 |
| GET | /export/vcard | 导出 vCard |
| GET | /export/excel | 导出 Excel |

---

## 数据库变更

### 新增表结构

1. **sys_user** - 用户表
   - 存储微信用户信息
   - 支持 OpenID、UnionID

2. **business_card** - 名片表
   - 存储名片基本信息
   - 支持逻辑删除

3. **card_category** - 分类表
   - 名片分类管理
   - 支持排序

4. **backup_record** - 备份记录表
   - 数据备份历史

---

## Docker 部署说明

### 服务架构

```
┌─────────────────┐
│   Nginx (80)    │  ← 前端服务
│   静态资源托管   │
└────────┬────────┘
         │
         │ API 代理
         ▼
┌─────────────────┐
│  Spring Boot    │  ← 后端服务
│    (8080)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   H2 Database   │  ← 内存数据库
│   (开发环境)     │
└─────────────────┘
```

### 部署步骤

1. **构建镜像**
   ```bash
   docker-compose build
   ```

2. **启动服务**
   ```bash
   docker-compose up -d
   ```

3. **查看状态**
   ```bash
   docker-compose ps
   ```

### 访问地址

- **前端页面**: http://localhost
- **后端 API**: http://localhost:8080/api/v1
- **H2 控制台**: http://localhost:8080/api/v1/h2-console

---

## 技术栈

### 前端
- Vue 3 + Uni-app
- TypeScript + Pinia
- uView Plus UI 框架

### 后端
- Java 17 + Spring Boot 3.2
- MyBatis-Plus + MyBatis
- H2 Database（开发）/ MySQL（生产）
- Redis（缓存）
- JWT 认证

### 部署
- Docker + Docker Compose
- Nginx 反向代理
- 多阶段构建优化镜像体积

---

## 安全特性

1. **输入验证**
   - 所有接口入参使用 @Valid 校验
   - 文件上传类型和大小限制

2. **SQL 注入防护**
   - 使用 MyBatis-Plus 参数绑定
   - 禁止字符串拼接 SQL

3. **认证授权**
   - JWT Token 身份验证
   - Token 有效期 7 天

4. **API 安全**
   - HTTPS 传输（生产环境）
   - 接口限流：单用户每分钟 60 次

5. **敏感信息脱敏**
   - P0 级：密码、Token、身份证号全脱敏
   - P1 级：手机号、邮箱、姓名部分脱敏

---

## 已知问题

1. **前端依赖警告**
   - 部分 npm 包存在安全漏洞（开发依赖）
   - 建议生产环境运行 `npm audit fix`

2. **OCR 服务**
   - 目前为模拟实现
   - 需要接入百度 OCR API

3. **微信登录**
   - 需要配置微信小程序 AppID
   - 需要配置微信服务器域名

---

## 升级说明

### 从源码部署到 Docker

1. 停止本地服务
2. 确保 Docker Desktop 运行
3. 执行 `docker-compose up -d`
4. 验证服务健康状态

### 回滚方案

```bash
# 查看历史版本
docker-compose logs

# 回滚到上一版本
docker-compose down
docker-compose up -d --no-build
```

---

## 后续计划

1. **v1.1.0**
   - 集成百度 OCR API
   - 实现微信登录
   - 添加文件上传功能

2. **v1.2.0**
   - 添加 Redis 缓存
   - 实现数据同步
   - 优化查询性能

3. **v2.0.0**
   - 支持 MySQL 生产环境
   - 添加监控告警
   - 实现自动扩容

---

## 联系方式

- **项目路径**: D:\aspirecode-sdd
- **Docker 文档**: DOCKER.md
- **部署日期**: 2026-04-24

---

**发布说明生成时间**: 2026-04-24 11:55:00
