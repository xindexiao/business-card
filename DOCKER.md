# 电子名片小程序 - Docker 部署指南

## 项目结构

```
D:\aspirecode-sdd/
├── backend/
│   └── business-card/          # 后端 Spring Boot 项目
│       ├── Dockerfile
│       ├── pom.xml
│       └── src/
├── businessCard/               # 前端 Uni-app 项目
│   ├── Dockerfile
│   ├── nginx.conf
│   └── src/
└── docker-compose.yml          # Docker Compose 配置文件
```

## 快速开始

### 前提条件

- Docker Engine 20.10+
- Docker Compose 2.0+

### 部署步骤

1. **构建并启动所有服务**

```bash
cd D:\aspirecode-sdd
docker-compose up -d --build
```

2. **查看服务状态**

```bash
docker-compose ps
```

3. **查看日志**

```bash
# 查看所有服务日志
docker-compose logs -f

# 查看后端日志
docker-compose logs -f backend

# 查看前端日志
docker-compose logs -f frontend
```

4. **停止服务**

```bash
docker-compose down
```

## 访问地址

- **前端页面**: http://localhost
- **后端 API**: http://localhost:8080/api/v1
- **H2 控制台**: http://localhost:8080/api/v1/h2-console

## 服务说明

### 后端服务 (backend)

- **镜像**: 基于 eclipse-temurin:18-jdk-alpine 构建
- **端口**: 8080
- **环境变量**:
  - `SPRING_PROFILES_ACTIVE=dev` - 使用开发环境配置
  - `TZ=Asia/Shanghai` - 设置时区
- **健康检查**: 每 30 秒检查 `/api/v1/card/list` 端点
- **重启策略**: 除非手动停止，否则自动重启

### 前端服务 (frontend)

- **镜像**: 基于 nginx:alpine 构建
- **端口**: 80
- **特性**:
  - 使用 Nginx 托管 H5 构建产物
  - 自动代理 `/api/*` 请求到后端服务
  - 启用 gzip 压缩
  - 静态资源缓存 30 天
  - 安全响应头配置
- **健康检查**: 每 30 秒检查首页
- **重启策略**: 除非手动停止，否则自动重启

## 环境配置

### 开发环境 (dev)

默认使用 H2 内存数据库，适合快速开发和测试。

### 生产环境 (prod)

生产环境需要：

1. 修改 `docker-compose.yml` 环境变量：
   ```yaml
   environment:
     - SPRING_PROFILES_ACTIVE=prod
   ```

2. 配置 MySQL 数据库连接

3. 配置 Redis 连接

4. 配置 Jasypt 加密密钥

## 常用命令

```bash
# 重新构建并启动
docker-compose up -d --build

# 只启动特定服务
docker-compose up -d backend
docker-compose up -d frontend

# 进入容器内部
docker exec -it business-card-backend sh
docker exec -it business-card-frontend sh

# 查看资源使用
docker stats

# 清理未使用的镜像和容器
docker system prune -a
```

## 故障排除

### 服务无法启动

1. 检查端口是否被占用：
   ```bash
   netstat -ano | findstr :8080
   netstat -ano | findstr :80
   ```

2. 检查日志：
   ```bash
   docker-compose logs
   ```

### 数据库连接失败

- 开发环境使用 H2 内存数据库，无需额外配置
- 生产环境需要配置 MySQL 连接

### 前端无法访问后端 API

- 检查 Nginx 代理配置
- 确认后端服务健康状态
- 查看浏览器网络请求

## 安全建议

1. **生产环境**：
   - 使用 HTTPS
   - 配置防火墙规则
   - 限制容器资源使用
   - 定期更新基础镜像

2. **敏感信息**：
   - 使用 Docker Secrets 管理密码
   - 避免在代码中硬编码密钥
   - 使用环境变量注入配置

## 更新部署

```bash
# 拉取最新代码
git pull

# 重新构建并部署
docker-compose down
docker-compose up -d --build

# 或者使用滚动更新
docker-compose up -d --build --no-deps backend
docker-compose up -d --build --no-deps frontend
```
