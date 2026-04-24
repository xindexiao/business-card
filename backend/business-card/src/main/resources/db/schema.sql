-- 数据库初始化脚本
-- 电子名片小程序数据库

CREATE DATABASE IF NOT EXISTS business_card_db 
    CHARACTER SET utf8mb4 
    COLLATE utf8mb4_unicode_ci;

USE business_card_db;

-- 系统用户表
CREATE TABLE IF NOT EXISTS sys_user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    open_id VARCHAR(64) NOT NULL COMMENT '微信OpenID',
    union_id VARCHAR(64) DEFAULT NULL COMMENT '微信UnionID',
    nickname VARCHAR(64) DEFAULT NULL COMMENT '昵称',
    avatar VARCHAR(255) DEFAULT NULL COMMENT '头像URL',
    phone VARCHAR(20) DEFAULT NULL COMMENT '手机号',
    email VARCHAR(100) DEFAULT NULL COMMENT '邮箱',
    user_type TINYINT DEFAULT 1 COMMENT '用户类型：1个人 2企业',
    status TINYINT DEFAULT 1 COMMENT '状态：1正常 0禁用',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted TINYINT DEFAULT 0 COMMENT '逻辑删除：0未删除 1已删除',
    INDEX idx_open_id (open_id),
    INDEX idx_union_id (union_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统用户表';

-- 名片信息表
CREATE TABLE IF NOT EXISTS business_card (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '名片ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    name VARCHAR(64) DEFAULT NULL COMMENT '姓名',
    title VARCHAR(64) DEFAULT NULL COMMENT '职位',
    company VARCHAR(128) DEFAULT NULL COMMENT '企业名称',
    department VARCHAR(64) DEFAULT NULL COMMENT '部门',
    phone VARCHAR(20) DEFAULT NULL COMMENT '电话',
    email VARCHAR(100) DEFAULT NULL COMMENT '邮箱',
    address VARCHAR(255) DEFAULT NULL COMMENT '地址',
    website VARCHAR(128) DEFAULT NULL COMMENT '网址',
    wechat VARCHAR(64) DEFAULT NULL COMMENT '微信号',
    avatar VARCHAR(255) DEFAULT NULL COMMENT '头像URL',
    card_image VARCHAR(255) DEFAULT NULL COMMENT '名片图片URL',
    industry VARCHAR(64) DEFAULT NULL COMMENT '行业',
    category VARCHAR(64) DEFAULT NULL COMMENT '分类',
    tags VARCHAR(255) DEFAULT NULL COMMENT '标签',
    status TINYINT DEFAULT 1 COMMENT '状态：1正常 0禁用',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted TINYINT DEFAULT 0 COMMENT '逻辑删除：0未删除 1已删除',
    INDEX idx_user_id (user_id),
    INDEX idx_name (name),
    INDEX idx_company (company),
    INDEX idx_phone (phone),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='名片信息表';

-- 名片分类表
CREATE TABLE IF NOT EXISTS card_category (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '分类ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    name VARCHAR(64) NOT NULL COMMENT '分类名称',
    sort_order INT DEFAULT 0 COMMENT '排序号',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted TINYINT DEFAULT 0 COMMENT '逻辑删除：0未删除 1已删除',
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='名片分类表';

-- 备份记录表
CREATE TABLE IF NOT EXISTS backup_record (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '备份ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    backup_type VARCHAR(32) DEFAULT 'manual' COMMENT '备份类型：manual手动 auto自动',
    file_url VARCHAR(255) DEFAULT NULL COMMENT '备份文件URL',
    status TINYINT DEFAULT 1 COMMENT '状态：1成功 0失败',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    deleted TINYINT DEFAULT 0 COMMENT '逻辑删除：0未删除 1已删除',
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='备份记录表';

-- 操作日志表
CREATE TABLE IF NOT EXISTS operation_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY COMMENT '日志ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    operation_type VARCHAR(32) NOT NULL COMMENT '操作类型',
    target_id BIGINT DEFAULT NULL COMMENT '操作对象ID',
    target_type VARCHAR(32) DEFAULT NULL COMMENT '操作对象类型',
    description VARCHAR(255) DEFAULT NULL COMMENT '操作描述',
    ip_address VARCHAR(64) DEFAULT NULL COMMENT 'IP地址',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX idx_user_id (user_id),
    INDEX idx_create_time (create_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='操作日志表';
