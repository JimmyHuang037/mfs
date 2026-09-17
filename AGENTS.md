# Student Management

- 用户当前要求优先；本项目继承 `/home/jimmyhuang/AGENTS.md` 的环境与托管约定。
- 本地入口为 `/home/jimmyhuang/student-management`，一个 Git 仓库。
- 三个业务目录：`student-web`（Angular）、`student-api`（Flask）、`student-db`（MySQL SQL 和数据工具）。
- 开发规范见 `QWEN.md` 及其按模块引用的 `docs/standards/`；此处目录和环境约定优先于旧文档中的历史机器地址。
- WSL2 开发；测试使用 `/home/jimmyhuang/linux-test-vm/vm` 管理的虚拟机，操作前读取其 README。
- Gitee 主仓库 remote `origin`：`git@gitee.com:ljcc21/student-management.git`；默认推送到 Gitee。GitHub remote `github`：`https://github.com/JimmyHuang037/mfs.git`，作为备份，需显式同步。
- Docker 开发入口：`docker compose -f docker-compose.dev.yml up -d --build`。保留数据库数据卷，禁止用 `down -v` 作为普通重启。
- 测试必须使用真实 API/DB；浏览器验证使用 `e2e`，证据放 `.artifacts/`。
