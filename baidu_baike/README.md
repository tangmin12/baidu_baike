# 百度百科项目

这是一个基于Django的简易百度百科系统，提供词条管理、分类管理、标签管理等功能。

## 功能特性

- 词条管理：创建、查看、编辑、删除词条
- 分类管理：创建层级分类，按分类查看词条
- 标签管理：创建、编辑、删除标签，按标签查看词条
- 搜索功能：支持按关键词搜索词条
- 高级筛选：支持按分类、标签、状态筛选词条
- 热门词条：按浏览量排序展示热门词条
- 最近更新：按更新时间排序展示最近更新的词条

## 安装指南

### 1. 克隆项目

```bash
git clone <项目地址>
cd baidu_baike
```

### 2. 创建虚拟环境

```bash
python -m venv venv
```

### 3. 激活虚拟环境

**Windows:**
```bash
venv\Scripts\activate
```

**Linux/MacOS:**
```bash
source venv/bin/activate
```

### 4. 安装依赖

```bash
pip install -r requirements.txt
```

### 5. 数据库迁移

```bash
python manage.py migrate
```

### 6. 创建超级用户

```bash
python manage.py createsuperuser
```

### 7. 运行开发服务器

```bash
python manage.py runserver
```

访问 http://127.0.0.1:8000/ 查看网站

## 项目结构

```
baidu_baike/
├── baidu_baike/          # 项目配置目录
├── encyclopedia/         # 百科应用
│   ├── templates/        # 模板文件
│   ├── models.py         # 数据模型
│   ├── views.py          # 视图函数
│   ├── forms.py          # 表单定义
│   └── urls.py           # URL配置
├── db.sqlite3            # SQLite数据库
└── manage.py             # Django管理脚本
```

## 使用说明

1. **创建词条**：点击导航栏的"创建词条"按钮
2. **管理分类**：点击导航栏的"分类"下拉菜单
3. **管理标签**：点击导航栏的"标签"链接
4. **搜索词条**：在顶部搜索框输入关键词
5. **高级筛选**：点击导航栏的"高级筛选"链接

## 技术栈

- 后端：Python 3.x, Django 4.x
- 数据库：SQLite
- 前端：Bootstrap, jQuery

## 注意事项

- 本项目为演示版本，生产环境请配置适当的数据库和安全设置
- 所有用户数据存储在本地SQLite数据库中
- 词条状态包括：草稿、已发布、审核中、已拒绝

## 许可证

MIT