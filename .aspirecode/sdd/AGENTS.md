# AGENTS.md - 电子名片小程序项目

## 项目信息

- **项目名称**: 电子名片小程序AI系统
- **项目路径**: `D:\aspirecode-sdd`
- **规则文档**: `.aspirecode/sdd/rules.md`

## 使用说明

1. **优先读取本文档**: 后续 Agent 执行前优先读取 `AGENTS.md`
2. **按需读取 rules.md**: 遇到具体编码、接口、架构、依赖、安全规则时，再按需读取 `.aspirecode/sdd/rules.md`

## 技术栈

### 前端
- Vue 3 + Uni-app（微信小程序）
- TypeScript + Pinia + uView Plus

### 后端
- Java 17 + Spring Boot 3.2
- MyBatis-Plus + MySQL 8.0 + Redis

## 项目结构

```
D:\aspirecode-sdd/
├── businessCard/          # 前端项目（Uni-app）
│   ├── src/pages/         # 小程序页面
│   ├── src/components/    # 公共组件
│   ├── src/api/           # API接口
│   ├── src/stores/        # Pinia状态管理
│   └── src/utils/         # 工具函数
├── backend/
│   └── business-card/     # 后端项目（Spring Boot）
│       ├── src/main/java/ # Java源码
│       └── src/main/resources/ # 配置文件
└── .aspirecode/sdd/       # 项目规范文档
    ├── rules.md
    └── AGENTS.md
```

## 安全规范

### 输入验证与参数校验
- 所有接口入参必须使用 `@Valid` 或 `@Validated` 校验
- 前端表单提交前进行客户端校验
- 文件上传限制类型（JPG、PNG、PDF）和大小（≤5MB）

### SQL注入与XSS防护
- 使用 MyBatis-Plus 参数绑定，禁止字符串拼接SQL
- 前端输出内容进行 HTML 转义

### 认证与授权
- 微信小程序登录使用 `wx.login` 获取 code
- 后端使用 JWT Token 进行身份验证
- Token 有效期 7 天

### API安全
- 所有接口使用 HTTPS
- 接口限流：单用户每分钟最多 60 次请求
- 敏感接口添加幂等性校验

### 敏感配置管理
- 数据库密码、Redis密码使用 Jasypt 加密
- 加密密钥通过环境变量注入
- 禁止在代码中硬编码密钥

## 敏感信息脱敏规则

### P0级（全脱敏）
- 密码、Token、AK/SK
- 身份证号、银行卡号
- 微信 OpenID、UnionID

### P1级（部分脱敏）
- 手机号：138****8000
- 邮箱：zha****@example.com
- 姓名：张**

### 适用场景
- 日志输出
- 接口响应（非授权字段）
- 异常信息
- 审计记录

### 禁止输出字段
- 密码（任何场景）
- Token（除登录接口外）
- 密钥、盐值
- 完整手机号（非本人查询）

## 核心业务模块

### 1. 名片识别模块
- 功能：OCR识别名片信息
- 路径：`backend/business-card/src/main/java/.../controller/BusinessCardController.java`
- 关键接口：POST /card/recognize

### 2. 名片管理模块
- 功能：名片的增删改查、分类、检索
- 路径：`backend/business-card/src/main/java/.../service/`
- 关键接口：
  - GET /card/list
  - GET /card/{id}
  - POST /card
  - PUT /card/{id}
  - DELETE /card/{id}

### 3. 用户模块
- 功能：微信登录、用户信息管理
- 路径：`backend/business-card/src/main/java/.../entity/SysUser.java`

## 编码检查清单

### 后端
- [ ] 接口返回统一使用 `Result<T>`
- [ ] 异常统一抛出 `BusinessException`
- [ ] 数据库操作使用 MyBatis-Plus
- [ ] 敏感信息日志脱敏
- [ ] 接口添加参数校验

### 前端
- [ ] 使用 TypeScript 类型定义
- [ ] 页面使用 Composition API
- [ ] API 请求统一封装
- [ ] 错误统一处理
- [ ] 加载状态管理

### 通用
- [ ] 代码注释完整
- [ ] 命名符合规范
- [ ] 无敏感信息泄露
- [ ] 无 console.log 生产代码

## 开发命令

### 前端
```bash
cd businessCard
npm install
npm run dev:mp-weixin    # 微信小程序开发
```

### 后端
```bash
cd backend/business-card
mvn spring-boot:run
```

## 注意事项

1. 本项目为**新建项目**（greenfield）
2. 前端使用 **Uni-app** 开发微信小程序
3. 后端使用 **Spring Boot** 单体架构
4. 数据库使用 **MySQL**，缓存使用 **Redis**
5. 文件存储使用 **阿里云OSS**（待接入）
6. OCR识别使用 **百度OCR API**（待接入）
