# 电子名片小程序项目规范

## 1. 项目概述

- **项目名称**: 电子名片小程序AI系统
- **项目类型**: 全栈项目（微信小程序 + Java后端）
- **文档版本**: v1.0.0
- **生成日期**: 2024-01-01

## 2. 技术栈

### 2.1 前端

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | 3.4.21 | 前端框架 |
| Uni-app | 3.0.0-alpha | 跨端开发框架 |
| TypeScript | 5.4.0 | 类型系统 |
| Pinia | 2.1.7 | 状态管理 |
| uView Plus | 3.2.24 | UI组件库 |

### 2.2 后端

| 技术 | 版本 | 说明 |
|------|------|------|
| Java | 17 | 编程语言 |
| Spring Boot | 3.2.0 | 应用框架 |
| MyBatis-Plus | 3.5.5 | ORM框架 |
| MySQL | 8.0 | 数据库 |
| Redis | latest | 缓存 |
| Maven | 3.8+ | 构建工具 |

### 2.3 工具库

| 技术 | 版本 | 说明 |
|------|------|------|
| Hutool | 5.8.23 | Java工具类 |
| Fastjson2 | 2.0.43 | JSON处理 |
| MapStruct | 1.5.5 | 对象映射 |
| Lombok | latest | 代码简化 |

## 3. 项目结构

### 3.1 前端结构

```
businessCard/
├── src/
│   ├── pages/           # 页面目录
│   │   ├── index/       # 首页
│   │   ├── scan/        # 拍照识别
│   │   ├── cards/       # 名片夹
│   │   ├── card-detail/ # 名片详情
│   │   ├── share/       # 分享
│   │   └── profile/     # 我的
│   ├── components/      # 公共组件
│   ├── api/             # API接口
│   ├── stores/          # Pinia状态管理
│   └── utils/           # 工具函数
├── static/              # 静态资源
├── pages.json           # 页面配置
├── main.js              # 入口文件
├── App.vue              # 根组件
├── vite.config.ts       # Vite配置
├── tsconfig.json        # TypeScript配置
└── package.json         # 依赖配置
```

### 3.2 后端结构

```
business-card/
├── src/main/java/com/aspiren/businesscard/
│   ├── BusinessCardApplication.java
│   ├── controller/        # 控制器层
│   ├── service/           # 业务逻辑层
│   ├── mapper/            # 数据访问层
│   ├── entity/            # 实体类（DO）
│   ├── dto/               # 数据传输对象
│   ├── vo/                # 视图对象
│   ├── common/            # 通用类
│   └── config/            # 配置类
├── src/main/resources/
│   ├── application.yml    # 主配置
│   └── mapper/            # XML映射文件
└── pom.xml
```

## 4. 命名规范

### 4.1 前端命名

- **文件**: 小写，连字符连接（如 `card-detail.vue`）
- **组件**: PascalCase（如 `CardList.vue`）
- **变量/函数**: camelCase
- **常量**: SCREAMING_SNAKE_CASE
- **CSS类**: 小写，连字符连接

### 4.2 后端命名

- **包名**: 全小写，点号分隔（如 `com.aspiren.businesscard`）
- **类名**: PascalCase（如 `BusinessCardController`）
- **方法名**: camelCase（如 `getCardById`）
- **变量名**: camelCase
- **常量**: SCREAMING_SNAKE_CASE
- **数据库表**: 下划线连接，小写（如 `business_card`）
- **数据库字段**: 下划线连接，小写

## 5. 代码规范

### 5.1 前端规范

- 使用 Composition API + `<script setup>` 语法
- 组件必须使用 TypeScript
- 使用 `rpx` 作为尺寸单位
- 页面路径统一使用 `/pages/xxx/xxx` 格式
- API 请求统一封装在 `api/` 目录

### 5.2 后端规范

- 分层架构：Controller → Service → Mapper → Entity
- 统一返回 `Result<T>` 包装对象
- 异常统一由 `GlobalExceptionHandler` 处理
- 使用 `@Valid` 进行参数校验
- 日志使用 Slf4j + Logback

## 6. API 规范

### 6.1 接口路径

- 基础路径: `/api/v1`
- RESTful 风格
- 资源名使用复数形式

### 6.2 响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {},
  "timestamp": 1704067200000
}
```

### 6.3 HTTP状态码

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 7. 数据库规范

### 7.1 通用字段

所有表必须包含以下字段：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | BIGINT | 主键，自增 |
| create_time | DATETIME | 创建时间 |
| update_time | DATETIME | 更新时间 |
| deleted | TINYINT | 逻辑删除标志 |

### 7.2 索引规范

- 主键必须建立索引
- 外键必须建立索引
- 频繁查询的字段建立索引
- 索引名格式：`idx_表名_字段名`

## 8. 安全规范

### 8.1 接口安全

- 所有接口使用 HTTPS
- 敏感操作需要 Token 验证
- 接口防重放攻击
- 文件上传限制类型和大小

### 8.2 数据安全

- 密码加密存储（BCrypt）
- 敏感信息脱敏处理
- SQL注入防护（使用MyBatis参数绑定）
- XSS防护

## 9. 日志规范

### 9.1 日志级别

| 级别 | 使用场景 |
|------|----------|
| ERROR | 系统异常、业务异常 |
| WARN | 警告信息、参数校验失败 |
| INFO | 业务流程记录 |
| DEBUG | 调试信息 |

### 9.2 日志格式

```
2024-01-01 12:00:00 [main] INFO  c.a.b.controller.CardController - 接收到名片识别请求
```

## 10. Git规范

### 10.1 分支管理

- `main`: 主分支，稳定版本
- `develop`: 开发分支
- `feature/*`: 功能分支
- `bugfix/*`: 修复分支
- `release/*`: 发布分支

### 10.2 提交规范

格式：`type(scope): subject`

| type | 说明 |
|------|------|
| feat | 新功能 |
| fix | 修复 |
| docs | 文档 |
| style | 格式调整 |
| refactor | 重构 |
| test | 测试 |
| chore | 构建/工具 |

示例：`feat(card): 添加名片识别功能`
