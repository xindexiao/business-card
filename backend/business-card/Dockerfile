# 后端服务 Dockerfile
# 使用多阶段构建减少镜像体积

# 阶段1：构建阶段
FROM eclipse-temurin:18-jdk-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制 Maven 配置文件
COPY pom.xml .
COPY src ./src

# 安装 Maven
RUN apk add --no-cache maven

# 构建项目（跳过测试）
RUN mvn clean package -DskipTests

# 阶段2：运行阶段
FROM eclipse-temurin:18-jre-alpine

# 设置时区
ENV TZ=Asia/Shanghai
RUN apk add --no-cache tzdata && \
    cp /usr/share/zoneinfo/${TZ} /etc/localtime && \
    echo ${TZ} > /etc/timezone

# 设置工作目录
WORKDIR /app

# 从构建阶段复制 JAR 文件
COPY --from=builder /app/target/business-card-1.0.0.jar app.jar

# 暴露端口
EXPOSE 8080

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080/api/v1/card/list || exit 1

# 启动命令
ENTRYPOINT ["java", "-jar", "app.jar"]
