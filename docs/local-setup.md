# 本地开发与虚拟机测试

2026-09-16 从 GitHub `JimmyHuang037/mfs` 克隆，基线提交 `ed97ab4`。
一个仓库保留完整历史，本地目录 `/home/jimmyhuang/student-management`：

- `student-web`：Angular 前端源码、锁文件及构建配置。
- `student-api`：Flask API、Python 依赖及运行镜像。
- `student-db`：MySQL schema、完整种子数据和数据库工具。
- `e2e`：Playwright 浏览器测试。

Gitee 主仓库 remote 为 `origin`：`git@gitee.com:ljcc21/student-management.git`。
GitHub remote `github` 保留为备份。`remote.pushDefault=origin`、`push.default=simple`；普通 `git push` 推送到 Gitee，GitHub 备份需要显式执行 `git push github main`。

## WSL2 开发

```bash
cd /home/jimmyhuang/student-management
docker compose -f docker-compose.dev.yml up -d --build
docker compose -f docker-compose.dev.yml ps
docker compose -f docker-compose.dev.yml logs --tail 50 api web
```

Web：http://localhost:4200；API：http://localhost:5000/api/classes；MySQL：localhost:3306。
开发数据卷为 `mfs-dev_mysql-dev-data`，普通停止使用 `docker compose -f docker-compose.dev.yml stop`，不要删除数据卷。
初始数据：12 个班级、480 名学生、18 名老师、1 名管理员、11520 条成绩。
开发前端第一次启动安装锁定依赖，随后 Angular 监听代码修改。

## 虚拟机测试

入口：`/home/jimmyhuang/linux-test-vm/vm`，SSH `ubuntu@127.0.0.1:2222`。
测试运行目录 `/home/ubuntu/student-management`，部署源保存在 WSL `/home/jimmyhuang/docker/student-management`。
运行组合来自仓库 `docker-compose.runtime.yml`；虚拟机仅载入已构建镜像，不安装 Node/Angular CLI。
Web 为 Nginx 静态文件，API 为 Gunicorn 两个 worker，MySQL 8.0 保留持久化数据卷。
测试数据库使用独立随机凭据，保存在运行目录权限 600 的 `.env`，不得提交。

```bash
/home/jimmyhuang/linux-test-vm/vm status
/home/jimmyhuang/linux-test-vm/vm ssh 'cd ~/student-management && sudo docker compose ps'
/home/jimmyhuang/linux-test-vm/vm ssh 'cd ~/student-management && sudo docker compose up -d --wait'
```

通过 SSH 隧道访问：http://localhost:8080。
本次隧道已开启；WSL/Windows 关闭后需按需重新启动虚拟机及隧道：

```bash
/home/jimmyhuang/linux-test-vm/vm start
/home/jimmyhuang/linux-test-vm/vm ssh -f -N -L 8080:127.0.0.1:80 -o ExitOnForwardFailure=yes -o ServerAliveInterval=30
```

隧道已经存在时不要重复执行。停止业务（保留数据库）：

```bash
/home/jimmyhuang/linux-test-vm/vm ssh 'cd ~/student-management && sudo docker compose stop'
```

种子账号，仅用于本地开发和本次测试：学生 `S0101 / 123456`；老师 `zhangjg / 123456`；管理员 `admin / admin`。

## 验证与证据

```bash
cd /home/jimmyhuang/student-management/e2e
npm ci
BASE_URL=http://127.0.0.1:8080 npx playwright test all-students.spec.ts --workers=4
BASE_URL=http://127.0.0.1:8080 npx playwright test --grep-invert '全部学生真实登录' --workers=1
```

全量学生用例实际经浏览器登录并校验本人姓名及六科成绩。其余用例覆盖登录、成绩查询、学习建议、老师成绩增删改/Excel 导入/统计、管理员学生新增删除。写入用例使用临时学生并清理，不修改种子学生成绩。
测试通过只代表这些用例覆盖的功能，不代表所有尚无用例的管理功能都已验收。

测试日志和截图保存在 `.artifacts/`，本次结果见 `.artifacts/verification.json`。

最终结果：开发环境 39/39；虚拟机学生账号 480/480、功能回归 39/39，均无失败或跳过。两套数据库均为 480 名学生、11520 条成绩，逐行成绩 SHA-256 一致；无临时学生残留。页面截图已检查，浏览器截图流程无 pageerror。
若 npm 使用宿主旧的 7897 代理，安装时显式指定当前代理：
`npm ci --proxy=http://127.0.0.1:12000 --https-proxy=http://127.0.0.1:12000`。
Docker 系统代理已由用户改到 12000。

## 运行体积

本次 `docker images` 显示磁盘占用：API 422 MB、Web 105 MB、MySQL 1.1 GB；压缩内容约 API 96 MB、Web 29 MB、MySQL 249 MB。
Angular 静态站点约 1.9 MiB。镜像占用、压缩内容、数据库持久化数据和内存是不同指标。
测试期间三服务内存约 566 MiB，虚拟机总内存使用约 1.1 GiB，根文件系统约使用 4.0 GiB；并非压力测试或容量承诺。

## 开发基础镜像的后续方向

同一 image 可以创建多个独立 container。通用 Python 开发基础镜像可供学生管理、板书 AE、Python Animation 派生各自项目环境；项目依赖、工作目录和数据卷分别管理。学生管理运行环境仍按 Web/API/MySQL 三服务组织。
本次仅完成学生管理开发与测试，没有制作另外两个项目环境，也没有进行生产部署。
