# ceshihaox-dotcom 公开项目与 Miroir Notes 可复用技术索引

研究日期：2026-12-10。**这是源码结构审阅与技术取舍，不是假称逐行审完所有大型文件，也不是把别人素材并入我方仓库。**

作者主页：https://github.com/ceshihaox-dotcom  
作品站：https://miroir-notes.pages.dev/

## A. 作者账号四个公开仓库（已核对仓库元数据、根目录和核心文件）

### 1. 命运牌阵 / Tirage du Destin
源码：https://github.com/ceshihaox-dotcom/mingyun-paizhen  
原站：https://mingyun-paizhen.vercel.app/

- 原生 HTML/CSS/JS 的时空穿越抽卡站，四张卡从叠合到扇形展开，再按时差依次 `rotateY(180deg)` 翻面；CSS `perspective:1000px`、`transform-style:preserve-3d`、`transition-delay:.62/.78/.94/1.1s`。
- 不是实时的 3D 宝石建模项目，未在入口 HTML 检查到 Three.js / WebGL 建模或相应宝石资源。**不能把用户口头称的“魔法宝石”直接当 GitHub 仓库名**，也不能宣称这就是 Miroir Notes 的饰品交互源码。
- 内容数据 `data.js`：时空坐标 583 条、母题 42、身份 17、变数 34。字段提供年代、地理、氛围和感官描写，素材与用户自定义独立。
- `ck-custom.js`：默认数据之上的差异层，按词条名字稳定挂载“屏蔽/修改/新增”，用 localStorage 保留；更新默认数据不覆盖个人编辑，无硬删除。
- `牌库.html` 可搜索、筛选、按时代浏览并编辑；`维度.html` 管理三类随机维度。抽卡支持题材筛选和重抽时先收牌、再洗牌、再发牌，避免数据瞬间跳转。
- **值得复用**：交互的完整叙事节奏、四卡扇形与逐张翻面、内容数据与用户编辑差异层分离。不要误用其紫色卡牌美术去替代用户想要的宝石质感。README 明确“代码 MIT，词条内容版权归作者”，内容不可未经许可整批抄入新项目。

### 2. Pilulier 药盒
源码：https://github.com/ceshihaox-dotcom/pilulier  
预览：https://pilulier.ceshihaox.workers.dev/

- MIT，框架无关的 `<pill-box>` Web Component，提供胶囊带 ↔ 泡罩药板、点选进入托盘、从原位置飞出查看详情、日夜主题。
- 核心文件 `component/src/`、`component/pill-box.css`、`component/dist/`、`demo/index.html`，有独立 `component/README.md`。
- 药丸外观按稳定种子/属性绘制成位图并缓存 IndexedDB，运行时尽量使用 transform/opacity 做转场。这套方案对手机性能与可复现视觉尤其有价值。
- 用途是由用户手动挑选的一轮式 AI 回复提示；`docs/integration.md` 和 `docs/burn-after-reading.md` 写清前端挂药、后端只注入一轮、历史清洗与重新生成（roll）的缓存问题。后者仅是作者后端的说明，后端源码不在本仓。
- 当前 pills 目录有 18 份提示药方；仓库描述里“13份”是较旧的描述，应以实际 README/文件为准。
- **值得复用**：交互组件的可移植结构、预烘焙位图、可在低性能手机上工作的动画、清楚的源码/DEMO/说明/缓存职责边界。

### 3. OmbreBrain-folio
源码：https://github.com/ceshihaox-dotcom/OmbreBrain-folio

- GitHub 元数据虽显示 `fork:false`，但 README **明确声明这是基于 P0luz/Ombre-Brain 授权的优化分支**；不能称整个记忆系统为作者从零独创。
- 核心记忆/衰减/情绪基础沿用上游；作者贡献主要在前端体验、便利功能及中文检索精度优化。参考：`CHANGES.md`、`v2/`、`v2/theme-system.js`、`DEPLOY.md`、`tests/`。
- `v2/theme-system.js` 使用 CSS 变量主题预设，并在 React 挂载前从 localStorage 应用主题，降低切换主题时闪烁。
- 使用 Render 的 Web 部署时必须检查持久化、鉴权、备份和秘密环境变量，不能只把前端做漂亮就说完成。
- **值得复用**：大型项目的上游归属、变更日志、迁移与测试文档、主题系统、组件分层；无需复制整个 AI 记忆引擎。

