# 电子名片小程序后端服务

## 项目简介

基于 Spring Boot 3.2 + MyBatis-Plus 的电子名片小程序后端服务。

## 技术栈

- **框架**: Spring Boot 3.2.0
- **ORM**: MyBatis-Plus 3.5.5
- **数据库**: MySQL 8.0
- **缓存**: Redis
- **工具类**: Hutool 5.8.23
- **JSON**: Fastjson2 2.0.43
- **对象转换**: MapStruct 1.5.5

## 项目结构

```
business-card/
├── src/main/java/com/aspiren/businesscard/
│   ├── BusinessCardApplication.java    # 启动类
│   ├── controller/                      # 控制器层
│   ├── service/                         # 业务逻辑层
│   ├── mapper/                          # 数据访问层
│   ├── entity/                          # 实体类
│   ├── dto/                             # 数据传输对象
│   ├── vo/                              # 视图对象
│   ├── common/                          # 通用类
│   └── config/                          # 配置类
├── src/main/resources/
│   ├── application.yml                  # 主配置文件
│   └── mapper/                          # Mapper XML文件
└── pom.xml                              # Maven配置
```

## 快速开始

### 1. 创建数据库

```sql
CREATE DATABASE business_card_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. 配置数据库连接

修改 `src/main/resources/application.yml` 中的数据库连接信息：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/business_card_db
    username: root
    password: your_password
```

### 3. 启动 Redis

确保本地 Redis 服务已启动。

### 4. 运行项目

```bash
mvn spring-boot:run
```

服务启动后访问：http://localhost:8080/api/v1

## API 接口

### 名片管理

| 接口 | 方法 | 说明 |
|------|------|------|
| /card/recognize | POST | 名片识别 |
| /card/list | GET | 名片列表 |
| /card/{id} | GET | 名片详情 |
| /card | POST | 保存名片 |
| /card/{id} | PUT | 更新名片 |
| /card/{id} | DELETE | 删除名片 |

## 响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {},
  "timestamp": 1704067200000
}
```
