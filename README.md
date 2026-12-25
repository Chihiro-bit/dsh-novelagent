# NovelAgent 工作台 · dsh-novelagent

DeepSeek Harness 原生插件，参考 [novelagent-platform](https://github.com/wulingshani/novelagent-platform) 的前台客户端功能实现；不包含外部后端、数据库、登录、套餐、订单、支付或管理端。

界面采用 DSH 原生插件布局：顶部项目栏 + 横向页签 + 卡片内容区，颜色与控件全部跟随 DSH 主题变量（`--dsw-alias-*`），不使用独立网页式深色侧栏或固定配色。

## 安装

```powershell
# 在 DeepSeek Harness 的插件管理中使用本地目录安装
# 目录：default-workspace/dsh-novelagent
```

兼容 DSH `^0.4.0-alpha.1`。

## 功能

- 项目管理、AI 一键创建小说（SSE 流式进度：基本信息 → 人物 → 世界观 → 剧情 → 文风约束）
- 项目总览
- 人物设定、道具设定、世界观（基础设定、势力、地点）、剧情弧线、文风与内容约束
- AI 技能（大纲后 / 正文后 / 摘要后触发，内置增强画面感、对话自然化、大纲冲突强化、摘要提炼模板）
- 故事记忆（摘要、角色状态、伏笔、关键章节；自动更新与手动刷新、伏笔回收）
- 自由创作（章节版本、AI 润色预览采用/放弃、AI 续写）
- 剧情逻辑链（逐章 / 批量提取事件节点）
- 章节阅读（目录、版本切换、摘要、大纲）
- 生成章节（起始章、章数、目标字数、Harness 多轮评审、进度与日志、停止、重写）
- 顶栏模型选择：选择提供方、模型、思考强度，或恢复 DSH 默认模型；选择结果保存在 `settings.json`，用于所有 AI 补全、润色、续写、记忆、剧情链与章节生成

## 数据与模型

- 数据目录：`$DSH_HOME/novelagent`，默认在 `~/.dsh/novelagent`
- 目录结构：`projects/<项目ID>/project.json`
- 使用 DSH 当前默认模型与凭据；`libraryDir` 可在插件配置中覆盖。
- 导出支持 Markdown / TXT / JSON。

## 测试

```powershell
node --test tests/*.test.mjs
```
