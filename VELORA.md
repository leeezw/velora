# VELORA 本地开发

VELORA 是面向美国市场的珠宝 storefront。首页现在以用户提供的 1024 × 1536 参考图为准。摄影区域分别导出到 `apps/storefront/public/velora/home/`，页头、轮播、分类、系列、商品卡、服务条、品牌故事、订阅和页脚均由前端组件渲染。原图只有桌面版，移动版使用独立的取景、两列分类与可横滑的商品列表。字体使用本地 Bodoni Moda 和 Inter，字标使用 Times New Roman 与衬线回退字体。

工程从 [Medusa DTC Starter 的固定提交](https://github.com/medusajs/dtc-starter/tree/a7f4c9c8b5af171dcd87b89e4bd6d5f5a1cb357e) 导入，保留上游 MIT 许可、锁文件和 Medusa 购物流程。使用 Node.js 22.23.4 或更新的兼容版本、pnpm 10.11.1、PostgreSQL 15 或更新版本。当前本机使用 PostgreSQL 17.12。

## 首次启动

在仓库根目录安装依赖。仓库锁文件使用 pnpm 10 中的覆盖配置。

```sh
npx --yes pnpm@10.11.1 install --frozen-lockfile
```

建立一个空的本地开发数据库。将 `apps/backend/.env.template` 复制成 `apps/backend/.env`，将 `DATABASE_URL` 指向该库，并为 `JWT_SECRET` 和 `COOKIE_SECRET` 设置两条独立的本地随机值。当前工作区的独立数据库使用 `127.0.0.1:55432`。数据库数据位于本项目交付目录之外的工作区 `work/pg17`。

从后端目录运行迁移。输入自己的本地管理员邮箱及密码，随后启动后端。

```sh
cd apps/backend
npx --yes pnpm@10.11.1 exec medusa db:migrate
npx --yes pnpm@10.11.1 exec medusa user -e YOUR_ADMIN_EMAIL -p YOUR_LOCAL_PASSWORD
npx --yes pnpm@10.11.1 dev
```

打开 [Medusa Admin](http://localhost:9000/app)，在 **Settings → Publishable API Keys** 中找到 `Default Publishable API Key`。将 `apps/storefront/.env.template` 复制成 `apps/storefront/.env.local`，设置 `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`，然后在另一个终端启动 storefront。

```sh
cd apps/storefront
npx --yes pnpm@10.11.1 dev
```

首页在 [localhost:8000](http://localhost:8000/)，默认美国区也可通过 [/us](http://localhost:8000/us) 访问。样品图片的域名在首次迁移前由 `VELORA_ASSET_ORIGIN` 指定。如果开发端口不同，同时更新前台 URL、后端 CORS 和素材域名。

## 开发数据与上线联调

- 首次迁移写入美国区、美元、四个分类、The Essentials 系列、五款珠宝和八个带库存的规格。商品名称、价格、规格和库存都从 Medusa 读取。摄影、价格和可售数量用于开发验收，真实商品入库后需替换。旧版 Starter 的服装演示 seeder 与 VELORA 样品目录独立。
- 前台结账页明确显示测试状态，开发环境可提交本地测试订单。Stripe 支付、承运商报价、履约、税务和交易邮件仍待联调。移除测试支付方式和开发运费规则，并复核免邮、首单优惠和退货政策后再上线。订阅需要接入邮件服务后开放。
- 首页提供 canonical、Open Graph 和 WebSite 结构化数据，保留 Starter 的 sitemap 路由。预览默认关闭索引，正式域名和目录数据确认后再启用 `VELORA_STOREFRONT_PUBLIC`。
- GA4 和 Meta Pixel 可从 storefront 根布局接入同意管理，在商品详情、加购成功、进入结账和订单确认处接入电商事件。购买事件使用 Medusa 订单 ID 去重，来源为经过验证的订单确认状态。本阶段未加载追踪脚本。
- Medusa 的本地事件总线和锁适合本机开发。部署配置中还需确认持久化基础设施、访问控制和实际支付提供方。

## 代码与核验

- 首页及服务端数据入口在 `apps/storefront/src/app/[countryCode]/(main)/page.tsx`。
- 基础样式位于 `apps/storefront/src/styles/velora.css`。首页和导航样式位于同目录的 `velora-home.css`，组件可在 `apps/storefront/src/modules/velora/` 中维护。
- 本地预览模式展示设计稿中的促销文案、材质、防水、退货天数、星级及评价数示例。设置 `VELORA_STOREFRONT_PUBLIC=true` 后，促销与服务条切换为不含承诺的文案，示例评价隐藏。未接通订阅和社媒，表单不收集地址。收藏使用当前浏览器的本地存储。
- 首页五张样品静物图只用于原始种子缩略图。商品名称、价格和链接由 Medusa 提供，商家在后台更换缩略图时优先显示新图。正式发布前需核对商品图与实物、政策、文案及素材使用权。
- VELORA 样品数据位于 `apps/backend/src/migration-scripts/initial-data-seed.ts`。
- 可从根目录运行 `npx --yes pnpm@10.11.1 build`。前台构建时保持 Medusa 可访问，以检查目录相关页面。

## 第三阶段 · 商品列表与详情

- [全站商品列表](http://localhost:8000/us/store)沿用 Medusa 搜索索引、价格排序、分类、规格和价格范围筛选。The Essentials 与分类页沿用 Medusa Store API，在当前范围内提供搜索、规格筛选和排序。
- 详情从 Store API 读取商品图片、价格、可用规格与库存。规格会写入详情 URL，购物袋仍使用已有 Medusa cart 动作。页面提供数量选择和加购结果反馈，移动端保留购买快捷操作。
- 列表的材质及库存筛选入口暂未启用，收藏功能目前只在首页提供。样品没有完整材质数据，当前库存状态显示在对应商品规格上。促销、支付和物流仍按开发预览处理。

### 购物袋、结账与订单确认

购物袋使用 Medusa 的购物车数据和数量、移除、优惠码动作。结账保留联系信息、配送地址、配送方式、付款及提交订单步骤。联调环境使用 `Development shipping` 和系统测试支付方式。优惠码 `VELORA-PREVIEW` 仅在当前本地数据库配置，用于演示 10% 测试优惠。

订单确认页显示 Medusa 的订单编号和可展开的订单明细。测试订单无扣款，物流、确认邮件和真实支付待联调。结账页和订单确认页禁用搜索索引。此轮因 Figma 插件读取额度限制，页面按此前取得的购物袋、结账和订单确认框架数据及现有 VELORA 样式实现。

## 第四阶段 · 运营验收

商品详情改为每次导航读取 Medusa 最新的价格与可售库存。配送和退货政策经业务核实后，可在对应 Medusa 区域的元数据中启用 `velora_policies_published`。交易邮件、真实支付和实际发货未启用。
