# 开发日志

## 2026-07-06

### 学生成绩查询系统（需求003）完整实现

**改了什么：**
- 数据库：`scores` 表加 `exam_date` 字段，`students` 表加 `class_id` 字段，标准化 type 值
- 数据库：创建 `student-db/generate_data.py` 生成 480人×12班×4类型×6科 = 11520 条成绩
- 后端：新增 5 个统计接口（exam-types, overview, details, segment-stats, top-students）
- 前端：重写 `StudentScoresComponent`，支持考试类型选择、成绩总览、明细表格、分数段直方图、年级前十
- 测试：更新测试数据，新增 7 个 E2E 测试用例覆盖全部新功能

**为什么：** 需求003，学生需要完整的成绩查询和分析功能

**标准更新：** 同步更新 `docs/db-design.md` 表结构定义

## 2026-07-07

### 老师端成绩管理与统计分析（需求004）完整实现

**改了什么**:
- 后端：新建 `student-api/app/services/statistics_service.py`（4个统计函数：班级排名、分数段分布、单科前三、同科对比）
- 后端：`score_service.py` 新增 `import_scores_xlsx()` xlsx 批量导入，非0.5倍数行跳过
- 后端：新建 `student-api/app/statistics/` 模块（routes.py + __init__.py），注册 statistics_bp
- 后端：`classes/routes.py` 补充 `GET /<class_id>/students` 和 `GET /<class_id>/scores`
- 后端：`scores/routes.py` 补充 `POST /import-xlsx`
- 前端：`api.service.ts` 新增 7 个 API 方法
- 前端：重写 `TeacherScoresComponent` 为三 Tab 结构（成绩管理/班级统计/同科对比）
- E2E：新建 `teacher-scores.spec.ts` + `teacher-scores.page.ts`

**为什么:** 需求004，老师需要管理任教班级成绩并查看统计分析

## 2026-09-16 — WSL 开发与虚拟机测试环境迁移

**改了什么**: 仓库入口改为 student-management，业务目录改为 student-web、student-api、student-db；同步 Compose、脚本和文档路径。补充 AGENTS.md 当前环境入口。开发前端使用 npm ci 重现锁定依赖。
**为什么改**: 用户要求一个仓库内三个两词目录，开发在 WSL2，测试在 2 核 4GB 虚拟机。
**Bug 记录**: API 镜像缺少 pandas.read_excel 所需 openpyxl；已有全量学生测试调用不存在的 Page Object 方法且仅验证静态数组。
**怎么修的**: 补充 openpyxl 依赖；改为 480 个学生真实浏览器登录并检查本人成绩，测试数据提取到 helpers。
**验证**: 详见 docs/local-setup.md 和 .artifacts 中本次实际运行结果。


**联调修复与测试隔离**: 管理员新增学生在 ApiService 明确映射 camelCase 到 API snake_case；老师端测试等待数据加载、处理删除确认框、使用实际 td 单元格定位，Excel 测试断言三成功一失败。所有写入测试使用临时学生并清理，防止改变已有学生的最新考试日期。修复 MySQL 健康检查：连接 TCP 并执行查询，避免初始化期间临时 Unix socket 提前就绪。开发初始化完整性以 480 名学生、11520 条成绩验证。

**最终验证**: WSL 回归 39/39；虚拟机 480 个学生真实登录与成绩读取全部通过，另 39/39 功能用例通过，无失败或跳过。开发/测试均有 11520 条成绩，逐行 SHA-256 一致，无临时学生残留。生产构建通过（现有老师组件 CSS 体积 warning）；git diff --check 通过。按用户要求停在测试完成，保留服务运行，不继续生产或其他项目。

## 2026-09-17 — 配置 Gitee 主仓库

**改了什么**: 使用用户提供的 SSH 地址配置 origin 为 Gitee student-management，github 保留为备份；同步根目录及项目托管记录，默认推送到 origin。
**为什么改**: 落实 Gitee 为主、GitHub 为备份的约定。
