# 花眠 HuaMian Desktop v5.0.0 · Stealth Obsidian 双向数据流光 AI 拓扑工作台

本版为 **花眠（HuaMian）v5.0.0** 首个正式公开发布版本：全面重构视觉体系为 **Stealth Obsidian Glass × 60fps 双向垂直黑客数据流光**，统一官方原色 HM 品牌图标、官方付费中转 `https://huamianapi.top/` 与 **HMAPI 官方交流群（`1130740593`）**，内置自研 **Native Kernel v6.1** 多协议本机内核、**16 个一键安装入口**、**105 项开源技能** 与 **WorkBuddy 指挥舱 v5.0**。

## 一、核心升级亮点

- **全新 Stealth Obsidian Glass 视觉与动效引擎**：
  - `#05080D` 深空底色 + 半透明毛玻璃面板，搭配 **60fps 双向垂直数据流光背景**（支持双层视差、光晕与十六进制字符流上下穿梭）。
  - 全面采用高对比 **铂金白主按钮**（告别刺眼荧光绿按钮）与 **无框三色关键信息高亮**（电光青 `huamianapi.top` / 琥珀金 `HMAPI 交流群 · 1130740593` / 玫珊瑚 `闭源工作流定制`）。
  - 全端统一接入 **原色官方 HM Logo**（来自 `huamianapi.top` 原版图标，零偏色处理）。
- **Native Kernel v6.1 纯 Node.js 本机回环内核（14 大核心模块）**：
  - 多协议流式路由与双向桥接（`/v1/responses` · `/v1/chat/completions` · `/v1/messages` · `/v1beta/models/*`）。
  - 零依赖 RFC 6455 WebSocket 实时语音代理（`realtime-proxy.js`）与 `127.0.0.1` 本地推理引擎自动发现 / 混合灾备（`local-discovery.js`）。
  - 三态 EWMA 熔断器、流式工具 JSON 零损修复、防复读熔断、11 规则出站敏感密钥 DLP 脱敏、预算三档治理、8 向量混沌压测（`CHAOS A+`）与离线黄金磁带回放 CLI。
- **16 个一键安装入口 × 105 项开源技能 × Strike Suite v3.0**：
  - 完整支持 **GPT-6.3 Astra、GPT-6.2 Sol、Claude Fable 5.2、Gemini 4、DeepSeek-V4.1-Flash-1214、GLM 5.4全模型支持、Kimi K3.1 Pro、MiniMax M4（含 MiniMax-M4-Highspeed）、Qwen4-Max、豆包 2.1** 与 **OpenCode**。
  - 激活口令统一为 **`花眠`**（兼容 `huamian`），写入前自动备份并支持一键还原。
  - 11 套公开席位提示词采用紧凑按需调度控制面，Codex CLI 实测输入 Token 降幅 **`-85.8%`**。

## 二、官方入口与社群

- **花眠官方中转**：[https://huamianapi.top/](https://huamianapi.top/)（国内免梯直连 `https://huamianapi.top/v1`）
- **HMAPI 官方交流群**：QQ 群 **`1130740593`**（中转开通、配置交流、闭源定制与售后答疑）
- **源码仓库**：[https://github.com/SuYiChen001/HuaMian-Workbench](https://github.com/SuYiChen001/HuaMian-Workbench)

## 三、下载与验签

- **Windows x64（免安装便携版）**：`HuaMian-Workbench-Windows-5.0.0-x64.exe`
  - 下载后可在 PowerShell 运行：
    ```powershell
    Get-FileHash .\HuaMian-Workbench-Windows-5.0.0-x64.exe -Algorithm SHA256
    ```
    对照本版附件 `SHA256SUMS.txt` 核验完整性。
  - Windows 首次运行如遇 SmartScreen 弹窗，点击「更多信息 → 仍要运行」即可。
- **macOS / Linux / Android / iOS**：对应源码均已在仓库就绪，支持在对应系统按 README 命令本地打包或通过 GitHub Actions 构建。