### 4. Happy（外部项目 Fork）
作者 Fork：https://github.com/ceshihaox-dotcom/happy  
原仓库：https://github.com/slopus/happy

- GitHub 明确 `fork:true`，父仓 `slopus/happy`，并非作者自制原创的可视化作品。
- 是 Claude Code/Codex 的手机和网页客户端，包含移动应用、CLI、server 与多包 monorepo。README 的使用步骤仍需要电脑端 CLI 等环境，**不能把它当成只装手机 App 就能完整替代本地开发环境**。
- **值得学习**：工具链和手机端远程操作设计。决定是否采用前须确认实际设备、后台机器与部署流程，避免无谓装 App。

## B. 作者收藏与公开分享：分清归属

- 作者 GitHub Star 页面：https://github.com/ceshihaox-dotcom?tab=stars ，本次检查可见的包括自己 `pilulier` 和第三方的 [Awesome AI Companion](https://github.com/DasterProkio/awesome-ai-companion)，不是“所有收藏都是她亲手审过的作品”。
- `awesome-ai-companion` 由其他维护者整理，按客户端、记忆、主动消息、声音与形象、游戏世界等分类，有 `ready/adapt/infra/verify` 标签；要逐个核查许可、成熟度和真实源码，不把目录榜单当成安全或视觉品质保证。
- Miroir Notes 站内「其他分享」直接指向她自己的命运牌阵、药盒、OmbreBrain 二改、文风分享等项目；没有证据证明「魔法宝石」对应一个同名开源仓库。

## C. **比 GitHub 更有价值的发现：网站直接发布了 3D 小物源码包**

Miroir Notes 的「小物和小素材」（主页的粉饼盒入口）含模型、旋转预览帧及单独源码包，不一定在 GitHub 另建仓库。

从公开 `手机版/甲/entries/compact/entry.js` 读取到 22 个源码 ZIP 路径（涵盖 3D 小物、标签、贴纸、光标、卡片）。其中有香水瓶、蝴蝶唇蜜、蝴蝶精华瓶、八音盒、牙刷杯、MP3、指甲油、胶带等。

已实际下载并核验 ZIP 内文件的例子：[牙刷杯源码包](https://miroir-notes.pages.dev/粉饼盒/首发/kit/take/src/toothcup-fk.zip)：包含 `index.html`、`toothcup-fk.js`、PNG、说明文档；JS 用 Three.js 的 `BufferGeometry`、`ExtrudeGeometry`、`LatheGeometry`、`MeshPhysicalMaterial` 构造模型，而非仅有一组展示图片。

这比猜测所谓“魔法宝石”仓库名更接近用户要的**可复现的精致物件与转场技术**。下载包的各自使用许可需看包内说明，不因 ZIP 公开即可任意复制素材作为我方商业资产。

## D. 视觉关联结论（严格区分证据与推测）

- **已证实**：命运牌阵 = CSS 卡牌翻转 + 抽牌内容系统；Miroir Notes 的小物/珠饰展示 = 预烘焙 WebP 等素材 + 分层交互 + 独立 Three.js 小物源码分享。
- **未证实**：命运牌阵的某段代码直接用于 Miroir Notes 用户称呼的「魔法宝石」效果；没有源码证据，不主张二者是同一特效。
- **可迁移**：牌阵的连续翻牌时序、药盒的实体感物件过场、粉饼盒里真正的建模资产与优化流程，可以作为未来原创交互的不同层次参考，不能把几个仓库的素材简单拼接当完整美术设计。

## E. 以最少沟通成本复用

以后用户提出精致 3D 小物：先看已开源的粉饼盒 ZIP 和 Three.js 预览页，再决定实时还是烘焙；用户提出叙事抽卡：先看命运牌阵的 `index.html`、`data.js`、`ck-custom.js`；用户提出药丸式特效：先看 `pilulier/component/README.md` 与组件源码；需要手机远程编码或 AI 记忆时再查 Happy / OmbreBrain。

本轮仅做源码研究及来源索引，**没有把第三方源文件直接复制进 Vespera Canvas 仓库、也没有将作者的模型授权认定为全部自由使用**。
