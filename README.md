# Wen Zhou 个人作品站

标准 Next.js App Router、React 和 TypeScript。首页保留单页锚点，工程案例有独立地址。

## 本地运行

需要 Node.js 22.13 或以上。

```sh
npm ci
npm run dev
npm run lint
npm test
```

| 地址 | 用途 |
| --- | --- |
| `/` | 首次进入英文版，之后记住手动选择 |
| `/en`、`/zh` | 双语首页 |
| `/en/careers`、`/zh/careers` | 可放在简历里的求职精选 |
| `/en/full`、`/zh/full` | 完整展示 |
| `/en/projects/nujiang-bridge` | 桥梁案例和三阶段 GLB 查看器 |
| `/studio` | 内容管理 |

## Sanity 配置

当前项目使用 Sanity 项目 06h1f6x0 和 production 数据集。缺少项目 ID 时使用内置内容。

1. 创建 Sanity 项目及公开数据集。复制 `.env.example` 为 `.env.local`，填写项目 ID 和数据集。
2. 在 Sanity 管理端将本地站点和 Vercel 域名添加为允许带凭据的 CORS 来源。为草稿预览配置服务端 Viewer token `SANITY_API_READ_TOKEN`。
3. 如需导入现有项目，临时在本地环境设置有写权限的 `SANITY_SEED_TOKEN`，运行 `npm run cms:seed`。命令会创建缺失的项目和展示方案，已有文档会保留。种子写入直接创建已发布文档，运行前确认内容可公开。完成后撤销临时 token。
4. 登录 `/studio`，编辑 **Homepage Settings**、**Display Profile** 和 **Project**。在 Display Profile 里拖动项目卡片与区块，或隐藏区块。Homepage Settings 可切换默认展示。使用 Presentation 标签打开对应网页预览草稿，再发布。发布后的访客页面每分钟按访问重新验证缓存。

选卡只影响展示。未选中的已发布项目可能仍可通过直达链接访问。原始 DXF 保存在本地 `DXF/`，网站在 `public/models/` 使用导出的 GLB。

## Vercel

导入 GitHub 仓库，选择 Next.js 预设。可在 Vercel 环境变量中填写 CMS 配置，并用 `SITE_URL` 指定正式站点的协议和域名。Vercel 未连接时可用 `npm run build` 和 `npm start` 验证生产产物。

部署前确认项目、媒体和工程模型允许公开。本地草稿预览使用 .env.local 中的只读令牌。

[历史背景与决策](docs/project-context.md)
