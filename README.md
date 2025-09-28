# 宠物管家小程序 🐾

一个功能完整的宠物管理微信小程序，帮助宠物主人记录和管理宠物的日常生活。

## 📱 项目概述

这是一个集宠物信息管理、健康记录、提醒设置、社区交流于一体的微信小程序。用户可以添加多个宠物，记录它们的基本信息、健康状况、日常活动，并设置各种提醒事项。

## 🛠 技术栈

### 前端（微信小程序）
- **框架**: 微信小程序原生框架
- **语言**: JavaScript (ES6+)
- **样式**: WXSS (微信样式表)
- **UI组件**: 微信小程序原生组件
- **状态管理**: 本地存储 + 全局状态管理
- **网络请求**: wx.request API

### 后端
- **运行环境**: Node.js
- **框架**: Express.js
- **数据库**: MySQL
- **ORM**: 原生 SQL 查询
- **数据库连接**: mysql2
- **API 设计**: RESTful API

### 数据库
- **主数据库**: MySQL
- **表结构**: 
  - `pets` - 宠物信息表
  - `regions` - 地区信息表
  - 其他业务相关表

## 📁 项目结构

```
Pet - 副本/
├── pages/                    # 小程序页面
│   ├── index/               # 首页
│   ├── Profile/             # 个人中心
│   ├── Pets/                # 宠物社区
│   └── Diary/               # 宠物日记
├── components/              # 自定义组件
├── utils/                   # 工具函数
├── server/                  # 后端服务
│   ├── app.js              # 服务器入口文件
│   ├── config/             # 配置文件
│   ├── models/             # 数据模型
│   ├── routes/             # 路由文件
│   ├── scripts/            # 脚本文件
│   └── sql/                # SQL文件
└── images/                  # 静态图片资源
```

## 🚀 快速开始

### 环境要求
- Node.js >= 14.0.0
- MySQL >= 5.7
- 微信开发者工具

### 后端部署

1. **进入后端目录**
```bash
cd server
```

2. **安装依赖**
```bash
npm install
```

3. **数据库配置**
   - 修改 `config/database.js` 中的数据库连接信息
   - 确保 MySQL 服务正在运行

4. **初始化数据库**
```bash
# 创建数据库和表结构
mysql -u root -p < sql/create_database.sql
mysql -u root -p < sql/create_regions_table.sql
```

5. **导入地区数据**
```bash
# 导入中国省市区数据到 regions 表
node scripts/import_regions.js
```

6. **启动后端服务**
```bash
# 开发模式
npm start

# 或者直接运行
node app.js

# Windows 用户也可以使用
start.bat
```

服务器将在 `http://localhost:3000` 启动

### 前端部署

1. **打开微信开发者工具**

2. **导入项目**
   - 选择项目根目录（不是 server 目录）
   - 填入 AppID（测试可以使用测试号）

3. **配置后端地址**
   - 修改 `utils/api.js` 中的 `BASE_URL`
   - 确保指向正确的后端服务地址

4. **编译运行**
   - 点击编译按钮
   - 在开发者工具中预览

## 🔧 主要功能

### 宠物管理
- ✅ 添加/编辑宠物信息
- ✅ 宠物头像上传
- ✅ 多宠物切换管理
- ✅ 宠物年龄自动计算

### 健康记录
- ✅ 体重记录
- ✅ 运动记录
- ✅ 饮水记录
- ✅ 健康状况跟踪

### 提醒系统
- ✅ 自定义提醒设置
- ✅ 周期性提醒
- ✅ 健康相关提醒
- ✅ 日程管理

### 社区功能
- ✅ 宠物动态分享
- ✅ 用户互动
- ✅ 宠物百科

## 📊 数据库说明

### regions 表
存储中国省市区三级地区数据，支持：
- 省份/直辖市/自治区
- 地级市
- 区县级行政区

### pets 表
存储宠物基本信息：
- 基本信息（姓名、品种、年龄等）
- 健康数据（体重、疫苗记录等）
- 图片资料

## 🔨 开发命令

### 后端开发
```bash
# 启动开发服务器
npm start

# 重新导入地区数据
node scripts/import_regions.js

# 数据库初始化
mysql -u root -p < sql/create_database.sql
mysql -u root -p < sql/create_regions_table.sql
```

### 数据管理
```bash
# 导入地区数据（包含全国省市区信息）
node scripts/import_regions.js

# 查看导入统计
# 脚本会自动显示导入的省份、城市、区县数量
```

## 🌐 API 接口

### 宠物相关
- `GET /api/pets/:userId` - 获取用户宠物列表
- `POST /api/pets` - 创建新宠物
- `PUT /api/pets/:id` - 更新宠物信息
- `DELETE /api/pets/:id` - 删除宠物

### 地区相关
- `GET /api/locations` - 获取地区数据
- `GET /api/locations/:parentCode` - 获取下级地区

## 🐛 常见问题

### 1. 数据库连接失败
- 检查 MySQL 服务是否启动
- 验证 `config/database.js` 中的连接配置
- 确认数据库用户权限

### 2. 地区数据导入失败
- 确保 `pca.json` 文件存在
- 检查数据库表是否正确创建
- 运行 `node scripts/import_regions.js` 查看详细错误信息

### 3. 小程序无法连接后端
- 检查后端服务是否正常运行
- 确认 `utils/api.js` 中的 BASE_URL 配置
- 在微信开发者工具中检查网络请求

## 📄 许可证

本项目仅供学习和研究使用。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 创建 Issue
- 提交 Pull Request

---

**Happy Coding! 🎉**
