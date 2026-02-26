# 组员2：数据库设计与实现

## 任务概述

负责数据库的设计和实现，为整个系统提供数据存储和访问支持。

## 具体职责

1. **数据库设计**：
   - 设计数据库表结构
   - 定义字段类型和约束
   - 建立表之间的关联关系

2. **数据库实现**：
   - 创建 SQLite 数据库文件
   - 编写数据库初始化脚本
   - 实现数据库连接和操作函数

3. **数据模型**：
   - 定义数据模型
   - 实现 CRUD 操作
   - 优化数据库查询性能

## 开发规范

### 代码规范
- **命名规范**：表名和字段名使用小写字母，单词之间用下划线连接
- **缩进规范**：使用 2 个空格进行缩进
- **注释规范**：为数据库表结构和关键 SQL 语句添加注释
- **文件命名**：使用小写字母，单词之间用连字符连接

### Git 规范
- **分支管理**：从 develop 分支创建 feature/database 分支
- **提交规范**：提交信息使用中文，格式为“[数据库] 功能描述”
- **Pull Request**：完成数据库实现后，提交 Pull Request 到 develop 分支

### 文档规范
- **数据库设计文档**：详细记录数据库表结构和字段说明
- **API 文档**：记录数据库操作函数的使用方法

## 技术要求

- **SQLite**：v3.0.0 及以上
- **Node.js SQLite 驱动**：sqlite3 或 better-sqlite3
- **数据库设计**：遵循关系型数据库设计原则

## 数据库表结构

### 1. 知识库表（knowledge_base）

| 字段名 | 数据类型 | 约束 | 描述 |
|--------|----------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 知识点 ID |
| type | VARCHAR(50) | NOT NULL | 咨询类型（如产品咨询、售后咨询） |
| question | TEXT | NOT NULL | 常见问题 |
| answer | TEXT | NOT NULL | 标准回复 |
| keywords | TEXT | | 关键词（逗号分隔） |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 更新时间 |

### 2. 客户表（customers）

| 字段名 | 数据类型 | 约束 | 描述 |
|--------|----------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 客户 ID |
| nickname | VARCHAR(100) | NOT NULL | 客户昵称 |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 3. 沟通记录表（chat_records）

| 字段名 | 数据类型 | 约束 | 描述 |
|--------|----------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 记录 ID |
| customer_id | INTEGER | REFERENCES customers(id) | 客户 ID |
| customer_nickname | VARCHAR(100) | NOT NULL | 客户昵称 |
| query_content | TEXT | NOT NULL | 咨询内容 |
| reply_content | TEXT | | 回复内容 |
| reply_type | VARCHAR(20) | NOT NULL | 回复类型（自动回复/人工回复） |
| status | VARCHAR(20) | NOT NULL | 处理状态（已处理/未处理） |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 4. 客服表（service_agents）

| 字段名 | 数据类型 | 约束 | 描述 |
|--------|----------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 客服 ID |
| username | VARCHAR(50) | NOT NULL UNIQUE | 用户名 |
| password | VARCHAR(100) | NOT NULL | 密码（加密存储） |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

## 时间计划

| 任务 | 时间 |
|------|------|
| 数据库设计 | 2小时 |
| 数据库初始化脚本编写 | 1小时 |
| 数据库连接和操作函数实现 | 2小时 |
| 数据模型定义 | 1小时 |
| 测试数据库操作 | 1小时 |

## 验收标准

1. **数据库表结构完整**：包含所有必要的表和字段
2. **数据库初始化成功**：能够正常创建数据库和表结构
3. **CRUD 操作正常**：能够正常进行数据的增删改查
4. **数据库连接稳定**：能够稳定连接和操作数据库
5. **文档完整**：包含数据库设计文档和 API 文档

## 交付物

1. **数据库文件**：`db.sqlite`
2. **数据库操作文件**：`db.js`
3. **数据库初始化脚本**：`init-db.js`
4. **数据库设计文档**：`docs/database-design.md`

## 注意事项

- 确保数据库表结构设计合理，满足系统需求
- 优化数据库查询性能，特别是对于频繁查询的操作
- 确保数据库连接安全，避免 SQL 注入等安全问题
- 提供详细的数据库设计文档，便于其他组员理解和使用