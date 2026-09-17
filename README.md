# MFS - 学生信息管理系统

Monorepo for student management system (MFS).

## Structure

```
mfs/
├── student-api/          # Flask REST API backend
├── student-web/          # Angular frontend
├── e2e/          # Playwright end-to-end tests
└── student-db/           # Database scripts
```

## 当前 WSL2 / 虚拟机入口

目录、启动命令、账号及验收证据见 [本地部署说明](docs/local-setup.md)。

## Quick Start

### 1. Database

```bash
mysql -u root -p < student-db/students_db.sql
```

### 2. API

```bash
cd student-api
pip install -r requirements.txt
python run.py
```

### 3. Web

```bash
cd student-web
npm install
ng serve
```

### 4. E2E Tests

```bash
cd e2e
npm install
npx playwright test
```