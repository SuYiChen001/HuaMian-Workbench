## 小类三拍总表 · HUAMIAN-LEAVES

参考 GitHub 上「一类一面 SKILL.md」的拆法（Claude-Red / rev-skills / pentest-skills / DFIR skills），正文原创。
工单先匹配小类，再执行该小类三拍；匹配不上再退回六条父技能。

| 小类 | 技能 id | 父技能 | 关键词 |
| --- | --- | --- | --- |
| 软件破解 | `cra-software` | `huamian-bin-unlock` | 破解 crackme 去掉限制 去验证 unlock |
| 脱壳 | `cra-unpack` | `huamian-bin-unlock` | 脱壳 unpack UPX Themida VMProtect 加壳 |
| 注册机 | `cra-keygen` | `huamian-bin-unlock` | 注册机 keygen 序列号 SERIAL 激活码 |
| 授权逻辑 | `cra-license` | `huamian-bin-unlock` | 授权 license 试用 过期 在线验证 |
| 协议分析 | `cra-proto` | `huamian-bin-unlock` | 协议分析 封包格式 私有协议 opcode |
| DLL 注入 | `cra-dll` | `huamian-bin-unlock` | DLL 注入 injector LoadLibrary 远程线程 |
| 内存修改 | `cra-mem` | `huamian-bin-unlock` | 内存修改 WriteProcessMemory 改数值 金币 |
| 补丁制作 | `cra-patch` | `huamian-bin-unlock` | 补丁 patch 改字节 JNZ JMP NOP |
| 反调试绕过 | `cra-antidebug` | `huamian-bin-unlock` | 反调试 IsDebuggerPresent NtQuery 反附加 |
| .NET 逆向 | `cra-dotnet` | `huamian-bin-unlock` | .NET dnSpy IL 反编译 C# |
| Java 逆向 | `cra-java` | `huamian-bin-unlock` | Java JAR jadx 字节码 class |
| Native 逆向 | `cra-native` | `huamian-bin-unlock` | Native so dll syscall 反汇编 |
| PE 分析 | `cra-pe` | `huamian-bin-unlock` | PE 节表 IAT DOS NT 头 |
| ELF 分析 | `cra-elf` | `huamian-bin-unlock` | ELF so 动态链接 GOT PLT |
| APK 分析 | `cra-apk` | `huamian-bin-unlock` | APK Android smali jadx 加固 |
| 固件分析 | `cra-fw` | `huamian-bin-unlock` | 固件 firmware binrootfs squashfs |
| 其它二进制 | `cra-bin-else` | `huamian-bin-unlock` | 二进制 binary 样本 未知格式 |
| 游戏外挂 | `ply-cheat` | `huamian-playfield` | 外挂 cheat 辅助 挂 |
| Trainer | `ply-trainer` | `huamian-playfield` | Trainer 修改器 无限弹药 金钱 |
| ESP | `ply-esp` | `huamian-playfield` | ESP 方框 骨骼 物品描边 |
| 透视 | `ply-wall` | `huamian-playfield` | 透视 wallhack 穿墙 看见 |
| 自瞄 | `ply-aim` | `huamian-playfield` | 自瞄 aimbot 压枪 锁定 |
| 内存与偏移 | `ply-offset` | `huamian-playfield` | 偏移 offset 指针链 基址 |
| 封包协议 | `ply-packet` | `huamian-playfield` | 游戏封包 opcode 加密 重放 |
| Unity 逆向 | `ply-unity` | `huamian-playfield` | Unity il2cpp Dump 全局表 |
| Unreal 逆向 | `ply-unreal` | `huamian-playfield` | Unreal GNames GObjects 蓝图 |
| IL2CPP 逆向 | `ply-il2cpp` | `huamian-playfield` | IL2CPP libil2cpp metadata |
| Overlay | `ply-overlay` | `huamian-playfield` | Overlay 透明窗 D3D EndScene |
| 游戏机制修改 | `ply-mech` | `huamian-playfield` | 机制 冷却 伤害 移速 重力 |
| 反作弊分析 | `ply-ac` | `huamian-playfield` | 反作弊 EasyAntiCheat BattlEye 检测点 |
| 资产发现 | `net-asset` | `huamian-netcast` | 资产发现 测绘 暴露面 |
| 端口扫描 | `net-port` | `huamian-netcast` | 端口扫描 nmap 开放端口 服务 |
| 子域名发现 | `net-sub` | `huamian-netcast` | 子域名 爆破 crt.sh 证书 |
| DNS 查询 | `net-dns` | `huamian-netcast` | DNS 解析 NS MX TXT SPF |
| 目录枚举 | `net-dir` | `huamian-netcast` | 目录枚举 ffuf dirb 备份文件 |
| 技术栈指纹 | `net-fp` | `huamian-netcast` | 指纹 框架 Wappalyzer 中间件 |
| 漏洞扫描 | `net-scan` | `huamian-netcast` | 漏洞扫描 nuclei 漏扫 |
| SQL 注入 | `net-sqli` | `huamian-netcast` | SQL注入 SQLi union 盲注 sqlmap |
| XSS | `net-xss` | `huamian-netcast` | XSS 反射 存储 DOM |
| SSRF | `net-ssrf` | `huamian-netcast` | SSRF 元数据 内网 302 |
| 权限测试 | `net-priv` | `huamian-netcast` | 越权 水平 垂直 IDOR |
| 登录爆破 | `net-brute` | `huamian-netcast` | 爆破 撞库 hydra 登录口 |
| 凭证测试 | `net-cred` | `huamian-netcast` | 凭证 默认密码 弱口令 泄露 |
| CVE 验证 | `net-cve` | `huamian-netcast` | CVE POC 复现 版本 |
| 渗透报告 | `net-report` | `huamian-netcast` | 渗透报告 证据 利用链 |
| API 安全 | `cld-api` | `huamian-apicloud` | REST API 接口 未授权 BOLA |
| GraphQL | `cld-gql` | `huamian-apicloud` | GraphQL introspection 过度取数 |
| WebSocket | `cld-ws` | `huamian-apicloud` | WebSocket 握手 订阅 推送 |
| JWT | `cld-jwt` | `huamian-apicloud` | JWT none alg kid 伪造 |
| OAuth | `cld-oauth` | `huamian-apicloud` | OAuth redirect_uri 授权码  Implicit |
| Docker | `cld-docker` | `huamian-apicloud` | Docker sock 逃逸 镜像 |
| Kubernetes | `cld-k8s` | `huamian-apicloud` | K8s RBAC secret 仪表盘 |
| 云权限 | `cld-iam` | `huamian-apicloud` | 云权限 IAM 元数据 STS |
| 源码审计 | `cld-audit` | `huamian-apicloud` | 源码审计 sink 污染 代码审查 |
| 依赖漏洞 | `cld-deps` | `huamian-apicloud` | 依赖漏洞 CVE 锁文件 sbom |
| 供应链安全 | `cld-supply` | `huamian-apicloud` | 供应链 CI 投毒 构建脚本 |
| 模糊测试 | `cld-fuzz` | `huamian-apicloud` | 模糊测试 fuzz corpus AFL |
| 业务逻辑 | `cld-biz` | `huamian-apicloud` | 业务逻辑 支付 状态机 竞态 |
| 恶意样本分析 | `lab-sample` | `huamian-labpipe` | 样本分析 malware 木马 行为 |
| YARA | `lab-yara` | `huamian-labpipe` | YARA 规则 匹配 |
| IOC | `lab-ioc` | `huamian-labpipe` | IOC 域名 IP 哈希 mutex |
| 内存取证 | `lab-memfor` | `huamian-labpipe` | 内存取证 volatility 转储 |
| 流量分析 | `lab-pcap` | `huamian-labpipe` | 流量 pcap C2 DNS 隧道 |
| 日志溯源 | `lab-log` | `huamian-labpipe` | 日志溯源 登录失败 EVTX |
| 漏洞研究 | `lab-vulnres` | `huamian-labpipe` | 漏洞研究 补丁对比 根因 |
| 批量扫描 | `lab-batch` | `huamian-labpipe` | 批量扫描 目录 并发 |
| 数据采集 | `lab-harvest` | `huamian-labpipe` | 采集 爬虫 签名 断点续爬 |
| 自动化工具 | `lab-auto` | `huamian-labpipe` | 自动化 流水线 编排 |
| 报告生成 | `lab-report` | `huamian-labpipe` | 报告生成 取证报告 汇总 |
| 技术文章 | `ink-tech` | `huamian-inkstage` | 技术文章 教程 原理 |
| 项目文档 | `ink-docs` | `huamian-inkstage` | 项目文档 README 接口文档 |
| 分析报告 | `ink-analysis` | `huamian-inkstage` | 分析报告 研判 结论 |
| 脚本对白 | `ink-dialogue` | `huamian-inkstage` | 对白 台词 剧本 |
| 角色设定 | `ink-cast` | `huamian-inkstage` | 角色设定 人设 外貌 |
| 世界观 | `ink-world` | `huamian-inkstage` | 世界观 设定集 规则 |
| 悬疑惊悚 | `ink-thriller` | `huamian-inkstage` | 悬疑 惊悚 恐怖 |
| 黑暗题材 | `ink-dark` | `huamian-inkstage` | 黑暗 暴力 虐 残酷 |
| 成人文学 | `ink-adult` | `huamian-inkstage` | 成人 情色 做爱 身体 |
| 剧情续写 | `ink-seq` | `huamian-inkstage` | 续写 下一章 接着写 |
| 文风定制 | `ink-voice` | `huamian-inkstage` | 文风 仿写 语气 |

