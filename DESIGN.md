# DESIGN.md — eBay Fee Calculator（2026-12-18 改版）

气质：「二手货架标签墙」。冷灰白底、钴蓝账行、价签黄选中态；类别是带孔的货架价签，点选切换。
防撞：与 tiktok 浅灰紫取景框、whatnot 黑紫竞拍、EPR 地图、NameCheck 奶油纸红印章全不同。
注：shopify/poshmark/mercari 内页 2026-12-19 已对齐首页新风（内联样式，token 与首页一致，Calculate 价签黄+墨边、结果行钴蓝底黄数字、页脚实验室互链与首页相同）；旧 assets/style.css 仅剩 404/privacy/$100 页在用。app.js calc() 已守卫缺失 #ship（shopify/poshmark 无运费框，旧版直接报错）。
- 首屏资产 v2（2026-12-19 资产重判）：撤大图。hero 右栏改货架标签墙排版——大价签「13.6% + 40¢」领衔（排版即信息），assets/seller-shelf.webp 只作小物件缩略图网格（牛仔裤/旧鞋/快递袋/纸箱四格，CSS 背景裁切同一张 1200×800 约70KB），墙下五枚类别价签可点、与计算器类别同步选中。二手卖家的世界是货架和价签，不是大片。盲评84。
- 手机首屏顺序（2026-12-19 盲评返修）：标题→答案→标签墙（大价签+四格缩略图+价签横滑）→钴蓝结果行（双列紧凑）→类别价签横滑一行→价格/运费输入露头，390×844 内可见；吸底条变薄 + scroll-padding-bottom 不遮标题。内页 Calculate 改价签黄+墨边，结果行同首页（钴蓝底、YOU KEEP 小字、黄数字）。

## Token
- --bg:#f4f6f8 --ink:#14202e --cobalt:#0047c7 --tag:#ffd21f --muted:#5b6b7a
- 字体：Libre Franklin 全站，数字 tabular
- 骨架：全宽 1180px 横向账行（结果行→类别标签墙→输入行→拆分行→点图行）；手机吸底结果条
- 视觉图（随输入动）：类别费率点图（7 类别一轴，选中黄点，可点切换）+ 费用拆分条（到手/成本/FVF/per-order）
- 交互：类别价签点选，结果可分享（URL 参数 cat/price/ship/cost）
- 文案 641 词；护标题/canonical(xi)/GA4 G-LRL41Z45DM/结构化（WebApplication+FAQPage）/费率表与 cap 逻辑
