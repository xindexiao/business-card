-- H2 Compatible Schema
-- 用户表
CREATE TABLE IF NOT EXISTS sys_user (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    open_id VARCHAR(64) NOT NULL UNIQUE COMMENT '微信OpenID',
    union_id VARCHAR(64) COMMENT '微信UnionID',
    nick_name VARCHAR(64) COMMENT '昵称',
    avatar_url VARCHAR(255) COMMENT '头像URL',
    phone VARCHAR(20) COMMENT '手机号',
    email VARCHAR(64) COMMENT '邮箱',
    status TINYINT DEFAULT 1 COMMENT '状态 0-禁用 1-启用',
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0 COMMENT '逻辑删除 0-未删除 1-已删除'
);

-- 名片表
CREATE TABLE IF NOT EXISTS business_card (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '用户ID',
    name VARCHAR(64) NOT NULL COMMENT '姓名',
    title VARCHAR(64) COMMENT '职位',
    company VARCHAR(128) COMMENT '公司',
    department VARCHAR(128) COMMENT '部门',
    phone VARCHAR(20) COMMENT '电话',
    email VARCHAR(64) COMMENT '邮箱',
    address VARCHAR(255) COMMENT '地址',
    website VARCHAR(128) COMMENT '网站',
    wechat VARCHAR(64) COMMENT '微信号',
    avatar_url VARCHAR(255) COMMENT '头像URL',
    card_image_url VARCHAR(255) COMMENT '名片图片URL',
    category_id BIGINT COMMENT '分类ID',
    remark VARCHAR(500) COMMENT '备注',
    status TINYINT DEFAULT 1 COMMENT '状态 0-删除 1-正常',
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0 COMMENT '逻辑删除 0-未删除 1-已删除'
);

-- 名片分类表
CREATE TABLE IF NOT EXISTS card_category (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '用户ID',
    name VARCHAR(64) NOT NULL COMMENT '分类名称',
    sort_order INT DEFAULT 0 COMMENT '排序',
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0 COMMENT '逻辑删除 0-未删除 1-已删除'
);

-- 备份记录表
CREATE TABLE IF NOT EXISTS backup_record (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '用户ID',
    file_name VARCHAR(128) COMMENT '文件名',
    file_url VARCHAR(255) COMMENT '文件URL',
    file_size BIGINT COMMENT '文件大小',
    card_count INT COMMENT '名片数量',
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0 COMMENT '逻辑删除 0-未删除 1-已删除'
);

-- 插入测试数据
INSERT INTO sys_user (open_id, nick_name, phone, status) VALUES 
('test_open_id_1', '测试用户', '13800138000', 1);

INSERT INTO card_category (user_id, name, sort_order) VALUES 
(1, '合作伙伴', 1),
(1, '客户', 2),
(1, '同事', 3);

INSERT INTO business_card (user_id, name, title, company, phone, email, category_id, status) VALUES 
(1, '张三', '产品经理', '科技有限公司', '13800138001', 'zhangsan@example.com', 1, 1),
(1, '李四', '技术总监', '互联网公司', '13800138002', 'lisi@example.com', 2, 1),
(1, '王五', '销售经理', '贸易公司', '13800138003', 'wangwu@example.com', 1, 1);
