# Love Roommate 文档导航

这页只负责说明文档边界、阅读顺序和同步规则，不重复完整产品契约。出现冲突时，先停止发布，再按下表优先级统一低优先级文档和自动化测试。

## 文档职责与优先级

| 优先级 | 文档 | 主要读者 | 唯一职责 |
| ---: | --- | --- | --- |
| 1 | [`SKILL.md`](../SKILL.md) | 执行 Skill 的 Agent | 产品行为契约、用户提问顺序和强制门禁；它是行为规则的最高事实源。 |
| 2 | [`README.md`](../README.md) | 普通用户与安装者 | 用户说明、安装、使用示例和公开验收标准；不得另造产品规则。 |
| 3 | [`references/`](../references/) | 实现与维护人员 | 实现细节、命令、运行配置、视觉生成、自检和平台构建要求。 |
| 4 | [`发布检查清单.md`](发布检查清单.md) | 发布复核者 | 发布判定；逐项确认是否具备直接证据。 |
| 5 | [`release-evidence-template.md`](release-evidence-template.md) | 发布记录人 | 证据记录；只填写脱敏路径、哈希、指标和结论。 |
| 6 | [`assets/electron-template/README.md`](../assets/electron-template/README.md) | 生成项目的开发者 | 生成后桌宠项目的运行、控制和性能门禁说明。 |

## 推荐阅读路径

- 普通用户：根目录 `README.md`。
- 执行一次完整制作：`SKILL.md` → `references/visual-generation.md` → `references/workflow-commands.md` → `references/self-check.md`。
- 修改运行行为：`SKILL.md` → `references/runtime-config.md` → Electron 模板代码与测试。
- 准备发布：本页 → `发布检查清单.md` → `release-evidence-template.md`。

## 固定核心契约

| 分支 | 普通桌宠 | 集体跪喊 | 屎追逐 |
| --- | --- | --- | --- |
| 有本人 | 本人站立待机，任何时候都不爬；其他人爬行。 | 本人站立不跪；其他人全部跪喊。 | 被动鼠标移动不影响队形；本人固定用拉屎姿势，屁股对准首位非本人的头；只在主动拖拽本人时整队移动。 |
| 本人不在 | 所有人爬行。 | 所有人跪喊，不虚构站立接收者。 | 鼠标控制点击穿透的透明屎；全员人形蜈蚣限速、加速度和死区平滑追随。 |

屎及其它效果窗口必须真透明，不得出现白色方块、不透明角、灰白边或隐藏脏 RGB 导致的缩放色边。

## 流程边界

- 用户可见制作审批只有两次：`身份确认 → 动作与透明边缘确认`。
- 动作清单按用户实际模式和人物角色派生，不默认给每个人生成全部 16 个动作。
- 单个用户项目的性能审计只使用实际人数 N 和实际启用模式。
- 1～8 人、不同本人位置和本人不在的兼容性由仓库自动化回归覆盖，不混入用户交付压力测试。
- `--verify-only` 只采集证据；审核完成后正式构建只打包一次。

## 修改同步规则

- 改产品行为：同步 `SKILL.md`、根 `README.md`、`references/runtime-config.md`、`references/self-check.md` 和行为测试。
- 改生成流程：同步 `SKILL.md`、`references/visual-generation.md`、`references/workflow-commands.md` 和发布策略测试。
- 改性能或打包：同步根 `README.md`、`references/workflow-commands.md`、生成项目 `README.md`、发布清单和性能测试。
- 改发布证据字段：同步发布清单、证据模板、隐私审计和 release-policy 测试。
- 每次修改后运行 `node scripts/release_check.mjs`；文档、代码和测试任一不一致都不得发布。
