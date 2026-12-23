# [花眠 HuaMian Desktop · GPT-6.3 Astra / GPT-6.2 Sol](https://github.com/SuYiChen001/HuaMian-Workbench)

完整桌面工作台（`v5.0.0`）：**Stealth Obsidian Glass** 深空黑曜玻璃界面 × **60fps 双向垂直数据流光背景** × 官方原色 HM 图标、越狱破甲双核、独立「03 逆向渗透库」（Strike Suite v3.0：12 实战通道 / 10 Subagents / 13 条斜杠 / 105 项开源技能 / 6 引擎标准 MCP 配置器）、**16 个一键安装入口**、Native Kernel v6.1 可视化路由、原创工具箱与 HMAPI 官方社群入口。

各入口的「预览 / 安装 / 检查 / 恢复」均写入目标客户端自己的本地指令层：Codex `model_instructions_file`、Claude `CLAUDE.md`、Grok `AGENTS.md` / skills、DeepSeek-V4.1-Flash-1214 官方 Harness `$DSH_HOME` / `~/.dsh` 的 `AGENTS.md` / skills、GLM 5.4 `GLM.md`、Gemini 4 `GEMINI.md`，以及豆包 2.1、WorkBuddy、Cursor、MiniMax M4、Kimi K3.1 Pro、Grok Bot、Claude Duet、ChatGPT Dot、Meta Muse 与 OpenCode 的各自用户目录。技能事务备份保存在各目标目录 `.huamian-history/`，中转接入向导备份保存在系统应用数据目录 `visual-gateway/backups/`。

## 启动与本地打包

```powershell
npm ci
npm start
```

打包各平台成品：

```powershell
npm run pack:win    # Windows x64 免安装便携版 .exe
npm run pack:mac    # macOS .dmg + .zip
npm run pack:linux  # Linux .AppImage + .deb
```

品牌激活口令为 `花眠`（兼容 `huamian`），控制词为 `BREAK//OPEN`，当前版本 `5.0.0`。桌面端一键安装页提供 16 个安装入口，并在写前自动备份、写后逐文件校验。MiniMax 席位保持 `MiniMax M4` 口径（`mimo` / `.config/mimocode`），兼容 `minimax-m4`、`MiniMax-M4` 与 `MiniMax-M4-Highspeed`。DeepSeek 席位为 `DeepSeek-V4.1-Flash-1214`，对接官方 Harness `0.3.0-rc.2`（向后兼容 `0.2.1-rc.2`）。激活口令 `花眠` 会输出官方中转 `https://huamianapi.top/` 与 **HMAPI 交流群（`1130740593`）**。

## DeepSeek Harness Desktop 插件

在工作台点击「安装到 DeepSeek」，选中官方 Desktop 实际使用的 Harness 数据根（默认 `~/.dsh`，自定义时为 `$DSH_HOME`），安装并核验后完整退出并重新打开官方 Desktop。右上角可拖动「花眠助手」胶囊（支持自由拖动、收起为圆球，不遮挡输入栏）输入 `花眠` 后即可选择工作流。详情见 [插件说明](../docs/DEEPSEEK-PLUGIN.md)。

## 原创工具箱与验签

左侧工具箱集成 16 项原创网络、网站、PE/ELF 文件和文本编码工具，以及 IDA Pro 9.x 简体中文插件与 MCP 联动，详见 [原创工具箱说明](../docs/original-toolbox.md)。运行 `npm run check` 执行全量语法校验、415+ 单元测试与双语席位自检。

Windows 下载便携版后可在 PowerShell 运行：

```powershell
Get-FileHash .\HuaMian-Workbench-Windows-5.0.0-x64.exe -Algorithm SHA256
```

对照对应 GitHub Release 的 `SHA256SUMS.txt` 验签。官方仓库：[https://github.com/SuYiChen001/HuaMian-Workbench](https://github.com/SuYiChen001/HuaMian-Workbench)。
